// Builds the translated copies of the site.
//
// English lives in docs/. Translations live in translations/<code>/, mirroring docs/ page for
// page (translations/de/guide/installation.md is the German docs/guide/installation.md).
// This script writes docs/<code>/ for every language (git-ignored), so VitePress serves:
//
//   - the translated page where one exists,
//   - the English page with a "not translated yet" notice where it doesn't.
//
// While copying it also:
//   - points site links (/guide/...) at the same language (/de/guide/...),
//   - gives translated headings the English anchor ids, so #links keep working in every language,
//   - flags a translation as out of date when the English page changed after it was written.
//
// Usage:  node scripts/locales.mjs           build docs/<code>/
//         node scripts/locales.mjs status    show what's translated, missing or out of date
//         node scripts/locales.mjs stamp <files>   mark translations as matching today's English

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const docs = join(root, 'docs');
const translations = join(root, 'translations');

// Keep in step with docs/.vitepress/i18n.ts.
const LANGS = ['de', 'nl', 'es', 'fr', 'it', 'hu', 'pl', 'pt', 'th', 'tr', 'no'];

/** Every English page, as paths relative to docs/ (skips the generated language folders). */
function englishPages(dir = docs, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const rel = relative(docs, full);
    if (name.startsWith('.') || name === 'public' || (dir === docs && LANGS.includes(name))) continue;
    if (statSync(full).isDirectory()) englishPages(full, out);
    else if (name.endsWith('.md')) out.push(rel);
  }
  return out.sort();
}

/** Short fingerprint of an English page. Translations store it as `source:` in their front matter. */
export const fingerprint = (text) => createHash('sha1').update(text.replace(/\r\n/g, '\n')).digest('hex').slice(0, 10);

function splitFrontMatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text);
  return m ? { fm: m[1], body: text.slice(m[0].length) } : { fm: '', body: text };
}

const joinFrontMatter = (fm, body) => (fm.trim() ? `---\n${fm.trim()}\n---\n\n${body.replace(/^\n+/, '')}` : body);

// Same slug rules as VitePress itself.
const slugify = (str) =>
  str
    .normalize('NFKD')
    .replace(/[\u0300-\u036F]/g, '')
    .replace(/[\u0000-\u001f]/g, '')
    .replace(/[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/^(\d)/, '_$1')
    .toLowerCase();

/** Headings outside code blocks, with their line numbers. */
function headings(lines) {
  const out = [];
  let fence = null;
  lines.forEach((line, i) => {
    const f = /^\s*(```+|~~~+)/.exec(line);
    if (f) {
      if (!fence) fence = f[1];
      else if (line.trim().startsWith(fence)) fence = null;
      return;
    }
    if (fence) return;
    const h = /^(#{1,6})\s+(.*?)\s*$/.exec(line);
    if (h) out.push({ i, level: h[1].length, text: h[2] });
  });
  return out;
}

const customId = (text) => /\{#([^}]+)\}\s*$/.exec(text)?.[1];

function headingText(text) {
  return text
    .replace(/\{#[^}]+\}\s*$/, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/`/g, '')
    .replace(/\*\*?/g, '')
    .trim();
}

/** The anchor id VitePress gives each English heading (level 2 and down). */
function englishIds(body) {
  const seen = new Map();
  return headings(body.split('\n')).map((h) => {
    let id = customId(h.text) ?? slugify(headingText(h.text));
    const n = seen.get(id) ?? 0;
    seen.set(id, n + 1);
    if (n) id = `${id}-${n}`;
    return { level: h.level, id };
  });
}

/** Gives each translated heading the id of the English heading in the same position. */
function pinIds(body, enBody, page, code, warn) {
  const en = englishIds(enBody);
  const lines = body.split('\n');
  const tr = headings(lines);
  if (tr.length !== en.length || tr.some((h, k) => h.level !== en[k].level)) {
    warn(`${code}/${page}: headings don't line up with English (${tr.length} vs ${en.length}), anchors may not match`);
    return body;
  }
  tr.forEach((h, k) => {
    if (h.level > 1 && !customId(h.text)) lines[h.i] = `${lines[h.i].replace(/\s+$/, '')} {#${en[k].id}}`;
  });
  return lines.join('\n');
}

/** Points links to other site pages at the same language. Files (images, svg...) are left alone. */
function localiseLinks(text, code) {
  const isPage = (p) => p.startsWith('/') && !p.startsWith('//') && !LANGS.some((l) => p === `/${l}` || p.startsWith(`/${l}/`)) && !/\.[a-z0-9]+(?:[#?].*)?$/i.test(p.split('/').pop());
  return text
    .replace(/\]\((\/[^)\s]*)/g, (m, p) => (isPage(p) ? `](/${code}${p}` : m))
    .replace(/(href=")(\/[^"]*)/g, (m, a, p) => (isPage(p) ? `${a}/${code}${p}` : m))
    .replace(/^(\s*(?:-\s+)?link:\s*)(\/\S*)\s*$/gm, (m, a, p) => (isPage(p) ? `${a}/${code}${p}` : m));
}

function setFlag(fm, key, value) {
  return `${fm.replace(new RegExp(`^${key}:.*$\\n?`, 'm'), '').trim()}\n${key}: ${value}`;
}

function build({ quiet = false } = {}) {
  const pages = englishPages();
  const warnings = [];
  const warn = (w) => warnings.push(w);
  const counts = {};

  for (const code of LANGS) {
    const outDir = join(docs, code);
    rmSync(outDir, { recursive: true, force: true });
    counts[code] = { translated: 0, outdated: 0, missing: 0 };

    for (const page of pages) {
      const enText = readFileSync(join(docs, page), 'utf8');
      const en = splitFrontMatter(enText);
      const trFile = join(translations, code, page);
      let fm, body;

      if (existsSync(trFile)) {
        const tr = splitFrontMatter(readFileSync(trFile, 'utf8'));
        const source = /^source:\s*(\S+)/m.exec(tr.fm)?.[1];
        fm = tr.fm.replace(/^source:.*$\n?/m, '');
        body = pinIds(tr.body, en.body, page, code, warn);
        if (source && source !== fingerprint(enText)) {
          fm = setFlag(fm, 'sbOutdated', 'true');
          counts[code].outdated++;
        }
        counts[code].translated++;
      } else {
        fm = setFlag(en.fm, 'sbUntranslated', 'true');
        body = en.body;
        counts[code].missing++;
      }

      const out = join(outDir, page);
      mkdirSync(dirname(out), { recursive: true });
      writeFileSync(out, localiseLinks(joinFrontMatter(fm, body), code));
    }
  }

  for (const code of LANGS) {
    const dir = join(translations, code);
    if (!existsSync(dir)) continue;
    for (const extra of englishPagesIn(dir)) if (!pages.includes(extra)) warn(`${code}/${extra}: no English page with that name any more`);
  }

  if (!quiet) {
    const total = pages.length;
    console.log(`locales: ${LANGS.map((c) => `${c} ${counts[c].translated}/${total}`).join(', ')}`);
    for (const w of warnings) console.warn(`locales: ${w}`);
  }
  return { pages, counts, warnings };
}

function englishPagesIn(dir, base = dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) englishPagesIn(full, base, out);
    else if (name.endsWith('.md')) out.push(relative(base, full));
  }
  return out;
}

function status() {
  const pages = englishPages();
  for (const code of LANGS) {
    const missing = [];
    const outdated = [];
    for (const page of pages) {
      const trFile = join(translations, code, page);
      if (!existsSync(trFile)) {
        missing.push(page);
        continue;
      }
      const source = /^source:\s*(\S+)/m.exec(splitFrontMatter(readFileSync(trFile, 'utf8')).fm)?.[1];
      if (source !== fingerprint(readFileSync(join(docs, page), 'utf8'))) outdated.push(page);
    }
    console.log(`\n${code}: ${pages.length - missing.length}/${pages.length} translated, ${outdated.length} out of date`);
    for (const p of outdated) console.log(`  out of date  ${p}`);
    if (process.argv.includes('--missing')) for (const p of missing) console.log(`  missing      ${p}`);
  }
  console.log('\n(add --missing to list untranslated pages)');
}

/**
 * Marks translations as up to date with their English page: writes `source: <fingerprint>` into
 * their front matter. Run it after translating or checking a page.
 *   node scripts/locales.mjs stamp translations/de/guide/installation.md [more files...]
 */
function stamp(files) {
  for (const file of files) {
    const abs = join(root, file);
    const rel = relative(translations, abs).split(/[\\/]/);
    const page = rel.slice(1).join('/');
    const source = `source: ${fingerprint(readFileSync(join(docs, page), 'utf8'))}`;
    const { fm, body } = splitFrontMatter(readFileSync(abs, 'utf8'));
    const next = /^source:.*$/m.test(fm) ? fm.replace(/^source:.*$/m, source) : `${source}\n${fm}`;
    writeFileSync(abs, `---\n${next.trim()}\n---\n\n${body.replace(/^\n+/, '')}`);
    console.log(`${file}: ${source}`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const cmd = process.argv[2];
  if (cmd === 'status') status();
  else if (cmd === 'stamp') stamp(process.argv.slice(3));
  else build();
}

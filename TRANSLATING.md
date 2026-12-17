# Translating the docs

The docs site is available in English plus German, Dutch, Spanish, French, Italian, Hungarian, Polish, Portuguese (Brazil), Thai, Turkish and Norwegian (Bokmål). The same languages Spell-Box itself ships in.

The translations are drafts. They were written by the team, and none of us speak all eleven languages, so if you're a native speaker and something reads wrong, please fix it. Small fixes are just as welcome as big ones.

## What gets translated

The pages a server owner reads: the home page, **Guide**, **Core** and **Modules**. The developer pages (**Build**, **API**, **Reference**) and the changelog stay in English for now. They change often and they're mostly code anyway. A page with no translation shows the English text with a small note at the top.

## Where the files are

English pages live in `docs/`. Translations live in `translations/<code>/`, at the same path:

```
docs/core/money.md            ->  translations/de/core/money.md
docs/modules/sb-school.md     ->  translations/fr/modules/sb-school.md
```

Codes: `de` `nl` `es` `fr` `it` `hu` `pl` `pt` `th` `tr` `no`.

Every translated page has an **Edit this page on GitHub** link in the note at the top, which opens the right file.

## Rules that keep the site working

- **Keep the headings in step.** Same number of headings, same levels, same order as the English page. Links like `/core/money#vaults` point at the English heading ids, and the build matches them to your headings by position. Don't add `{#id}` yourself.
- **Don't touch code.** Fenced code blocks and `inline code` (commands, config keys, event names, permissions) stay exactly as in English.
- **Keep link targets as they are.** Write `/core/money`, not `/de/core/money`. The build adds the language prefix.
- **Containers:** translate the title in `::: tip Title`, keep the `::: tip` part.
- No em-dashes, please. Use a comma, colon or full stop.

## Wording

Use the official local Harry Potter names (Poudlard, Zweinstein, Galtvort, ZAG/UTZ, BUSE/ASPIC and so on), and when the docs name a button or screen, use the exact wording the game shows. The game's own text is in the Spell-Box repo under `resources/<sb-x>/locales/<code>.json`. If the docs and the game disagree, say so in your pull request and we'll line both up.

Use the informal "you" (du, je, tú, tu, te, ty, você).

## When the English changes

Each translation has a `source:` line at the top. It's a fingerprint of the English page it was translated from. When the English page changes, the site shows a note on the translation saying it may be out of date and links to the English.

After you've brought a translation up to date, refresh its fingerprint:

```sh
node scripts/locales.mjs stamp translations/de/core/money.md
```

To see which pages are missing or out of date in every language:

```sh
npm run locales:status
```

## Previewing

```sh
npm install
npm run dev
```

Then open `/de/`, `/fr/` and so on. The language menu is in the top bar.

## Adding a language

1. Add the code to `LANGS` in `scripts/locales.mjs` and to `.gitignore` (the build writes `docs/<code>/`, which isn't committed).
2. Add the language's labels and notes to `docs/.vitepress/i18n.ts`.
3. Start with `translations/<code>/index.md` and the Guide pages.

Questions? Ask in the [Spell-Box Discord](https://discord.gg/tkCjNeGZY6).

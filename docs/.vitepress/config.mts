import { defineConfig, type DefaultTheme } from 'vitepress';
import { LANG_CODES, strings } from './i18n';

// The site lives at https://<user>.github.io/spell-box-docs/. Renamed the repo or using a custom
// domain? Change this one line ('/' for a custom domain).
const base = '/spell-box-docs/';

export default defineConfig({
  base,
  lang: 'en-GB',
  title: 'Spell-Box',
  titleTemplate: ':title · Spell-Box',
  description: 'Spell-Box is a roleplay framework for ArcaneMP (Hogwarts Legacy multiplayer). Guides, the full API and config reference.',
  appearance: 'force-dark',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}icon.svg` }],
    ['link', { rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: '', href: `${base}fonts/cinzel-latin.woff2` }],
    ['link', { rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: '', href: `${base}fonts/cormorant-garamond-latin.woff2` }],
    ['meta', { name: 'theme-color', content: '#0b0d22' }],
    // Umami analytics. It follows page changes inside the site on its own.
    ['script', { defer: '', src: 'https://cloud.umami.is/script.js', 'data-website-id': 'ab03efba-f423-4946-b3b8-689f18ce4037' }],
    ['meta', { property: 'og:title', content: 'Spell-Box docs' }],
    ['meta', { property: 'og:description', content: 'The roleplay framework for ArcaneMP. Start as a Hogwarts student, graduate into the wizarding world.' }],
  ],

  markdown: {
    theme: 'vitesse-dark',
  },

  themeConfig: {
    logo: '/icon.svg',
    siteTitle: 'Spell-Box',
    search: {
      provider: 'local',
      options: {
        locales: Object.fromEntries(['root', ...LANG_CODES].map((code) => [code, { translations: searchStrings(code) }])),
      },
    },
    socialLinks: [
      { icon: 'discord', link: 'https://discord.gg/tkCjNeGZY6', ariaLabel: 'Spell-Box Discord' },
    ],
    ...themeFor('root'),
  },

  // English sits at /, every other language at /<code>/ (built from translations/ by
  // scripts/locales.mjs). Pages without a translation yet show the English text with a notice.
  locales: {
    root: { label: 'English', lang: 'en-GB' },
    ...Object.fromEntries(
      LANG_CODES.map((code) => {
        const t = strings(code);
        return [code, { label: t.name, lang: t.lang, link: `/${code}/`, description: t.description, themeConfig: themeFor(code) }];
      }),
    ),
  },
});

/** Menus, sidebar and labels for one language ('root' is English). */
function themeFor(code: string): DefaultTheme.Config {
  const t = strings(code);
  const p = code === 'root' ? '' : `/${code}`;
  const page = (link: string, text = t.pages[link] ?? link) => ({ text, link: p + link });
  const mod = (name: string) => page(`/modules/${name}`, name);

  return {
    outline: { level: [2, 3], label: t.ui.outline },
    docFooter: { prev: t.ui.prev, next: t.ui.next },
    lastUpdated: { text: t.ui.lastUpdated },
    returnToTopLabel: t.ui.returnToTop,
    sidebarMenuLabel: t.ui.menu,
    langMenuLabel: t.ui.language,
    skipToContentLabel: t.ui.skipToContent,
    notFound: { title: t.ui.notFoundTitle, quote: t.ui.notFoundQuote, linkText: t.ui.notFoundLink, linkLabel: t.ui.notFoundLink },
    footer: { message: t.ui.footer, copyright: t.ui.footerCopyright },

    nav: [
      { text: t.nav.guide, link: `${p}/guide/what-is-spell-box`, activeMatch: `^${p}/guide/` },
      { text: t.nav.core, link: `${p}/core/overview`, activeMatch: `^${p}/core/` },
      { text: t.nav.modules, link: `${p}/modules/`, activeMatch: `^${p}/modules/` },
      { text: t.nav.build, link: `${p}/build/your-first-resource`, activeMatch: `^${p}/build/` },
      { text: t.nav.api, link: `${p}/api/`, activeMatch: `^${p}/api/` },
      {
        text: t.nav.reference,
        activeMatch: `^${p}/reference/`,
        items: ['/reference/config', '/reference/commands', '/reference/permissions', '/reference/events'].map((l) => page(l)),
      },
    ],

    sidebar: [
      {
        text: t.groups.start,
        items: ['/guide/what-is-spell-box', '/guide/installation', '/guide/first-hour', '/guide/updating', '/guide/changelog', '/guide/troubleshooting'].map((l) => page(l)),
      },
      {
        text: t.groups.core,
        items: [
          '/core/overview', '/core/accounts', '/core/characters', '/core/money', '/core/items', '/core/jobs-and-gangs',
          '/core/permissions', '/core/languages', '/core/events-and-callbacks', '/core/focus-manager', '/core/error-box',
          '/core/server-count', '/core/database',
        ].map((l) => page(l)),
      },
      {
        text: t.groups.modules,
        items: [
          page('/modules/'),
          ...['sb-core', 'sb-ui', 'sb-login', 'sb-characters', 'sb-school', 'sb-spells', 'sb-jobs', 'sb-gringotts', 'sb-inventory',
            'sb-leveling', 'sb-billboards', 'sb-shops', 'sb-owlpost', 'sb-3rdeye', 'sb-auror', 'sb-admin'].map(mod),
            'sb-leveling', 'sb-billboards', 'sb-shops', 'sb-3rdeye', 'sb-auror', 'sb-admin', 'sb-menu'].map(mod),
            'sb-leveling', 'sb-billboards', 'sb-shops', 'sb-3rdeye', 'sb-auror', 'sb-crime', 'sb-admin'].map(mod),
        ],
      },
      {
        text: t.groups.build,
        items: [
          '/build/your-first-resource', '/build/ollivanders', '/build/config', '/build/database', '/build/client-and-ui',
          '/build/glyphs', '/build/replacing-a-module', '/build/recipes', '/build/house-rules',
        ].map((l) => page(l)),
      },
      {
        text: t.groups.api,
        items: [
          '/api/', '/api/server', '/api/player', '/api/client', '/api/ui', '/api/school', '/api/spells', '/api/jobs', '/api/gringotts',
          '/api/leveling', '/api/billboards', '/api/shops', '/api/thirdeye', '/api/auror', '/api/admin', '/api/menu', '/api/i18n', '/api/money',
          '/api/leveling', '/api/billboards', '/api/shops', '/api/thirdeye', '/api/auror', '/api/crime', '/api/admin', '/api/i18n', '/api/money',
          '/api/views-and-focus', '/api/types',
        ].map((l) => page(l)),
      },
      {
        text: t.groups.reference,
        items: ['/reference/config', '/reference/commands', '/reference/permissions', '/reference/events'].map((l) => page(l)),
      },
    ],
  };
}

function searchStrings(code: string) {
  const u = strings(code).ui;
  return {
    button: { buttonText: u.search, buttonAriaLabel: u.search },
    modal: {
      displayDetails: u.searchDetails,
      resetButtonTitle: u.searchReset,
      backButtonTitle: u.searchBack,
      noResultsText: u.searchNoResults,
      footer: { selectText: u.searchSelect, navigateText: u.searchNavigate, closeText: u.searchClose },
    },
  };
}

import { defineConfig } from 'vitepress';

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
    search: { provider: 'local' },
    outline: { level: [2, 3], label: 'On this page' },

    nav: [
      { text: 'Guide', link: '/guide/what-is-spell-box', activeMatch: '^/guide/' },
      { text: 'The Core', link: '/core/overview', activeMatch: '^/core/' },
      { text: 'Modules', link: '/modules/', activeMatch: '^/modules/' },
      { text: 'Build', link: '/build/your-first-resource', activeMatch: '^/build/' },
      { text: 'API', link: '/api/', activeMatch: '^/api/' },
      {
        text: 'Reference',
        activeMatch: '^/reference/',
        items: [
          { text: 'Config files', link: '/reference/config' },
          { text: 'Commands', link: '/reference/commands' },
          { text: 'Permissions', link: '/reference/permissions' },
          { text: 'Events', link: '/reference/events' },
        ],
      },
    ],

    sidebar: [
      {
        text: 'Getting started',
        items: [
          { text: 'What is Spell-Box?', link: '/guide/what-is-spell-box' },
          { text: 'Installing', link: '/guide/installation' },
          { text: 'First hour on your server', link: '/guide/first-hour' },
          { text: 'Updating', link: '/guide/updating' },
          { text: 'Changelog', link: '/guide/changelog' },
          { text: 'Something broke', link: '/guide/troubleshooting' },
        ],
      },
      {
        text: 'How the core works',
        items: [
          { text: 'The big picture', link: '/core/overview' },
          { text: 'Accounts & Spell-Box ids', link: '/core/accounts' },
          { text: 'Characters', link: '/core/characters' },
          { text: 'Money', link: '/core/money' },
          { text: 'Items', link: '/core/items' },
          { text: 'Jobs & gangs', link: '/core/jobs-and-gangs' },
          { text: 'Permissions', link: '/core/permissions' },
          { text: 'Languages', link: '/core/languages' },
          { text: 'Events, callbacks & pushes', link: '/core/events-and-callbacks' },
          { text: 'The focus manager', link: '/core/focus-manager' },
          { text: 'The error box', link: '/core/error-box' },
          { text: 'The server count', link: '/core/server-count' },
          { text: 'The database', link: '/core/database' },
        ],
      },
      {
        text: 'Modules',
        items: [
          { text: 'All of them at a glance', link: '/modules/' },
          { text: 'sb-core', link: '/modules/sb-core' },
          { text: 'sb-ui', link: '/modules/sb-ui' },
          { text: 'sb-login', link: '/modules/sb-login' },
          { text: 'sb-characters', link: '/modules/sb-characters' },
          { text: 'sb-school', link: '/modules/sb-school' },
          { text: 'sb-spells', link: '/modules/sb-spells' },
          { text: 'sb-jobs', link: '/modules/sb-jobs' },
          { text: 'sb-gringotts', link: '/modules/sb-gringotts' },
          { text: 'sb-inventory', link: '/modules/sb-inventory' },
          { text: 'sb-leveling', link: '/modules/sb-leveling' },
          { text: 'sb-billboards', link: '/modules/sb-billboards' },
          { text: 'sb-shops', link: '/modules/sb-shops' },
          { text: 'sb-3rdeye', link: '/modules/sb-3rdeye' },
          { text: 'sb-auror', link: '/modules/sb-auror' },
          { text: 'sb-admin', link: '/modules/sb-admin' },
        ],
      },
      {
        text: 'Building your own',
        items: [
          { text: 'Your first resource', link: '/build/your-first-resource' },
          { text: 'Walkthrough: Ollivanders', link: '/build/ollivanders' },
          { text: 'Config for your resource', link: '/build/config' },
          { text: 'Your own tables', link: '/build/database' },
          { text: 'Client scripts & web views', link: '/build/client-and-ui' },
          { text: 'Glyphs & badges', link: '/build/glyphs' },
          { text: 'Replacing a built-in module', link: '/build/replacing-a-module' },
          { text: 'Recipes', link: '/build/recipes' },
          { text: 'House rules', link: '/build/house-rules' },
        ],
      },
      {
        text: 'API',
        items: [
          { text: 'Getting the API', link: '/api/' },
          { text: 'sb (server)', link: '/api/server' },
          { text: 'The player', link: '/api/player' },
          { text: 'Client', link: '/api/client' },
          { text: 'UI (sb-ui)', link: '/api/ui' },
          { text: 'School', link: '/api/school' },
          { text: 'Spells', link: '/api/spells' },
          { text: 'Jobs', link: '/api/jobs' },
          { text: 'Gringotts', link: '/api/gringotts' },
          { text: 'Leveling', link: '/api/leveling' },
          { text: 'Billboards', link: '/api/billboards' },
          { text: 'Shops', link: '/api/shops' },
          { text: '3rd eye', link: '/api/thirdeye' },
          { text: 'Auror', link: '/api/auror' },
          { text: 'Admin', link: '/api/admin' },
          { text: 'Translations', link: '/api/i18n' },
          { text: 'Money helpers', link: '/api/money' },
          { text: 'Managed views & focus', link: '/api/views-and-focus' },
          { text: 'Types', link: '/api/types' },
        ],
      },
      {
        text: 'Reference',
        items: [
          { text: 'Config files', link: '/reference/config' },
          { text: 'Commands', link: '/reference/commands' },
          { text: 'Permissions', link: '/reference/permissions' },
          { text: 'Events', link: '/reference/events' },
        ],
      },
    ],

    docFooter: { prev: 'Before this', next: 'Up next' },
    socialLinks: [
      { icon: 'discord', link: 'https://discord.gg/tkCjNeGZY6', ariaLabel: 'Spell-Box Discord' },
    ],
    footer: {
      message: 'MIT licensed. Not affiliated with Warner Bros., Avalanche Software or Portkey Games.',
      copyright: 'Spell-Box, a roleplay framework for ArcaneMP',
    },
  },
});

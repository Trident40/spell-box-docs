# spell-box-docs

The documentation site for **Spell-Box**, the roleplay framework for ArcaneMP (Hogwarts Legacy multiplayer).

Built with [VitePress](https://vitepress.dev), with its own midnight-and-gold theme.

## Working on it

You'll need Node 22 or newer.

```sh
npm install
npm run dev
```

Open the address it prints (usually `http://localhost:5173/spell-box-docs/`). Pages reload as you save.

## Where things are

```
docs/
  index.md              the home page
  guide/                getting started: install, first hour, updating, troubleshooting
  core/                 how the core works
  modules/              one page per sb-* resource
  build/                building your own resources
  api/                  the full API
  reference/            config files, commands, permissions, events
  public/               the logo, fonts and screenshots
  .vitepress/
    config.mts          the nav and the sidebar
    theme/custom.css    the look
```

Adding a page? Write the `.md` file, then add it to the sidebar in `docs/.vitepress/config.mts`.

## Translations

The site comes in 12 languages. Translations live in `translations/<code>/` and are copied into `docs/<code>/` when you run `npm run dev` or `npm run build`. See [TRANSLATING.md](TRANSLATING.md) for how it works and how to help.

## Publishing

Every push to `main` builds the site and publishes it to GitHub Pages (see `.github/workflows/deploy.yml`). In the repo's **Settings → Pages**, the source needs to be set to **GitHub Actions**.

The site is served from `/spell-box-docs/`. If you rename the repo or move to a custom domain, change `base` at the top of `docs/.vitepress/config.mts`.

## Fonts

Cinzel and Cormorant Garamond, both under the SIL Open Font License. The licences are in `docs/public/fonts/`.

## License

MIT.

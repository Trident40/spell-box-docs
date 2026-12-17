# Languages

Spell-Box speaks 12 languages out of the box:

| Code | Language | | Code | Language |
| --- | --- | --- | --- | --- |
| `en` | English | | `hu` | Magyar |
| `de` | Deutsch | | `pl` | Polski |
| `nl` | Nederlands | | `pt` | Português (Brasil) |
| `es` | Español | | `th` | ภาษาไทย |
| `fr` | Français | | `tr` | Türkçe |
| `it` | Italiano | | `no` | Norsk (bokmål) |

Every player sees Spell-Box in their own language: chat lines, menus, the login screen, the satchel, the HUD, the 3rd eye, all of it. Two people standing next to each other can be reading different languages and that's totally fine.

::: tip The translations are community drafts
English is the source. The other eleven are first drafts that native speakers are polishing on the [Discord](https://discord.gg/tkCjNeGZY6). If something reads oddly in your language, tell us there, or fix it yourself (see [Helping translate](#helping-translate)).
:::

## How a player's language is picked

In this order:

1. **What they picked.** On the login screen there's a language button, and in game there's `/language`. Their pick is saved on their Spell-Box account, so it follows them to any PC.
2. **What their system uses.** A brand new player gets their own system language, if the server offers it (`language.detect`).
3. **The server's default** (`language.default`).

Nothing about a character changes when a player switches. It's only what they see.

## Setting it up

All of it lives in `core.json` under `language`:

```json
"language": {
  "default": "en",
  "available": ["en", "de", "nl", "es", "fr", "it", "hu", "pl", "pt", "th", "tr", "no"],
  "detect": true,
  "choose": true
}
```

| Setting | Default | What it does |
| --- | --- | --- |
| `language.default` | `"en"` | The server's language. Everyone sees it until they pick their own, and it's what console-made text uses. |
| `language.available` | all twelve | The languages players can pick from. Trim it to the ones your community actually uses. An empty list means every language Spell-Box ships. |
| `language.detect` | `true` | Start new players in their own system's language when it's on the list. |
| `language.choose` | `true` | Let players pick (the login picker and `/language`). Turn it off and everyone sees `language.default`. |

A German-only server, for example:

```json
"language": { "default": "de", "available": ["de"], "choose": false }
```

## Changing any line

You never have to edit a resource to change its wording. Make a file in `sb-core/config/locales/` named after the language, and put in only the lines you want different:

```
sb-core/config/locales/en.json
```

```json
{
  "jobs.payday": "Payday! {amount} just landed in your vault. Don't spend it all at Honeydukes.",
  "school.bell.curfew": "Curfew! Back to {place} before Filch finds you."
}
```

Your lines win over the shipped ones and survive updates. Keep the `{placeholders}` from the original line, since they're filled in with real values. The keys are in each resource's `locales/en.json` (`sb-jobs/locales/en.json` and so on).

### A language we don't ship

Same trick: add `config/locales/cy.json` with every line in Welsh (copy the English files as a starting point), put `"cy"` in `language.available`, and include `"core.language.name": "Cymraeg"` so the picker shows its name.

### Names from your config

Items, jobs, grades, subjects and places come from your config files. The ones Spell-Box ships are translated, **as long as you haven't renamed them**. Rename the Auror Office to "Dark Wizard Catchers" and every language shows your name, exactly as you wrote it. If you want a renamed thing translated too, add its key to your `config/locales/<code>.json` (for example `"core.job.auror": "Dunkelzauberer-Jäger"` in `de.json`).

## What stays in English

Staff and console tools (the `sb-admin` staff menu and web panel, the console commands, staff-only lookups) stay in English. They're for server staff and it keeps support simple. Anything a player reads is translated, including notifications a staff action sends them.

Command names stay the same in every language too (`/timetable` is `/timetable` everywhere), so guides and help from other servers still work.

## Helping translate

Translators work in the `locales/` folder of each resource, one JSON file per language. The repo has a guide, `TRANSLATING.md`, with the rules (placeholders, plurals, lore terms) and two helper commands:

```sh
pnpm i18n check        # every language against English: missing, extra or broken lines
pnpm i18n todo de      # what's left to translate in one language
```

For your own resources, see [Translations in the API](/api/i18n).

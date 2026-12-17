---
source: d53a0e2bbe
---

# Språk

Spell-Box snakker 12 språk rett ut av boksen:

| Kode | Språk | | Kode | Språk |
| --- | --- | --- | --- | --- |
| `en` | English | | `hu` | Magyar |
| `de` | Deutsch | | `pl` | Polski |
| `nl` | Nederlands | | `pt` | Português (Brasil) |
| `es` | Español | | `th` | ภาษาไทย |
| `fr` | Français | | `tr` | Türkçe |
| `it` | Italiano | | `no` | Norsk (bokmål) |

Hver spiller ser Spell-Box på sitt eget språk: chatlinjer, menyer, innloggingsskjermen, vesken, HUD-en, det tredje øyet, alt sammen. To personer som står ved siden av hverandre kan lese forskjellige språk, og det er helt i orden.

::: tip Oversettelsene er utkast fra fellesskapet
Engelsk er kilden. De andre elleve er første utkast som folk med språket som morsmål pusser på i [Discorden](https://discord.gg/tkCjNeGZY6). Hvis noe leser rart på ditt språk, si fra der, eller fiks det selv (se [Hjelp til med oversettelsen](#helping-translate)).
:::

## Slik velges språket til en spiller

I denne rekkefølgen:

1. **Det de har valgt.** På innloggingsskjermen er det en språkknapp, og i spillet finnes `/language`. Valget lagres på Spell-Box-kontoen deres, så det følger dem til hvilken som helst PC.
2. **Det systemet deres bruker.** En helt ny spiller får systemspråket sitt, hvis serveren tilbyr det (`language.detect`).
3. **Serverens standard** (`language.default`).

Ingenting ved en karakter endres når en spiller bytter. Det er bare hva de ser.

## Sette det opp

Alt sammen ligger i `core.json` under `language`:

```json
"language": {
  "default": "en",
  "available": ["en", "de", "nl", "es", "fr", "it", "hu", "pl", "pt", "th", "tr", "no"],
  "detect": true,
  "choose": true
}
```

| Innstilling | Standard | Hva den gjør |
| --- | --- | --- |
| `language.default` | `"en"` | Serverens språk. Alle ser det til de velger sitt eget, og det er det tekst laget fra konsollen bruker. |
| `language.available` | alle tolv | Språkene spillerne kan velge mellom. Kutt den ned til de fellesskapet ditt faktisk bruker. En tom liste betyr alle språkene Spell-Box har med. |
| `language.detect` | `true` | La nye spillere starte på systemspråket sitt når det står på listen. |
| `language.choose` | `true` | La spillerne velge (språkvelgeren ved innlogging og `/language`). Slår du det av, ser alle `language.default`. |

En server bare på tysk, for eksempel:

```json
"language": { "default": "de", "available": ["de"], "choose": false }
```

## Endre hvilken som helst linje

Du trenger aldri redigere en ressurs for å endre ordlyden. Lag en fil i `sb-core/config/locales/` med språket som navn, og legg bare inn linjene du vil ha annerledes:

```
sb-core/config/locales/en.json
```

```json
{
  "jobs.payday": "Payday! {amount} just landed in your vault. Don't spend it all at Honeydukes.",
  "school.bell.curfew": "Curfew! Back to {place} before Filch finds you."
}
```

Linjene dine vinner over de som følger med, og de overlever oppdateringer. Behold `{placeholders}` fra originallinjen, siden de fylles med ekte verdier. Nøklene står i `locales/en.json` i hver ressurs (`sb-jobs/locales/en.json` og så videre).

### Et språk vi ikke har med

Samme triks: legg til `config/locales/cy.json` med hver linje på walisisk (kopier de engelske filene som utgangspunkt), sett `"cy"` i `language.available`, og ta med `"core.language.name": "Cymraeg"` så velgeren viser navnet.

### Navn fra configen din

Gjenstander, jobber, grader, fag og steder kommer fra config-filene dine. De som følger med Spell-Box er oversatt, **så lenge du ikke har gitt dem nytt navn**. Gi Aurorkontoret navnet "Dark Wizard Catchers", så viser hvert språk ditt navn, nøyaktig slik du skrev det. Vil du at noe med nytt navn også skal oversettes, legg nøkkelen inn i `config/locales/<code>.json` (for eksempel `"core.job.auror": "Dunkelzauberer-Jäger"` i `de.json`).

## Hva som forblir på engelsk

Stabs- og konsollverktøy (stabsmenyen og nettpanelet i `sb-admin`, konsollkommandoene, oppslag bare for staben) forblir på engelsk. De er for serverstaben, og det holder support enkelt. Alt en spiller leser er oversatt, også varsler en stabshandling sender dem.

Kommandonavn er også de samme på alle språk (`/timetable` er `/timetable` overalt), så guider og hjelp fra andre servere virker fortsatt.

## Hjelp til med oversettelsen

Oversettere jobber i `locales/`-mappen i hver ressurs, én JSON-fil per språk. Repoet har en guide, `TRANSLATING.md`, med reglene (plassholdere, flertall, lore-begreper) og to hjelpekommandoer:

```sh
pnpm i18n check        # every language against English: missing, extra or broken lines
pnpm i18n todo de      # what's left to translate in one language
```

For dine egne ressurser, se [Oversettelser i API-et](/api/i18n).

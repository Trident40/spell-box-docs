---
source: d53a0e2bbe
---

# Talen

Spell-Box spreekt standaard 12 talen:

| Code | Taal | | Code | Taal |
| --- | --- | --- | --- | --- |
| `en` | English | | `hu` | Magyar |
| `de` | Deutsch | | `pl` | Polski |
| `nl` | Nederlands | | `pt` | Português (Brasil) |
| `es` | Español | | `th` | ภาษาไทย |
| `fr` | Français | | `tr` | Türkçe |
| `it` | Italiano | | `no` | Norsk (bokmål) |

Elke speler ziet Spell-Box in zijn eigen taal: chatregels, menu's, het inlogscherm, de tas, de HUD, het derde oog, alles. Twee mensen die naast elkaar staan kunnen verschillende talen lezen, en dat is helemaal prima.

::: tip De vertalingen zijn concepten van de community
Engels is de bron. De andere elf zijn eerste versies die moedertaalsprekers aan het oppoetsen zijn op de [Discord](https://discord.gg/tkCjNeGZY6). Leest iets raar in jouw taal, laat het ons daar weten of verbeter het zelf (zie [Helpen vertalen](#helping-translate)).
:::

## Hoe de taal van een speler gekozen wordt

In deze volgorde:

1. **Wat hij zelf koos.** Op het inlogscherm zit een taalknop, en in het spel is er `/language`. Zijn keuze wordt op zijn Spell-Box-account bewaard, dus die gaat mee naar elke pc.
2. **Wat zijn systeem gebruikt.** Een gloednieuwe speler krijgt de taal van zijn eigen systeem, als de server die aanbiedt (`language.detect`).
3. **De standaardtaal van de server** (`language.default`).

Aan een personage verandert niets als een speler van taal wisselt. Het gaat alleen om wat hij ziet.

## Instellen

Alles staat in `core.json` onder `language`:

```json
"language": {
  "default": "en",
  "available": ["en", "de", "nl", "es", "fr", "it", "hu", "pl", "pt", "th", "tr", "no"],
  "detect": true,
  "choose": true
}
```

| Instelling | Standaard | Wat het doet |
| --- | --- | --- |
| `language.default` | `"en"` | De taal van de server. Iedereen ziet die tot hij zelf een taal kiest, en tekst die vanuit de console komt gebruikt hem ook. |
| `language.available` | alle twaalf | De talen waar spelers uit kunnen kiezen. Haal eruit wat je community niet gebruikt. Een lege lijst betekent elke taal die bij Spell-Box zit. |
| `language.detect` | `true` | Laat nieuwe spelers beginnen in de taal van hun systeem als die op de lijst staat. |
| `language.choose` | `true` | Laat spelers kiezen (de taalkiezer bij het inloggen en `/language`). Zet het uit en iedereen ziet `language.default`. |

Een server die alleen Duits spreekt, bijvoorbeeld:

```json
"language": { "default": "de", "available": ["de"], "choose": false }
```

## Elke regel aanpassen

Je hoeft nooit een resource aan te passen om de tekst te veranderen. Maak een bestand in `sb-core/config/locales/` met de naam van de taal en zet er alleen de regels in die je anders wilt:

```
sb-core/config/locales/en.json
```

```json
{
  "jobs.payday": "Payday! {amount} just landed in your vault. Don't spend it all at Honeydukes.",
  "school.bell.curfew": "Curfew! Back to {place} before Filch finds you."
}
```

Jouw regels winnen van de meegeleverde en overleven updates. Laat de `{placeholders}` uit de oorspronkelijke regel staan, want die worden met echte waarden ingevuld. De sleutels staan in `locales/en.json` van elke resource (`sb-jobs/locales/en.json` enzovoort).

### Een taal die we niet meeleveren

Zelfde truc: voeg `config/locales/cy.json` toe met elke regel in het Welsh (kopieer de Engelse bestanden als beginpunt), zet `"cy"` in `language.available` en neem `"core.language.name": "Cymraeg"` op, zodat de taalkiezer de naam laat zien.

### Namen uit je config

Voorwerpen, banen, rangen, vakken en plekken komen uit je configbestanden. De namen die bij Spell-Box zitten zijn vertaald, **zolang je ze niet hernoemd hebt**. Noem je het Schouwersbureau "Duistere-Tovenaarsvangers", dan toont elke taal jouw naam, precies zoals je hem schreef. Wil je dat een hernoemd ding ook vertaald wordt, voeg dan de sleutel toe aan je `config/locales/<code>.json` (bijvoorbeeld `"core.job.auror": "Dunkelzauberer-Jäger"` in `de.json`).

## Wat in het Engels blijft

Team- en consoletools (het teammenu en webpaneel van `sb-admin`, de consolecommando's, opzoekingen die alleen voor het team zijn) blijven in het Engels. Ze zijn voor het serverteam en zo blijft support simpel. Alles wat een speler leest is vertaald, ook meldingen die hij krijgt door een actie van het team.

Commandonamen blijven ook in elke taal hetzelfde (`/timetable` is overal `/timetable`), zodat handleidingen en hulp van andere servers nog steeds kloppen.

## Helpen vertalen

Vertalers werken in de map `locales/` van elke resource, één JSON-bestand per taal. In de repo staat een handleiding, `TRANSLATING.md`, met de regels (placeholders, meervouden, termen uit de boeken) en twee hulpcommando's:

```sh
pnpm i18n check        # every language against English: missing, extra or broken lines
pnpm i18n todo de      # what's left to translate in one language
```

Voor je eigen resources: zie [Vertalingen in de API](/api/i18n).

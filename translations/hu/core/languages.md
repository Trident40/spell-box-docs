---
source: d53a0e2bbe
---

# Nyelvek

A Spell-Box alapból 12 nyelven beszél:

| Kód | Nyelv | | Kód | Nyelv |
| --- | --- | --- | --- | --- |
| `en` | English | | `hu` | Magyar |
| `de` | Deutsch | | `pl` | Polski |
| `nl` | Nederlands | | `pt` | Português (Brasil) |
| `es` | Español | | `th` | ภาษาไทย |
| `fr` | Français | | `tr` | Türkçe |
| `it` | Italiano | | `no` | Norsk (bokmål) |

Minden játékos a saját nyelvén látja a Spell-Boxot: a chatsorokat, a menüket, a belépőképernyőt, a táskát, a HUD-ot, a harmadik szemet, mindent. Két egymás mellett álló ember olvashat két különböző nyelven, és ez teljesen rendben van.

::: tip A fordítások a közösség vázlatai
Az angol a forrás. A másik tizenegy első vázlat, amit anyanyelvi beszélők csiszolnak a [Discordon](https://discord.gg/tkCjNeGZY6). Ha valami furcsán hangzik a nyelveden, szólj nekünk ott, vagy javítsd ki magad (lásd [Segíts fordítani](#helping-translate)).
:::

## Hogyan dől el a játékos nyelve

Ebben a sorrendben:

1. **Amit ő választott.** A belépőképernyőn van egy nyelvválasztó gomb, a játékban pedig ott a `/language`. A választása a Spell-Box fiókjára mentődik, így bármelyik gépre követi.
2. **Amit a rendszere használ.** Egy vadonatúj játékos a saját rendszernyelvét kapja, ha a szerver kínálja (`language.detect`).
3. **A szerver alapértelmezett nyelve** (`language.default`).

Ha a játékos nyelvet vált, a karakterén semmi nem változik. Csak az, amit lát.

## Beállítás

Minden a `core.json` `language` részében van:

```json
"language": {
  "default": "en",
  "available": ["en", "de", "nl", "es", "fr", "it", "hu", "pl", "pt", "th", "tr", "no"],
  "detect": true,
  "choose": true
}
```

| Beállítás | Alapérték | Mit csinál |
| --- | --- | --- |
| `language.default` | `"en"` | A szerver nyelve. Mindenki ezt látja, amíg nem választ sajátot, és a konzolból készült szövegek is ezt használják. |
| `language.available` | mind a tizenkettő | A nyelvek, amelyek közül a játékosok választhatnak. Szűkítsd azokra, amelyeket a közösséged ténylegesen használ. Az üres lista a Spell-Box összes nyelvét jelenti. |
| `language.detect` | `true` | Az új játékosok a saját rendszerük nyelvén kezdenek, ha az szerepel a listán. |
| `language.choose` | `true` | A játékosok választhatnak (a belépőképernyő választója és a `/language`). Kapcsold ki, és mindenki a `language.default` nyelvet látja. |

Például egy csak német nyelvű szerver:

```json
"language": { "default": "de", "available": ["de"], "choose": false }
```

## Bármelyik sor átírása

Soha nem kell egy erőforrást szerkesztened ahhoz, hogy megváltoztasd a szövegét. Hozz létre egy fájlt a `sb-core/config/locales/` mappában a nyelv nevével, és csak azokat a sorokat írd bele, amelyeket máshogy szeretnél:

```
sb-core/config/locales/en.json
```

```json
{
  "jobs.payday": "Payday! {amount} just landed in your vault. Don't spend it all at Honeydukes.",
  "school.bell.curfew": "Curfew! Back to {place} before Filch finds you."
}
```

A te soraid felülírják a beépítetteket, és túlélik a frissítéseket. Az eredeti sor `{placeholders}` részeit hagyd meg, mert ezek helyére valódi értékek kerülnek. A kulcsokat minden erőforrás `locales/en.json` fájljában megtalálod (`sb-jobs/locales/en.json` és így tovább).

### Egy nyelv, ami nincs a csomagban

Ugyanez a trükk: hozd létre a `config/locales/cy.json` fájlt minden sorral walesi nyelven (kiindulásnak másold le az angol fájlokat), tedd a `"cy"`-t a `language.available` listába, és vedd bele a `"core.language.name": "Cymraeg"` sort, hogy a választó a nevét mutassa.

### Nevek a configodból

A tárgyak, munkák, fokozatok, tantárgyak és helyek a config fájljaidból jönnek. A Spell-Box beépített elemei le vannak fordítva, **amíg át nem nevezed őket**. Ha az Auror Parancsnokságot átnevezed „Sötétvarázsló-fogókra”, minden nyelv a te nevedet mutatja, pontosan úgy, ahogy leírtad. Ha egy átnevezett dolgot is le szeretnél fordítani, add hozzá a kulcsát a `config/locales/<code>.json` fájlodhoz (például `"core.job.auror": "Dunkelzauberer-Jäger"` a `de.json`-ban).

## Mi marad angolul

A stáb- és konzoleszközök (az `sb-admin` stábmenüje és webes panelje, a konzolparancsok, a csak stábnak szóló lekérdezések) angolul maradnak. Ezek a szerver stábjának szólnak, és így a támogatás is egyszerű marad. Minden, amit egy játékos olvas, le van fordítva, beleértve azokat az értesítéseket is, amelyeket egy stábművelet küld neki.

A parancsnevek is ugyanazok minden nyelven (a `/timetable` mindenhol `/timetable`), így a más szerverekről származó útmutatók és segítségek is működnek.

## Segíts fordítani

A fordítók minden erőforrás `locales/` mappájában dolgoznak, nyelvenként egy JSON-fájlban. A repóban van egy útmutató, a `TRANSLATING.md`, a szabályokkal (helyőrzők, többes szám, lore-kifejezések) és két segédparanccsal:

```sh
pnpm i18n check        # every language against English: missing, extra or broken lines
pnpm i18n todo de      # what's left to translate in one language
```

A saját erőforrásaidhoz lásd a [Fordítások az API-ban](/api/i18n) oldalt.

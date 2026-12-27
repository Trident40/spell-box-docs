---
source: b723fe07b2
---

# sb-spells

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Klient</span></div>

Holder styr på hvilke formler hver karakter kan. Elever lærer formler i [`sb-school`](/modules/sb-school#learning-spells): teorien i timen, og så øving med spillets egen leksjon der du tegner tryllestavbevegelsen. Består du øvingen, er formelen din. Formler som gis på en annen måte (`/teachspell`, din egen kode) spiller av spillets leksjon når de læres, for de formlene ArcaneMP har en leksjon for.

Hva som helst annet kan også lære bort formler: en bok, et oppdrag, en lyssky privatlærer i Galtvang.

```ts
import { getSpells } from '@spellbox/sdk';

getSpells()?.grant(player, 'Accio');
```

## Formellåsing

Som standard kan karakterer bare kaste det de faktisk har lært. `sb-spells` bruker spillets egne formellåser til dette, så en formel du ikke kan er rett og slett ikke der, akkurat som tidlig i enspillerspillet.

Når du trekker tilbake en formel, låses den igjen og fjernes fra figurens formelsett. Spilleren ser «Accio har gått i glemmeboka.» Ved figurbytte låses formler bare den forrige kjente. Laster spillet fortsatt, aktiveres låsene straks det er klart.

Når du lærer en formel, spilles spillets egen leksjon av. Tre formler fra én bok spilles i tur og orden. Under en filmsekvens eller med en meny åpen venter leksjonen til det er over.

Det er dette som gjør at skolen *betyr noe*. En førsteklassing kan virkelig ikke kaste Stupefy før noen har lært dem det.

## Formelnavn

Formler har de navnene spillet gir dem: `Lumos`, `Accio`, `Levioso`, `WingardiumLeviosa`, `Reparo`, `Protego`, `Stupefy`, `Expelliarmus`, `PetrificusTotalus`, `Incendio`, `Evanesco` og så videre. Bruk de samme navnene i `subjects.json`, i `starterSpells` og i kode.

Stabskommandoer skiller ikke mellom store og små bokstaver. `/teachspell 3 accio` lærer bort samme Accio som timen i Formler, uten dubletter.

## Config

`config/spells.json`:

| Innstilling | Standard | Hva den gjør |
| --- | --- | --- |
| `lockSpells` | `true` | Slå den av for å la alle kaste alt. Formlene spores fortsatt. |
| `starterSpells` | `[]` | Formler hver nye karakter allerede kan, som `["Lumos"]`. |

## Kommandoer

| Kommando | Hvem |
| --- | --- |
| `/spells` | Alle: formlene du kan. |
| `/teachspell <id> <spell>` | `school.teach` |
| `/forgetspell <id> <spell>` | `school.teach` |

## For utviklere

```ts
const spells = getSpells();

spells?.list(player);               // ['Lumos', 'Levioso']
spells?.has(player, 'Accio');       // false
spells?.grant(player, 'Accio');     // true (false if they already knew it)
spells?.grant(player, 'Accio', { lesson: false });  // skip the game's lesson
spells?.revoke(player, 'Accio');
```

Den utløser `player:spellLearned` og `player:spellForgotten`:

```ts
sb.on('player:spellLearned', (player, spell) => {
  if (spell === 'Expelliarmus') player.notify('The duelling club would like a word.');
});
```

Mer på [siden om formel-API-et](/api/spells).

---
source: b723fe07b2
---

# sb-spells

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Houdt bij welke spreuken elk personage kent. Leerlingen leren spreuken in [`sb-school`](/modules/sb-school#learning-spells): de theorie in de les, en daarna oefenen met de eigen toverstokles van het spel, waarin je de beweging natekent. Haal je de oefening, dan is de spreuk van jou. Spreuken die op een andere manier gegeven worden (`/teachspell`, je eigen code) spelen de les van het spel af als ze geleerd worden, voor de spreuken waar ArcaneMP er een voor heeft.

Al het andere kan ook spreuken leren: een boek, een quest, een louche privéleraar in Zweinsveld.

```ts
import { getSpells } from '@spellbox/sdk';

getSpells()?.grant(player, 'Accio');
```

## Spreuken vergrendelen

Standaard kunnen personages alleen uitspreken wat ze echt geleerd hebben. `sb-spells` gebruikt hiervoor de eigen spreukvergrendelingen van het spel, dus een spreuk die je niet kent is er gewoon niet, net als vroeg in het singleplayerspel.

Een ingetrokken spreuk wordt weer vergrendeld en uit de spreukensets gehaald. De speler ziet ‘Accio is uit je geheugen verdwenen.’ Bij een personagewissel worden spreuken die alleen de vorige kende vergrendeld, zo nodig direct na het laden.

Bij het leren speelt de les van het spel. Drie spreuken uit één boek komen na elkaar. Tijdens een filmpje of bij een open menu wacht de les tot daarna.

Hierdoor *doet* school er echt toe. Een eerstejaars kan echt geen Stupefy uitspreken tot iemand het hem leert.

## Spreuknamen

Spreuken heten zoals het spel ze noemt: `Lumos`, `Accio`, `Levioso`, `WingardiumLeviosa`, `Reparo`, `Protego`, `Stupefy`, `Expelliarmus`, `PetrificusTotalus`, `Incendio`, `Evanesco`, enzovoort. Gebruik dezelfde namen in `subjects.json`, in `starterSpells` en in code.

Teamopdrachten negeren hoofdletters. `/teachspell 3 accio` leert dezelfde Accio als Bezweringen, dus niemand kent een spreuk dubbel.

## Config

`config/spells.json`:

| Instelling | Standaard | Wat het doet |
| --- | --- | --- |
| `lockSpells` | `true` | Zet het uit om iedereen alles te laten uitspreken. Spreuken worden nog steeds bijgehouden. |
| `starterSpells` | `[]` | Spreuken die elk nieuw personage al kent, zoals `["Lumos"]`. |

## Commando's

| Commando | Wie |
| --- | --- |
| `/spells` | Iedereen: de spreuken die je kent. |
| `/teachspell <id> <spell>` | `school.teach` |
| `/forgetspell <id> <spell>` | `school.teach` |

## Voor ontwikkelaars

```ts
const spells = getSpells();

spells?.list(player);               // ['Lumos', 'Levioso']
spells?.has(player, 'Accio');       // false
spells?.grant(player, 'Accio');     // true (false if they already knew it)
spells?.grant(player, 'Accio', { lesson: false });  // skip the game's lesson
spells?.revoke(player, 'Accio');
```

Het vuurt `player:spellLearned` en `player:spellForgotten` af:

```ts
sb.on('player:spellLearned', (player, spell) => {
  if (spell === 'Expelliarmus') player.notify('The duelling club would like a word.');
});
```

Meer op de [API-pagina over spreuken](/api/spells).

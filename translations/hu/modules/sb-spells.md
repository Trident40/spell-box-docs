---
source: b097bbcf10
---

# sb-spells

<div class="api-meta"><span class="tag server">Szerver</span><span class="tag client">Kliens</span></div>

Nyilvántartja, melyik karakter milyen varázslatokat ismer. A diákok a [`sb-school`](/modules/sb-school#learning-spells) óráin tanulják a varázslatokat: az elméletet az órán, aztán a gyakorlást a játék saját pálcamozdulat-rajzoló leckéjével. Ha sikerül a gyakorlás, a varázslat az övék. A bármilyen más módon megkapott varázslatok (`/teachspell`, a saját kódod) a tanuláskor lejátsszák a játék leckéjét, azoknál a varázslatoknál, amelyekhez az ArcaneMP-ben van ilyen.

Bármi más is taníthat varázslatokat: egy könyv, egy küldetés, egy gyanús magántanár Roxmortsban.

```ts
import { getSpells } from '@spellbox/sdk';

getSpells()?.grant(player, 'Accio');
```

## Varázslatzár

Alapból a karakterek csak azt tudják használni, amit ténylegesen megtanultak. Az `sb-spells` ehhez a játék saját varázslatzárait használja, így egy varázslat, amit nem ismersz, egyszerűen nincs ott, ugyanúgy, mint az egyjátékos játék elején.

Ha visszavonsz egy varázslatot, újra zárolva lesz, és lekerül a karakter varázslatkészleteiről.

Ettől *számít* igazán az iskola. Egy elsőéves tényleg nem tudja elvarázsolni a Stupefyt, amíg valaki meg nem tanítja neki.

## Varázslatnevek

A varázslatok úgy vannak elnevezve, ahogy a játék nevezi őket: `Lumos`, `Accio`, `Levioso`, `WingardiumLeviosa`, `Reparo`, `Protego`, `Stupefy`, `Expelliarmus`, `PetrificusTotalus`, `Incendio`, `Evanesco` és így tovább. Ugyanezeket a neveket használd a `subjects.json`-ban, a `starterSpells`-ben és a kódban.

## Config

`config/spells.json`:

| Beállítás | Alapérték | Mit csinál |
| --- | --- | --- |
| `lockSpells` | `true` | Kapcsold ki, és mindenki mindent elvarázsolhat. A varázslatok nyilvántartása ekkor is megmarad. |
| `starterSpells` | `[]` | Varázslatok, amelyeket minden új karakter már ismer, például `["Lumos"]`. |

## Parancsok

| Parancs | Ki |
| --- | --- |
| `/spells` | Bárki: az általad ismert varázslatok. |
| `/teachspell <id> <spell>` | `school.teach` |
| `/forgetspell <id> <spell>` | `school.teach` |

## Fejlesztőknek

```ts
const spells = getSpells();

spells?.list(player);               // ['Lumos', 'Levioso']
spells?.has(player, 'Accio');       // false
spells?.grant(player, 'Accio');     // true (false if they already knew it)
spells?.grant(player, 'Accio', { lesson: false });  // skip the game's lesson
spells?.revoke(player, 'Accio');
```

Kiváltja a `player:spellLearned` és a `player:spellForgotten` eseményt:

```ts
sb.on('player:spellLearned', (player, spell) => {
  if (spell === 'Expelliarmus') player.notify('The duelling club would like a word.');
});
```

Bővebben a [varázslatok API oldalán](/api/spells).

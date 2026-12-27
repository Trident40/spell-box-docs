---
source: b723fe07b2
---

# sb-spells

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Merkt sich, welche Zauber jeder Charakter kennt. Schüler lernen Zauber in [`sb-school`](/modules/sb-school#learning-spells): die Theorie im Unterricht, danach die Übung mit der Zauberstab-Lektion des Spiels selbst. Wer die Übung besteht, hat den Zauber. Zauber, die auf anderem Weg vergeben werden (`/teachspell`, dein eigener Code), spielen beim Lernen die Lektion des Spiels ab, sofern ArcaneMP für den Zauber eine hat.

Zauber beibringen kann auch alles andere: ein Buch, eine Quest, ein zwielichtiger Nachhilfelehrer in Hogsmeade.

```ts
import { getSpells } from '@spellbox/sdk';

getSpells()?.grant(player, 'Accio');
```

## Zaubersperren

Standardmäßig können Charaktere nur zaubern, was sie wirklich gelernt haben. `sb-spells` nutzt dafür die Zaubersperren des Spiels selbst, ein Zauber, den du nicht kennst, ist also einfach nicht da, genau wie am Anfang des Einzelspielers.

Entziehst du einen Zauber, wird er wieder gesperrt und aus den Zaubersets entfernt. Der Spieler sieht „Accio ist dir entfallen.“ Beim Charakterwechsel werden Zauber gesperrt, die nur der vorige Charakter kannte. Lädt das Spiel noch, greifen die Sperren, sobald es bereit ist.

Beim Erlernen läuft die Lektion des Spiels. Drei Zauber aus einem Buch kommen nacheinander dran. Während einer Zwischensequenz oder bei offenem Menü wartet die Lektion bis danach.

Genau das macht die Schule *wichtig*. Ein Erstklässler kann Stupor wirklich nicht zaubern, bis es ihm jemand beibringt.

## Zaubernamen

Zauber heißen so, wie das Spiel sie nennt: `Lumos`, `Accio`, `Levioso`, `WingardiumLeviosa`, `Reparo`, `Protego`, `Stupefy`, `Expelliarmus`, `PetrificusTotalus`, `Incendio`, `Evanesco` und so weiter. Nimm dieselben Namen in `subjects.json`, in `starterSpells` und im Code.

Bei Teambefehlen spielt die Großschreibung keine Rolle. `/teachspell 3 accio` lehrt dasselbe Accio wie Zauberkunst, niemand lernt es doppelt.

## Config

`config/spells.json`:

| Einstellung | Standard | Was sie macht |
| --- | --- | --- |
| `lockSpells` | `true` | Schalt es aus, damit jeder alles zaubern kann. Zauber werden trotzdem weiter verfolgt. |
| `starterSpells` | `[]` | Zauber, die jeder neue Charakter schon kennt, zum Beispiel `["Lumos"]`. |

## Befehle

| Befehl | Wer |
| --- | --- |
| `/spells` | Jeder: die Zauber, die du kennst. |
| `/teachspell <id> <spell>` | `school.teach` |
| `/forgetspell <id> <spell>` | `school.teach` |

## Für Entwickler

```ts
const spells = getSpells();

spells?.list(player);               // ['Lumos', 'Levioso']
spells?.has(player, 'Accio');       // false
spells?.grant(player, 'Accio');     // true (false if they already knew it)
spells?.grant(player, 'Accio', { lesson: false });  // skip the game's lesson
spells?.revoke(player, 'Accio');
```

Es feuert `player:spellLearned` und `player:spellForgotten`:

```ts
sb.on('player:spellLearned', (player, spell) => {
  if (spell === 'Expelliarmus') player.notify('The duelling club would like a word.');
});
```

Mehr auf der [Seite zur Zauber-API](/api/spells).

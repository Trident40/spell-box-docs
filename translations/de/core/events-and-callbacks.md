---
source: 230a000723
---

# Events, Callbacks & Pushes

Es gibt in Spell-Box vier Wege, wie Code mit anderem Code redet. Jeder hat genau eine Aufgabe, die Wahl ist also leicht.

| Ich will... | Nimm | Richtung |
| --- | --- | --- |
| Wissen, wann etwas passiert ist | Ein **Event** | Server ↔ Server, über Ressourcen hinweg |
| Vom Client aus den Server etwas fragen | Einen **Callback** | Client → Server → Client |
| Dem Client eines Spielers etwas sagen | Einen **Push** | Server → Client |
| Spieler oder Team etwas eintippen lassen | Einen **Befehl** | Chat oder Konsole → Server |

## Events

Über den gemeinsamen Event-Bus erfahren Ressourcen voneinander, ohne einander zu kennen. Der Kern feuert Events, wenn mit Konten und Charakteren etwas passiert, die Module feuern ihre eigenen, und du kannst beides.

```ts
sb.on('player:loaded', (player) => {
  player.notify(`Good to see you, ${player.data.charinfo.firstName}.`);
});

sb.on('player:moneyChanged', (player, account, balance, delta, reason) => { /* ... */ });
sb.on('player:graduated', (player) => { /* sb-school */ });
sb.on('school:houseCupWon', (winners, standings) => { /* sb-school */ });
```

`sb.on` gibt dir eine Funktion zurück, die das Zuhören beendet:

```ts
const stop = sb.on('player:loaded', handler);
stop();
```

Ein Listener, der einen Fehler wirft, wird geloggt und stört keinen anderen. Dein Editor vervollständigt die Namen und kennt die Typen der Argumente. Die vollständige Liste steht in der [Event-Referenz](/reference/events).

### Eigene feuern

So können andere auf *deiner* Ressource aufbauen. Feuer Events auf demselben Bus und setz den Namen deiner Ressource davor:

```ts
sb.emit('honeydukes:sold', player, 'sugar_quill', price);

// ...and in someone else's resource
sb.on('honeydukes:sold', (player, item, price) => { /* a loyalty card, maybe */ });
```

## Callbacks

Wenn dein Client-Skript oder deine Webseite etwas vom Server braucht, fragt sie per Callback und wartet mit `await` auf die Antwort.

Auf dem Server:

```ts
sb.callbacks.register('honeydukes:stock', (player) => {
  return getStock();
});
```

Auf dem Client:

```ts
import { getSpellBoxClient } from '@spellbox/sdk';

const stock = await getSpellBoxClient().callbacks.trigger('honeydukes:stock');
```

### Sie sind schon abgesichert

Clients können schicken, was sie wollen, und so schnell sie wollen. Deshalb ist jeder Callback:

- **Ratenbegrenzt** pro Spieler und pro Callback. Fünf pro Sekunde, wenn du nichts anderes sagst.
- **Nur für einen Charakter im Spiel beantwortet.** Dein Handler bekommt immer einen echten `player`.
- **Geprüft**, wenn du ihm eine `validate`-Funktion gibst. Mach das. Sie läuft vor deinem Handler, und was sie zurückgibt, bekommt dein Handler.

```ts
sb.callbacks.register('honeydukes:buy', (player, item) => buy(player, item), {
  perSecond: 2,
  validate: (input) => {
    if (typeof input !== 'string' || input.length > 40) throw new Error('bad item');
    return input;
  },
});
```

Wirft ein Handler einen Fehler, bekommt der Client nur ein schlichtes „etwas ist schiefgelaufen“, und die Details bleiben in deinem Server-Log, wo Spieler sie nicht lesen können.

::: danger Trau nie dem, was ankommt
Die Eingabe eines Callbacks ist das, was der Client gerade schicken wollte. Schick, *was er will* (`'sugar_quill'`), und rechne auf dem Server aus, *was es kostet*. Nimm nie einen Preis, einen Betrag oder die ID eines anderen Spielers als gegeben hin.
:::

### Bevor ein Charakter gewählt ist

Bildschirme, die es gibt, bevor ein Charakter im Spiel ist (zum Beispiel eine eigene Charakterauswahl), nutzen `registerPreLogin`. Der Handler bekommt dann `source` statt eines Spielers:

```ts
sb.callbacks.registerPreLogin('mychars:list', (source) => sb.characters.list(source));
```

## Pushes

Die andere Richtung. So schickst du etwas an den Client eines Spielers:

```ts
// server
player.push('honeydukes:restocked', { item: 'sugar_quill' });

// client
getSpellBoxClient().on('honeydukes:restocked', ({ item }) => { /* ... */ });
```

Für einen Spieler, der noch keinen Charakter gewählt hat, gibt es `sb.push(source, event, payload)`.

Die Startreihenfolge auf dem Client ist egal: Kommt ein Push an, bevor jemand zuhört, wird der neueste für dieses Event aufgehoben und übergeben, sobald sich jemand anmeldet.

Die Daten des eigenen Charakters brauchen keinen Push. Die werden automatisch synchronisiert:

```ts
const client = getSpellBoxClient();
client.getPlayerData();                    // the latest copy, or undefined before one is picked
client.onPlayerData((data) => redraw(data)); // every time it changes
```

## Befehle

Chat-Befehle für Spieler und Team:

```ts
sb.commands.register('owl', { help: '/owl <message>', graduatesOnly: true }, (player, args, source) => {
  player!.notify(`Your owl flies off with: ${args.join(' ')}`);
});
```

| Option | Macht |
| --- | --- |
| `help` | Die Zeile, die in `/help` angezeigt wird. |
| `permission` | Nur Konten mit dieser Berechtigung können ihn ausführen. |
| `studentsOnly` / `graduatesOnly` | Prüft die Lebensphase des Charakters für dich. |
| `preLogin` | Funktioniert, bevor ein Charakter gewählt ist. `player` ist dann `undefined`. |

Spell-Box macht die Prüfungen und schickt die „Das darfst du nicht“-Nachricht, bevor dein Handler läuft. `/help` listet jeden Befehl, den ein Spieler benutzen darf, aus jeder Ressource.

Und für die Serverkonsole:

```ts
sb.console.register('honeydukes', (args) => {
  if (args[0] === 'restock') restock();
});
```

## Den Spieler etwas fragen

Noch eins, weil es der schönste Teil der API ist. Vom Server aus kannst du ein Menü, ein Textfeld oder einen Fortschrittsbalken auf dem Bildschirm eines Spielers öffnen und einfach mit `await` auf die Antwort warten:

```ts
const choice = await player.ui.menu('The Leaky Cauldron', [
  { label: 'A room for the night', description: '1 Galleon', value: 'room' },
  { label: 'Butterbeer', description: '2 Sickles', value: 'butterbeer' },
]);

const name = await player.ui.input('Name your owl', 'Name');
const finished = await player.ui.progress('Brewing...', 5000);
```

Was zurückkommt, ist vertrauenswürdig:

- Ein Menü gibt dir immer nur einen `value`, den du angeboten hast, oder `null`, wenn es geschlossen wurde.
- Antworten zählen nur vom Spieler, den du gefragt hast.
- Trennt er die Verbindung, wird alles zu `null` oder `false`.

[`sb-ui`](/modules/sb-ui) zeichnet das alles. Auf einem Server ohne sb-ui läuft ein Menü nach zwei Minuten mit `null` ab, also behandle immer den Fall „keine Antwort“.

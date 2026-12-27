---
source: b0177ca0e1
---

# Geld

Hier gibt es Galleonen, Sickel und Knuts. Keine Dollar, keine Nachkommastellen.

## Die Münzen

| Münze | Wert |
| --- | --- |
| 1 Galleone | 17 Sickel (493 Knuts) |
| 1 Sickel | 29 Knuts |
| 1 Knut | die kleinste Münze, die es gibt |

Intern ist **jeder Betrag eine ganze Zahl von Knuts**. Das ist der Trick, durch den nie etwas gerundet wird: Einen halben Knut gibt es nicht, also können 5 Galleonen, auf drei Leute aufgeteilt, nicht heimlich eine Münze verlieren.

Diese Rechnerei machst du nie selbst. Das SDK hat Helfer dafür:

```ts
import { coins, formatCoins, parseCoins, splitCoins } from '@spellbox/sdk';

const price = coins(2, 8);        // 2 Galleons, 8 Sickles -> 1218 Knuts
formatCoins(price);               // "2 Galleons, 8 Sickles"
formatCoins(price, 'short');      // "2G 8S"
parseCoins('5g 3s');              // 2552
splitCoins(2500);                 // { galleons: 5, sickles: 1, knuts: 6 }
```

Alle stehen auf der [Seite zu den Geld-Helfern](/api/money).

## Geldbeutel und Verlies

Jeder Charakter hat zwei Konten:

- **`purse`** sind die Münzen, die er bei sich trägt.
- **`gringotts`** ist sein Verlies bei der Bank.

```ts
player.money.get('purse');                                   // balance in Knuts
player.money.add('gringotts', coins(50), 'Ministry bonus');  // true
player.money.remove('purse', coins(0, 3), 'Honeydukes: sweets'); // false if they can't afford it
player.money.set('purse', coins(20), 'staff reset');
```

`remove` lässt einen Kontostand nie unter null fallen. Es gibt `false` zurück und nimmt nichts, das übliche Muster ist also einfach:

```ts
if (!player.money.remove('purse', price, 'Honeydukes: sugar quill')) {
  return player.notify(`That's ${formatCoins(price)}. Your purse is a little light.`, 'error');
}
player.items.add('sugar_quill', 1);
```

### Schüler haben noch kein Verlies

Das Gringotts-Verlies eines Charakters öffnet sich, wenn er Hogwarts verlässt. Bis dahin landet alles, was du für einen Schüler auf `gringotts` einzahlst, stattdessen in seinem Geldbeutel. Die Lebensphase musst du nicht selbst prüfen, das passiert einfach.

### Mehr Konten

`purse` und `gringotts` sind die Standardkonten. Trag deine eigenen in `core.json` ein, und sie funktionieren sofort überall:

```json
"economy": { "accounts": ["purse", "gringotts", "house_cup_winnings"] }
```

## Sag immer, warum

Das letzte Argument jedes Geld-Aufrufs ist ein Grund, und der ist nicht optional.

Jede Münze, die sich bewegt, landet im Geldprotokoll (der Tabelle `sb_money_log`): wer, welches Konto, wie viel, der Kontostand danach, wann und dein Grund. Wenn ein Serverbetreiber um zwei Uhr nachts einem Dupe hinterherjagt, entscheidet dieser Grund darüber, ob er ihn in einer Minute findet oder gar nicht.

Schreib Gründe, die ein Mensch später lesen kann: `'Honeydukes: sugar quill'`, nicht `'purchase'`.

```ts
const recent = await sb.money.history(player.citizenId, 10);
// [{ account: 'purse', delta: -87, balance: 9773, reason: 'Honeydukes: sugar quill', at: '...' }, ...]
```

## Jemanden bezahlen, der offline ist

Miete, ein Ladenverkauf, während der Besitzer schläft, eine Lieferung per Eulenpost. `addOffline` funktioniert, egal ob der Charakter im Spiel ist oder nicht:

```ts
await sb.money.addOffline(citizenId, 'gringotts', coins(5), 'rent: flat above the Leaky Cauldron');
```

Ein negativer Betrag nimmt stattdessen Geld weg. Es gibt `false` zurück, wenn es nicht geht (kein solcher Charakter, kein solches Konto oder nicht genug drauf).

Wird der Charakter nach dem Abmelden gerade gespeichert, wartet `addOffline` vor dem Schreiben auf den Abschluss. So geht die Zahlung nicht verloren. Das dauert meist nur wenige Millisekunden.

Für eine richtige Überweisung von Verlies zu Verlies, mit der Gebühr der Kobolde und einer Notiz auf beiden Kontoauszügen, nimm stattdessen [`sb-gringotts`](/modules/sb-gringotts).

## Auf Geld reagieren

```ts
sb.on('player:moneyChanged', (player, account, balance, delta, reason) => {
  if (account === 'gringotts' && balance > coins(10_000)) {
    // somebody's doing well for themselves
  }
});
```

## Geld in Config-Dateien

Überall, wo eine Config-Datei einen Betrag erwartet, kannst du ihn auf zwei Arten schreiben:

| Du schreibst | Das bedeutet |
| --- | --- |
| `25` | 25 Galleonen |
| `"25g"` | 25 Galleonen |
| `"5s"` | 5 Sickel |
| `"2g 8s 14k"` | 2 Galleonen, 8 Sickel, 14 Knuts |

Team-Befehle lesen Beträge genauso: `/givemoney 3 purse 5g 3s`.

## Woher das Geld ab Werk kommt

| Quelle | Wer | Standard |
| --- | --- | --- |
| Startgeld | Neue Charaktere | 20 Galleonen im Geldbeutel |
| Taschengeld | Schüler | 5 Sickel alle 15 Minuten |
| Lohn | Absolventen mit bezahltem Job | Je nach Rang, alle 15 Minuten ins Verlies |

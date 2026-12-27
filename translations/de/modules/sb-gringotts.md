---
source: 8359cc29a9
---

# sb-gringotts

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Die Bank. Sobald du Hogwarts verlassen hast, hast du ein Verlies, und so benutzt du es.

Tipp `/gringotts` für den Schalter oder nutz direkt die Befehle.

Geld, das du schickst, landet sofort im Verlies des anderen, auch wenn er offline ist, und er bekommt eine Eule darüber, wenn er da ist. Die Kobolde nehmen bei Überweisungen einen kleinen Anteil, weil sie das natürlich tun.

Für den Schalter im Spell-Box-Stil muss [sb-ui](/modules/sb-ui) laufen. Starte das Modul also nach sb-ui.

## Der Schalter

`/gringotts` zeigt Verlies und Geldbeutel nebeneinander auf einer eigenen Seite. Löhne, Verkäufe und Überweisungen von Freunden erscheinen sofort. Es gibt drei Tabs.

- **Schalter**. Zahl Geld ein oder heb es ab. Neben Schnellbeträgen (1G, 10G, 50G, 100G, Alles) siehst du unter dem Feld vor dem Bestätigen deine Eingabe in Worten („5 Galleonen, 3 Sickel“).
- **Überweisung**. Gib die Verliesnummer (Bürger-ID), den Betrag und ggf. eine Notiz ein. Prüfe auf dem Beleg Empfänger, Koboldgebühr und Restguthaben. Erst mit deinem Siegel fließt Geld. Letzte Empfänger erreichst du mit einem Klick.
- **Kontoauszug**. Die letzten Buchungen im Verlies mit Datum und jeweiligem Saldo.

`/gringotts send` (oder `transfer`) und `/gringotts statement` öffnen direkt den entsprechenden Tab.

## Wie Überweisungen funktionieren

Du schickst an eine **Citizen-ID**, die feste ID eines Charakters. Seine eigene findet man mit `/me`.

```
/transfer AB12CD34 25g
```

- Die Gebühr zahlt der Absender, zusätzlich zum Betrag.
- Beide Seiten bekommen eine Zeile auf ihrem Kontoauszug.
- Gibt es den anderen Charakter nicht, oder ist er noch Schüler ohne Verlies, verlässt nichts deins.
- Überweisungen erfolgen vollständig oder gar nicht. Kann das Zielverlies das Geld nicht annehmen, erhältst du alles samt Gebühr zurück.
- Eine versehentliche zweite Überweisung per Doppelklick wird abgelehnt, solange die erste noch verarbeitet wird.
- Eine Notiz hinter dem Betrag erscheint auf beiden Auszügen, etwa `/transfer AB12CD34 10g rent for May`.

## Config

`config/gringotts.json`:

| Einstellung | Standard | Was sie macht |
| --- | --- | --- |
| `transferFee` | `0.01` | Der Anteil der Kobolde an Überweisungen. `0.01` sind 1 %, und es ist immer mindestens ein Knut. `0` für kostenlose Überweisungen. |
| `maxTransfer` | `0` | Wie viel höchstens auf einmal geschickt werden kann, zum Beispiel `"5000g"`. `0` heißt kein Limit. |

## Befehle

Nur für Absolventen. Schüler haben noch kein Verlies.

| Befehl | Macht |
| --- | --- |
| `/gringotts [send\|statement]` | Öffnet den Schalter, optional direkt auf einem bestimmten Tab. |
| `/deposit <amount>` | Vom Geldbeutel ins Verlies, zum Beispiel `/deposit 5g 3s`. |
| `/withdraw <amount>` | Vom Verlies in den Geldbeutel. |
| `/transfer <citizen id> <amount> [note]` | Überweist Geld in ein anderes Verlies, auf Wunsch mit Notiz. |
| `/statement` | Deine letzten Verlies-Buchungen. |

## Für Entwickler

```ts
import { coins, getGringotts } from '@spellbox/sdk';

const bank = getGringotts();

bank?.deposit(player, coins(5));
bank?.withdraw(player, coins(2, 8));
await bank?.transfer(player, 'AB12CD34', coins(25), 'rent for the flat above the Leaky Cauldron');
bank?.fee(coins(100));   // what the goblins would take on 100 Galleons
```

Alle geben `{ ok: true, message }` oder `{ ok: false, reason }` zurück, beides direkt anzeigbar. Nur ganze Knuts werden akzeptiert.

Der Export bietet außerdem `quote(player, to, amount)` für Empfänger und Kosten ohne Buchung, `statement(player, limit)` für Buchungen ab der neuesten und `open(player, tab)` zum Öffnen des Schalters. Siehe [API-Seite](/api/gringotts#quote).

Um jemanden zu bezahlen, der vielleicht offline ist, *ohne* dass es eine Überweisung von Verlies zu Verlies ist (Lohn, ein Ladenverkauf, eine Geldstrafe), nimm stattdessen [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline) aus dem Kern. Mehr auf der [Seite zur Gringotts-API](/api/gringotts).

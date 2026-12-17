---
source: 147fec7e56
---

# sb-gringotts

<div class="api-meta"><span class="tag server">Server</span></div>

Die Bank. Sobald du Hogwarts verlassen hast, hast du ein Verlies, und so benutzt du es.

Tipp `/gringotts` für den Schalter (ein Menü: einzahlen, abheben, Geld senden, Kontoauszug), oder nutz die Befehle direkt.

Geld, das du schickst, landet sofort im Verlies des anderen, auch wenn er offline ist, und er bekommt eine Eule darüber, wenn er da ist. Die Kobolde nehmen bei Überweisungen einen kleinen Anteil, weil sie das natürlich tun.

## Wie Überweisungen funktionieren

Du schickst an eine **Citizen-ID**, die feste ID eines Charakters. Seine eigene findet man mit `/me`.

```
/transfer AB12CD34 25g
```

- Die Gebühr zahlt der Absender, zusätzlich zum Betrag.
- Beide Seiten bekommen eine Zeile auf ihrem Kontoauszug.
- Gibt es den anderen Charakter nicht, oder ist er noch Schüler ohne Verlies, verlässt nichts deins.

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
| `/gringotts` | Das Schaltermenü. |
| `/deposit <amount>` | Vom Geldbeutel ins Verlies, zum Beispiel `/deposit 5g 3s`. |
| `/withdraw <amount>` | Vom Verlies in den Geldbeutel. |
| `/transfer <citizen id> <amount>` | Geld ins Verlies von jemandem schicken. |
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

Jede gibt `{ ok: true, message }` oder `{ ok: false, reason }` zurück, beide fertig, um sie dem Spieler zu zeigen.

Um jemanden zu bezahlen, der vielleicht offline ist, *ohne* dass es eine Überweisung von Verlies zu Verlies ist (Lohn, ein Ladenverkauf, eine Geldstrafe), nimm stattdessen [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline) aus dem Kern. Mehr auf der [Seite zur Gringotts-API](/api/gringotts).

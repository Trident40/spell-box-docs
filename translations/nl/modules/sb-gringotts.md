---
source: 147fec7e56
---

# sb-gringotts

<div class="api-meta"><span class="tag server">Server</span></div>

De bank. Zodra je Zweinstein verlaten hebt, heb je een kluis, en zo gebruik je hem.

Typ `/gringotts` voor het loket (een menu: storten, opnemen, geld sturen, afschrift), of gebruik de commando's rechtstreeks.

Geld dat je stuurt, komt meteen in de kluis van de ander terecht, ook als hij offline is, en hij krijgt er een uil over als hij in de buurt is. De kobolden nemen een klein deel van overboekingen, want natuurlijk doen ze dat.

## Hoe overboekingen werken

Je stuurt naar een **citizen-id**, het vaste id van een personage. Spelers vinden het hunne met `/me`.

```
/transfer AB12CD34 25g
```

- De kosten worden bij de verzender afgeschreven, bovenop het bedrag.
- Beide kanten krijgen een regel op hun afschrift.
- Bestaat het andere personage niet, of is het nog een leerling zonder kluis, dan gaat er niets uit de jouwe.

## Config

`config/gringotts.json`:

| Instelling | Standaard | Wat het doet |
| --- | --- | --- |
| `transferFee` | `0.01` | Het deel dat de kobolden van overboekingen nemen. `0.01` is 1%, en het is altijd minstens één Knoet. `0` voor gratis overboekingen. |
| `maxTransfer` | `0` | Het meeste dat in één keer verstuurd kan worden, zoals `"5000g"`. `0` betekent geen limiet. |

## Commando's

Alleen voor afgestudeerden. Leerlingen hebben nog geen kluis.

| Commando | Doet |
| --- | --- |
| `/gringotts` | Het loketmenu. |
| `/deposit <amount>` | Van beurs naar kluis, zoals `/deposit 5g 3s`. |
| `/withdraw <amount>` | Van kluis naar beurs. |
| `/transfer <citizen id> <amount>` | Stuur geld naar iemands kluis. |
| `/statement` | Je laatste paar kluistransacties. |

## Voor ontwikkelaars

```ts
import { coins, getGringotts } from '@spellbox/sdk';

const bank = getGringotts();

bank?.deposit(player, coins(5));
bank?.withdraw(player, coins(2, 8));
await bank?.transfer(player, 'AB12CD34', coins(25), 'rent for the flat above the Leaky Cauldron');
bank?.fee(coins(100));   // what the goblins would take on 100 Galleons
```

Elke methode geeft `{ ok: true, message }` of `{ ok: false, reason }` terug, allebei klaar om aan de speler te laten zien.

Wil je iemand betalen die misschien offline is, *zonder* dat het een overboeking van kluis naar kluis is (loon, een verkoop in een winkel, een boete), gebruik dan liever [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline) uit de kern. Meer op de [API-pagina over Goudgrijp](/api/gringotts).

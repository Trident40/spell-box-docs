---
source: 8359cc29a9
---

# sb-gringotts

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

De bank. Zodra je Zweinstein verlaten hebt, heb je een kluis, en zo gebruik je hem.

Typ `/gringotts` voor de balie of gebruik de opdrachten rechtstreeks.

Geld dat je stuurt, komt meteen in de kluis van de ander terecht, ook als hij offline is, en hij krijgt er een uil over als hij in de buurt is. De kobolden nemen een klein deel van overboekingen, want natuurlijk doen ze dat.

Start deze module na [sb-ui](/modules/sb-ui). De balie gebruikt een pagina in de stijl van Spell-Box en heeft sb-ui nodig.

## De balie

Met `/gringotts` zie je je kluis en beurs naast elkaar. Loon, winkelverkopen en overschrijvingen van vrienden verschijnen meteen zolang de pagina openstaat. Er zijn drie tabbladen.

- **Loket** om geld te storten of op te nemen. Kies snel 1G, 10G, 50G, 100G of Alles. Onder het veld lees je vóór bevestiging je invoer terug, bijvoorbeeld ‘5 Galjoenen, 3 Sikkels’.
- **Overboeking** vraagt het kluisnummer (burger-ID), het bedrag en eventueel een bericht. Controleer op het overschrijvingsbewijs de ontvanger, de kosten van de kobolden en je resterende saldo. Pas als je het verzegelt gaat het geld weg. Recente ontvangers kies je met één klik.
- **Afschrift** toont de laatste kluisboekingen met datum en saldo na elke boeking.

Met `/gringotts send` (of `transfer`) en `/gringotts statement` open je meteen het bijbehorende tabblad.

## Hoe overboekingen werken

Je stuurt naar een **citizen-id**, het vaste id van een personage. Spelers vinden het hunne met `/me`.

```
/transfer AB12CD34 25g
```

- De kosten worden bij de verzender afgeschreven, bovenop het bedrag.
- Beide kanten krijgen een regel op hun afschrift.
- Bestaat het andere personage niet, of is het nog een leerling zonder kluis, dan gaat er niets uit de jouwe.
- Een overschrijving gaat helemaal door of helemaal niet. Als de andere kluis het geld weigert, krijg je alles terug, ook de kosten.
- Een dubbele klik leidt niet tot een tweede identieke overschrijving zolang de eerste nog verwerkt wordt.
- Een bericht na het bedrag verschijnt op beide afschriften, bijvoorbeeld `/transfer AB12CD34 10g rent for May`.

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
| `/gringotts [send\|statement]` | De balie, eventueel op een bepaald tabblad. |
| `/deposit <amount>` | Van beurs naar kluis, zoals `/deposit 5g 3s`. |
| `/withdraw <amount>` | Van kluis naar beurs. |
| `/transfer <citizen id> <amount> [note]` | Stuur geld naar iemands kluis, eventueel met een bericht. |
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

Elke aanroep geeft `{ ok: true, message }` of `{ ok: false, reason }` terug, direct toonbaar aan de speler. Alleen hele Knoeten zijn toegestaan.

De export bevat ook `quote(player, to, amount)` (ontvanger en kosten zonder af te rekenen), `statement(player, limit)` (nieuwste kluisboekingen eerst) en `open(player, tab)` (opent de balie). Zie [de API](/api/gringotts#quote).

Wil je iemand betalen die misschien offline is, *zonder* dat het een overboeking van kluis naar kluis is (loon, een verkoop in een winkel, een boete), gebruik dan liever [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline) uit de kern. Meer op de [API-pagina over Goudgrijp](/api/gringotts).

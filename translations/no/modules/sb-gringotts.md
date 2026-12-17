---
source: 147fec7e56
---

# sb-gringotts

<div class="api-meta"><span class="tag server">Server</span></div>

Banken. Når du har gått ut av Galtvort, har du et hvelv, og det er slik du bruker det.

Skriv `/gringotts` for skranken (en meny: sett inn, ta ut, send penger, kontoutskrift), eller bruk kommandoene direkte.

Penger du sender havner i hvelvet til den andre personen med en gang, selv om de ikke er pålogget, og de får en ugle om det hvis de er i nærheten. Nissene tar en liten bit av overføringer, for selvfølgelig gjør de det.

## Slik virker overføringer

Du sender til en **borger-ID**, den faste ID-en til en karakter. Folk finner sin med `/me`.

```
/transfer AB12CD34 25g
```

- Gebyret tas fra avsenderen, i tillegg til beløpet.
- Begge sider får en linje på kontoutskriften sin.
- Hvis den andre karakteren ikke finnes, eller fortsatt er elev uten hvelv, forlater ingenting ditt.

## Config

`config/gringotts.json`:

| Innstilling | Standard | Hva den gjør |
| --- | --- | --- |
| `transferFee` | `0.01` | Nissenes andel av overføringer. `0.01` er 1 %, og det er alltid minst én knut. `0` for gratis overføringer. |
| `maxTransfer` | `0` | Det meste som kan sendes på én gang, som `"5000g"`. `0` betyr ingen grense. |

## Kommandoer

Bare for uteksaminerte. Elever har ikke hvelv ennå.

| Kommando | Gjør |
| --- | --- |
| `/gringotts` | Skrankemenyen. |
| `/deposit <amount>` | Fra pung til hvelv, som `/deposit 5g 3s`. |
| `/withdraw <amount>` | Fra hvelv til pung. |
| `/transfer <citizen id> <amount>` | Send penger til hvelvet til noen. |
| `/statement` | De siste transaksjonene i hvelvet ditt. |

## For utviklere

```ts
import { coins, getGringotts } from '@spellbox/sdk';

const bank = getGringotts();

bank?.deposit(player, coins(5));
bank?.withdraw(player, coins(2, 8));
await bank?.transfer(player, 'AB12CD34', coins(25), 'rent for the flat above the Leaky Cauldron');
bank?.fee(coins(100));   // what the goblins would take on 100 Galleons
```

Hver av dem returnerer `{ ok: true, message }` eller `{ ok: false, reason }`, begge klare til å vises for spilleren.

For å betale noen som kanskje ikke er pålogget *uten* at det er en overføring fra hvelv til hvelv (lønn, et butikksalg, en bot), bruk heller kjernens [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline). Mer på [siden om Flirgots-API-et](/api/gringotts).

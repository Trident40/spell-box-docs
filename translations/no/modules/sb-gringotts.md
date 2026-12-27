---
source: 8359cc29a9
---

# sb-gringotts

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Klient</span></div>

Banken. Når du har gått ut av Galtvort, har du et hvelv, og det er slik du bruker det.

Skriv `/gringotts` for å åpne skranken, eller bruk kommandoene direkte.

Penger du sender havner i hvelvet til den andre personen med en gang, selv om de ikke er pålogget, og de får en ugle om det hvis de er i nærheten. Nissene tar en liten bit av overføringer, for selvfølgelig gjør de det.

Start modulen etter [sb-ui](/modules/sb-ui), som trengs for å vise skranken i Spell-Box-stil.

## Skranken

`/gringotts` viser hvelvet og pungen side om side. Lønn, butikksalg og overføringer fra venner dukker opp med en gang mens siden er åpen. Du har tre faner.

- **Skranke** lar deg sette inn og ta ut med hurtigvalg (1G, 10G, 50G, 100G, Alt). Under feltet ser du beløpet du skrev inn («5 galleoner, 3 sigder») før du bekrefter.
- **Overføring** ber om hvelvnummer (innbygger-ID), beløp og en valgfri merknad. Sjekk mottakeren, gebyret til nissene og restsaldoen i hvelvet på overføringsblanketten. Pengene flyttes først når du setter på seglet. De siste mottakerne er ett klikk unna.
- **Kontoutskrift** viser de siste bevegelsene i hvelvet med dato og saldo etter hver.

`/gringotts send` (eller `transfer`) og `/gringotts statement` åpner den aktuelle fanen direkte.

## Slik virker overføringer

Du sender til en **borger-ID**, den faste ID-en til en karakter. Folk finner sin med `/me`.

```
/transfer AB12CD34 25g
```

- Gebyret tas fra avsenderen, i tillegg til beløpet.
- Begge sider får en linje på kontoutskriften sin.
- Hvis den andre karakteren ikke finnes, eller fortsatt er elev uten hvelv, forlater ingenting ditt.
- En overføring går gjennom i sin helhet eller annulleres. Hvis det andre hvelvet ikke kan ta imot, får du alt tilbake, også gebyret.
- Dobbeltklikker du, avvises den andre overføringen mens den første behandles.
- En merknad etter beløpet vises på begge kontoutskriftene, for eksempel `/transfer AB12CD34 10g rent for May`.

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
| `/gringotts [send\|statement]` | Åpner skranken, eventuelt på en bestemt fane. |
| `/deposit <amount>` | Fra pung til hvelv, som `/deposit 5g 3s`. |
| `/withdraw <amount>` | Fra hvelv til pung. |
| `/transfer <citizen id> <amount> [note]` | Send penger til et hvelv med en valgfri merknad. |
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

Hvert kall returnerer `{ ok: true, message }` eller `{ ok: false, reason }`, klart til å vise spilleren. Bare hele knuter godtas.

Eksporten har også `quote(player, to, amount)` (mottaker og kostnad uten å flytte penger), `statement(player, limit)` (nyeste bevegelser først) og `open(player, tab)` (åpner skranken). Se [API-siden](/api/gringotts#quote).

For å betale noen som kanskje ikke er pålogget *uten* at det er en overføring fra hvelv til hvelv (lønn, et butikksalg, en bot), bruk heller kjernens [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline). Mer på [siden om Flirgots-API-et](/api/gringotts).

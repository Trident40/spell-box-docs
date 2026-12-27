---
source: b0177ca0e1
---

# Geld

Hier betaal je met Galjoenen, Sikkels en Knoeten. Geen dollars, geen decimalen.

## De munten

| Munt | Waarde |
| --- | --- |
| 1 Galjoen | 17 Sikkels (493 Knoeten) |
| 1 Sikkel | 29 Knoeten |
| 1 Knoet | de kleinste munt die er is |

Onder de motorkap is **elk bedrag een heel aantal Knoeten**. Dat is de truc waardoor er nooit iets wordt afgerond: een halve Knoet bestaat niet, dus als je 5 Galjoenen door drie deelt, raak je niet stilletjes een munt kwijt.

Die rekensommen hoef je nooit zelf te maken. De SDK heeft hulpfuncties:

```ts
import { coins, formatCoins, parseCoins, splitCoins } from '@spellbox/sdk';

const price = coins(2, 8);        // 2 Galleons, 8 Sickles -> 1218 Knuts
formatCoins(price);               // "2 Galleons, 8 Sickles"
formatCoins(price, 'short');      // "2G 8S"
parseCoins('5g 3s');              // 2552
splitCoins(2500);                 // { galleons: 5, sickles: 1, knuts: 6 }
```

Ze staan allemaal op de [pagina over de geldhulpfuncties](/api/money).

## Beurs en kluis

Elk personage heeft twee rekeningen:

- **`purse`** is het geld dat hij bij zich draagt, zijn beurs.
- **`gringotts`** is zijn kluis bij de bank.

```ts
player.money.get('purse');                                   // balance in Knuts
player.money.add('gringotts', coins(50), 'Ministry bonus');  // true
player.money.remove('purse', coins(0, 3), 'Honeydukes: sweets'); // false if they can't afford it
player.money.set('purse', coins(20), 'staff reset');
```

`remove` laat een saldo nooit onder nul zakken. Het geeft `false` terug en pakt niets af, dus het gebruikelijke patroon is gewoon:

```ts
if (!player.money.remove('purse', price, 'Honeydukes: sugar quill')) {
  return player.notify(`That's ${formatCoins(price)}. Your purse is a little light.`, 'error');
}
player.items.add('sugar_quill', 1);
```

### Leerlingen hebben nog geen kluis

De kluis bij Goudgrijp gaat open als een personage Zweinstein verlaat. Tot die tijd komt alles wat je voor een leerling in `gringotts` stort in zijn beurs terecht. Je hoeft de fase niet zelf te checken, het gebeurt gewoon.

### Meer rekeningen

`purse` en `gringotts` zijn de standaard. Voeg je eigen toe in `core.json` en ze werken meteen overal:

```json
"economy": { "accounts": ["purse", "gringotts", "house_cup_winnings"] }
```

## Zeg altijd waarom

Het laatste argument van elke geldaanroep is een reden, en die is niet optioneel.

Elke munt die verschuift, wordt in het geldlog geschreven (de tabel `sb_money_log`): wie, welke rekening, hoeveel, het saldo erna, wanneer, en jouw reden. Als een servereigenaar om twee uur 's nachts een dupe probeert op te sporen, is die reden het verschil tussen het binnen een minuut vinden en het helemaal niet vinden.

Schrijf redenen die een mens later kan lezen: `'Honeydukes: sugar quill'`, niet `'purchase'`.

```ts
const recent = await sb.money.history(player.citizenId, 10);
// [{ account: 'purse', delta: -87, balance: 9773, reason: 'Honeydukes: sugar quill', at: '...' }, ...]
```

## Iemand betalen die offline is

Huur, een verkoop in een winkel terwijl de eigenaar slaapt, een levering per uilenpost. `addOffline` werkt of het personage nu in het spel is of niet:

```ts
await sb.money.addOffline(citizenId, 'gringotts', coins(5), 'rent: flat above the Leaky Cauldron');
```

Een negatief bedrag haalt juist geld weg. Het geeft `false` terug als het niet kan (geen personage, geen rekening met die naam, of er staat niet genoeg op).

Wordt het personage na het uitloggen nog opgeslagen, dan wacht `addOffline` met schrijven tot dat klaar is. Zo gaat de betaling niet verloren. Dat duurt meestal enkele milliseconden.

Voor een echte overboeking van kluis naar kluis, met de kosten van de kobolden en een notitie op beide afschriften, gebruik je liever [`sb-gringotts`](/modules/sb-gringotts).

## Reageren op geld

```ts
sb.on('player:moneyChanged', (player, account, balance, delta, reason) => {
  if (account === 'gringotts' && balance > coins(10_000)) {
    // somebody's doing well for themselves
  }
});
```

## Geld in configbestanden

Overal waar een configbestand een bedrag wil, kun je het op twee manieren schrijven:

| Je schrijft | Het betekent |
| --- | --- |
| `25` | 25 Galjoenen |
| `"25g"` | 25 Galjoenen |
| `"5s"` | 5 Sikkels |
| `"2g 8s 14k"` | 2 Galjoenen, 8 Sikkels, 14 Knoeten |

Teamcommando's lezen bedragen op dezelfde manier: `/givemoney 3 purse 5g 3s`.

## Waar het geld standaard vandaan komt

| Bron | Wie | Standaard |
| --- | --- | --- |
| Startgeld | Nieuwe personages | 20 Galjoenen in de beurs |
| Zakgeld | Leerlingen | 5 Sikkels elke 15 minuten |
| Loon | Afgestudeerden met een betaalde baan | Per rang, elke 15 minuten in de kluis |

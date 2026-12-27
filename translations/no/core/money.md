---
source: b0177ca0e1
---

# Penger

Her er det galleoner, sigder og knuter. Ingen kroner, ingen desimaler.

## Myntene

| Mynt | Verdt |
| --- | --- |
| 1 galleon | 17 sigder (493 knuter) |
| 1 sigd | 29 knuter |
| 1 knut | den minste mynten som finnes |

Under panseret er **hvert beløp et helt antall knuter**. Det er trikset som gjør at ingenting noen gang rundes av: det finnes ikke en halv knut, så 5 galleoner delt på tre kan ikke stille og rolig miste en mynt.

Den regningen gjør du aldri selv. SDK-en har hjelpere:

```ts
import { coins, formatCoins, parseCoins, splitCoins } from '@spellbox/sdk';

const price = coins(2, 8);        // 2 Galleons, 8 Sickles -> 1218 Knuts
formatCoins(price);               // "2 Galleons, 8 Sickles"
formatCoins(price, 'short');      // "2G 8S"
parseCoins('5g 3s');              // 2552
splitCoins(2500);                 // { galleons: 5, sickles: 1, knuts: 6 }
```

Alle sammen er dekket på [siden om pengehjelpere](/api/money).

## Pung og hvelv

Hver karakter har to kontoer:

- **`purse`** er myntene de har på seg.
- **`gringotts`** er hvelvet deres i banken.

```ts
player.money.get('purse');                                   // balance in Knuts
player.money.add('gringotts', coins(50), 'Ministry bonus');  // true
player.money.remove('purse', coins(0, 3), 'Honeydukes: sweets'); // false if they can't afford it
player.money.set('purse', coins(20), 'staff reset');
```

`remove` lar aldri en saldo gå under null. Den returnerer `false` og tar ingenting, så det vanlige mønsteret er rett og slett:

```ts
if (!player.money.remove('purse', price, 'Honeydukes: sugar quill')) {
  return player.notify(`That's ${formatCoins(price)}. Your purse is a little light.`, 'error');
}
player.items.add('sugar_quill', 1);
```

### Elever har ikke hvelv ennå

Hvelvet i Flirgots åpner seg når karakteren forlater Galtvort. Inntil da havner alt du betaler inn på `gringotts` for en elev, i pungen i stedet. Du trenger ikke sjekke stadiet selv, det bare skjer.

### Flere kontoer

`purse` og `gringotts` er standardkontoene. Legg til dine egne i `core.json`, så virker de overalt med en gang:

```json
"economy": { "accounts": ["purse", "gringotts", "house_cup_winnings"] }
```

## Si alltid hvorfor

Det siste argumentet til hvert pengekall er en grunn, og den er ikke valgfri.

Hver mynt som flyttes blir skrevet til pengeloggen (tabellen `sb_money_log`): hvem, hvilken konto, hvor mye, saldoen etterpå, når, og grunnen din. Når en servereier jakter på en duplisering klokka to om natten, er den grunnen forskjellen på å finne det på ett minutt og ikke å finne det i det hele tatt.

Skriv grunner et menneske kan lese senere: `'Honeydukes: sugar quill'`, ikke `'purchase'`.

```ts
const recent = await sb.money.history(player.citizenId, 10);
// [{ account: 'purse', delta: -87, balance: 9773, reason: 'Honeydukes: sugar quill', at: '...' }, ...]
```

## Betale noen som ikke er pålogget

Husleie, et butikksalg mens eieren sover, en levering med ugle. `addOffline` virker enten karakteren er i spill eller ikke:

```ts
await sb.money.addOffline(citizenId, 'gringotts', coins(5), 'rent: flat above the Leaky Cauldron');
```

Et negativt beløp tar penger i stedet. Den returnerer `false` hvis det ikke går (ingen slik karakter, ingen slik konto, eller ikke nok på kontoen).

Hvis figuren nettopp har logget ut og fortsatt lagres, venter `addOffline` med å skrive til lagringen er ferdig. Dermed går ikke betalingen tapt. Det tar som regel noen millisekunder.

For en skikkelig overføring fra hvelv til hvelv med nissenes gebyr og en merknad på begge kontoutskriftene, bruk heller [`sb-gringotts`](/modules/sb-gringotts).

## Reagere på penger

```ts
sb.on('player:moneyChanged', (player, account, balance, delta, reason) => {
  if (account === 'gringotts' && balance > coins(10_000)) {
    // somebody's doing well for themselves
  }
});
```

## Penger i config-filer

Overalt der en config-fil vil ha et beløp, kan du skrive det på to måter:

| Du skriver | Det betyr |
| --- | --- |
| `25` | 25 galleoner |
| `"25g"` | 25 galleoner |
| `"5s"` | 5 sigder |
| `"2g 8s 14k"` | 2 galleoner, 8 sigder, 14 knuter |

Stabskommandoer leser beløp på samme måte: `/givemoney 3 purse 5g 3s`.

## Hvor pengene kommer fra rett ut av boksen

| Kilde | Hvem | Standard |
| --- | --- | --- |
| Startpenger | Nye karakterer | 20 galleoner i pungen |
| Lommepenger | Elever | 5 sigder hvert 15. minutt |
| Lønn | Uteksaminerte med en betalt jobb | Per jobbgrad, inn i hvelvet hvert 15. minutt |

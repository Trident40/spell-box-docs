---
source: b0177ca0e1
---

# Pénz

Itt galleonnal, sarlóval és knúttal fizetünk. Nincs dollár, nincsenek tizedesjegyek.

## Az érmék

| Érme | Értéke |
| --- | --- |
| 1 galleon | 17 sarló (493 knút) |
| 1 sarló | 29 knút |
| 1 knút | a legkisebb érme, ami létezik |

A háttérben **minden összeg egész számú knút**. Ez a trükk, amitől semmi sem kerekedik: fél knút nem létezik, így ha 5 galleont hárman osztanak el, nem vész el csendben egy érme.

Ezt a matekot soha nem neked kell elvégezned. Az SDK-ban vannak segédfüggvények:

```ts
import { coins, formatCoins, parseCoins, splitCoins } from '@spellbox/sdk';

const price = coins(2, 8);        // 2 Galleons, 8 Sickles -> 1218 Knuts
formatCoins(price);               // "2 Galleons, 8 Sickles"
formatCoins(price, 'short');      // "2G 8S"
parseCoins('5g 3s');              // 2552
splitCoins(2500);                 // { galleons: 5, sickles: 1, knuts: 6 }
```

Mindegyiket megtalálod a [pénzes segédfüggvények oldalán](/api/money).

## Erszény és széf

Minden karakternek két számlája van:

- **`purse`** az erszény, a nála lévő pénz.
- **`gringotts`** a széfje a bankban.

```ts
player.money.get('purse');                                   // balance in Knuts
player.money.add('gringotts', coins(50), 'Ministry bonus');  // true
player.money.remove('purse', coins(0, 3), 'Honeydukes: sweets'); // false if they can't afford it
player.money.set('purse', coins(20), 'staff reset');
```

A `remove` soha nem engedi nulla alá az egyenleget. `false`-t ad vissza, és nem vesz el semmit, így a szokásos minta egyszerűen ez:

```ts
if (!player.money.remove('purse', price, 'Honeydukes: sugar quill')) {
  return player.notify(`That's ${formatCoins(price)}. Your purse is a little light.`, 'error');
}
player.items.add('sugar_quill', 1);
```

### A diákoknak még nincs széfjük

A karakter Gringotts-széfje akkor nyílik meg, amikor elhagyja Roxfortot. Addig bármi, amit egy diák `gringotts` számlájára fizetsz, helyette az erszényébe kerül. Nem kell magadnak ellenőrizned a szakaszt, ez magától megtörténik.

### Több számla

A `purse` és a `gringotts` az alapértelmezettek. A `core.json`-ban felvehetsz sajátokat, és azok azonnal mindenhol működnek:

```json
"economy": { "accounts": ["purse", "gringotts", "house_cup_winnings"] }
```

## Mindig mondd meg, miért

Minden pénzes hívás utolsó paramétere egy indok, és ez nem opcionális.

Minden mozgó érme bekerül a pénznaplóba (a `sb_money_log` táblába): ki, melyik számla, mennyi, mennyi lett utána az egyenleg, mikor, és a te indokod. Amikor egy szervertulajdonos hajnali kettőkor egy duplikálási hibát hajszol, ezen az indokon múlik, hogy egy perc alatt megtalálja, vagy egyáltalán nem.

Olyan indokokat írj, amiket később egy ember is megért: `'Honeydukes: sugar quill'`, ne `'purchase'`.

```ts
const recent = await sb.money.history(player.citizenId, 10);
// [{ account: 'purse', delta: -87, balance: 9773, reason: 'Honeydukes: sugar quill', at: '...' }, ...]
```

## Fizetés valakinek, aki nincs online

Lakbér, egy bolti eladás, amíg a tulaj alszik, egy bagolypostás kézbesítés. Az `addOffline` akkor is működik, ha a karakter nincs játékban:

```ts
await sb.money.addOffline(citizenId, 'gringotts', coins(5), 'rent: flat above the Leaky Cauldron');
```

Negatív összeggel pénzt von le. `false`-t ad vissza, ha nem lehet végrehajtani (nincs ilyen karakter, nincs ilyen számla, vagy nincs rajta elég).

Ha a karakter épp kilépett és még tart a mentés, az `addOffline` írás előtt megvárja a mentés végét. Így a kifizetés nem vész el. Ez általában néhány ezredmásodperc.

Egy rendes, széfből széfbe történő átutaláshoz a koboldok díjával és egy megjegyzéssel mindkét kivonaton inkább a [`sb-gringotts`](/modules/sb-gringotts)-et használd.

## Reagálás a pénzmozgásra

```ts
sb.on('player:moneyChanged', (player, account, balance, delta, reason) => {
  if (account === 'gringotts' && balance > coins(10_000)) {
    // somebody's doing well for themselves
  }
});
```

## Pénz a config fájlokban

Ahol egy config fájl összeget vár, kétféleképpen írhatod:

| Ezt írod | Ezt jelenti |
| --- | --- |
| `25` | 25 galleon |
| `"25g"` | 25 galleon |
| `"5s"` | 5 sarló |
| `"2g 8s 14k"` | 2 galleon, 8 sarló, 14 knút |

A stábparancsok ugyanígy olvassák az összegeket: `/givemoney 3 purse 5g 3s`.

## Honnan jön a pénz alapból

| Forrás | Kinek | Alapérték |
| --- | --- | --- |
| Kezdőpénz | Új karaktereknek | 20 galleon az erszényben |
| Zsebpénz | Diákoknak | 5 sarló 15 percenként |
| Bér | Fizetős munkával rendelkező végzetteknek | Fokozattól függően, a széfbe 15 percenként |

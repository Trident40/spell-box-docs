---
source: 147fec7e56
---

# sb-gringotts

<div class="api-meta"><span class="tag server">Szerver</span></div>

A bank. Amint elhagytad Roxfortot, van egy széfed, és így használhatod.

Írd be a `/gringotts` parancsot a pulthoz (egy menü: befizetés, felvétel, pénz küldése, kivonat), vagy használd közvetlenül a parancsokat.

Az elküldött pénz azonnal a másik ember széfjébe kerül, akkor is, ha nincs online, és ha a közelben van, kap róla egy baglyot. Az átutalásokból a koboldok lecsípnek egy kis részt, mert hát persze.

## Hogyan működik az átutalás

Egy **polgári azonosítóra** küldesz, ami egy karakter állandó azonosítója. Mindenki megtalálja a sajátját a `/me` paranccsal.

```
/transfer AB12CD34 25g
```

- A díjat a küldőtől vonják le, az összegen felül.
- Mindkét fél kivonatán megjelenik egy sor.
- Ha a másik karakter nem létezik, vagy még diák, és nincs széfje, a tiédből semmi sem megy el.

## Config

`config/gringotts.json`:

| Beállítás | Alapérték | Mit csinál |
| --- | --- | --- |
| `transferFee` | `0.01` | A koboldok része az átutalásokból. A `0.01` 1%-ot jelent, és mindig legalább egy knút. `0` esetén ingyenesek az átutalások. |
| `maxTransfer` | `0` | Egyszerre legfeljebb ennyit lehet küldeni, például `"5000g"`. A `0` azt jelenti, nincs korlát. |

## Parancsok

Csak végzetteknek. A diákoknak még nincs széfjük.

| Parancs | Mit csinál |
| --- | --- |
| `/gringotts` | A pult menüje. |
| `/deposit <amount>` | Erszényből a széfbe, például `/deposit 5g 3s`. |
| `/withdraw <amount>` | Széfből az erszénybe. |
| `/transfer <citizen id> <amount>` | Pénz küldése valakinek a széfjébe. |
| `/statement` | Az utolsó néhány széftranzakciód. |

## Fejlesztőknek

```ts
import { coins, getGringotts } from '@spellbox/sdk';

const bank = getGringotts();

bank?.deposit(player, coins(5));
bank?.withdraw(player, coins(2, 8));
await bank?.transfer(player, 'AB12CD34', coins(25), 'rent for the flat above the Leaky Cauldron');
bank?.fee(coins(100));   // what the goblins would take on 100 Galleons
```

Mindegyik `{ ok: true, message }` vagy `{ ok: false, reason }` értéket ad vissza, mindkettő kész arra, hogy megmutasd a játékosnak.

Ha olyasvalakinek akarsz fizetni, aki lehet, hogy nincs online, és ez *nem* széfből széfbe történő átutalás (bér, egy bolti eladás, egy bírság), inkább a mag [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline) függvényét használd. Bővebben a [Gringotts API oldalán](/api/gringotts).

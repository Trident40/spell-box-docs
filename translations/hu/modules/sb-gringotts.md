---
source: 8359cc29a9
---

# sb-gringotts

<div class="api-meta"><span class="tag server">Szerver</span><span class="tag client">Kliens</span></div>

A bank. Amint elhagytad Roxfortot, van egy széfed, és így használhatod.

A pultot a `/gringotts` paranccsal nyithatod meg, vagy használhatod közvetlenül a többi parancsot.

Az elküldött pénz azonnal a másik ember széfjébe kerül, akkor is, ha nincs online, és ha a közelben van, kap róla egy baglyot. Az átutalásokból a koboldok lecsípnek egy kis részt, mert hát persze.

A Spell-Box stílusú pulthoz futnia kell az [sb-ui](/modules/sb-ui) erőforrásnak, ezért utána indítsd.

## A pult

A `/gringotts` egymás mellett mutatja a széfedet és az erszényedet. Rögtön látod a fizetést, a bolti eladást és a barátod utalását. Három fül közül választhatsz.

- **Pénztár** a be- és kifizetéshez. Gyorsan választhatsz összeget (1G, 10G, 50G, 100G, Mind). Jóváhagyás előtt a mező alatt kiírva is látod az összeget („5 galleon, 3 sarló”).
- **Utalás** esetén add meg a széf számát (polgárazonosító), az összeget és ha szeretnél, közleményt. Ellenőrizd a bizonylaton a címzettet, a koboldok díját és a fennmaradó egyenleget. A pénz csak a pecsét ráütésekor indul el. A legutóbbi címzetteket egy kattintással eléred.
- **Kivonat** a legutóbbi tételeket mutatja dátummal és a tétel utáni egyenleggel.

A `/gringotts send` (vagy `transfer`) és a `/gringotts statement` rögtön a megfelelő fület nyitja meg.

## Hogyan működik az átutalás

Egy **polgári azonosítóra** küldesz, ami egy karakter állandó azonosítója. Mindenki megtalálja a sajátját a `/me` paranccsal.

```
/transfer AB12CD34 25g
```

- A díjat a küldőtől vonják le, az összegen felül.
- Mindkét fél kivonatán megjelenik egy sor.
- Ha a másik karakter nem létezik, vagy még diák, és nincs széfje, a tiédből semmi sem megy el.
- Az utalás csak egyben teljesülhet. Ha a másik széf nem fogadja, a díjjal együtt mindent visszakapsz.
- Feldolgozás közben dupla kattintással sem indíthatod újra ugyanazt az utalást.
- Az összeg utáni közlemény mindkét kivonaton megjelenik, például `/transfer AB12CD34 10g rent for May`.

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
| `/gringotts [send\|statement]` | A pult megnyitása akár a kívánt fülön. |
| `/deposit <amount>` | Erszényből a széfbe, például `/deposit 5g 3s`. |
| `/withdraw <amount>` | Széfből az erszénybe. |
| `/transfer <citizen id> <amount> [note]` | Pénzküldés egy széfbe, tetszés szerint közleménnyel. |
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

Az eredmény `{ ok: true, message }` vagy `{ ok: false, reason }`, azonnal megmutathatod a játékosnak. Csak egész számú knútot adhatsz meg.

Az export része még a `quote(player, to, amount)` (címzett és költség utalás nélkül), a `statement(player, limit)` (a legfrissebb tételek elöl) és az `open(player, tab)` (pultnyitás). Lásd az [API leírását](/api/gringotts#quote).

Ha olyasvalakinek akarsz fizetni, aki lehet, hogy nincs online, és ez *nem* széfből széfbe történő átutalás (bér, egy bolti eladás, egy bírság), inkább a mag [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline) függvényét használd. Bővebben a [Gringotts API oldalán](/api/gringotts).

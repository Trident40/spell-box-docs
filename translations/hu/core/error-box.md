---
source: 74ae856ccf
---

# A hibadoboz

Ha egy szkript elromlik, senkinek ne kelljen találgatnia. A Spell-Box azonnal megmutatja a hibát a játékosnak egy piros dobozban a bal felső sarokban, és ad neki egy egykattintásos módot, hogy az egészet kimásolja és elküldje neked.

<img src="/img/error-boxes.jpg" alt="Piros hibadobozok a bal felső sarokban" loading="lazy">

Minden doboz megmondja, melyik erőforrás romlott el, hol (kliensszkriptben, szerverszkriptben vagy felületoldalon), mi a hiba, és ad egy rövid hivatkozást, például `C-7K2M9Q`. A szerverkonzolod ugyanazt a hibát ugyanazzal a hivatkozással írja ki, így ha egy játékos bemásolja, hogy „C-7K2M9Q”, meg tudod keresni.

## Egy hiba kimásolása

A dobozok soha nem veszik el az egeret, így nem tudnak a játék útjába állni. Ahhoz, hogy rákattintson egyre, a játékos megnyomja az **F10**-et (vagy beírja a `/errors` parancsot), és megnyílik a hibanapló:

<img src="/img/error-log.jpg" alt="A hibanapló, egy kimásolt hibával és egy másikkal, amelynek a stackje látszik" loading="lazy">

Egy hibára kattintva egy ilyen jelentés kerül a vágólapjára:

````
```
Spell-Box error report (C-7K2M9Q)
Where:   sb-inventory, client script (satchel)
Error:   TypeError: Cannot read properties of undefined (reading 'slot')
Seen:    4 times, first 2026-12-17 00:58:12, last 2026-12-17 00:59:40
Player:  session 4, SB-7KQ2MX, character CIT10293
Version: Spell-Box 0.2.28, ArcaneMP 1.18.2
Stack:
  at useItem (sb-inventory/dist/client.js:212:18)
  at Object.use (sb-inventory/dist/client.js:240:5)
```
````

A kódblokkot gond nélkül beillesztheted a Discordba. Az **Összes másolása** minden hibát kimásol, a **Részletek** megmutatja a hívási vermet, az **Esc** vagy ismét az F10 bezárja a naplót.

A **↑** és **↓** a hibák között léptet, a **Home** az elsőre, az **End** az utolsóra ugrik. Az **Enter** kimásolja az aktuális hibát, a **→** és **←** megjeleníti vagy elrejti a részleteket. A játékosok az Irányítás menüben, a szervered neve alatt módosíthatják a billentyűt. A nyitott napló letiltja a szünetmenüt, így az Esc csak a naplót zárja be.

## Mit kap el

Mindent minden `sb-*` erőforrásban, anélkül hogy bármit tenned kellene:

| Hol | Mit |
| --- | --- |
| Kliensszkriptek | Bármit, amit `console.error`-ral naplóznak, a hibát dobó vagy elutasított `Events.on` kezelőket, a hibát dobó időzítőket. |
| Felületoldalak | Szkripthibákat és kezeletlen promise-elutasításokat bármelyik oldalon, ami a `@spellbox/ui-kit`-re épül. |
| Szerverszkriptek | Parancsokat, callbackeket, `sb.on` figyelőket, `sb.every` időzítőket, bármit, amit `sb.logger(...).error`-ral naplóznak, és azokat a hibákat, amelyeket semmi nem kapott el. |

Egy szerverhiba, ami egy játékoshoz tartozik (az ő parancsa romlott el, az ő callbackje bukott el), ahhoz a játékoshoz megy. Az, ami senkihez sem tartozik, mint például egy időzítő, az online lévő stábhoz kerül.

A saját erőforrásaid is beszállhatnak egyetlen sorral. Lásd lent: [a saját hibáid elkapása](#your-own-resources).

## Ne legyen túl hangos

- Ugyanaz a hiba újra ugyanaz a doboz, egy számlálóval rajta (`×20`), nem húsz doboz.
- A dobozok `fadeSeconds` másodperc után elhalványulnak (alapból 12). Egy vékony vonal az alján mutatja, mennyi idő van még hátra.
- Egyszerre csak `maxOnScreen` doboz (3) látszik, a legújabb van felül. A régebbiek továbbra is ott vannak a naplóban.
- A konzol egy hibát legfeljebb percenként egyszer ír ki, aztán megmondja, hányszor történt meg még.
- Egy kliens másodpercenként csak korlátozott számú hibát küldhet, és ugyanazt percenként legfeljebb kétszer.

## Amit a játékosok soha nem látnak

A hibák olyan dolgokat is hordozhatnak, amiket a szervereden kívül senkinek nem kellene olvasnia, ezért két réteg van.

**A szerverhibákat a játékosok csak összefoglalva látják.** Alapból egy nem stábtag játékos azt látja, hogy „Hiba történt a szerveren”, a hivatkozással és az elromlott paranccsal, de soha nem a hiba szövegét vagy a stacket. A stáb és te a valódit látjátok.

**Minden, amit egy játékos lát, meg van tisztítva.** A szerver mappaútvonalai az erőforrásig rövidülnek (`sb-core/dist/server.js:120`), a jelszavak, tokenek, kapcsolati sztringek (`mysql://user:pass@...`), tárolt hashek és IP-címek pedig ki vannak takarva. Ez a stábra is vonatkozik.

A teljes, tisztítatlan hiba csak a szerverkonzolodban van meg.

## Beállítások

A `sb-core/config/core.json` `errors` részében:

```json
"errors": {
  "enabled": true,
  "show": "everyone",
  "serverDetail": "staff",
  "serverErrorsToStaff": true,
  "logClientErrors": true,
  "fadeSeconds": 12,
  "maxOnScreen": 3
}
```

| Beállítás | Alapérték | Mit csinál |
| --- | --- | --- |
| `enabled` | `true` | Az egész be- vagy kikapcsolása. |
| `show` | `"everyone"` | Ki látja a dobozokat és a naplót: `everyone`, `staff` (az `admin.errors` jogosultsággal rendelkező játékosok) vagy `off`. A konzolod így is megkap minden hibát. |
| `serverDetail` | `"staff"` | Ki látja a szerverhibák valódi szövegét. Az `everyone` tisztítva a játékosoknak is megmutatja. |
| `serverErrorsToStaff` | `true` | Azok a szerverhibák, amelyek nem egy adott játékoshoz tartoznak, az online lévő stábhoz kerülnek. |
| `logClientErrors` | `true` | A játékosok kliens- és oldalhibáit kiírja a konzolodba, azzal együtt, hogy kinél jelentkeztek. |
| `fadeSeconds` | `12` | Meddig marad egy doboz, legfeljebb 600. A `0` addig tartja, amíg meg nem nyitják a naplót. |
| `maxOnScreen` | `3` | Egyszerre ennyi doboz lehet a képernyőn, 1 és 8 között. |

A „stáb” az `admin.errors` jogosultságot jelenti. A tulajdonosoknak és az alapértelmezett `admin` szerepnek megvan.

## Parancsok

| Parancs | Ki | Mit csinál |
| --- | --- | --- |
| `/errors` | Bárki | Megnyitja a hibanaplódat. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | Készít egy ártalmatlan teszthibát, hogy lásd, minden működik. Paraméter nélkül mindhármat. |
| `sberrors` | Szerverkonzol | Az utolsó 15 hiba a hivatkozásukkal. |
| `sberrors <ref>` | Szerverkonzol | Egy hiba teljes egészében, stackkel együtt. |

## A saját erőforrásaid

**Kliensszkriptek:** egyetlen sor a legelején.

```ts
import { catchErrors } from '@spellbox/sdk';
catchErrors('honeydukes');
```

A hibáid mostantól `honeydukes` címkével jelennek meg. Semmit nem változtat azon, ahogy a kódod fut: a hibák pontosan ugyanúgy továbbdobódnak, mint eddig. Visszaad egy függvényt azokhoz a hibákhoz, amelyeket elkapsz, de mégis meg akarsz mutatni:

```ts
const report = catchErrors('honeydukes');
report({ message: 'The shop had no stock list', context: 'shop' });
```

**Oldalak:** ha az oldalad a `@spellbox/ui-kit`-et használja, és a [`createManagedView`](/api/views-and-focus) függvénnyel nyitod meg, a hibáit már elkapja.

**Szerverszkriptek:** a parancsaidban, callbackjeidben és `sb.on` figyelőidben keletkező hibákat helyetted jelenti, és azt is, amit a `sb.logger('honeydukes').error('restock failed', err)` segítségével naplózol. Minden máshoz:

```ts
sb.errors.report(err, { source: player.source, context: 'restock' });
```

`source` megadásával az a játékos látja. Nélküle a stáb. Visszaadja a hivatkozást.

Abban a fájlban nem a Spell-Box API-ját használod? Az SDK `reportServerError('honeydukes', err)` függvénye ugyanezt teszi, és semmit sem csinál, ha a `sb-core` nem fut.

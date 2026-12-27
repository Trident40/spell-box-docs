---
source: a422737257
---

# sb-core

<div class="api-meta"><span class="tag">Kötelező</span><span class="tag server">Szerver</span><span class="tag client">Kliens</span></div>

A Spell-Box szíve. Itt vannak a fiókok, a karakterek, a pénz, a tárgyak, a munkák és bandák listái, a jogosultságok és az adatbázis, és ez adja azt az API-t, amire minden más `sb-*` erőforrás (és a tiéd is) épül.

Magától csak egyetlen dolgot rajzol ki, a [hibadobozt](/core/error-box), és alig ad hozzá játékmenetet. Ez szándékos: a képernyők, az iskola, a bér és a stábeszközök mind a saját erőforrásukban élnek, így bármelyiket lecserélheted.

Minden darabnak saját oldala van a [Hogyan működik a mag](/core/overview) részben. Ez az oldal a gyors referencia.

## Mit csinál

- Minden játékosnak ad egy [Spell-Box fiókot](/core/accounts) és egy munkamenet-számot, és ellenőrzi a belépését.
- Betölti, menti és létrehozza a [karaktereket](/core/characters), és betartatja a rájuk vonatkozó szabályokat.
- Mozgatja a [pénzt](/core/money), és minden érmét naplóz.
- Övé a [tárgylista](/core/items) és minden karakter tárgyhelyei.
- Övé a [munkák és bandák](/core/jobs-and-gangs) listája, és ellenőrzi a követelményeket.
- Ellenőrzi a [jogosultságokat](/core/permissions).
- Futtatja az [eseménybuszt, a callbackeket és a parancsokat](/core/events-and-callbacks).
- Eldönti, [kié az egér és a billentyűzet](/core/focus-manager).
- Minden erőforrás szkripthibáit megmutatja egy [piros dobozban, kimásolható jelentéssel](/core/error-box).
- Csatlakozik [az adatbázishoz](/core/database), és lefuttatja a migrációkat.

## Config

Négy fájl a `sb-core/config/` mappában. A teljes részletek a [config kézikönyvben](/reference/config#sb-core) vannak.

| Fájl | Mi van benne |
| --- | --- |
| `core.json` | Adatbázis, a belépőképernyő, nyelvek, a hibadoboz, a szerverszámláló, karakterkorlátok, kezdőpénz és kezdő szakasz, pénzszámlák, az alapértelmezett munka, szerepek és tulajdonosok. |
| `items.json` | Minden tárgy: címke, súly, halmozható-e, használható-e. |
| `jobs.json` | A munkák, a fokozataik és a béreik, és hogy mi kell hozzájuk. |
| `gangs.json` | Ugyanaz, mint a munkáknál, csak bandákra. |

A `sb-core` ezeket soha nem írja felül, ha már léteznek. Ha elrontasz egyet, a szerver indulásakor pontosan megmondja, melyik mező a hibás.

## Parancsok

| Parancs | Ki | Mit csinál |
| --- | --- | --- |
| `/help` | Bárki | Minden parancs, amit használhatsz, minden erőforrásból. |
| `/id` | Bárki | A munkamenet-számod és a Spell-Box azonosítód. |
| `/me` | Bárki, akinek van karaktere | A karaktered egy pillantással. |
| `/language [code]` | Bárki | Válaszd ki, milyen [nyelven](/core/languages) beszéljen hozzád a Spell-Box. A belépőképernyőn is működik. |
| `/sbaccount info\|unlock\|reset\|unlink <who>` | `admin.accounts` | [Fiókeszközök](/core/accounts#staff-tools). |
| `/errors` | Bárki | Megnyitja a [hibanaplót](/core/error-box). Az **F10** ugyanezt csinálja. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | Egy ártalmatlan teszthiba, hogy lásd, működik-e a [hibadoboz](/core/error-box). |

### Szerverkonzol

| Parancs | Mit csinál |
| --- | --- |
| `spellbox save` | Azonnal menti az aktív karakterek függő módosításait, és jelzi a karakterek számát és az időtartamot. |
| `spellbox stats` | Aktív játékosok, mentési és pénznaplózási várólisták, gyakoriságkorlátok számlálói és memóriahasználat. |
| `spellbox players` | Kilistázza, ki van játékban, a munkamenet-számokkal. |
| `sbaccount info\|unlock\|reset\|unlink <who>` | Ugyanazok a fiókeszközök, mint a játékban. |
| `sbcheck [session]` | Megkérdezi a játékosok játékát, [mi fogja az egerüket és a billentyűzetüket](/core/focus-manager#when-a-cursor-does-get-stuck-sbcheck). |
| `sberrors [ref]` | A legutóbbi [hibák](/core/error-box), vagy egy teljes egészében. |

## Mit látsz a konzolon

A hibák mellett az sb-core röviden naplózza a szerver eseményeit.

- Kinek melyik karaktere töltődik be, mikor lép ki és mennyit játszott.
- Figyelmeztetés, ha elhúzódik a percenkénti mentés, és [minden lassú lekérdezésnél](/core/database#slow-queries).
- Leálláskor hány karaktert mentett.
- A pontos ok, ha [nem érhető el a MySQL](/guide/troubleshooting#sb-core-says-it-can-t-log-in-to-mysql) vagy egy migráció hibázik.

Érvénytelen bemenet esetén a visszahívás rövid konzolfigyelmeztetéssel utasítja el a kérést, piros hibadoboz nélkül.

## Mit exportál

Két dolgot, és ezeket kérik le neked az SDK segédfüggvényei:

| Export | Hol | Így éred el |
| --- | --- | --- |
| `core` | Szerver | [`waitForSpellBox()` / `getSpellBox()`](/api/server) |
| `client` | Kliens | [`getSpellBoxClient()`](/api/client) |

## Események, amelyeket kivált

`account:connected`, `account:disconnected`, `character:created`, `player:loaded`, `player:unloaded`, `player:moneyChanged`, `player:jobChanged`, `player:gangChanged`, `player:dutyChanged`, `player:stageChanged`, `player:itemUsed`, `player:appearanceChanged` és `player:languageChanged`. Az egyes események paraméterei az [események kézikönyvében](/reference/events) találhatók.

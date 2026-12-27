---
source: de94a3c320
---

# Valami elromlott

A szokásos gyanúsítottak, és hogy mit kezdj velük.

## Az sb-core azt mondja, nem tud belépni a MySQL-be

Friss telepítésnél ez normális, lásd a [telepítés 3. lépését](/guide/installation#_3-start-once-it-s-meant-to-complain). Az üzenet tartalmazza a MySQL hibakódját és annak szokásos jelentését.

| Kód | Gyakori ok |
| --- | --- |
| `ER_ACCESS_DENIED_ERROR` | Hibás felhasználónév vagy jelszó, vagy a felhasználó erről a gépről nem csatlakozhat. |
| `ER_BAD_DB_ERROR` | Az adatbázis még nem létezik. Előbb hozd létre. |
| `ER_DBACCESS_DENIED_ERROR` | A felhasználó létezik, de nem fér hozzá az adatbázishoz. Add ki rá a `GRANT ALL` parancsot. |
| `ECONNREFUSED` | Ezen a címen és porton semmi sem figyel. Fut a MySQL? |
| `ENOTFOUND` | A gépnév nem oldható fel. Nézd meg, nincs-e elírás a `host` értékében. |
| `ETIMEDOUT` | Lejárt a kapcsolódási idő. Tűzfal vagy hibás gépnév okozhatja. |

Hibás jelszó, hiányzó adatbázis vagy rossz gépnév esetén azonnal leáll a próbálkozás. Máskor ellenőrizd a `database.mysql` blokkot az alábbi fájlban: `sb-core/config/core.json`.

- Jó a jelszó? Az alapértelmezett `change-me` csak helykitöltő.
- Másik gépen van a MySQL? Akkor a felhasználónak a játékszerver címéről is engedélyezve kell lennie, nem csak a `localhost`-ról.
- Tudsz csatlakozni ugyanezekkel az adatokkal parancssorból? `mysql -u spellbox -p spellbox`

## "config/whatever.json is invalid"

A Spell-Box indításkor minden config fájlt ellenőriz, és nem hajlandó elindulni egy hibással. Ez szándékos: jobb egy világos üzenet induláskor, mint egy furcsa hiba három órával később. Az üzenet megnevezi a fájlt és a pontos mezőt:

```
config/core.json is invalid:
  - characters.maxCharacters: Too big: expected number to be <=10
```

Javítsd ki azt a mezőt, és indítsd újra. Ha azt írja, hogy a fájl "is not valid JSON", valószínűleg van egy fölösleges vessző a végén, vagy hiányzik egy idézőjel.

## Egy másik erőforrás azt mondja, nem fut az sb-core

Három dolgot nézz meg:

1. A mappa neve pontosan `sb-core`.
2. Maga a `sb-core` elindult. Görgess fel a konzolban, a saját hibája e fölött lesz.
3. Ha ez a *te* erőforrásod, a `sb-core` benne van a `resourceDependencies` listájában. Lásd [Az első erőforrásod](/build/your-first-resource#_1-set-up).

## "These resources aren't Spell-Box x.y.z"

A `sb-core` talált egy `sb-*` mappát egy másik kiadásból. A kiadások keverése furcsa hibákat okozhat, mert az erőforrások egymás legújabb funkcióira számítanak. Cseréld le annak az erőforrásnak a `dist/` mappáját és `package.json`-ját arra, ami abban a kiadásban van, amelyiken a `sb-core` fut, aztán indítsd újra. Lásd [Frissítés](/guide/updating#versions).

## Egy játékosnál piros doboz jelent meg a sarokban

Ez a [hibadoboz](/core/error-box): egy szkript elszállt, és a Spell-Box szól neki. Kérd meg, hogy nyomja meg az **F10**-et, kattintson a hibára, és küldje el neked. A jelentésben van egy hivatkozás, például `S-Q4XH2P` vagy `C-7K2M9Q`; írd be a `sberrors S-Q4XH2P` parancsot a szerverkonzolba a teljes hibáért és a stackért.

Szeretnél egyet látni úgy, hogy semmi sem romlott el? `/testerror`.

## Egy játékos kurzora beragadt a képernyőn

Írd be ezt a **szerverkonzolba**:

```
sbcheck
```

Vagy `sbcheck 3` csak a 3-as munkamenet-számú játékosra. Megkérdezi a játékát, mi fogja az egeret és a billentyűzetet, és érthetően kiírja a választ: melyik képernyő van nyitva, van-e egy bezárt oldalon még fókuszban szövegmező, és tart-e valamelyik erőforrás vezérlészárat. A játékosok a `/sbcheck` beírásával a chatben ugyanezt a jelentést kapják.

A Spell-Box saját képernyői mind [a fókuszkezelőn](/core/focus-manager) mennek át, ami mindig visszaadja a bevitelt. Ha a jelentés szerint valaki vezérlészárat tart, az egy másik erőforrás a szervereden, mert a Spell-Box sosem használ ilyet.

## Egy játékos elfelejtette a PIN-kódját vagy a jelszavát

Elfelejtett PIN: ezt meg tudja oldani egyedül. A PIN-képernyőn van egy *Elfelejtetted a PIN-kódod?* link, és a jelszavával újat állít be.

Mindkettőt elfelejtette, vagy ki van zárva:

```
sbaccount unlock <who>
sbaccount reset <who>
```

Az `unlock` feloldja a zárolást. A `reset` törli a jelszót és a PIN-t, és amikor legközelebb egy olyan gépről csatlakozik, ami már össze van kötve a fiókkal, újakat választ. Bővebben a [fiókok oldalán](/core/accounts#staff-tools).

## Egy stábparancs azt mondja, nincs jogom

Írd be a `/id` parancsot, és nézd meg, hogy a Spell-Box azonosító egyezik-e azzal, ami a `permissions.owners`-ben van, vagy hogy a kapott szerep tényleg tartalmazza-e a parancshoz szükséges jogosultságot. A [jogosultságok kézikönyve](/reference/permissions) felsorolja, melyik parancsnak mi kell.

## Egy parancs azt mondja: "Pick a character first"

A legtöbb parancshoz kell egy játékban lévő karakter. Amelyek a karakterképernyőn is működnek, azok meg vannak jelölve a [parancsok oldalán](/reference/commands).

## Még mindig elakadtál?

Írd be a `sberrors` parancsot a konzolba a legutóbbi hibákért. Aztán állítsd be a `"logLevel": "debug"` értéket a `core.json`-ban, indítsd újra, és olvasd el, mit ír ki a `sb-core`, miközben a probléma történik. Ezután nyiss egy issue-t ezzel a loggal, az ArcaneMP-verzióddal és azzal, hogy mit csináltál, vagy hozd el a [Spell-Box Discordra](https://discord.gg/tkCjNeGZY6).

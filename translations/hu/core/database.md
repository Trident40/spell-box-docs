---
source: 94c77328bb
---

# Az adatbázis

A Spell-Box MySQL-be vagy MariaDB-be ment. Megadsz neki egy üres adatbázist, és a többit elintézi.

## MySQL a szerverekhez, SQLite a kísérletezéshez

| Driver | Mire használd |
| --- | --- |
| `mysql` | Élő szerverekhez. MySQL 8+ vagy MariaDB 10.6+. Ez az alapértelmezett. |
| `sqlite` | Körülnézni a saját gépeden, és erőforrásokat fejleszteni. Egyetlen fájl, nincs adatbázisszerver. |

A MySQL egy connection poolon keresztül fut. Az alapértelmezett 20 kapcsolat kényelmesen elég pár száz játékosra. Ha ezen jócskán túl vagy, emeld meg a `database.mysql.connectionLimit` értékét.

A beállítás a [telepítési útmutatóban](/guide/installation#_2-make-a-database) van, a beállítások pedig a [config kézikönyvben](/reference/config#database).

## Mikor mentődnek a dolgok

- **Percenként** minden játékban lévő, megváltozott karakter egy kötegben mentődik.
- **Amikor egy karakter kilép a játékból** (lecsatlakozik vagy `/logout`), azonnal mentődik.
- **A szerver leállásakor** minden karakter adatai mentésre kerülnek. Az sb-core megvárja a folyamatban lévő írások végét, mielőtt bontja az adatbázis-kapcsolatot.
- **A pénzmozgásokat azonnal naplózza** a rendszer, a karakter mentésétől függetlenül. Az egymáshoz közeli bejegyzéseket egyszerre szúrja be.

A kötegelt mentés gyors. Tranzakciónként legfeljebb 50 karakter adatait menti, egyszerre három tranzakcióban. Karakterenként csak a módosult oszlopokat küldi el. Változás nélkül lekérdezés sincs. Ha a percenkénti mentés lelassul, a konzol jelzi.

A konzolon a `spellbox save` azonnal ment, és kiírja a mentett karakterek számát meg az eltelt időt. Kódból használd az `await player.save()` hívást. A `spellbox stats` megmutatja, hogyan halad a mentések és a pénznapló várólistája.

### Kilépés és azonnali visszatérés

Mentés közben a karakter zárolva van. A karakterválasztás (`characters.select`) és az offline kifizetés (`money.addOffline`) megvárja a mentés végét, ami többnyire néhány ezredmásodperc. Így gyors visszalépéskor sem töltődik be régi állapot, és a kilépéskori mentés sem írja felül a kifizetést.

## Lassú lekérdezések

Ha a lekérdezés tovább tart a `database.slowQueryMs` értékénél (alapból 1000 ms), a konzol kiírja az időtartamot és a lekérdezés elejét. Legfeljebb 10 másodpercenként kapsz figyelmeztetést, a kihagyott jelzések számával együtt. Így a többi üzenet is látható marad. A `0` értékkel kikapcsolhatod.

```
[sb-core] slow query: 1840 ms for select * from `sb_money_log` where ... (and 3 more slow ones since the last warning)
```

## Migrációk

A Spell-Box telepítéséhez vagy frissítéséhez soha nem kell kézzel SQL-t futtatnod. A mag és minden modul a saját migrációit hozza magával: kis, számozott lépéseket, amelyek mindegyike pontosan egyszer fut le.

Minden tulajdonos migrációit külön követi az adatbázis, így a `sb-school` felvehet egy táblát anélkül, hogy a `sb-core` tudna róla vagy törődne vele, és ugyanígy a te erőforrásod is.

Ha egy migráció meghiúsul, a konzol kiírja a nevét és az adatbázis hibaüzenetét. A többi migráció vár. Javítsd ki a hibát, majd indítsd újra a szervert a folytatáshoz.

## A táblák

A kíváncsiaknak, és mindenkinek, aki riportokat ír az adatbázisra:

| Tábla | Tulajdonosa | Mit tárol |
| --- | --- | --- |
| `sb_users` | sb-core | Spell-Box fiókok: azonosító, fióknév, jelszó- és PIN-hashek, zárolások. |
| `sb_user_devices` | sb-core | Melyik gép melyik fiókhoz van kötve. |
| `sb_characters` | sb-core | Minden karakter: nevek, szakasz, iskolai nyilvántartás, munka, pénz, tárgyak, metadata, kinézet. |
| `sb_money_log` | sb-core | Minden érme, ami valaha mozgott, egy indokkal. |
| `sb_account_roles` | sb-core | Melyik fiók melyik stábszerepet birtokolja. |
| `sb_character_spawns` | sb-characters | Hol állt utoljára az egyes karakterek a nyílt világban, az [ébredéshez](/modules/sb-characters#waking-up). |
| `sb_house_points` | sb-school | Az idei félév házpontjai. |
| `sb_house_cup` | sb-school | A korábbi Házkupa-eredmények. |
| `sb_migrations_*` | mindenki | Mely migrációk futottak már le, tulajdonosonként. |

::: warning Olvasd, ne írd
Ezeket a táblákat kérdezd le, amennyit csak akarsz, dashboardokhoz és riportokhoz. De a karaktereket az API-n keresztül módosítsd, ne `UPDATE`-tel. Egy játékban lévő karakter a memóriában él, és a következő mentés felülírja, amit beleírtál.
:::

## Az adatbázis használata a saját erőforrásodból

Az erőforrásod ugyanazt az adatbázist kapja, a `sb.database`-en keresztül. A `db` egy [Kysely](https://kysely.dev) lekérdezésépítő, így a lekérdezések típusosak, és ugyanúgy működnek MySQL-en és SQLite-on.

A tábláidat egy migrációval hozd létre:

```ts
await sb.database.migrate('honeydukes', {
  '0001_stock': {
    async up(db) {
      await db.schema.createTable('honeydukes_stock')
        .addColumn('item', 'varchar(48)', (c) => c.primaryKey())
        .addColumn('count', 'integer', (c) => c.notNull())
        .execute();
    },
  },
});
```

Aztán lekérdezhetsz, ahogy tetszik:

```ts
const rows = await sb.database.db
  .selectFrom('honeydukes_stock')
  .selectAll()
  .where('count', '>', 0)
  .execute();
```

A bevált ökölszabályokkal együtt egy rendes útmutató van a [Saját táblák](/build/database) oldalon.

### Miért a te erőforrásodé a `db`

Emlékszel: az ArcaneMP lemásolja az értékeket az erőforrások között, és az osztálymetódusok nem élik túl az utat. Egy Kysely-példány csupa metódusból áll, így a mag saját példánya üres héjként érkezne meg az erőforrásodba.

Ezért az SDK *a te erőforrásodon belül* épít egy Kysely-példányt, amikor meghívod a `waitForSpellBox()` függvényt, és ez a példány átküldi az SQL-jét a `sb-core`-nak, hogy a közös poolon fusson. Kapsz egy normál lekérdezésépítőt, egyetlen connection poolt az egész szerverre, és soha többé nem kell ezen gondolkodnod.

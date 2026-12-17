---
source: 45305927e7
---

# De database

Spell-Box slaat op in MySQL of MariaDB. Je wijst het naar een lege database en het doet de rest.

## MySQL voor servers, SQLite om mee te knutselen

| Driver | Gebruik je voor |
| --- | --- |
| `mysql` | Live servers. MySQL 8+ of MariaDB 10.6+. De standaard. |
| `sqlite` | Rondkijken op je eigen pc en resources ontwikkelen. Eén bestand, geen databaseserver. |

MySQL draait via een connection pool. De standaard van 20 verbindingen is ruim genoeg voor een paar honderd spelers; verhoog `database.mysql.connectionLimit` als je daar flink overheen zit.

Het opzetten staat in de [installatiegids](/guide/installation#_2-make-a-database), en de instellingen staan in het [configoverzicht](/reference/config#database).

## Wanneer er wordt opgeslagen

- **Elke minuut** wordt elk personage in het spel dat veranderd is, in één batch opgeslagen.
- **Als een personage het spel verlaat** (hij verbreekt de verbinding of doet `/logout`), wordt hij meteen opgeslagen.
- **Als de server stopt**, wordt iedereen opgeslagen.
- **Geld wordt gelogd op het moment dat het verschuift**, los van het opslaan van het personage.

Door de batches blijft het snel: 300 personages slaan op in ruim minder dan een tiende seconde op een standaard MariaDB.

Je kunt een opslag afdwingen vanuit de console met `spellbox save`, en vanuit code met `await player.save()`.

## Migraties

Je draait nooit met de hand SQL om Spell-Box te installeren of bij te werken. De kern en elke module hebben hun eigen migraties: kleine genummerde stappen die elk precies één keer draaien.

De migraties van elke eigenaar worden apart bijgehouden in de database, dus `sb-school` kan een tabel toevoegen zonder dat `sb-core` het weet of er iets om geeft, en jouw resource kan dat ook.

## De tabellen

Voor de nieuwsgierigen, en voor iedereen die rapporten op de database schrijft:

| Tabel | Eigenaar | Bevat |
| --- | --- | --- |
| `sb_users` | sb-core | Spell-Box-accounts: id, accountnaam, hashes van wachtwoord en pincode, blokkades. |
| `sb_user_devices` | sb-core | Welke pc's aan welk account gekoppeld zijn. |
| `sb_characters` | sb-core | Elk personage: namen, fase, schooldossier, baan, geld, voorwerpen, metadata, uiterlijk. |
| `sb_money_log` | sb-core | Elke munt die ooit verschoven is, met een reden. |
| `sb_account_roles` | sb-core | Welk account welke teamrol heeft. |
| `sb_character_spawns` | sb-characters | Waar elk personage het laatst in de open wereld stond, voor [het wakker worden](/modules/sb-characters#waking-up). |
| `sb_house_points` | sb-school | De afdelingspunten van dit trimester. |
| `sb_house_cup` | sb-school | Eerdere uitslagen van de Afdelingsbeker. |
| `sb_migrations_*` | iedereen | Welke migraties gedraaid hebben, per eigenaar. |

::: warning Lezen, niet schrijven
Vraag deze tabellen gerust zoveel op als je wilt voor dashboards en rapporten. Maar verander personages via de API, niet met `UPDATE`. Een personage in het spel leeft in het geheugen, en de volgende opslag overschrijft wat jij geschreven hebt.
:::

## De database gebruiken vanuit je resource

Je resource krijgt dezelfde database, via `sb.database`. `db` is een [Kysely](https://kysely.dev)-query builder, dus queries zijn getypeerd en werken hetzelfde op MySQL en SQLite.

Maak je tabellen met een migratie:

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

En dan query je erop los:

```ts
const rows = await sb.database.db
  .selectFrom('honeydukes_stock')
  .selectAll()
  .where('count', '>', 0)
  .execute();
```

Er is een echte handleiding met vuistregels in [Je eigen tabellen](/build/database).

### Waarom `db` bij jouw resource hoort

Weet je nog dat ArcaneMP waarden kopieert tussen resources, en dat klassemethodes die reis niet overleven? Een Kysely-instantie bestaat helemaal uit methodes, dus die van de kern zou in jouw resource aankomen als een lege huls.

Daarom bouwt de SDK een Kysely-instantie *binnen jouw resource* als je `waitForSpellBox()` aanroept, en die instantie stuurt zijn SQL door naar `sb-core`, waar het op de gedeelde pool draait. Je krijgt een gewone query builder, één connection pool voor de hele server, en je hoeft hier nooit meer over na te denken.

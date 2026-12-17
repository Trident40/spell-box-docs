# The database

Spell-Box saves to MySQL or MariaDB. You point it at an empty database and it does the rest.

## MySQL for servers, SQLite for tinkering

| Driver | Use it for |
| --- | --- |
| `mysql` | Live servers. MySQL 8+ or MariaDB 10.6+. The default. |
| `sqlite` | Looking around on your own PC, and developing resources. A single file, no database server. |

MySQL runs through a connection pool. The default of 20 connections comfortably covers a few hundred players; raise `database.mysql.connectionLimit` if you're well past that.

Set-up is in the [install guide](/guide/installation#_2-make-a-database), and the settings are in the [config reference](/reference/config#database).

## When things get saved

- **Every minute**, every character in play that has changed is saved in one batch.
- **When a character leaves play** (they disconnect or `/logout`), they're saved there and then.
- **When the server stops**, everyone is saved.
- **Money is logged the moment it moves**, separately from the character save.

Batching is what keeps it quick: 300 characters save in well under a tenth of a second on a stock MariaDB.

You can force a save from the console with `spellbox save`, and from code with `await player.save()`.

## Migrations

You never run SQL by hand to install or update Spell-Box. The core and each module carry their own migrations, which are small numbered steps that each run exactly once.

Each owner's migrations are tracked separately in the database, so `sb-school` can add a table without `sb-core` knowing or caring, and so can your resource.

## The tables

For the curious, and for anyone writing reports against the database:

| Table | Owned by | Holds |
| --- | --- | --- |
| `sb_users` | sb-core | Spell-Box accounts: id, account name, password and PIN hashes, lockouts. |
| `sb_user_devices` | sb-core | Which PCs are linked to which account. |
| `sb_characters` | sb-core | Every character: names, stage, school record, job, money, items, metadata, look. |
| `sb_money_log` | sb-core | Every coin that ever moved, with a reason. |
| `sb_account_roles` | sb-core | Which account holds which staff role. |
| `sb_character_spawns` | sb-characters | Where each character last stood in the open world, for [waking up](/modules/sb-characters#waking-up). |
| `sb_house_points` | sb-school | This term's house points. |
| `sb_house_cup` | sb-school | Past House Cup results. |
| `sb_migrations_*` | everyone | Which migrations have run, per owner. |

::: warning Read, don't write
Query these tables all you like for dashboards and reports. But change characters through the API, not with `UPDATE`. A character in play lives in memory, and the next save will overwrite whatever you wrote.
:::

## Using the database from your resource

Your resource gets the same database, through `sb.database`. `db` is a [Kysely](https://kysely.dev) query builder, so queries are typed and work the same on MySQL and SQLite.

Make your tables with a migration:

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

Then query away:

```ts
const rows = await sb.database.db
  .selectFrom('honeydukes_stock')
  .selectAll()
  .where('count', '>', 0)
  .execute();
```

There's a proper guide with the rules of thumb in [Your own tables](/build/database).

### Why `db` belongs to your resource

Remember that ArcaneMP copies values between resources, and class methods don't survive the trip. A Kysely instance is all methods, so the core's own one would arrive in your resource as an empty shell.

So the SDK builds a Kysely instance *inside your resource* when you call `waitForSpellBox()`, and that instance sends its SQL across to `sb-core` to run on the shared pool. You get a normal query builder, one connection pool for the whole server, and you don't have to think about any of this again.

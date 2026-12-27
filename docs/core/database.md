# The database

Spell-Box saves to MySQL or MariaDB. You point it at an empty database and it does the rest.

## MySQL for servers, SQLite for tinkering

| Driver | Use it for |
| --- | --- |
| `mysql` | Live servers. MySQL 8+ or MariaDB 10.6+. The default. |
| `sqlite` | Looking around on your own PC, and developing resources. A single file, no database server. |

MySQL runs through a connection pool. The default of 20 connections comfortably covers a few hundred players; raise `database.mysql.connectionLimit` if you're well past that.

If every connection is ever busy at once and a query has to queue, the console says so (at most twice a minute), with how many are waiting:

```
[sb-core:db] WARN all 20 database connections are busy; 14 queries had to wait (3 waiting now). If this keeps coming up, look for slow queries above, then raise database.mysql.connectionLimit in config/core.json.
```

Now and then on a busy evening is fine. All the time means something is slow: look at the [slow query](#slow-queries) warnings first, and only then give it more connections.

Set-up is in the [install guide](/guide/installation#_2-make-a-database), and the settings are in the [config reference](/reference/config#database).

## When things get saved

- **Every minute**, every character in play that has changed is saved in one batch.
- **When a character leaves play** (they disconnect or `/logout`), they're saved there and then.
- **When the server stops**, everyone is saved, and sb-core waits for any write still in flight before it lets go of the database.
- **Money is logged as it moves**, separately from the character save. Log lines that land close together go in as one multi-row insert.

Batching is what keeps it quick. Saves go out up to 50 characters to a transaction, three transactions at a time, and each character only sends the columns that actually changed. A character with nothing new costs no query at all. If the once-a-minute save ever runs slow, the console says so.

You can force a save from the console with `spellbox save` (it tells you how many characters it wrote and how long it took), and from code with `await player.save()`. `spellbox stats` shows how the save and money-log queues are doing, how busy the connection pool is, and how many writes had to be tried twice.

## When the database has a bad moment

Databases restart, networks drop a connection, two transactions lock each other out. None of that should cost a player their coins, so sb-core is built to shrug it off:

- **A write that fails for a passing reason is tried again.** A deadlock, a dropped connection, a database that is restarting: the same write goes out again a moment later, up to three times. Players don't notice and nothing is logged as an error. `spellbox stats` counts these as "retried write(s)".
- **A batch is all or nothing.** The minute save writes up to 50 characters in one transaction. If the transaction fails, nothing of it is kept, and each character is then written on its own so one bad row can't hold up the others.
- **What can't be saved stays in memory.** A character whose save failed keeps their changes and tries again after 5 seconds, then 10, then 15, up to every 30, and with every minute save. The first failure logs the error; after that it's one line per try.
- **A character who leaves while the database is down loses nothing.** Their unsaved changes are written to `unsaved-characters.json` in the `sb-core` folder and go into the database as soon as it answers (it's tried every minute). Until then that character can't be played or paid: picking them says "This character's last save is still on its way", so nobody carries on from an older copy.
- **A server that stops with the database gone** leaves the same file behind, and the next start writes it before anyone can join. The start-up summary tells you how many saves it recovered.

::: warning Leave `unsaved-characters.json` alone
If you ever see that file, it holds changes that are not in the database yet. Don't delete it and don't edit it; sb-core removes it by itself once everything in it has been written. It only overwrites a character that hasn't been saved since, so it can never roll anyone back.
:::

## The money log

Every coin that moves gets a row in `sb_money_log`. On a busy server that's thousands of rows a day, and by default they're kept for ever.

To keep only recent history, set `economy.moneyLogDays` in `core.json`:

```json
{ "economy": { "moneyLogDays": 90 } }
```

Once an hour sb-core then deletes rows older than that, oldest first and a few thousand at a time, so the table is never locked for long. `0` (the default) keeps everything. Pruning only ever touches the log: balances live on the character.

### Logging out and straight back in

A character is locked while they're being saved. Picking a character (`characters.select`) or paying someone offline (`money.addOffline`) while that character's save is still going waits for it to finish first, usually a few milliseconds. That's what stops a quick logout and rejoin from loading an old copy, or an offline payment landing just as a logout save overwrites it.

## Slow queries

Any query slower than `database.slowQueryMs` (1000 ms by default) gets a warning in the console with how long it took and the start of the query. You get at most one every 10 seconds, with a count of the ones it skipped, so a struggling database shows up without burying everything else. Set it to `0` to turn the warning off.

```
[sb-core] slow query: 1840 ms for select * from `sb_money_log` where ... (and 3 more slow ones since the last warning)
```

## Migrations

You never run SQL by hand to install or update Spell-Box. The core and each module carry their own migrations, which are small numbered steps that each run exactly once.

Each owner's migrations are tracked separately in the database, so `sb-school` can add a table without `sb-core` knowing or caring, and so can your resource.

If one ever fails, the console names the migration and the database's own error, and nothing after it is applied. Fix the cause and restart, and it picks up from there.

## Connections your resource holds

A transaction holds one connection from the pool until it commits or rolls back. sb-core keeps an eye on those:

- A held connection nobody has run a query on for 30 seconds gets a warning in the console, with the last query that ran on it, so you can tell whose it is.
- After two minutes of that it is rolled back and taken back, with an error in the console. That is what happens when a resource is stopped, or throws, in the middle of a transaction.
- A connection handed back with a transaction still open is rolled back first, so the next query on it doesn't end up inside someone else's half-finished work.

You'll never see any of this if you use `db.transaction().execute(async (trx) => { ... })`, which always ends the transaction for you. Don't wait on a player (a menu, a progress bar) inside one.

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
| `sb_house_points_log` | sb-school | This term's awards and deductions (who, how many, why), for the planner's House Cup page. Emptied when a term ends. |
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

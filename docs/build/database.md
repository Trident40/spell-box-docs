# Your own tables

Metadata is great for a few facts about one character. When you need more than that (shop stock, owned houses, a mail system) give your resource its own tables in the Spell-Box database.

You get this through `sb.database`. There's no connection to set up and no credentials to ask the server owner for.

## Make a table

Tables are made with migrations: small named steps that each run exactly once.

```ts
import { waitForSpellBox } from '@spellbox/sdk';

waitForSpellBox().then(async (sb) => {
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

  // tables are ready from here on
});
```

The first argument is the owner, and it should be your resource's name. Migrations are tracked per owner, so yours never tangle with anyone else's.

## Change a table later

Add a new migration. **Never edit one that's shipped**: it has already run on people's servers and won't run again.

```ts
await sb.database.migrate('honeydukes', {
  '0001_stock': { /* unchanged */ },
  '0002_prices': {
    async up(db) {
      await db.schema.alterTable('honeydukes_stock')
        .addColumn('price', 'integer', (c) => c.notNull().defaultTo(0))
        .execute();
    },
  },
});
```

They run in name order, which is why the numbers at the front matter.

## Query it

`sb.database.db` is a [Kysely](https://kysely.dev) query builder:

```ts
const { db } = sb.database;

// read
const stock = await db.selectFrom('honeydukes_stock').selectAll().where('count', '>', 0).execute();

// insert
await db.insertInto('honeydukes_stock').values({ item: 'sugar_quill', count: 40, price: 87 }).execute();

// update
await db.updateTable('honeydukes_stock')
  .set((eb) => ({ count: eb('count', '-', 1) }))
  .where('item', '=', 'sugar_quill')
  .where('count', '>', 0)
  .execute();

// delete
await db.deleteFrom('honeydukes_stock').where('count', '=', 0).execute();
```

Values are always sent as parameters, so there's no SQL injection to worry about as long as you use the builder.

### Typed tables

Tell Kysely what your tables look like and it'll autocomplete columns and catch typos:

```ts
import type { Kysely } from 'kysely';

interface Tables {
  honeydukes_stock: { item: string; count: number; price: number };
}

const db = sb.database.db as Kysely<Tables>;
```

### Transactions

For anything that has to happen all together or not at all:

```ts
await db.transaction().execute(async (trx) => {
  await trx.updateTable('honeydukes_stock').set((eb) => ({ count: eb('count', '-', 1) })).where('item', '=', item).execute();
  await trx.insertInto('honeydukes_sales').values({ item, citizen_id: player.citizenId, at: new Date().toISOString() }).execute();
});
```

## Write it so it runs on both databases

Server owners run MySQL. You'll probably develop on SQLite. Stick to the builder and the common column types and the same code works on both:

| Use | Avoid |
| --- | --- |
| `varchar(n)`, `integer`, `text`, `boolean` | Vendor-only types |
| ISO strings for dates (`new Date().toISOString()`) | `NOW()` and friends |
| JSON stored as `text` and parsed in code | JSON operators in SQL |

If you really do need to know, `sb.database.dialect` is `'mysql'` or `'sqlite'`.

## Rules of thumb

- **Prefix your tables** with your resource name: `honeydukes_stock`, not `stock`.
- **Key on `citizenId`** for anything about a character, or the Spell-Box id for anything about an account. Never a session number or `source`.
- **Don't write to the `sb_*` tables.** Characters in play live in memory and the next save overwrites you. Use the API.
- **Don't block start-up for long.** Run your migrations, then get out of the way.
- **Index what you search by.** If you look rows up by `citizen_id`, add an index in the migration.

```ts
await db.schema.createIndex('honeydukes_sales_citizen').on('honeydukes_sales').column('citizen_id').execute();
```

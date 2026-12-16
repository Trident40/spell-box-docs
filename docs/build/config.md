# Config for your resource

Server owners shouldn't have to read your code to change a price. Give them a file.

The SDK has a helper that does what every Spell-Box module does: reads `config/<name>.json` from your resource folder, writes it with your defaults if it isn't there yet, and refuses to boot with a clear message if someone breaks it.

## `loadConfig`

It's a separate import, because it uses Node's file system and so only works on the server:

```ts
import path from 'node:path';
import { loadConfig } from '@spellbox/sdk/config';
import { z } from 'zod';

const schema = z.object({
  quillPrice: z.string().default('3s'),
  openAllNight: z.boolean().default(false),
  restockMinutes: z.number().int().min(1).default(30),
});

// dist/server.js -> the resource folder, where config/ lives
const resourceDir = path.resolve(__dirname, '..');

const config = loadConfig(resourceDir, 'honeydukes', schema, {
  quillPrice: '3s',
  openAllNight: false,
  restockMinutes: 30,
});
```

The arguments are your resource's folder, the file's name (without `.json`), a schema, and the defaults to write on first run.

There's an optional fifth: a function to log with, so the "wrote default config" line shows up under your resource's name.

```ts
const log = sb.logger('honeydukes');
const config = loadConfig(resourceDir, 'honeydukes', schema, defaults, (m) => log.info(m));
```

## What owners get

- **First run:** `config/honeydukes.json` appears, filled with your defaults. A fresh server boots with no setup at all.
- **After that:** their file is read and never overwritten, so updating your resource doesn't wipe their settings.
- **A typo:** the server stops with a message that names the file and the field.

```
config/honeydukes.json is invalid:
  - restockMinutes: Too small: expected number to be >=1
```

## The schema

Anything with a `safeParse` method works. [Zod](https://zod.dev) is what the built-in modules use, and it's a good choice: give every field a `.default()` and owners can delete lines they don't care about.

Don't want a dependency? Write the check by hand. It only has to return one of two shapes:

```ts
import { loadConfig, type ConfigSchema } from '@spellbox/sdk/config';

interface Config { quillPrice: string; restockMinutes: number }
const DEFAULTS: Config = { quillPrice: '3s', restockMinutes: 30 };

const schema: ConfigSchema<Config> = {
  safeParse(raw) {
    const c = { ...DEFAULTS, ...(raw as object) };
    if (typeof c.restockMinutes !== 'number' || c.restockMinutes < 1) {
      return { success: false, error: { issues: [{ path: ['restockMinutes'], message: 'should be 1 or more' }] } };
    }
    return { success: true, data: c };
  },
};
```

## Money in config

Let owners write money the way Spell-Box's own config does (`25`, `"25g"`, `"2g 8s"`) and turn it into Knuts with `parseCoins`:

```ts
import { parseCoins } from '@spellbox/sdk';

const price = parseCoins(config.quillPrice);   // "3s" -> 87
if (price === null) throw new Error(`config/honeydukes.json: "${config.quillPrice}" isn't an amount of money`);
```

With Zod you can do it inside the schema, so the mistake is reported like any other:

```ts
const money = z.union([z.number().min(0), z.string()]).transform((v, ctx) => {
  const knuts = parseCoins(v);
  if (knuts === null || knuts < 0) {
    ctx.addIssue({ code: 'custom', message: `"${v}" isn't an amount of money. Try 25, "25g" or "2g 5s 10k".` });
    return z.NEVER;
  }
  return knuts;
});
```

## A few habits worth having

- **Defaults should just work.** Someone dropping your resource in for the first time shouldn't have to edit anything.
- **Never rename a setting quietly.** Owners' files still have the old name. Read both for a while.
- **Don't put secrets in defaults.** If you need an API key, leave it empty and say so in the log when it's missing.

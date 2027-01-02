# Installing

This takes about ten minutes, and most of that is making a database. There's nothing to compile on the server and no `npm install` to run: every resource comes already built, with the MySQL driver baked into `sb-core`.

## What you need

- **An ArcaneMP server**, version 1.18.2 or newer (checked against 1.20.0).
- **Node 22.5 or newer** on whatever runs the server's scripts. (Node 22 is the minimum; 22.5+ if you want the SQLite option, which uses Node's built-in `node:sqlite`.)
- **MySQL 8+ or MariaDB 10.6+.**

## 1. Drop the resources in

Already running Spell-Box and only need creature pens? See the [standalone download for sb-creatures](/modules/sb-creatures#standalone-download).

For [two-way mirrors](/modules/sb-mirrors), start `sb-mirrors` after `sb-core` and `sb-ui`, before `sb-shops`. Give mirrors to players or add them to a shop catalogue.

For [voice casting](/modules/sb-voicecast), start `sb-voicecast` after `sb-core`, `sb-ui` and `sb-spells`. It needs ArcaneMP 1.21 or newer.

For [Ministry licences](/modules/sb-ministry), start `sb-ministry` after `sb-core` and `sb-ui`. Keep the existing Ministry job. Officer inspections use the optional `sb-auror`.

Grab the latest `spell-box-x.y.z.zip` from [GitHub Releases](https://github.com/Trident40/spell-box/releases) (new builds are announced on the [Spell-Box Discord](https://discord.gg/tkCjNeGZY6) too). Open it, and copy every `sb-*` folder from its `resources` folder into your server's `resources` folder, so you end up with `resources/sb-core`, `resources/sb-ui` and so on, sitting next to whatever you already have.

```
resources/
  sb-core/          required, everything else needs it
  sb-ui/
  sb-login/
  sb-characters/
  sb-school/
  sb-sorting/
  sb-spells/
  sb-voicecast/
  sb-jobs/
  sb-gringotts/
  sb-inventory/
  sb-leveling/
  sb-billboards/
  sb-shops/
  sb-housing/
  sb-owlpost/
  sb-mirrors/
  sb-ministry/
  sb-creatures/
  sb-potions/
  sb-prophet/
  sb-3rdeye/
  sb-auror/
  sb-wizengamot/
  sb-crime/
  sb-stmungos/
  sb-admin/
  sb-menu/
```

::: warning Don't rename the folders
The modules find `sb-core` by name, and it's set to start before everything else. Rename it and nothing can find it. The same goes for `sb-ui`: `sb-jobs`, `sb-gringotts`, `sb-shops` and `sb-housing` start after it, and won't start without it.
:::

You don't have to run all twenty-eight. `sb-core` is the only one that's required. See [the modules](/modules/) for what happens when you leave each one out.

The zip also has an `sdk` folder and an `examples` folder. Those are for building your own resources (see [Your first resource](/build/your-first-resource)); the server doesn't need them.

If you're already running something else that draws a character screen or a HUD, take it out first so the two don't fight over the screen.

## 2. Make a database

Log in to MySQL as root and run:

```sql
CREATE DATABASE spellbox CHARACTER SET utf8mb4;
CREATE USER 'spellbox'@'localhost' IDENTIFIED BY 'something-long-and-random';
GRANT ALL ON spellbox.* TO 'spellbox'@'localhost';
```

If MySQL lives on another machine, swap `localhost` for the game server's IP (or `%`) in both lines.

That's all. You don't make any tables: `sb-core` creates them and keeps them up to date on its own.

## 3. Start once (it's meant to complain)

Start the server. The first time each resource runs it writes its own `config/` folder full of defaults. `sb-core` will then tell you it can't log in to MySQL, because the password in the fresh config is still `change-me`. That's expected. Stop the server.

## 4. Fill in the database details

Open `resources/sb-core/config/core.json` and put your details in the `database.mysql` block:

```json
{
  "database": {
    "driver": "mysql",
    "mysql": {
      "host": "127.0.0.1",
      "port": 3306,
      "user": "spellbox",
      "password": "something-long-and-random",
      "database": "spellbox",
      "connectionLimit": 20
    }
  }
}
```

Leave everything else alone for now. There's a full tour of this file in the [config reference](/reference/config#core-json).

## 5. Start for real

Start the server again. In the console you'll see `sb-core` connect, run its migrations, and the other `sb-*` resources come up after it. Try these two in the server console to check it's alive:

```
spellbox players
spellbox save
```

## 6. Make yourself the owner

Join the server and make your account on the login screen. Then type this in chat:

```
/id
```

It shows your session number and your Spell-Box id (it looks like `SB-7KQ2MX`). Now, in the **server console**:

```
sbadmin role add SB-7KQ2MX owner
```

You can use your account name there instead of the id if that's easier. Or, if you'd rather it lived in config, put the id in `core.json` and restart:

```json
"permissions": { "owners": ["SB-7KQ2MX"] }
```

Type `/help` in chat and you'll see every command you now have. Press **F7** for the staff menu.

### The web panel

sb-admin also runs a staff panel you open in your browser. Type `/panel` in game for a one-time login link. To reach it from another PC, open TCP port **40125** on your box (or change `web.port` in `sb-admin/config/admin.json`). More on the [sb-admin page](/modules/sb-admin#the-web-panel).

That's you installed. Head to [First hour on your server](/guide/first-hour) for what to set up next.

## Just having a look? Use SQLite

If you only want to click around on your own machine, you can skip MySQL completely. After the first start, set this in `core.json`:

```json
"database": { "driver": "sqlite" }
```

The data goes in `resources/sb-core/spellbox.db`. It's great for poking at things and for developing resources. Don't put players on it though, MySQL is what handles a few hundred people at once.

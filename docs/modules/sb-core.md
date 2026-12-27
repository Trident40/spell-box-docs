# sb-core

<div class="api-meta"><span class="tag">Required</span><span class="tag server">Server</span><span class="tag client">Client</span></div>

The heart of Spell-Box. It holds accounts, characters, money, items, the lists of jobs and gangs, permissions and the database, and it hands out the API every other `sb-*` resource (and yours) is built on.

On its own it draws only one thing, the [error box](/core/error-box), and adds little gameplay. That's on purpose: the screens, the school, wages and staff tools each live in their own resource so you can swap any of them out.

Each piece has its own page in [How the core works](/core/overview). This page is the quick reference.

## What it does

- Gives every player a [Spell-Box account](/core/accounts), a session number, and checks their login.
- Loads, saves and creates [characters](/core/characters), and enforces the rules about them.
- Moves [money](/core/money) and logs every coin.
- Owns the [item list](/core/items) and each character's slots.
- Owns the [jobs and gangs](/core/jobs-and-gangs) lists and checks requirements.
- Checks [permissions](/core/permissions).
- Runs the [event bus, callbacks and commands](/core/events-and-callbacks).
- Decides [who has the mouse and keyboard](/core/focus-manager).
- Shows script errors from every resource in a [red box with a copyable report](/core/error-box).
- Connects to [the database](/core/database) and runs migrations.

## Config

Four files in `sb-core/config/`. Full details on the [config reference](/reference/config#sb-core).

| File | What's in it |
| --- | --- |
| `core.json` | Database, the login screen, languages, the error box, the server count, character limits, starting money and stage, money accounts, the default job, roles and owners. |
| `items.json` | Every item: label, weight, whether it stacks or can be used. |
| `jobs.json` | Jobs, their grades and pay, and what you need to get them. |
| `gangs.json` | Same idea as jobs, for gangs. |

`sb-core` never overwrites these once they exist. Break one and it tells you exactly which field is wrong when the server starts.

## Commands

| Command | Who | Does |
| --- | --- | --- |
| `/help` | Anyone | Every command you're allowed to use, from every resource. |
| `/id` | Anyone | Your session number and Spell-Box id. |
| `/me` | Anyone with a character | Your character at a glance. |
| `/language [code]` | Anyone | Pick the [language](/core/languages) Spell-Box speaks to you in. Works on the login screen too. |
| `/sbaccount info\|unlock\|reset\|unlink <who>` | `admin.accounts` | [Account tools](/core/accounts#staff-tools). |
| `/errors` | Anyone | Opens the [error log](/core/error-box). **F10** does the same. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | A harmless test error, to see the [error box](/core/error-box) working. |

### Server console

| Command | Does |
| --- | --- |
| `spellbox save` | Saves every character in play with unsaved changes, right now, and says how many and how long it took. |
| `spellbox stats` | Who's in play, the database (connections busy, queries waiting, slow queries), how the save and money-log queues are doing, writes that were tried again, characters with changes still waiting for the database, rate-limit buckets and event listeners held, and memory use. |
| `spellbox players` | Lists who's in play, with session numbers. |
| `sbaccount info\|unlock\|reset\|unlink <who>` | The same account tools as in game. |
| `sbcheck [session]` | Asks players' games [what has their mouse and keyboard](/core/focus-manager#when-a-cursor-does-get-stuck-sbcheck). |
| `sberrors [ref]` | The last [errors](/core/error-box), or one in full. |
| `sbmodules` | Prints the [start-up summary](#the-start-up-summary) again: what's running now, what failed, what isn't installed. |

## The start-up summary

A few seconds after the server starts, once the other resources have had their turn, sb-core prints one block that tells you what you're running:

```
[sb-core] INFO ---- Spell-Box 0.2.37 on ArcaneMP 1.18.2 ----
[sb-core] INFO   database       mysql 127.0.0.1:3306/spellbox (pool of 20)
[sb-core] INFO   sign-in        login screen (username, password and PIN)
[sb-core] INFO   language       en (players can pick from 12)
[sb-core] INFO   loaded         9 item(s), 10 job(s), 1 gang(s)
[sb-core] INFO   started        sb-3rdeye, sb-admin, sb-characters, sb-core, sb-gringotts, ... (13)
[sb-core] WARN   FAILED         sb-school: config/school.json is invalid
[sb-core] INFO   not started    sb-shops. It is in the resources folder but didn't start: add it to the server's resource list, or look for an error above.
[sb-core] INFO   not installed  sb-auror (optional)
[sb-core] INFO ----
```

- **started** is every `sb-*` resource the game reported as running.
- **FAILED** is one that started but couldn't finish setting itself up, with the reason. Its own error is further up in the console.
- **not started** is a folder that's there but isn't running: usually it's missing from the server's resource list.
- **not installed** lists the Spell-Box modules you've left out. That's fine, they're optional. Only `sb-core` and `sb-ui` are needed, and a missing one of those is a warning.
- **recovered** shows up when the last run left [unsaved changes](/core/database#when-the-database-has-a-bad-moment) behind and they've now been written.

After that, a resource starting or stopping gets a line of its own. `sbmodules` in the console prints the block again whenever you want it.

## What it tells you in the console

Besides errors, sb-core keeps a short running story of the server:

- which character loads for whom, when they leave, and how long they played,
- a warning if the once-a-minute save runs slow, and [any slow query](/core/database#slow-queries),
- on shutdown, how many characters it saved,
- a clear line on what's wrong when it [can't reach MySQL](/guide/troubleshooting#sb-core-says-it-can-t-log-in-to-mysql) or a migration fails.

A callback that gets input it doesn't accept is turned away with a short warning in the console, not a red error box.

## What it won't take from a client

Everything a player's game sends is checked before any resource sees it:

- Every callback has its own per-second limit, and one player can't have more than 24 requests running at once, so a client spamming a slow request can't pile them up.
- Chat commands are limited to a short burst and then four a second. Past that the player is told to slow down, once.
- Language picks, error reports and input reports each have their own limits.
- Requests that aren't the right shape are dropped without an answer.

## Restarting one resource

You can restart a single `sb-*` resource without restarting `sb-core`. Event listeners and timers the old copy registered are left behind, and the bus can't see whose they were, so it works them out: a listener (or timer) that was added before a resource stopped and has failed every time since is dropped after five goes, with a line in the console. A listener that just has a bug is never dropped. After a big update, restarting the whole server is still the clean way.

## What it exports

Two things, which is what the SDK helpers fetch for you:

| Export | Where | Get it with |
| --- | --- | --- |
| `core` | Server | [`waitForSpellBox()` / `getSpellBox()`](/api/server) |
| `client` | Client | [`getSpellBoxClient()`](/api/client) |

## Events it fires

`account:connected`, `account:disconnected`, `character:created`, `player:loaded`, `player:unloaded`, `player:moneyChanged`, `player:jobChanged`, `player:gangChanged`, `player:dutyChanged`, `player:stageChanged`, `player:itemUsed`, `player:appearanceChanged` and `player:languageChanged`. Arguments for each are on the [events reference](/reference/events).

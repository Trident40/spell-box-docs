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
| `spellbox stats` | Who's in play, how the save and money-log queues are doing, rate-limit buckets held, and memory use. |
| `spellbox players` | Lists who's in play, with session numbers. |
| `sbaccount info\|unlock\|reset\|unlink <who>` | The same account tools as in game. |
| `sbcheck [session]` | Asks players' games [what has their mouse and keyboard](/core/focus-manager#when-a-cursor-does-get-stuck-sbcheck). |
| `sberrors [ref]` | The last [errors](/core/error-box), or one in full. |

## What it tells you in the console

Besides errors, sb-core keeps a short running story of the server:

- which character loads for whom, when they leave, and how long they played,
- a warning if the once-a-minute save runs slow, and [any slow query](/core/database#slow-queries),
- on shutdown, how many characters it saved,
- a clear line on what's wrong when it [can't reach MySQL](/guide/troubleshooting#sb-core-says-it-can-t-log-in-to-mysql) or a migration fails.

A callback that gets input it doesn't accept is turned away with a short warning in the console, not a red error box.

## What it exports

Two things, which is what the SDK helpers fetch for you:

| Export | Where | Get it with |
| --- | --- | --- |
| `core` | Server | [`waitForSpellBox()` / `getSpellBox()`](/api/server) |
| `client` | Client | [`getSpellBoxClient()`](/api/client) |

## Events it fires

`account:connected`, `account:disconnected`, `character:created`, `player:loaded`, `player:unloaded`, `player:moneyChanged`, `player:jobChanged`, `player:gangChanged`, `player:dutyChanged`, `player:stageChanged`, `player:itemUsed`, `player:appearanceChanged` and `player:languageChanged`. Arguments for each are on the [events reference](/reference/events).

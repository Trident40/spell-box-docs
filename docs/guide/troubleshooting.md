# Something broke

The usual suspects, and what to do about each.

## sb-core says it can't log in to MySQL

On a brand new install that's normal, see [step 3 of installing](/guide/installation#_3-start-once-it-s-meant-to-complain). The message names the code MySQL gave and adds a line on what it usually means:

| Code | Usually means |
| --- | --- |
| `ER_ACCESS_DENIED_ERROR` | Wrong user or password, or that user isn't allowed to connect from this machine. |
| `ER_BAD_DB_ERROR` | The database doesn't exist yet. Create it first. |
| `ER_DBACCESS_DENIED_ERROR` | The user exists but isn't allowed to use that database. `GRANT ALL` on it. |
| `ECONNREFUSED` | Nothing is listening on that address and port. Is MySQL running? |
| `ENOTFOUND` | The host name doesn't resolve. Check `host` for a typo. |
| `ETIMEDOUT` | The connection timed out. A firewall, or the wrong host. |

Codes that won't fix themselves (a wrong password, a missing database, a bad host name) stop straight away instead of retrying. Otherwise check the `database.mysql` block in `sb-core/config/core.json`:

- Is the password right? The default `change-me` is a placeholder.
- Is MySQL on another machine? Then the user has to be allowed from the game server's address, not just `localhost`.
- Can you connect with the same details from the command line? `mysql -u spellbox -p spellbox`

## "config/whatever.json is invalid"

Spell-Box checks every config file when it starts and refuses to boot on a bad one. That's deliberate: better a clear message at start-up than a strange bug three hours later. The message names the file and the exact field:

```
config/core.json is invalid:
  - characters.maxCharacters: Too big: expected number to be <=10
```

Fix that field and start again. If it says the file "is not valid JSON", you've probably got a trailing comma or a missing quote.

## Another resource says sb-core isn't running

Three things to check:

1. The folder is called exactly `sb-core`.
2. `sb-core` itself started. Scroll up in the console, its own error will be above this one.
3. If it's *your* resource, `sb-core` is in its `resourceDependencies`. See [Your first resource](/build/your-first-resource#_1-set-up).

## "These resources aren't Spell-Box x.y.z"

`sb-core` found an `sb-*` folder from a different release. Mixing releases can cause odd bugs, because the resources expect each other's newest features. Replace that resource's `dist/` and `package.json` with the ones from the release `sb-core` is on, then restart. See [Updating](/guide/updating#versions).

## A player got a red box in the corner

That's the [error box](/core/error-box): a script broke and Spell-Box is telling them. Ask them to press **F10**, click the error and paste it to you. The report has a reference like `S-Q4XH2P` or `C-7K2M9Q`; type `sberrors S-Q4XH2P` in the server console for the full error and stack.

Want to see one without anything being broken? `/testerror`.

## A player's cursor is stuck on screen

Type this in the **server console**:

```
sbcheck
```

Or `sbcheck 3` for just the player with session number 3. It asks their game what has the mouse and keyboard and prints the answer in plain words: which screen is open, whether a closed page still has a text box focused, and whether some resource holds a control lock. Players can type `/sbcheck` in chat for the same report.

Spell-Box's own screens all go through [the focus manager](/core/focus-manager), which always takes input back. If the report says a control lock is held, that's another resource on your server, because Spell-Box never takes one.

## A player forgot their PIN or password

Forgot the PIN: they can fix that themselves. On the PIN screen there's a *Forgot your PIN?* link, and their password sets a new one.

Forgot both, or got locked out:

```
sbaccount unlock <who>
sbaccount reset <who>
```

`unlock` clears a lockout. `reset` wipes the password and PIN, and the next time they join from a PC that's already linked to the account they choose new ones. More on the [accounts page](/core/accounts#staff-tools).

## The console says a save failed

```
[sb-core:players] ERROR saving character K7M2QX9A failed (kept in memory, tried again shortly)
```

The database didn't take a write, and sb-core had already tried it three times. Nothing is lost: the character keeps their changes in memory and the save is tried again every few seconds. The error underneath says why (the database is down, the disk is full, the user lost a permission).

If a character leaves, or the server stops, before the database is back, their changes go to `unsaved-characters.json` in the `sb-core` folder and are written when it returns or at the next start. Leave that file where it is. More in [When the database has a bad moment](/core/database#when-the-database-has-a-bad-moment).

## "All database connections are busy"

Every connection in the pool was in use and a query had to wait. Once in a while on a full server is normal. If it keeps coming up, look for [slow query](/core/database#slow-queries) warnings first (a slow query holds its connection the whole time), then raise `database.mysql.connectionLimit`. `spellbox stats` shows how many connections are busy right now.

## Which modules are actually running?

Type `sbmodules` in the server console. It prints the [start-up summary](/modules/sb-core#the-start-up-summary): what started, what failed and why, what's in the folder but not running, and which optional modules you don't have.

## Players can't open a door (the kitchens, for example)

That's the game, not Spell-Box. Nobody joins with a story save, so doors the story unlocks stay locked. Stand at the door, type `/doors`, then `/door unlock <number>`. It needs `admin.doors`, and it's saved. [How it works](/modules/sb-admin#doors).

## A staff command says I'm not allowed

Type `/id` and check the Spell-Box id matches what's in `permissions.owners`, or that the role you were given actually includes the permission the command wants. The [permissions reference](/reference/permissions) lists which command needs what.

## A command says "Pick a character first"

Most commands need a character in play. The ones that work on the character screen are marked on the [commands page](/reference/commands).

## Still stuck?

Type `sberrors` in the console for the latest errors. Then set `"logLevel": "debug"` in `core.json`, restart, and read what `sb-core` prints while the problem happens. Then open an issue with that log, your ArcaneMP version, and what you were doing, or bring it to the [Spell-Box Discord](https://discord.gg/tkCjNeGZY6).

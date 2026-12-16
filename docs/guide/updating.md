# Updating

Updating Spell-Box is mostly "replace the built files and restart".

## The short version

1. Stop the server.
2. Take a backup of your database. (You should be doing this anyway. `mysqldump spellbox > backup.sql` takes seconds.)
3. In each `sb-*` folder, replace the `dist/` folder and `package.json` with the ones from the new release.
4. **Keep your `config/` folders.** Don't copy over them.
5. Start the server.

## What happens to my config?

Nothing. Spell-Box never overwrites a config file once it exists, so your settings survive every update.

New settings get their defaults automatically even though they're not in your file yet. If you want to change one, add it to your file by hand. The [config reference](/reference/config) always lists every field.

## What happens to my database?

`sb-core` and the modules run their own migrations when they start. Each migration runs exactly once and is tracked in the database, so a new version just applies whatever it's missing and carries on. There's no reset and nothing to run by hand.

## Restart the server, not just the resource

After updating, restart the whole server and have players rejoin. Restarting single resources while people are connected can leave their client running the old scripts.

## New resources in a release

If a release adds a new `sb-*` folder, copy the whole folder in. It writes its own `config/` the first time it runs, same as on a fresh install.

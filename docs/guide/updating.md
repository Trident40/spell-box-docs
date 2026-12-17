# Updating

Updating Spell-Box is mostly "replace the built files and restart".

## The short version

New releases go up on [GitHub Releases](https://github.com/Trident40/spell-box/releases) and get announced on the [Spell-Box Discord](https://discord.gg/tkCjNeGZY6).

1. Stop the server.
2. Take a backup of your database. (You should be doing this anyway. `mysqldump spellbox > backup.sql` takes seconds.)
3. In each `sb-*` folder, replace the `dist/` folder and `package.json` with the ones from the new release's `resources` folder.
4. **Keep your `config/` folders.** Don't copy over them.
5. Start the server.

## Versions

Spell-Box has one version number, and every `sb-*` resource in a release carries it in its `package.json`. When `sb-core` starts, the first thing it prints is that version:

```
[sb-core] Spell-Box 0.2.28 starting on ArcaneMP 1.18.2
```

If any `sb-*` folder next to `sb-core` has a different version, it says so straight after:

```
[sb-core] these resources aren't Spell-Box 0.2.28: sb-school (0.2.27). Update every sb-* folder from the same release (dist/ and package.json) so they match.
```

That's a warning, not an error, and the server keeps going. It almost always means a folder got missed during an update. Copy that resource's `dist/` and `package.json` from the release and restart.

## What happens to my config?

Nothing. Spell-Box never overwrites a config file once it exists, so your settings survive every update.

New settings get their defaults automatically even though they're not in your file yet. If you want to change one, add it to your file by hand. The [config reference](/reference/config) always lists every field.

## What happens to my database?

`sb-core` and the modules run their own migrations when they start. Each migration runs exactly once and is tracked in the database, so a new version just applies whatever it's missing and carries on. There's no reset and nothing to run by hand.

## Restart the server, not just the resource

After updating, restart the whole server and have players rejoin. Restarting single resources while people are connected can leave their client running the old scripts.

## New resources in a release

If a release adds a new `sb-*` folder, copy the whole folder in. It writes its own `config/` the first time it runs, same as on a fresh install.

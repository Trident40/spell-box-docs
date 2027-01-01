# Updating

Updating Spell-Box is mostly "replace the built files and restart".

## The short version

New releases go up on [GitHub Releases](https://github.com/Trident40/spell-box/releases) and get announced on the [Spell-Box Discord](https://discord.gg/tkCjNeGZY6).

1. Stop the server.
2. Take a backup of your database. (You should be doing this anyway. `mysqldump spellbox > backup.sql` takes seconds.)
3. In each `sb-*` folder, replace the `dist/` folder and `package.json` with the ones from the new release's `resources` folder. Both, every folder, every time: `package.json` is also where a resource tells the server which scripts and pages it has.
4. **Keep your `config/` folders.** Don't copy over them.
5. Start the server.

When a release adds a whole new resource, copy its folder in as well and list it in your server config. The [changelog](/guide/changelog) says when that's needed. The latest one: `sb-sorting` (the Sorting Hat, split out of `sb-school` after 0.2.38). Without it new students arrive unsorted. See [Updating from 0.2.38 or older](/modules/sb-sorting#updating-from-0-2-38-or-older). Also new and optional: [`sb-wizengamot`](/modules/sb-wizengamot) (trials before the Wizengamot), which goes after `sb-auror`.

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

## When a module gains a page

Sometimes a module that only ran on the server gets a client script and a page of its own. In 0.2.35 that's sb-gringotts and sb-jobs. Nothing extra to do: the new files are inside the new `dist/`, and the new `package.json` lists them. If you copy only `dist/` and keep the old `package.json`, the server never loads the new page, and `/gringotts` or `/job` quietly do nothing on screen.

Pages like these need `sb-ui`, so keep it running.

## New resources in a release

If a release adds a new `sb-*` folder, copy the whole folder in. It writes its own `config/` the first time it runs, same as on a fresh install.

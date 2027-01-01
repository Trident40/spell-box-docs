# sb-menu

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

The quick menu. One key opens a small hub that lists everything your character can open right now, so nobody has to remember chat commands: the satchel, the spellbook, the school planner, Gringotts, your job, the Auror Office, report to staff, language, character select. The Spell-Box keys are listed beside it.

It's optional. Leave it out and every other resource works exactly as before. Put it in and it lists only what your server actually runs.

## Using it

- **F6** or `/menu` opens it.
- Arrow keys move, Enter opens, Esc closes. Start typing to filter.
- "Character select" wants a second press, so nobody leaves by accident.

Picking an entry closes the menu and runs the same chat command the player would have typed (`/job`, `/gringotts`, `/spells`...). Every rule that command has still applies, because it *is* that command.

The key is a normal keybind: players can move it in the game's Controls, under your server's name. `key` in `menu.json` sets the default.

::: tip Why F6?
F1 to F4 switch spell sets in the game and M is the map. F5, F7, F8 and F10 are other Spell-Box keys, and F9 and F12 can't be bound at all. F6 is the one that's free.
:::

## What's on it

| Section | Entries | Shown when |
| --- | --- | --- |
| Yourself | Satchel, Spellbook, Level | The resource is running. |
| Hogwarts | School planner | Students. |
| | Timetable, House Cup | `sb-school` is running. |
| Work and coin | Gringotts | Graduates. |
| | Your job, Job board | `sb-jobs` is running. |
| | Your staff | The top grade of a job (the boss). |
| | Auror Office | An officer who has powers right now. |
| Help and settings | Report to staff | `sb-admin` is running. Asks what happened first. |
| | Language, Character select | Always. |
| Staff | Staff menu | Accounts with `admin.panel`. |

An entry never shows for a resource you don't run: sb-menu checks that the command behind it is registered and that this player may use it.

## The Keys list

Open the quick menu to see the shortcuts available to your character. The list includes the five satchel hotbar slots in order. A dash marks an unbound slot. Staff and job shortcuts appear only when the corresponding role or feature makes them available.

Each module reads its own bindings from Controls when you open the menu. For example, if you move the satchel from **I** to **R**, the next time you open the menu you’ll see **R**. A resource without a live binding report can still supply a default. Set `showKeys: false` to hide the list and the shortcut hints.

Controls excludes Escape, F9, F12 through F24 and the mouse wheel. If a previously accepted setting uses one of these, the server logs a warning and uses the module’s default or leaves the action unbound. Settings that already failed validation still fail.

## Making it yours

Hide entries you don't want and add your own in `config/menu.json`:

```json
{
  "hide": ["housecup"],
  "entries": [
    { "id": "rules", "label": "Server rules", "command": "rules", "glyph": "scroll", "section": "help", "order": 1 }
  ]
}
```

`glyph` is any name from the [glyph set](/build/glyphs). `section` is `you`, `school`, `work`, `help` or `staff`, or your own heading.

## Config

`config/menu.json`:

| Setting | Default | What it does |
| --- | --- | --- |
| `key` | `"f6"` | The default key. Players can move it in Controls. |
| `showKeys` | `true` | Show the Keys list. |
| `hide` | `[]` | Entry ids you don't want listed. |
| `entries` | `[]` | Your own entries: `id`, `label`, `command`, and optionally `description`, `glyph`, `section`, `order`, `stage`, `permission`, `confirm`. |

Built-in ids: `satchel`, `spellbook`, `level`, `planner`, `timetable`, `housecup`, `gringotts`, `job`, `jobs`, `boss`, `auror`, `report`, `language`, `characters`, `staff`.

## Commands

| Command | Who |
| --- | --- |
| `/menu` | Anyone with a character: opens the quick menu. |

## For developers

Your resource can put its own screen on the menu in a few lines:

```ts
import { onMenu } from '@spellbox/sdk';

onMenu(sb, (menu) => menu.registerEntry({
  id: 'honeydukes:orders',
  label: 'Sweet orders',
  glyph: 'food',
  section: 'work',
  visible: (player) => player.data.job.name === 'honeydukes',
  command: 'orders',
}));
```

`onMenu` works whichever of you starts first, and does nothing on a server without sb-menu. Everything else is on the [quick menu API page](/api/menu).

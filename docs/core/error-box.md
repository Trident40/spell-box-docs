# The error box

When a script breaks, nobody should have to guess. Spell-Box shows the error to the player straight away, in a red box in the top-left corner, and gives them a one-click way to copy the whole thing and send it to you.

<img src="/img/error-boxes.jpg" alt="Red error boxes in the top-left corner" loading="lazy">

Each box says which resource broke, where (a client script, a server script or a UI page), the error, and a short reference like `C-7K2M9Q`. Your server console prints the same error under the same reference, so a player can paste "C-7K2M9Q" and you can find it.

## Copying an error

The boxes never take the mouse, so they can't get in the way of playing. To click one, the player presses **F10** (or types `/errors`) and the error log opens:

<img src="/img/error-log.jpg" alt="The error log, with one error copied and one showing its stack" loading="lazy">

Clicking an error copies a report like this to their clipboard:

````
```
Spell-Box error report (C-7K2M9Q)
Where:   sb-inventory, client script (satchel)
Error:   TypeError: Cannot read properties of undefined (reading 'slot')
Seen:    4 times, first 2026-12-17 00:58:12, last 2026-12-17 00:59:40
Player:  session 4, SB-7KQ2MX, character CIT10293
Version: Spell-Box 0.2.28, ArcaneMP 1.18.2
Stack:
  at useItem (sb-inventory/dist/client.js:212:18)
  at Object.use (sb-inventory/dist/client.js:240:5)
```
````

It's wrapped in a code block, so it pastes cleanly into Discord. **Copy all** copies every error in the log, **Details** shows the stack, and **Esc** (or F10 again) closes it.

The log works from the keyboard too: **↑** and **↓** move between errors, **Home** and **End** jump to the first or last, **Enter** copies the one you're on, and **→** / **←** show or hide its details. Players can move the key under Controls, in the section with your server's name. While the log is open the game's own pause menu is held shut, so Esc only closes the log.

## What gets caught

Everything in every `sb-*` resource, without you doing anything:

| Where | What |
| --- | --- |
| Client scripts | Anything logged with `console.error`, `Events.on` handlers that throw or reject, timers that throw. |
| UI pages | Script errors and unhandled promise rejections in any page built on `@spellbox/ui-kit`. |
| Server scripts | Commands, callbacks, `sb.on` listeners, `sb.every` timers, anything logged with `sb.logger(...).error`, and errors nothing caught at all. |

A server error that belongs to a player (their command broke, their callback failed) goes to that player. One that belongs to nobody, like a timer, goes to staff who are online.

Your own resources can join in with one line. See [catching your own errors](#your-own-resources) below.

## Keeping the noise down

- The same error again is the same box, with a count on it (`×20`), not twenty boxes.
- Boxes fade after `fadeSeconds` (12 by default). A thin line along the bottom shows how long is left.
- Only `maxOnScreen` boxes (3) show at once, newest on top. Older ones are still in the log.
- The console prints an error once a minute at most, then says how many more times it happened.
- A client can only send so many errors a second, and never the same one more than twice a minute.

## What players never see

Errors can carry things nobody outside your server should read, so there are two layers.

**Server errors are summarised for players.** By default a player who isn't staff sees "Something went wrong on the server" with the reference and the command that broke, never the error text or stack. Staff, and you, see the real thing.

**Everything a player sees is scrubbed.** Server folder paths are cut down to the resource (`sb-core/dist/server.js:120`), and passwords, tokens, connection strings (`mysql://user:pass@...`), stored hashes and IP addresses are blanked out. That goes for staff too.

The full, unscrubbed error is only ever in your server console.

## Settings

Under `errors` in `sb-core/config/core.json`:

```json
"errors": {
  "enabled": true,
  "show": "everyone",
  "serverDetail": "staff",
  "serverErrorsToStaff": true,
  "logClientErrors": true,
  "fadeSeconds": 12,
  "maxOnScreen": 3
}
```

| Setting | Default | What it does |
| --- | --- | --- |
| `enabled` | `true` | The whole thing on or off. |
| `show` | `"everyone"` | Who sees the boxes and the log: `everyone`, `staff` (players with `admin.errors`) or `off`. Your console still gets every error. |
| `serverDetail` | `"staff"` | Who sees the real text of server errors. `everyone` shows it, scrubbed, to players too. |
| `serverErrorsToStaff` | `true` | Server errors that aren't one player's go to staff who are online. |
| `logClientErrors` | `true` | Print players' client and page errors in your console, with who had them. |
| `fadeSeconds` | `12` | How long a box stays, up to 600. `0` keeps it until the log is opened. |
| `maxOnScreen` | `3` | Boxes on screen at once, 1 to 8. |

"Staff" means the `admin.errors` permission. Owners and the default `admin` role have it.

## Commands

| Command | Who | Does |
| --- | --- | --- |
| `/errors` | Anyone | Opens your error log. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | Makes a harmless test error so you can see it all working. No argument does all three. |
| `sberrors` | Server console | The last 15 errors with their references. |
| `sberrors <ref>` | Server console | One error in full, stack and all. |

## Your own resources

**Client scripts:** one line at the very top.

```ts
import { catchErrors } from '@spellbox/sdk';
catchErrors('honeydukes');
```

Your errors now show up labelled `honeydukes`. It changes nothing about how your code runs: errors are still thrown on exactly as before. It returns a function for errors you catch and want to show anyway:

```ts
const report = catchErrors('honeydukes');
report({ message: 'The shop had no stock list', context: 'shop' });
```

**Pages:** if your page uses `@spellbox/ui-kit` and you open it with [`createManagedView`](/api/views-and-focus), its errors are caught already.

**Server scripts:** errors in your commands, callbacks and `sb.on` listeners are reported for you, and so is anything you log with `sb.logger('honeydukes').error('restock failed', err)`. For anything else:

```ts
sb.errors.report(err, { source: player.source, context: 'restock' });
```

With `source`, that player sees it. Without, staff do. It returns the reference.

Not using Spell-Box's API in that file? `reportServerError('honeydukes', err)` from the SDK does the same, and does nothing if `sb-core` isn't running.

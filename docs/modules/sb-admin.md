# sb-admin

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span><span class="tag staff">Staff</span></div>

Everything your staff team needs, in two places: a menu in game (**F7**) and a web panel in your browser. Bans, warns, kicks, notes, player reports, spectating, noclip, a live console, staff roles and server restarts. It all lands in one history per player, so whoever's on shift next can see what happened before them.

## The staff menu

Press **F7** or type `/admin`. A panel opens on the left with six tabs:

| Tab | What's on it |
| --- | --- |
| **Main** | Toggles for noclip, invisible, god mode and session numbers over heads. Heal yourself, teleport to your map marker, copy your position. |
| **Players** | Everyone online with their ping and job. Click one to open their card. |
| **Reports** | What players sent with `/report`. Take one so the rest of the team knows you've got it, then close it with a note. The player's told. |
| **History** | Every ban, warn, kick and note, searchable. There's a filter for bans still in force. |
| **Log** | What the rest of the staff did, live. |
| **Server** | Announcements, scheduled restarts, game time and weather. |

The player card sits next to the menu. Up top are the buttons: message, go to, bring, send back, spectate, freeze, heal, give money, give an item, set a job, warn, kick, ban, note. Below that are their details (Spell-Box id, ping, map, character, money, IP and position) and their whole history.

Buttons only show for what your role allows. A moderator doesn't see Ban, for example.

### What the player sees

- **Warnings** aren't just a chat line. A box comes up in the middle of their screen, and they have to sit through it for a few seconds (`warns.holdSeconds`) and click *I understand*. If they were offline, it's waiting for them the next time they join. The history shows whether they've seen it.
- **Freeze** stops them moving and puts a little bar at the top of their screen so they know why.
- **Announcements** and **staff messages** drop in at the top of the screen and go in chat.
- **Kicks** and **bans** show the reason on the game's disconnect screen. A ban also shows its id, when it ends, and your appeal link if you set one.

All of that is translated into the player's [language](/core/languages). The staff side is English.

### Spectate

Your camera glides along behind the player, wherever they go. **Backspace** (or `/spectate` again) stops it and puts you back where you were. While you spectate, nobody can see you.

### Noclip

**F8** or `/noclip`. Fly through walls:

| Key | Does |
| --- | --- |
| W A S D | Move along where the camera looks |
| Space | Up |
| Ctrl | Down |
| Shift | Fast |
| Alt | Slow |

While it's on, nobody else can see you, nobody bumps into you and nothing hurts you. Turn it off and you're put down on the ground under where you are.

F7 and F8 are rebindable in the game's Controls (under your server's name).

## The web panel

The web panel runs inside sb-admin itself. There's nothing else to install.

**Logging in:** type `/panel` in game. You get a one-time link in chat (and on your clipboard). Open it in your browser and you're in, no passwords to look after. The very first time, before anyone has a role, type `sbadmin web` in the server console instead. That gives a code with full access.

**Opening it up:** it listens on port **40125**. Open that port on your box (TCP), or put it behind a reverse proxy and set `web.publicUrl` so the links point at the right address.

| Page | What's on it |
| --- | --- |
| **Dashboard** | Players online, a 24 hour player chart, the peak, memory, CPU, open reports, bans in force and the latest staff actions. |
| **Players** | Everyone online. Click one for the same card as in game. Search finds offline accounts too, so you can ban or note someone who isn't on. |
| **Reports** | The same as in game, with a live badge in the sidebar. |
| **History** | Every ban, warn, kick and note. |
| **Live console** | The server log as it happens, and a box to run console commands in (needs `admin.console`). |
| **Staff activity** | Who did what, from the game, the panel or the console. |
| **Staff roles** | Who has which role. Hand roles out or take them away (needs `admin.roles`). |
| **Server** | Announce, restart in a few minutes, kick everyone, game time and weather. |

A session lasts `web.sessionHours` (12). Every 15 seconds the panel checks the person still has `admin.panel`, so take someone's role away and they're out straight away. Login attempts are rate limited per IP. IPs and hardware ids only show to people with `admin.ban`.

## Bans

```
/ban 4 3d Duping Galleons through the satchel
/ban SB-7KQ2MX perm Hacking
/unban B-7KQ2MX Appeal accepted
```

Times are `30m`, `6h`, `3d`, `2w`, `1mo` or `perm`. You can ban someone who's offline by their Spell-Box id, from chat or from the web panel's search.

Every ban, warn, kick and note gets a short id: `B-` for bans, `W-` warns, `K-` kicks, `N-` notes. Players quote it when they appeal, and `/unban` takes it.

Bans stick to the Spell-Box account. With `bans.matchHardware` on (the default) they also stick to the PC's hardware id, so a fresh account doesn't get round them. If a banned player turns up on a new account, that account gets added to the ban. `bans.matchIp` does the same with IP addresses. It's off by default, because people share houses, uni networks and phone carriers.

The server owner can't be kicked, banned or frozen by anyone else.

## Reports

Any player can type:

```
/report someone is flying a broom through the library
/report 4 keeps casting Depulso at people in Hogsmeade
```

A number first names that player. Staff online get it straight away in both panels. If nobody's on, it's saved and waits on the Reports tab. There's a cooldown (`reports.cooldownSeconds`) so nobody can spam it.

## Restarts

`/restartin 15` (or the Server tab) counts down and warns everyone on screen at the minutes in `restarts.warnAt`. At zero everyone is saved and, with `restarts.exit` on, the server process stops, so your host or process manager brings it back up. `/restartin cancel` calls it off.

For daily restarts, put times in `restarts.times`, like `["06:00", "18:00"]` (the server's clock).

## Roles

Roles live in sb-core's `core.json` ([Permissions](/core/permissions)). Out of the box:

- `owner` and `admin` can do everything here.
- `moderator` covers the day-to-day: the menu, players, kick, warn, notes, history, reports, messages, spectate, freeze, teleport, heal, noclip and ids. No bans, money, items or server controls.

Every permission sb-admin uses is on the [permissions page](/reference/permissions).

## Commands

`<id>` is the player's session number (they see it with `/id`). Most commands also take a Spell-Box id. Amounts are written like `5g 3s`.

| Command | Permission |
| --- | --- |
| `/admin` | `admin.panel` |
| `/panel` | `admin.web` |
| `/kick <id> <reason>` | `admin.kick` |
| `/warn <id> <reason>` | `admin.warn` |
| `/ban <id> <time> <reason>` | `admin.ban` |
| `/unban <ban id> [reason]` | `admin.ban` |
| `/note <id> <text>` | `admin.notes` |
| `/dm <id> <message>` | `admin.dm` |
| `/announce <message>` | `admin.announce` |
| `/goto <id>`, `/bring <id>`, `/sendback <id>` | `admin.teleport` |
| `/tp <x> <y> <z>`, `/tpm` (your map marker) | `admin.teleport` |
| `/spectate [id]` | `admin.spectate` |
| `/freeze <id>` | `admin.freeze` |
| `/heal [id]` | `admin.heal` |
| `/invisible`, `/god` | `admin.ghost` |
| `/ids` | `admin.ids` |
| `/settime <hour> [minute]`, `/setweather <name>` | `admin.world` |
| `/restartin <minutes> [reason]`, `/restartin cancel` | `admin.server` |
| `/givemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/takemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/giveitem <id> <item> [count]` | `admin.items` |
| `/getloc [note]` | `admin.getloc` |
| `/noclip` | `admin.noclip` |
| `/report [id] <what happened>` | everyone |

Money given or taken by staff goes in the money log marked as an admin grant or removal, so it's easy to tell apart from what players earned.

If sb-school runs the school day, its clock takes the time back at its next tick after a `/settime`.

### `/getloc`

Prints where you stand and which way you face, written the way Spell-Box configs take a spot:

```json
"position": { "x": 1200, "y": -340, "z": 85 }, "yaw": 90
```

It's on your clipboard straight away, and it goes in the server console too, with your note if you gave one. So you can walk round marking spots (`/getloc owlery door`, `/getloc three broomsticks bar`) and copy them out of the log later.

## Server console

```
sbadmin players
sbadmin kick <who> <reason>
sbadmin warn <who> <reason>
sbadmin ban <who> <time> <reason>
sbadmin unban <ban id>
sbadmin bans
sbadmin announce <text>
sbadmin restart <minutes>|cancel
sbadmin web
sbadmin role add <who> <role>
sbadmin role remove <who> <role>
```

`<who>` is a Spell-Box id, an account name, or a session number.

## Config

`config/admin.json` is written the first time the server starts. Every setting is on the [config page](/reference/config#sb-admin).

## For your own resources

An anticheat, a Discord bot or anything else can ban, warn and read history through the [admin API](/api/admin). Every staff action also fires [`admin:action`](/reference/events#admin), and every report fires `admin:report`.

## Where the other staff commands live

Staff commands sit with the module they belong to, so you only get the ones for what you're running:

| For | Look in |
| --- | --- |
| Accounts: unlock, reset, unlink | [sb-core](/modules/sb-core#commands) |
| School: classes, points, exams, sorting | [sb-school](/modules/sb-school#commands) |
| Spells: teach and forget | [sb-spells](/modules/sb-spells#commands) |
| Jobs and gangs: `/setjob`, `/setgang` | [sb-jobs](/modules/sb-jobs#commands) |
| The character screen: `/creatorspot` | [sb-characters](/modules/sb-characters#commands) |

Or see all of them on one page: [Commands](/reference/commands).

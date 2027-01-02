# sb-admin

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span><span class="tag staff">Staff</span></div>

Everything your staff team needs, in two places: a menu in game (**F7**) and a web panel in your browser. Bans, warns, kicks, notes, player reports, editing characters (school year, house, exams, job, name and more), spectating, noclip, a live console, staff roles and server restarts. It all lands in one history per player, so whoever's on shift next can see what happened before them.

## The staff menu

Press **F7** or type `/admin`. A panel opens on the left, with its tabs down a rail on the side:

| Tab | What's on it |
| --- | --- |
| **Main** | Toggles for noclip, invisible, god mode and session numbers over heads. Heal yourself, teleport to your map marker, copy your position. **Waiting reports** shows the newest three open reports, each with a *Take it* button. |
| **Players** | Everyone online with their ping and job, a page at a time (`players.pageSize`, 50). The search box also finds people who are offline, by name or Spell-Box id, so you can note, warn or ban them without waiting for them to join. Click one to open their card. |
| **Give** | Hand anything the server has to anyone in play: items, money, brooms, spells, a job and rank, XP, house points. See [Give](#give). |
| **Reports** | What players sent with `/report`. Take one so the rest of the team knows you've got it (the player's told someone's on it), then close it with a note (and they're told again). |
| **History** | Every ban, warn, kick, note and character edit, searchable. There's a filter for bans still in force. A ban has a **Change** button for a new length and an appeal note, and a note can be removed again. |
| **Log** | What the rest of the staff did, live. It's saved, so it survives a restart. Search it by name, action or any word, and filter by where it came from: game, web panel or console. |
| **Server** | Announcements, scheduled restarts, game time and weather. |

Keys `1` to `7` switch tabs and `/` jumps to the player search. With a text box focused, **Esc** leaves the box first, and a second press closes the menu. The menu scales up properly on 1440p and 4K screens.

The player card sits next to the menu. At the top is who they are at a glance: student or graduate, house, job, purse, Gringotts and level. Under that come the **Give and take** tiles, then the [dropdowns](#editing-a-character) for job, rank, group, house and year, then the action tiles (message, go to, bring, send back, spectate, freeze, heal), the rest of the character buttons, and warn, kick, ban and note. Below all of that are their details, what's in their satchel, their record and their other characters.

Buttons only show for what your role allows. A moderator doesn't see Ban, for example. Nobody can act on a staff member whose role ranks above their own, and IPs, hardware ids and linked devices are only sent to people with `admin.ban`.

After a **Go to**, a **Return** button appears on Main (or type `/return`). It puts you back where you stood before you left.

Every button answers with what happened ("Banned Ada Pennyfeather for 3 days (B-7KQ2MX).") or why it didn't, in the staff member's own language.

### Give

The **Give** tab is one screen for handing things out. Pick who (you're first in the list), pick what, pick which one, press **Give**. The screen stays put afterwards, so giving ten people the same thing is ten clicks.

| What | Where the list comes from | Permission |
| --- | --- | --- |
| **Item** | Every item on the server, from every resource, under its satchel category (food, potions, ingredients, tools, clothing, wands...). Search by name or by item id. | `admin.items` |
| **Money** | Purse or Gringotts, a few quick amounts or your own (`5g 3s 2k`). | `admin.money` |
| **Broom** | Every broom and mount the game has. See [Brooms](#brooms). | `admin.items` |
| **Spell** | The spells your school's lessons teach, or type any other spell name. | `admin.spells` |
| **Job** | Every job in `jobs.json`, then that job's own ranks. Requirements are skipped. | `admin.jobs` |
| **XP** | A few quick amounts or your own. Shows when sb-leveling runs. | `admin.level` |
| **House points** | For students, with an optional reason. Shows when sb-school runs. | `admin.school` |

Only the kinds your role allows show up, and the tab hides itself for a role that can't give anything.

### Dropdowns

Nothing in the staff menu asks you to remember an id. Items, jobs, ranks, groups, houses, years, subjects, spells, brooms and weather are all dropdowns filled from what this server really has, so a job you added to `jobs.json` or an item another resource defined is there without touching sb-admin. Long lists have a search box at the top, and the arrow keys and **Enter** work. Where typing your own makes sense (a spell no lesson teaches, a weather name) the list offers "Use ..." for what you typed.

The dropdowns are drawn by the page itself, so they open in game and in the web panel the same way.

### Brooms

Brooms aren't satchel items: the game keeps them in its own inventory, and that inventory starts empty every time someone connects. So sb-admin writes down which brooms staff gave a character and puts them back each time that character is loaded.

- In the menu: **Give** tab, **Broom**, or the **Broom** tile on a player's card (which can also take one back).
- In chat: `/givebroom <id> [broom]`, `/takebroom <id> [broom]` and `/brooms` to list them. The broom can be typed by name or by the game's id, and part of the name is enough (`/givebroom 4 ember`). Leave the name off and they get the first broom on the list.

A broom that's given becomes the one they ride. The list also holds the game's other mounts (anything the game files as a mount), under their own heading. Names are made from the game's ids, so they read close to, but not always exactly like, the names in the game's menus.

Only brooms handed out this way are ever taken away again. If another resource of yours gives mounts, sb-admin leaves those alone. Needs ArcaneMP's inventory catalog; on a server without it the Broom tile doesn't show and the commands say so.

### With a full server

The menu and the web panel don't get the whole player list pushed at them. They ask for one page, the server does the searching, and the list only refreshes when someone actually joined, left or changed. With 300 players on, opening the menu sends 50 rows, not 300.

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

**Opening it up:** it listens on port **40125**. Open that port on your box (TCP), or put it behind a reverse proxy and set `web.publicUrl` so the links point at the right address. Stop or restart sb-admin on its own and it lets go of the port first, so the new start can have it.

| Page | What's on it |
| --- | --- |
| **Dashboard** | Players online, a 24 hour player chart, the peak, memory, CPU, open reports, bans in force and the latest staff actions. |
| **Players** | Everyone online, a page at a time. Click one for the same card as in game. Search finds offline accounts too, so you can ban or note someone who isn't on. |
| **Give** | The same [Give](#give) screen as in game. |
| **Reports** | The same as in game, with a live badge in the sidebar. |
| **History** | Every ban, warn, kick, note and character edit. |
| **Live console** | The server log as it happens, and a box to run console commands in (needs `admin.console`). |
| **Staff activity** | Who did what, from the game, the panel or the console. Saved for `audit.keepDays` (180), searchable, with a filter for where it came from. Web panel logins and console commands run from the panel are in here too. Needs `admin.history`. |
| **Staff roles** | Who has which role. Hand roles out or take them away (needs `admin.roles`). |
| **Server** | Announce, restart in a few minutes, kick everyone, game time and weather. |

The dashboard, the report badge and the live console are pushed to the browser as they change (the dashboard numbers every 10 seconds), so nothing sits polling.

The **Live console** filters by level and by text, completes commands with **Tab**, keeps your command history across a page reload, and shows a "new lines" button when you've scrolled up instead of yanking you back down. Anywhere in the panel, `/` jumps to the search box and **Alt+1** to **Alt+8** switch pages.

**Languages:** the panel comes in the same 12 languages as the rest of Spell-Box. It opens in your browser's language, or the server's default if that one isn't there. The picker in the top corner changes it and remembers your choice in that browser.

A session lasts `web.sessionHours` (12) and ends after `web.idleMinutes` (120) of doing nothing. One person can be signed in from `web.maxSessions` (5) browsers; one more signs the oldest out. Asking for a new login link cancels the links you didn't use. Every 15 seconds the panel checks the person still has `admin.panel`, so take someone's role away and they're out straight away, and their live streams close the moment that happens (or when anyone signs out). Login attempts are rate limited per IP. IPs and hardware ids only show to people with `admin.ban`.

### How the panel keeps itself safe

- `admin.console` can run any console command, which makes it as strong as owning the server. Only give it to people you'd give the console to.
- `sbadmin web sessions` in the server console lists who's signed in, from where and since when. `sbadmin web signout <who>` signs one person out everywhere, and `sbadmin web signout` on its own signs everyone out.
- Requests from other websites are turned away (the panel checks `Origin` and `Sec-Fetch-Site`), so a page somewhere else can't act with your staff member's session.
- Every change has to be sent as JSON (anything else gets `415`), bodies over 64 KB get `413`, and each session can make 120 changes a minute (then `429` with `Retry-After`).
- Stricter security headers on every answer. When `web.publicUrl` starts with `https://`, the session cookie is marked `Secure` and the panel sends HSTS.
- `X-Forwarded-For` is only trusted when `web.publicUrl` is set and the request comes from the same machine (your reverse proxy). Otherwise the panel uses the real address it sees.
- The panel's own files are cached with an ETag and sent compressed (brotli or gzip), so it opens quickly even over a slow connection.

::: details For anyone poking at the panel's API
`GET /api/hello` (no login needed) gives the languages the panel has and the server's default. Send `X-Spellbox-Lang` with a request and the answers come back in that language. `GET /api/players?q=&offset=&limit=` returns `{ rows, total, online, rev }`, and `GET /api/activity?q=&via=&offset=` returns a page of the saved log. The live stream's `players` message is now just `{ online, rev }`: fetch the page again when `rev` changes. In game, `sb-admin:players` does the same for the menu.

The live stream now sends `hello` when it connects, `logs` (a batch of console lines, which replaces the old one-line `log`), `stats` (dashboard numbers, every 10 seconds) and `counts` (open reports). `GET /api/counts` returns the same counts, and `GET /api/dashboard?points=N` adds the last `N` points of the player chart. In game, the `sb-admin:open` and `sb-admin:refresh` callbacks now include `latestReports`.
:::

## Editing a character

Open someone's card and most of it is about their character. It works on anyone with a character in play, from the F7 menu or the web panel.

| Part of the card | What's there | Permission |
| --- | --- | --- |
| **Give and take** | Tiles for Item, Money, Broom, Spells, Level and House points. Each opens a small form with a Give / Take switch. Taking an item lists only what's in their satchel, with how many; taking a spell lists only the ones they know. | `admin.items`, `admin.money`, `admin.spells`, `admin.level`, `admin.school` |
| **Change** | Dropdowns that show what they have now: Job and its rank (with an On duty switch), Group and rank (when you've set up gangs), House and Year. Pick something else and it changes there and then. A new job starts at its lowest rank; pick the default job (`unemployed`) to take a job away. | `admin.jobs`, `admin.school` |
| **Character** | Name & details (first and last name, witch or wizard, birthdate, nationality). Character select saves them and sends them back to their character list. | `admin.character` |
| **Hogwarts** | Graduate / Back to Hogwarts, Exams (set or clear any O.W.L. or N.E.W.T., subject from a dropdown), School role (prefect, head student, Quidditch captain or one you type) | `admin.school` |

These are staff overrides, so the school's and the jobs' rules don't get in the way. You can put a second year into year 6, write down a N.E.W.T. for someone who never sat it, send a graduate back to school or make a first year an Auror. A few things still apply: a job's grade has to exist, names follow the same rules as the character creator, and house points only go to sorted students (they count towards the House Cup).

What each change does underneath:

- **Year** moves their classes to the new year's subjects and restarts the count of classes towards the next year. For a graduate it only changes the last year on their record.
- **Graduate** ends their classes and school roles, the same as leaving through sb-school. **Back to Hogwarts** makes them a student again in the year on their record. Their job and money stay as they are.
- **House** goes through the Sorting, so anything listening for `player:sorted` hears about it. Points they earned stay with their old house.
- Picking the default job (`jobs.default` in core.json, `unemployed` out of the box) takes their job away. `/removejob` does the same from chat.
- **Setting a level** skips level-up rewards. Giving XP plays the level-up as normal.

The player gets a small note on screen for most changes ("A member of staff moved you to year 4"), in their own language. Spells, house points and XP already tell them on their own.

Every change is written down twice. It shows up live in the **Log** tab, and it's saved on the player's record as an **edit** with an `E-` id, saying what it was before and after (`year 2 → 6`, `Unemployed → Auror · Head Auror`). That means it's still there after a restart, it's on their card next to their warns and bans, and the History tab can filter to just edits.

## Bans

```
/ban 4 3d Duping Galleons through the satchel
/ban SB-7KQ2MX perm Hacking
/unban B-7KQ2MX Appeal accepted
```

Times are `30m`, `6h`, `3d`, `2w`, `1mo` or `perm`. You can ban someone who's offline by their Spell-Box id, from chat or from the web panel's search.

Every ban, warn, kick, note and character edit gets a short id: `B-` for bans, `W-` warns, `K-` kicks, `N-` notes, `E-` edits. Players quote it when they appeal, and `/unban` takes it.

Bans stick to the Spell-Box account. With `bans.matchHardware` on (the default) they also stick to the PC's hardware id, so a fresh account doesn't get round them. If a banned player turns up on a new account, that account gets added to the ban. `bans.matchIp` does the same with IP addresses. It's off by default, because people share houses, uni networks and phone carriers.

### Changing a ban

A ban doesn't have to be lifted and set again to change it. **Change** on the ban (History, or the player's card) takes a new length, counted from now, or keeps the one it has, and an **appeal note**: what the player said and what you decided. The note stays with the ban and shows wherever the ban does. The player sees the new end time the next time they try to join.

The server owner can't be kicked, banned or frozen by anyone else.

## Reports

Any player can type:

```
/report someone is flying a broom through the library
/report 4 keeps casting Depulso at people in Hogsmeade
```

A number first names that player. Staff online get it straight away in both panels. If nobody's on, it's saved and waits on the Reports tab (and on the Main tab's **Waiting reports**). When someone on the team takes it, the player is told. Closing a report that's already closed is refused, so two staff members can't close the same one twice. There's a cooldown (`reports.cooldownSeconds`) so nobody can spam it.

## Restarts

`/restartin 15` (or the Server tab) counts down and warns everyone on screen at the minutes in `restarts.warnAt`. At zero everyone is saved and, with `restarts.exit` on, the server process stops, so your host or process manager brings it back up. `/restartin cancel` calls it off.

For daily restarts, put times in `restarts.times`, like `["06:00", "18:00"]` (the server's clock).

## Roles

Roles live in sb-core's `core.json` ([Permissions](/core/permissions)). Out of the box:

- `owner` and `admin` can do everything here.
- `moderator` covers the day-to-day: the menu, players, kick, warn, notes, history, reports, messages, spectate, freeze, teleport, heal, noclip and ids. No bans, money, items, character edits or server controls.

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
| `/goto <id>`, `/return`, `/bring <id>`, `/sendback <id>` | `admin.teleport` |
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
| `/setmoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/giveitem <id> <item> [count]` | `admin.items` |
| `/takeitem <id> <item> [count]` | `admin.items` |
| `/givebroom <id> [broom]`, `/takebroom <id> [broom]` | `admin.items` |
| `/brooms` | `admin.items` |
| `/npclook <id> <game character or none>` | `admin.character` |
| `/setyear <id> <1-7>` | `admin.school` |
| `/sethouse <id> <house or none>` | `admin.school` |
| `/setstage <id> student\|graduate` | `admin.school` |
| `/setexam <id> owl\|newt <subject> <O\|E\|A\|P\|D\|T\|none>` | `admin.school` |
| `/removejob <id>` | `admin.jobs` |
| `/setname <id> <first name> <last name>` | `admin.character` |
| `/charselect <id>` | `admin.character` |
| `/getloc [note]` | `admin.getloc` |
| `/noclip` | `admin.noclip` |
| `/doors [metres]` | `admin.doors` |
| `/door unlock\|lock\|reset <number>` | `admin.doors` |
| `/door held` | `admin.doors` |
| `/door area <lock id> open\|shut\|reset` | `admin.doors` |
| `/report [id] <what happened>` | everyone |

Money given, taken or set by staff goes in the money log marked as an admin grant, removal or set, so it's easy to tell apart from what players earned.

To set a job, a group or a level from chat, `/setjob`, `/setgang` (sb-jobs) and `/setlevel`, `/givexp` (sb-leveling) are still there. `/setjob` from chat checks the job's requirements, the player card doesn't.

If sb-school runs the school day, its clock takes the time back at its next tick after a `/settime`.

### `/getloc`

Prints where you stand and which way you face, written the way Spell-Box configs take a spot:

```json
"position": { "x": 1200, "y": -340, "z": 85 }, "yaw": 90
```

It's on your clipboard straight away, and it goes in the server console too, with your note if you gave one. So you can walk round marking spots (`/getloc owlery door`, `/getloc three broomsticks bar`) and copy them out of the log later.

### `/doors` and `/door` {#doors}

Players join without a story save, so every door the story would have opened is locked for all of them. The Hogwarts kitchens are usually the first one people find. These two commands let staff fix that from inside the game.

Stand at the door and type `/doors`. You get a numbered list of the game's doors within 15 metres, nearest first, with whether each one is locked:

```
1. BP_KitchenDoor_C_2, 1.5 m, locked (Alohomora level 2)
2. BP_Door_Pantry, 7.3 m, unlocked
```

The names are the game's own and will look different on your server. `/doors 40` looks further, up to 60 metres. Then:

| Command | What it does |
| --- | --- |
| `/door unlock 1` | Unlocks door 1 for everyone |
| `/door lock 1` | Locks it for everyone. Only doors that carry a lock can be locked |
| `/door reset 1` | Hands it back to the game |
| `/door held` | Everything staff are holding, and who set it |

What you choose is saved in the database (`sb_admin_doors`) and put back every time the server starts, and it goes in the staff log. `/door reset` also takes the door's full id as `/door held` prints it, so you don't have to walk back to it.

A few places are shut by one of the game's area locks and not by a lock on the door itself, so `/doors` shows nothing to unlock there. If you know the lock's id, `/door area <lock id> open` opens it for everyone online and everyone who joins later. `shut` closes it, and `reset` stops holding it (players get the game's own setting back the next time they join).

Doors that belong to a home in [sb-housing](/modules/sb-housing) are left alone. The home's keys decide those.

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
sbadmin web sessions
sbadmin web signout [who]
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

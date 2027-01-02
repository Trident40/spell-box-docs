# Commands

Every command in Spell-Box, on one page. Players only ever see the ones they're allowed to use: `/help` in game is always the true list for *your* server.

**How to read this page**

- `<this>` is required and `[this]` is optional.
- `<id>` is a player: their **session number** (they can see it with `/id`) or their **Spell-Box id**.
- `<who>` on console commands is a Spell-Box id, an account name, or a session number.
- Amounts are written like `5g`, `12s`, `40k` or `5g 3s 2k`. A bare number is Galleons.

## For everyone

| Command | Does | From |
| --- | --- | --- |
| `/help` | Every command you can use. | sb-core |
| `/id` | Your session number and Spell-Box id. | sb-core |
| `/me` | Your character at a glance, including your citizen id. | sb-core |
| `/language [code]` | Pick the language Spell-Box speaks to you in. Without a code it opens a menu (or lists the codes in chat if you have no character yet). Works on the login screen too. | sb-core |
| `/characters` | List your characters and open the character screen. | sb-characters |
| `/struggle` | Struggle against the ropes when you're tied up (or press Space). | sb-auror |
| `/logout` | Back to character select. | sb-characters |
| `/inventory` | Open your satchel. **I** does the same. | sb-inventory |
| `/give <id> <slot> [count]` | Hand something to another player. | sb-inventory |
| `/spells` | Open your [spellbook](/modules/sb-spells#the-spellbook) (and list the spells you know in chat). **B** does the same. | sb-spells |
| `/voicecast [on\|off]` | Switch [voice casting](/modules/sb-voicecast) on or off for yourself. **N** does the same. | sb-voicecast |
| `/menu` | Open the [quick menu](/modules/sb-menu): everything you can open right now, and the keys. **F6** does the same. | sb-menu |
| `/creature [feed\|groom\|muck\|calm]` | At a [creature pen](/modules/sb-creatures): check its meters, or care for the creature. `calm` is the [key game](/modules/sb-creatures#the-key-game). | sb-creatures |
| `/creature tame` | Near a wild creature: try to tame it with the key game. | sb-creatures |
| `/garden` | At a [herb plot](/modules/sb-potions): plant, water, feed and pick. | sb-potions |
| `/brew` | At a cauldron: start a batch, or bottle one that's done. | sb-potions |
| `/forage` | Gather what grows wild where you stand. | sb-potions |
| `/potions` | Your Potions and Herbology ranks, and what you have growing, brewing and at work. | sb-potions |
| `/give <id> <slot> [count]` | Hand something to another player. In the satchel: right-click, **Give to…**. | sb-inventory |
| `/spells` | The spells you know. | sb-spells |
| `/job` | Your post: duty, wages and the countdown to the next ones, and your workplace's ranks. Opens a page. | sb-jobs |
| `/jobs` | The Ministry job board, with what you're missing for each job. Opens a page. | sb-jobs |
| `/quitjob` | Hand in your notice. | sb-jobs |
| `/level` | Your level page: level, title, time played, titles, Hall of Fame. Keys 1 2 3 switch tabs. The **L** key opens it too. | sb-leveling |
| `/round [name]`, `/round list`, `/round stop` | Start a round of work, see what's on offer, or drop the one you're on. The job page (**J**) does the same. | sb-jobs |
| `/work` | Do the task at the stop you're standing at. **H** does the same. | sb-jobs |
| `/level` | Your level page: level, title, time played, titles, Hall of Fame. Keys 1 2 3 switch tabs. | sb-leveling |
| `/leveltop` | The top ten levels in chat. | sb-leveling |
| `/yield` (or **Y**) | Put your hands up, or down again. Adults only. | sb-crime |
| `/tie <id>` | Tie someone up with a binding rope. They're asked first unless their hands are up. | sb-crime |
| `/untie <id>` | Cut someone's rope. | sb-crime |
| `/rob <id>` | Go through the satchel of someone who's roped. | sb-crime |
| `/fence` | Deal with the fence you're standing by. | sb-crime |
| `/brew` | Use the hidden cauldron you're standing by. | sb-crime |
| `/gather` | Pick what grows where you're standing. | sb-crime |
| `/smuggle` | Take a crate from a fence, or hand it over at the drop. | sb-crime |
| `/ward` (or **E**) | While gravely wounded: be carried to a ward bed, once the wait is over. | sb-stmungos |
| `/rennervate <id>` | Bring a gravely wounded person round. Healers, or anyone with the right potion when no Healer is on duty. | sb-stmungos |
| `/shop` | Open the counter of the shop you're standing at. Holding Left Alt and looking at it does the same. | sb-shops |
| `/myshops` | The shops you work in. Managers and up get the till and staff from anywhere. | sb-shops |
| `/home` | Read the notice on the front door you're standing at: buy, rent, pay, keys, the lock. Holding Left Alt and looking at the door does the same. | sb-housing |
| `/myhome` | Your [home](/modules/sb-housing) from anywhere: payments, keys and what's owed. Also lists homes you hold a key to. | sb-housing |
| `/prophet` | Read the Daily Prophet: the front page at a newsstand, or your newest copy anywhere else. | sb-prophet |
| `/newsroom` | The Daily Prophet's newsroom, for the paper's staff: write, review, send to press. | sb-prophet |
| `/school [timetable\|cup\|record\|staff]` (or **O**) | The [school planner](/modules/sb-school#the-school-planner): timetable, House Cup, your record, and the staff page for those who have one. | sb-school |
| `/timetable` | The planner's timetable. Without the screen: the time at Hogwarts, your section and your next classes in chat, with the slot that's on now marked ». | sb-school |
| `/showrecord <id>` | Hand someone your Hogwarts record. | sb-school |
| `/housepoints` | The House Cup standings (the planner's House Cup page, or chat). | sb-school |
| `/housecup` | This term's standings and past winners (the planner's House Cup page, or chat). | sb-school |
| `/sbcheck` | What has your mouse and keyboard. Handy for bug reports. | sb-characters |
| `/report [id] <what happened>` | Tell the staff about a problem. A number first names that player. | sb-admin |
| `/errors` | Your [error log](/core/error-box): click an error to copy it for the server owner. **F10** does the same. | sb-core |

### From the character screen

These work before you've picked a character. So do `/help`, `/id`, `/language`, `/errors`, `/report`, `/characters`, `/housepoints` and `/housecup`, and every staff command below that needs a permission.

| Command | Does |
| --- | --- |
| `/newchar <first> <last> [male\|female] [mature] [house]` | Make a character from chat. |
| `/play <slot> [where]` | Play a character. `where` picks where they wake up: `last`, `common_room` or a spot id. |
| `/deletechar <slot> confirm` | Delete one, for good. |

## Students

| Command | Does |
| --- | --- |
| `/school` | The school planner. Without the screen: your school record, and how many classes you've done this year. |
| `/subjects` | Classes you can take this year (the planner's record page, or chat). |
| `/enroll <subject>` | Join an elective. |
| `/attend [subject]` | Take your seat in a class that's on (you're seated automatically when you walk in). |
| `/nextclass [off\|on\|<place>]` | The gold route to your next class, or to `library`, `great_hall`, `common`. |
| `/pointme` | The Four-Point Spell: which way, how far, how many floors. |
| `/practice [spell]` | Practise a spell you've had the theory for. |
| `/study <subject>` | Catch up on a lesson in the library. |
| `/leaveschool confirm` | Leave Hogwarts early (from year 5). |
| `/sort` | Sit under the Sorting Hat, while you're unsorted ([sb-sorting](/modules/sb-sorting)). Where students choose, `/sort <house>` works too. |
| `/supplies` | Your school supplies list and what you're carrying ([sb-sorting](/modules/sb-sorting)). |

### Prefects

Students with a prefect school role.

| Command | Does |
| --- | --- |
| `/prefect <id> <+/-n> <reason>` | Give or take a few house points. |
| `/detention <id> <reason>` | Hand out detention. |
| `/outofbed` | Who's out of bed after curfew. |

## Graduates

| Command | Does | From |
| --- | --- | --- |
| `/duty` | Go on or off duty. Refused if you don't have a post. | sb-jobs |
| `/applyjob <job>` | Sign up for a job on the board. | sb-jobs |
| `/gringotts [send\|statement]` | The bank counter, optionally on the Transfer or Statement tab. Looking at a teller with the 3rd eye opens it too, when the server has set up `counters`. | sb-gringotts |
| `/deposit <amount>` | Purse to vault. | sb-gringotts |
| `/withdraw <amount>` | Vault to purse. | sb-gringotts |
| `/transfer <citizen id> <amount> [note]` | Send money to someone's vault. Anything after the amount is the note, like `/transfer AB12CD34 10g rent for May`. | sb-gringotts |
| `/statement` | Your last few vault transactions. | sb-gringotts |

### Bosses

The top grade of a job, and any grade marked `isBoss`.

| Command | Does |
| --- | --- |
| `/boss` | The staff page: your whole team, in town or not. |
| `/hire <id>` | Offer someone in town a job. They're checked against the job's requirements first. |
| `/promote <id or citizen id> <grade>` | Move someone to another grade below your own. With a citizen id it reaches staff who are away: it lands when they next play. |
| `/fire <id or citizen id>` | Let someone go. Same as above for staff who are away. |

### Auror Office

Aurors and the Magical Law Enforcement Patrol, on duty. What each grade can do is on [sb-auror](/modules/sb-auror#who-can-do-what).

| Command | Does |
| --- | --- |
| `/auror` (or **F5**) | Open the Auror Office. Heads of a force also get its Personnel page. |
| `/incarcerous <id>` | Tie someone up. |
| `/relashio <id>` | Untie them. |
| `/escort <id>` | Lead someone who's tied up, or let go. |
| `/search <id>` | Search someone who's tied up. |
| `/backup` | Call every officer on duty to where you are. |

### The Wizengamot

From [sb-wizengamot](/modules/sb-wizengamot). What each rank can do is on [its page](/modules/sb-wizengamot#who-sits-where).

| Command | Does |
| --- | --- |
| `/court` (or **U**) | Open the court screen: the court list, your own cases, judgments. Members, advocates and officers get their own pages. Open to everyone, students included. |
| `/appeal <case reference> <why>` | Appeal one of your convictions to the Chief Warlock. |
| `/order` | Presiding member: call the courtroom to order. |

### Healers

St Mungo's Healers, on duty. What each grade can do is on [sb-stmungos](/modules/sb-stmungos#the-job).

| Command | Does |
| --- | --- |
| `/healer` (or **K**) | Open the Healer's Office. The Healer-in-Charge also gets its Staff page. |
| `/rennervate <id>` | Bring a gravely wounded person round. |
| `/episkey <id>` | Treat someone's wounds. |

## Staff

Each needs a permission. Which roles have which is on the [permissions reference](/reference/permissions).

### School staff

| Command | Permission |
| --- | --- |
| `/class start <subject> [lesson]` | `school.teach` |
| `/class end <subject> [pass]` | `school.teach` |
| `/class present <id> [subject]` | `school.teach` |
| `/class list` | `school.teach` |
| `/class` on its own | `school.teach`: the planner's staff page |
| `/points <id> <+/-n> <reason>` | `school.points` |
| `/passlesson <id> <subject> <lesson>` | `school.teach` |
| `/exam <id> owl\|newt <subject> <O\|E\|A\|P\|D\|T>` | `school.exam` |
| `/advanceyear <id>` | `school.teach` |
| `/graduate <id>` | `school.teach` |
| `/sortplayer <id> <house>` | `school.teach` |
| `/schoolrole <id> add\|remove <role>` | `school.teach` |
| `/detention <id> <reason>` | `school.teach` |
| `/detention clear <id>` | `school.teach` |
| `/teachspell <id> <spell>` | `school.teach` |
| `/forgetspell <id> <spell>` | `school.teach` |
| `/housecup end` | `school.housecup` |
| `/place set <id> [radius]`, `/place use <id> <game room>`, `/place clear <id>`, `/place list`, `/place here`, `/place rooms [filter]` | `school.places` |
| `/outofbed` | `school.teach` |
| `/transcript <id>` | `school.teach`, any job boss, or on-duty staff of `transcripts.readers` jobs |

### Admins

| Command | Permission | From |
| --- | --- | --- |
| `/admin` (or **F7**) | `admin.panel` | sb-admin |
| `/aurorplace cell <name> [label]\|azkaban\|release\|remove <name>\|list` | `admin.auror` | sb-auror |
| `/release <id>` | `admin.auror` | sb-auror |
| `/crimeplace fence\|still\|gather\|drop <id> [label or item]\|remove <id>\|list\|market` | `admin.crime` | sb-crime |
| `/mungoplace bed\|wing <name> [label]\|exit\|remove <name>\|list` | `admin.stmungos` | sb-stmungos |
| `/mend <id>` | `admin.stmungos` | sb-stmungos |
| `/clearrecord <id or citizen id>` | `admin.auror` | sb-auror |
| `/courtplace bench\|dock\|prosecution\|defence\|witness\|gallery\|exit [room] [courtroom name]\|remove <room> [point]\|list` | `admin.court` | sb-wizengamot |
| `/courtdismiss <case> [reason]` | `admin.court` | sb-wizengamot |
| `/panel` | `admin.web` | sb-admin |
| `/kick <id> <reason>` | `admin.kick` | sb-admin |
| `/warn <id> <reason>` | `admin.warn` | sb-admin |
| `/ban <id> <30m\|6h\|3d\|2w\|1mo\|perm> <reason>` | `admin.ban` | sb-admin |
| `/unban <ban id> [reason]` | `admin.ban` | sb-admin |
| `/note <id> <text>` | `admin.notes` | sb-admin |
| `/dm <id> <message>` | `admin.dm` | sb-admin |
| `/announce <message>` | `admin.announce` | sb-admin |
| `/goto <id>`, `/return`, `/bring <id>`, `/sendback <id>` | `admin.teleport` | sb-admin |
| `/tp <x> <y> <z>`, `/tpm` | `admin.teleport` | sb-admin |
| `/spectate [id]` | `admin.spectate` | sb-admin |
| `/freeze <id>` | `admin.freeze` | sb-admin |
| `/heal [id]` | `admin.heal` | sb-admin |
| `/invisible`, `/god` | `admin.ghost` | sb-admin |
| `/ids` | `admin.ids` | sb-admin |
| `/settime <hour> [minute]`, `/setweather <name>` | `admin.world` | sb-admin |
| `/restartin <minutes> [reason]`, `/restartin cancel` | `admin.server` | sb-admin |
| `/givemoney <id> purse\|gringotts <amount>` | `admin.money` | sb-admin |
| `/takemoney <id> purse\|gringotts <amount>` | `admin.money` | sb-admin |
| `/setmoney <id> purse\|gringotts <amount>` | `admin.money` | sb-admin |
| `/giveitem <id> <item> [count]` | `admin.items` | sb-admin |
| `/takeitem <id> <item> [count]` | `admin.items` | sb-admin |
| `/givebroom <id> [broom]` | `admin.items` | sb-admin |
| `/takebroom <id> [broom]` | `admin.items` | sb-admin |
| `/brooms` | `admin.items` | sb-admin |
| `/npclook <id> <game character or none>` | `admin.character` | sb-admin |
| `/setyear <id> <1-7>` | `admin.school` | sb-admin |
| `/sethouse <id> <house or none>` | `admin.school` | sb-admin |
| `/setstage <id> student\|graduate` | `admin.school` | sb-admin |
| `/setexam <id> owl\|newt <subject> <O\|E\|A\|P\|D\|T\|none>` | `admin.school` | sb-admin |
| `/removejob <id>` | `admin.jobs` | sb-admin |
| `/setname <id> <first name> <last name>` | `admin.character` | sb-admin |
| `/charselect <id>` | `admin.character` | sb-admin |
| `/setjob <id> <job> <grade>` | `admin.jobs` | sb-jobs |
| `/setgang <id> <gang> <grade>` | `admin.jobs` | sb-jobs |
| `/jobpoint add <job> <pool> [name]`, `/jobpoint remove <job> <pool> <id>`, `/jobpoint list [job] [pool]` | `admin.jobs` | sb-jobs |
| `/getloc [note]` | `admin.getloc` | sb-admin |
| `/noclip` | `admin.noclip` | sb-admin |
| `/doors [metres]` | `admin.doors` | sb-admin |
| `/door unlock\|lock\|reset <number>`, `/door held`, `/door area <lock id> open\|shut\|reset` | `admin.doors` | sb-admin |
| `/creatorspot` | `admin.creator` | sb-characters |
| `/spawnspot add <id> <name>\|remove <id>\|list` | `admin.spawns` | sb-characters |
| `/givexp <id> <amount> [reason]` | `admin.leveling` | sb-leveling |
| `/setlevel <id> <level>` | `admin.leveling` | sb-leveling |
| `/levelfx [list \| <number> \| <path>]` | `admin.leveling` | sb-leveling |
| `/billboard` (also `/billboards`, `/bb`) | `admin.billboards` | sb-billboards |
| `/potionplace plot [small\|medium\|large]\|cauldron [name]\|forage <item>\|list\|remove <id>` | `admin.potions` | sb-potions |
| `/shopadmin create\|list\|open\|move\|rename\|type\|supplier\|restock\|price\|reach\|setowner\|evict\|remove` | `admin.shops` | sb-shops |
| `/homeadmin create\|list\|info\|move\|inside\|chest\|door\|price\|rent\|rename\|reach\|setowner\|evict\|collect\|goto\|remove` | `admin.housing` | sb-housing |
| `/prophetadmin stand\|stands\|movestand\|removestand\|pull\|restore\|ban\|unban\|bans\|price\|till` | `admin.prophet` | sb-prophet |
| `/3rdeye list`, `/3rdeye debug` | `admin.3rdeye` | sb-3rdeye |
| `/gringotts here` | `admin.gringotts` | sb-gringotts |
| `/sbaccount info\|unlock\|reset\|unlink <who>` | `admin.accounts` | sb-core |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | sb-core |
| `/stash add <id> <slots> personal\|shared [job=x] [house=x] [stage=student\|adult] [label]` | `admin.stashes` | sb-inventory |
| `/stash remove <id>`, `/stash list` | `admin.stashes` | sb-inventory |
| `/gearids [filter]` | `admin.items` | sb-inventory |
| `/wardrobe add <slot> <GearID> <label>`, `/wardrobe worn`, `/wardrobe check` | `admin.items` | sb-inventory |

The `/stash`, `/gearids` and `/wardrobe` commands all have a screen now: open your satchel and press the key button at the top of the side panel for **Keeper's tools** ([sb-inventory](/modules/sb-inventory#placing-one-from-the-screen)).

## Server console

Typed into the server's own console, no slash.

| Command | Does | From |
| --- | --- | --- |
| `spellbox save` | Save every character in play with unsaved changes, right now. Says how many and how long it took. | sb-core |
| `spellbox stats` | Characters in play, the database pool, save and money-log queues, retried writes, rate-limit buckets and memory. | sb-core |
| `sbmodules` | The start-up summary again: which `sb-*` resources are running, failed or not installed. | sb-core |
| `spellbox players` | List who's in play. | sb-core |
| `sbaccount info <who>` | Online or not, locked or not, linked PCs. | sb-core |
| `sbaccount unlock <who>` | Clear a lockout. | sb-core |
| `sbaccount reset <who>` | Wipe the password and PIN so they can set new ones. | sb-core |
| `sbaccount unlink <who>` | Forget every PC linked to the account. | sb-core |
| `sbcheck [session]` | Ask players' games what has their mouse and keyboard. | sb-core |
| `sberrors [ref]` | The last errors, or one in full by its reference. | sb-core |
| `3rdeye list` | Everything on the 3rd eye: id, kind, resource, options. | sb-3rdeye |
| `3rdeye debug` | Log what people look at and pick (and level object keys). Again to stop. | sb-3rdeye |
| `sbadmin players` | Everyone connected, with session numbers and Spell-Box ids. | sb-admin |
| `sbadmin kick <who> <reason>` | Kick someone. | sb-admin |
| `sbadmin warn <who> <reason>` | Warn someone (online now, or when they next join). | sb-admin |
| `sbadmin ban <who> <time> <reason>` | Ban someone, online or not. | sb-admin |
| `sbadmin unban <ban id>` | Lift a ban. | sb-admin |
| `sbadmin bans` | The bans in force. | sb-admin |
| `sbadmin announce <text>` | An announcement to everyone. | sb-admin |
| `sbadmin restart <minutes>\|cancel` | Schedule a restart, or call it off. | sb-admin |
| `sbadmin web` | A one-time web panel login code with full access. | sb-admin |
| `sbadmin web sessions` | Who's signed in to the web panel. | sb-admin |
| `sbadmin web signout [who]` | Sign one person out of the web panel, or everyone. | sb-admin |
| `sbadmin role add <who> <role>` | Give an account a staff role. | sb-admin |
| `sbadmin role remove <who> <role>` | Take it away. | sb-admin |
| `sbbillboards list` | Every board with its id. | sb-billboards |
| `sbbillboards remove <id>` | Take a board down. | sb-billboards |

## Keys

Spell-Box keys sit in the game's Controls menu under your server's name, not under "Spell-Box". Players can move them there.

| Key | Does | Change it |
| --- | --- | --- |
| **Left Alt** (hold, or tap twice to keep it open) | Open the [3rd eye](/modules/sb-3rdeye). 1 to 9 pick from the list, a click opens its menu (or runs the only option). | Controls, or `key` in `3rdeye.json` |
| **L** | Open and close your [level page](/modules/sb-leveling). | Controls |
| **F6** | Open the [quick menu](/modules/sb-menu). Inside, arrows move, Enter opens, typing filters, Esc closes. | Controls, or `key` in `menu.json` |
| **B** | Open the [spellbook](/modules/sb-spells#the-spellbook). Inside, ↑ ↓ change chapter, ← → filter, typing searches. | Controls, or `key` in `spells.json` |
| **N** | Switch [voice casting](/modules/sb-voicecast) on and off. With `mode` set to `"hold"`, the wand listens while it's held. | Controls, or `key` in `voicecast.json` |
| **I** | Open the satchel. Inside it, `/` or Ctrl+F jumps to search, and a hotbar key over an item puts it on that slot. | Controls |
| **O** | Open the [school planner](/modules/sb-school#the-school-planner): timetable, House Cup, your record, the staff page. Inside, 1 to 4 switch pages. | Controls, or `planner.key` in `school.json` |
| **U** | Open the [court screen](/modules/sb-wizengamot). Inside, 1 to 5 switch pages and Esc goes back. | Controls, or `key` in `court.json` |
| **F5** | Officers: open the [Auror Office](/modules/sb-auror#the-auror-office). Inside, 1 to 6 switch pages and `/` searches. | Controls, or `key` in `auror.json` |
| **Y** | Hands up, and down again ([sb-crime](/modules/sb-crime#binding-ropes)). | Controls, or `restraint.yieldKey` in `crime.json` |
| **K** | Healers: open the [Healer's Office](/modules/sb-stmungos#the-healer-s-office). Inside, 1 to 5 switch pages and `/` searches. | Controls, or `key` in `stmungos.json` |
| **E** | While gravely wounded: ask to be carried to the ward. | |
| **Space** | While tied up: struggle against the ropes. | |
| **5 6 7 8 9** | Use what's in hotbar slots 1 to 5. | Controls |
| **F7** | Staff: open the [staff menu](/modules/sb-admin#the-staff-menu). Inside, 1 to 6 switch tabs and `/` finds a player. Leaves the character creator alone, where F7 is the camera panel. | Controls, or `menuKey` in `admin.json` |
| **F8** | Staff: toggle noclip. | Controls |
| **Backspace** | Staff: stop spectating. | |
| **F10** | Open the [error log](/core/error-box). Inside, ↑ ↓ Home End move, Enter copies, → ← show or hide details. | Controls |
| **F7** | In the character creator: the camera tuning panel. | |
| `Q` / `E` | In the looking glass: turn your character round. | |
| Ctrl+Z | In the looking glass: undo the last change. In the billboards panel: undo your last board change. | |
| Number keys, Home/End, Delete | On character select: pick a character, or arm a deletion (press again before the fuse burns down). | |
| Tab / Shift+Tab, Home/End | In the 3rd eye menu: move through the options. | |
| `1` to `6`, `/`, Esc | At a shop counter: switch tabs, search the shelves, close. | |
| `1` `2`, Esc | At a fence: switch pages, close. | |
| Mouse wheel, `Q` `E`, `Z` `X`, `R` `F`, `G`, `T`, Alt | While placing a board: turn, size, raise and lower, snap, reset, walk. See [sb-billboards](/modules/sb-billboards#controls-while-placing). | |

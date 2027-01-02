# What is Spell-Box?

Spell-Box is a roleplay framework for [ArcaneMP](https://github.com/arcane-mp), the Hogwarts Legacy multiplayer mod. You drop it into your server's `resources` folder and you've got the base for a proper RP server: accounts, characters, money, items, jobs, a school, a bank, and an API to build the rest of your server on.

I wanted something that actually *feels* like Hogwarts. So in Spell-Box every character starts out as a student. You get sorted, go to class, pick up spells as you pass lessons, win (or lose...) points for your house, and sit your O.W.L.s and N.E.W.T.s. Once you graduate you leave Hogwarts behind and grown-up life opens up: a job, wages, a Gringotts vault.

And your exam results follow you. Want to be an Auror? Better have decent N.E.W.T.s in Defence, Charms, Potions and Transfiguration.

## What's in the box

- **Accounts of its own.** Every player gets a permanent Spell-Box id (like `SB-7KQ2MX`) and, if you want it, a full-screen login with a password and PIN before character select. Lose your PC and you still have your characters.
- **Characters.** Several per account, each with their own look, made in a live character creator.
- **School life.** Sorting, a school day that runs itself, a gold route to every class, lessons that teach spells, house points, the House Cup, exams and graduation. All seven years fit in a day or two of play.
- **Adult life.** Jobs with grades, wages and duty, a job board, bosses who run their workplace, gangs, a Gringotts vault, and items in a satchel.
- **Levels.** Every character climbs from 1 to 100 by actually playing (AFK time doesn't count), with a level-up moment worth waiting for.
- **Proper wizarding money.** Galleons, Sickles and Knuts (17 Sickles to a Galleon, 29 Knuts to a Sickle). Everything's stored in Knuts so nothing ever rounds weirdly, and every coin movement is logged.
- **Speaks your players' language.** English, German, Dutch, Spanish, French, Italian, Hungarian, Polish, Portuguese, Thai, Turkish and Norwegian, picked per player. See [Languages](/core/languages).
- **A dev API you'll actually enjoy.** Grab a player, give them money, set their job, listen for events. Everything's typed.
- **Built for big servers.** MySQL / MariaDB with a connection pool, batched saves and proper migrations. 300 characters save in well under a tenth of a second on a stock MariaDB.

## It's a bunch of resources, not one big blob

There's a core that holds the important stuff, and everything else is its own resource sitting on top of it. Don't like how the character screen looks? Swap out `sb-characters`. Running an adults-only server? Just leave `sb-school` out. Want your own job system? Bin `sb-jobs` and write yours against the same API.

| Resource | What it does |
| --- | --- |
| [`sb-core`](/modules/sb-core) | The heart of it: accounts, characters, money, items, jobs data, permissions, the database and the API. Everything else needs this one. |
| [`sb-ui`](/modules/sb-ui) | The HUD (health, breath, purse, location, clock and the lesson that's on), notifications, menus, text input and progress bar. |
| [`sb-login`](/modules/sb-login) | The full-screen sign-in, registration and PIN screen. |
| [`sb-characters`](/modules/sb-characters) | Character select and the looking-glass creator. |
| [`sb-school`](/modules/sb-school) | Hogwarts: classes, exams, house points and graduation. |
| [`sb-sorting`](/modules/sb-sorting) | The Sorting Hat: random, by its questions or by choice, with an optional school supplies list. Leave it out for your own ceremony. |
| [`sb-spells`](/modules/sb-spells) | Which spells each character knows, and locking the ones they don't. |
| [`sb-jobs`](/modules/sb-jobs) | Duty and wages, the Ministry job board, and bosses running their workplace. |
| [`sb-gringotts`](/modules/sb-gringotts) | The bank: deposits, withdrawals, transfers between vaults, statements. |
| [`sb-inventory`](/modules/sb-inventory) | The satchel (**I**): items, clothes you wear, a hotbar, trunks, chests and the ground. |
| [`sb-leveling`](/modules/sb-leveling) | Levels 1 to 100, earned by time actually spent playing. |
| [`sb-billboards`](/modules/sb-billboards) | Signs, posters, notices and live boards anywhere in the world, put up by staff. |
| [`sb-shops`](/modules/sb-shops) | Shop counters: Ministry shops, shops run by a job, and premises players buy with a deed and run themselves, with tills, staff and a "we buy" list. |
| [`sb-housing`](/modules/sb-housing) | Homes in Hogsmeade: buy outright, take a Gringotts mortgage or rent, with a real lock, keys for friends and a storage chest. |
| [`sb-owlpost`](/modules/sb-owlpost) | Owl post: write letters anywhere and send parcels from an Owl Post Office. |
| [`sb-voicecast`](/modules/sb-voicecast) | Voice casting: say the incantation into voice chat and your wand casts it. Optional, and every player switches it on for themselves. |
| [`sb-mirrors`](/modules/sb-mirrors) | Two-way mirrors: exchange names with someone nearby, leave written messages for friends who are away and answer written calls. |
| [`sb-ministry`](/modules/sb-ministry) | Ministry licences: clerks issue Apparition licences, broom licences and trade permits, and Aurors check them. |
| [`sb-creatures`](/modules/sb-creatures) | Creature pens to care for, wild creatures to tame, and the W/A/S/D key game. |
| [`sb-potions`](/modules/sb-potions) | Herbology and Potions: herb plots, wild ingredients and cauldrons that brew potions which really do something. |
| [`sb-prophet`](/modules/sb-prophet) | The Daily Prophet: reporters write, editors send editions to press, and everyone reads it from a newsstand or by owl. |
| [`sb-3rdeye`](/modules/sb-3rdeye) | Hold Left Alt and look at someone or something to see what you can do with it: introduce yourself, show your papers, hand over coin or items, offer a job, give house points. |
| [`sb-auror`](/modules/sb-auror) | Aurors and the Magical Law Enforcement Patrol: Incarcerous, escorting, searches, wands, holding cells, Azkaban, fines, warrants, criminal records and wanted posters, all from the Auror Office. |
| [`sb-wizengamot`](/modules/sb-wizengamot) | Trials before the Wizengamot: cases sent up by the Aurors, prosecution and defence, exhibits, hearings in Courtroom Ten, verdicts by the bench or by vote, and appeals. Optional. |
| [`sb-crime`](/modules/sb-crime) | The wrong side of the Ministry: contraband, back-alley fences, illicit brewing, binding ropes, robbery and smuggling runs. Adults only. |
| [`sb-stmungos`](/modules/sb-stmungos) | St Mungo's Healers: the gravely wounded wait for a Healer, with ward beds, patient notes and the Healer's Office. |
| [`sb-admin`](/modules/sb-admin) | The staff menu (F7) and a web panel: bans, warns, reports, spectate, noclip, a live console and staff roles. |
| [`sb-menu`](/modules/sb-menu) | The quick menu (**F6**): one key that lists everything your character can open, and the keys. |

None of them reach into each other's code. They only talk to `sb-core` through its public API and events, which is exactly the same API your own resources get.

## How to read these docs

Depends who you are:

- **You run a server.** Start with [Installing](/guide/installation), then [First hour on your server](/guide/first-hour). The [config reference](/reference/config) and [commands](/reference/commands) are the two pages you'll keep coming back to.
- **You want to know how it works.** [The big picture](/core/overview) and the rest of that section walk through the core one piece at a time.
- **You're building a resource.** Go straight to [Your first resource](/build/your-first-resource). The [API section](/api/) is the full list of everything you can call.

::: tip What you'll need
An ArcaneMP server on 1.18.2 or newer, Node 22.5 or newer for the server's scripts, and MySQL 8+ or MariaDB 10.6+. That's it.
:::

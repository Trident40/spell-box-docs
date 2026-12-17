# Changelog

Every release, newest first. Downloads are on [GitHub Releases](https://github.com/Trident40/spell-box/releases). How to move between versions is in [Updating](/guide/updating).

## 0.2.34

Choose where you wake up.

### Changes to existing modules

**[sb-characters](/modules/sb-characters)**

- After picking a character, players choose where they wake up: where they left off, their common room (for Sorted students), or any spot the server sets up. Hogsmeade and the Great Hall come ready.
- Characters remember where they were in the open world. Their spot is noted every few seconds and written down every minute and when they leave. Dungeons and other maps aren't remembered.
- `/spawnspot add <id> <name>`, `/spawnspot list` and `/spawnspot remove <id>` set up spots where staff stand. Spots can be a Floo Flame or an exact place, and can be limited to students, graduates, certain jobs or a permission.
- `/play <slot> [where]` picks a character and a spot from chat.
- With only one choice the screen is skipped. Anyone held in a cell or Azkaban skips it too and goes back to their cell.
- New config file `config/spawns.json` and new permission `admin.spawns`.

### Updating from 0.2.33

1. Copy `dist/` and `package.json` into every `sb-*` folder.
2. **No config changes are needed.** `config/spawns.json` writes itself on first start with Hogsmeade, the Great Hall and the four common rooms.
3. If you made your own staff roles in `core.json`, add `admin.spawns` to the ones that should set up spots. Roles with `admin.*` already have it.
4. A new table, `sb_character_spawns`, is created on start. Nothing to run by hand.

## 0.2.33

Two new modules, staff character editing, and Hogwarts that's ready to go out of the box.

### New modules

**[sb-shops](/modules/sb-shops)**: counters players walk up to and spend their Galleons at.

- Ministry-stocked shops, filled from a price list. Stock never runs out. Honeydukes, the Three Broomsticks, Scrivenshaft's and J. Pippin's Potions price lists come ready.
- Trade shops run by a job from `jobs.json`. Anyone in the job stocks the shelves, higher grades set prices, the boss takes the takings.
- Deed shops: empty premises with a deed for sale. The Proprietor stocks it, sets prices, hires their own staff and keeps the till, and can hand the deed on or sell it back.
- "We buy" lists so players can sell brewed and crafted goods to a shop.
- A till with a ledger, and a Ministry trading levy (5% by default).
- `/shop`, `/myshops` and `/shopadmin`. New permission `admin.shops`.
- Adds a few sweets, drinks and potions to the item list. An item of the same name in your `items.json` always wins.

**[sb-auror](/modules/sb-auror)**: Aurors and the Magical Law Enforcement Patrol.

- Incarcerous and Relashio, leading someone by the arm, searches, seizing contraband, taking and returning wands, all from the 3rd Eye or by command.
- The Auror Office (**F5** or `/auror`, rebindable under Controls): case files with charges, cautions, fines, holding cells and Azkaban.
- Warrants that show up as wanted posters on sb-billboards boards with "wanted" in their name.
- Criminal records with pardons, and a custody list.
- Sentences only count down while the prisoner is in town. Fines come from the purse, then the vault.
- `/backup` sends a Patronus to every officer on duty.
- New permission `admin.auror` for `/aurorplace`, `/release` and `/clearrecord`.

### Changes to existing modules

**sb-admin**

- The player card can now edit a character: name and details, school year, house, student or graduate, O.W.L.s and N.E.W.T.s, house points, school roles, spells, level, any job at any grade, remove job, duty, group, money (give, take or set) and items (give or take).
- Every edit goes in the Log tab and on the player's record as an `E-` edit with the before and after.
- New commands: `/setyear`, `/sethouse`, `/setstage`, `/setexam`, `/removejob`, `/setname`, `/charselect`, `/setmoney`, `/takeitem`.
- New permissions: `admin.character`, `admin.school`, `admin.spells`, `admin.level`. The `moderator` role doesn't get them.
- Other resources can write to the staff log with `getAdmin().log()`.

**sb-school**

- Every classroom and all four common rooms come placed, using the game's own room data, including each room's real shape. Being "in class" means being inside the walls.
- `/place use <id> <game room>` points a subject at another of the game's rooms, `/place rooms` lists them, and `/place clear <id>` puts one back.
- Existing `places.json` files keep everything staff set and pick up the game's rooms for the rest.

**sb-core and sb-jobs**

- The top grade of every job and gang is always a boss, even if `jobs.json` doesn't say `"isBoss": true`.
- `player.setInfo()` changes name, birthdate, nationality and Witch/Wizard pick. `setJob` and `setGang` take a `force` option that skips requirements.
- New event `player:infoChanged`.

**sb-inventory**

- Players tied up by an Auror can look in their satchel but can't use, move, give or drop anything.
- `icons(name)` export, so other screens can show item pictures.

**SDK**

- `getShops()` and `getAuror()`, with full types.

**Languages**

- Everything new is in all 12 languages.

### Updating from 0.2.28

1. Copy `dist/` and `package.json` into every `sb-*` folder, and copy the new `sb-shops` and `sb-auror` folders in whole.
2. **No config changes are needed.** Keep your `config/` folders. New settings use their defaults, and the two new modules write their own config the first time they start.
3. If you made your own roles in `core.json`, add `admin.shops`, `admin.auror`, `admin.character`, `admin.school`, `admin.spells` and `admin.level` to the ones that should have them. Roles with `admin.*` already have them.
4. One-time setup in game:
   - `/place set great_hall` and `/place set library`, if you haven't already.
   - `/aurorplace azkaban`, `/aurorplace release` and at least one `/aurorplace cell <name>`.
   - `/shopadmin create` wherever you want shops.

### Thanks

Huge thanks to **FrozenIceZ** for providing the in-game Hogwarts coordinates.

## 0.2.28

The first public beta. Accounts and login, characters, Hogwarts years 1 to 7, jobs and Gringotts, the satchel, the HUD and levels, the 3rd Eye, billboards, staff tools and 12 languages.

# The modules

Spell-Box has twenty-eight resources. One is the core, and the other twenty-seven sit on top of it. Run all of them for the full experience, or pick and choose.

<div class="cards">
  <a class="card" href="./sb-core"><b>sb-core</b><span>The heart of it. Accounts, characters, money, the database and the API. Required.</span></a>
  <a class="card" href="./sb-ui"><b>sb-ui</b><span>The HUD (health, breath, purse, clock, the lesson that's on), notifications, menus, text input and progress bar.</span></a>
  <a class="card" href="./sb-login"><b>sb-login</b><span>The castle gate: sign-in, registration and the PIN pad.</span></a>
  <a class="card" href="./sb-characters"><b>sb-characters</b><span>Character select and the looking-glass creator.</span></a>
  <a class="card" href="./sb-school"><b>sb-school</b><span>Classes, house points, exams and graduation.</span></a>
  <a class="card" href="./sb-sorting"><b>sb-sorting</b><span>The Sorting Hat: random, by its questions or by choice, with an optional school supplies list to buy first.</span></a>
  <a class="card" href="./sb-spells"><b>sb-spells</b><span>Which spells each character knows, and locking the rest.</span></a>
  <a class="card" href="./sb-voicecast"><b>sb-voicecast</b><span>Say the incantation into voice chat and your wand casts it. Each player switches it on for themselves.</span></a>
  <a class="card" href="./sb-jobs"><b>sb-jobs</b><span>Duty, wages, the Ministry job board and bosses.</span></a>
  <a class="card" href="./sb-gringotts"><b>sb-gringotts</b><span>The bank: deposits, withdrawals, transfers, statements.</span></a>
  <a class="card" href="./sb-inventory"><b>sb-inventory</b><span>The satchel: items, clothes, a hotbar, trunks and chests.</span></a>
  <a class="card" href="./sb-leveling"><b>sb-leveling</b><span>Levels 1 to 100 from time actually spent playing, with a proper level-up moment.</span></a>
  <a class="card" href="./sb-billboards"><b>sb-billboards</b><span>Signs, posters and live boards anywhere in the world, placed by staff with a ghost outline.</span></a>
  <a class="card" href="./sb-owlpost"><b>sb-owlpost</b><span>Write letters anywhere and send parcels from an Owl Post Office.</span></a>
  <a class="card" href="./sb-mirrors"><b>sb-mirrors</b><span>Exchange names and take written calls through a two-way mirror.</span></a>
  <a class="card" href="./sb-ministry"><b>sb-ministry</b><span>Issue and check Apparition licences, broom licences and trade permits.</span></a>
  <a class="card" href="./sb-creatures"><b>sb-creatures</b><span>Creature pens to care for, wild creatures to tame, and the W/A/S/D key game.</span></a>
  <a class="card" href="./sb-shops"><b>sb-shops</b><span>Counters to buy and sell at: Ministry shops, shops run by a job, and premises players buy with a deed.</span></a>
  <a class="card" href="./sb-housing"><b>sb-housing</b><span>Homes in Hogsmeade to buy, mortgage at Gringotts or rent, with a real lock, keys for friends and a storage chest.</span></a>
  <a class="card" href="./sb-potions"><b>sb-potions</b><span>Herbology and Potions: herb plots, wild ingredients and cauldrons that brew potions which really do something.</span></a>
  <a class="card" href="./sb-prophet"><b>sb-prophet</b><span>The Daily Prophet: reporters write, editors send editions to press, everyone reads it from a newsstand or by owl.</span></a>
  <a class="card" href="./sb-3rdeye"><b>sb-3rdeye</b><span>Hold Left Alt, look at someone or something, pick what to do. Player interactions included.</span></a>
  <a class="card" href="./sb-auror"><b>sb-auror</b><span>Aurors and the Patrol: Incarcerous, searches, cells, Azkaban, fines, warrants and criminal records.</span></a>
  <a class="card" href="./sb-wizengamot"><b>sb-wizengamot</b><span>Trials before the Wizengamot: prosecution and defence, exhibits, hearings, verdicts by the bench or by vote, and appeals.</span></a>
  <a class="card" href="./sb-menu"><b>sb-menu</b><span>The quick menu: one key that lists everything your character can open, and the keys.</span></a>
  <a class="card" href="./sb-crime"><b>sb-crime</b><span>Contraband, back-alley fences, illicit brewing, binding ropes, robbery and smuggling runs. Adults only.</span></a>
  <a class="card" href="./sb-stmungos"><b>sb-stmungos</b><span>St Mungo's Healers: the gravely wounded wait for a Healer, with ward beds, patient notes and the Healer's Office.</span></a>
  <a class="card" href="./sb-admin"><b>sb-admin</b><span>The staff menu (F7) and a web panel: bans, warns, reports, spectate, noclip, a live console and staff roles.</span></a>
</div>

## What happens if I leave one out?

Everything except `sb-core` is optional, and the others are written to cope when a neighbour isn't there.

| Without | You lose | Worth knowing |
| --- | --- | --- |
| `sb-ui` | The HUD (health, breath, purse, clock, tracker), toasts, menus, input and progress bars. | Anything that opens a menu gets `null` back after two minutes. `sb-jobs`, `sb-gringotts`, `sb-shops` and `sb-housing` list it as a dependency and won't start without a resource called `sb-ui`. Replace it with your own UI and keep the same name and export. |
| `sb-login` | The sign-in page. | Set `accounts.login` to `false` in `core.json` too, or players will have nothing to sign in with. |
| `sb-characters` | Character select and the creator. | You need *something* to pick a character. Write your own against `sb.characters`. |
| `sb-school` | Everything Hogwarts. | Set `characters.startingStage` to `"graduate"` for an adults-only server. |
| `sb-sorting` | The Sorting Hat, `/sort`, `/supplies` and the supplies list. | New students arrive unsorted. Staff sort them with `/sortplayer`, or you write [your own ceremony](/modules/sb-sorting#your-own-sorting-ceremony). |
| `sb-spells` | Spell tracking and locks. | Everyone can cast everything, and lessons stop teaching spells. |
| `sb-jobs` | Duty, wages, the job board, boss tools. | Jobs still exist as data in the core, so `player.setJob` still works. |
| `sb-gringotts` | The bank commands and the counter page. | Vault balances still exist, there's just no counter to visit. |
| `sb-inventory` | The satchel screen, clothes, stashes and `/give`. | Items still exist and can be used through the API. |
| `sb-menu` | The quick menu (F6) and its Keys list. | Nothing else needs it. Every screen still opens on its own key or command. |
| `sb-leveling` | Levels, the XP bar, `/level` and the level-up moment. | Everyone counts as level 1, so jobs that ask for a higher `requires.level` are out of reach. |
| `sb-billboards` | Boards in the world and `/billboard`. | Nothing else uses it. Boards already up stay saved for when it's back. |
| `sb-owlpost` | Letters and parcel collection. | Stored letters and parcels wait until it starts again. |
| `sb-voicecast` | Casting a spell by saying its incantation, `/voicecast`. | Nothing else uses it. Spells are cast from the spell diamond as usual. |
| `sb-mirrors` | Written calls and correspondence. | Calls end. Contacts and stored lines remain. |
| `sb-ministry` | Issue and check Apparition licences, broom licences and trade permits. | Records remain stored. The register and its export are unavailable. |
| `sb-creatures` | Creature pens and care, wild creatures to tame, the key game. | Animals disappear. Saved pens, wild grounds and care times remain. |
| `sb-shops` | Shop counters, tills, deeds and `/shop`. | Nothing else needs it. Shops, stock and tills stay saved for when it's back. |
| `sb-housing` | Homes, their locks, keys and chests, rent and mortgages, `/home` and `/myhome`. | Nothing else needs it. Homes, residents and what's owed stay saved for when it's back, and no payments are taken while it's off. Real doors it was holding locked go back to being the game's own. |
| `sb-potions` | Herb plots, foraging, cauldrons, and what potions do when you drink them. | Plots, crops and batches stay saved for when it's back. Its items stay in satchels as plain items that do nothing when used. Wiggenweld still heals as long as `sb-shops` is running. |
| `sb-prophet` | The Daily Prophet: the newsroom, newsstands, `/prophet` and deliveries by owl. | Nothing else needs it. Stories, editions, stands and the till stay saved for when it's back, and copies already in satchels are plain items until then. |
| `sb-3rdeye` | The eye, and the built-in player options (introduce, papers, coin, items, job offers, house points). | `/give`, `/hire`, `/prefect` and the other commands still do the same jobs. Resources that add eye options skip them when `getThirdEye()` is `undefined`. |
| `sb-auror` | Law enforcement: restraining, the Auror Office, cells, Azkaban, fines, warrants and records. | The Auror and Patrol jobs still exist and get paid, they just can't arrest anyone. Other resources check `getAuror()` first. |
| `sb-wizengamot` | The court: cases sent up for trial, hearings, verdicts and appeals. | Nothing else needs it. Officers sentence on the spot as before, and open cases stay saved for when it's back. |
| `sb-crime` | Contraband, fences, illicit brewing, binding ropes, robbery and smuggling. | Nothing else needs it. Its items stay in satchels as plain items, and the fences and the market stay saved for when it's back. |
| `sb-stmungos` | The Healer job's tools: the wounded state, healing, ward beds, patient notes and the hospital stores. | Going down works the game's own way again: you respawn. The Healer job still exists and gets paid, and saved beds and notes wait for when it's back. |
| `sb-admin` | The staff menu, the web panel, bans, warns, reports and the staff commands on that page. | You'll have to put your Spell-Box id in `permissions.owners` by hand, and roles can only be handed out by editing the database. |

## Who needs who

Every module depends on `sb-core`. Beyond that:

- Anything that opens a menu or a progress bar wants `sb-ui` to draw it.
- `sb-jobs`, `sb-gringotts`, `sb-shops`, `sb-housing` and `sb-school` have their own pages in the Spell-Box look and need `sb-ui` running. They start after it on their own.
- `sb-sorting` needs `sb-school` and `sb-ui`, and starts after them on its own.
- `sb-school` teaches spells through `sb-spells` when it's there, and adds a few staff options to `sb-3rdeye` when that's running.
- `sb-3rdeye`'s player options lean on `sb-inventory`, `sb-jobs` and `sb-school`, and each one only shows up when the module it needs is running.
- `sb-jobs` pays wages into the vault whether or not `sb-gringotts` is running.
- `sb-shops` stocks shelves from the `sb-inventory` satchel, takes payment from the vault through `sb-gringotts`'s accounts, runs trade shops from `sb-jobs` jobs, and puts its counters on the `sb-3rdeye` eye (`/shop` works without it).
- `sb-housing` takes payments from the vault, puts its front doors on `sb-3rdeye` (`/home` works without it), keeps each home's chest in `sb-inventory`, sends its letters through `sb-owlpost`, adds a **Home** entry to `sb-menu`, and lets the jobs in `forceEntry.jobs` (`sb-auror`'s Aurors, out of the box) force a locked door. Each only when that module is running.
- `sb-potions` adds its ingredients, seeds and potions to `sb-shops` price lists, puts its plots and cauldrons on the `sb-3rdeye` eye (`/garden`, `/brew` and `/forage` work without it), pays `sb-leveling` XP and counts Potions and Herbology lessons from `sb-school` towards your rank.
- `sb-prophet` signs reporters on through `sb-jobs`, puts its newsstands on the `sb-3rdeye` eye (`/prophet` works without it), sends subscribers their copy with `sb-owlpost` (or straight to the satchel) and writes to the `sb-admin` log.
- `sb-billboards` fills House Cup boards from `sb-school` when it's there.
- `sb-auror` puts its options on `sb-3rdeye`, searches through `sb-inventory`, takes fines from the vault through `sb-gringotts`, puts wanted posters on `sb-billboards` boards and writes to the `sb-admin` log, each only when that module is running.
- `sb-wizengamot` needs `sb-auror`: its charges come from the Auror Office's list and its sentences are carried out there. It puts its options on `sb-3rdeye`, the court list on `sb-billboards` boards whose name has "court" in it, sends owls through `sb-owlpost` and writes to the `sb-admin` log, each only when that module is running.
- `sb-crime` ties people up, flags contraband and files crime reports through `sb-auror`, puts its places on `sb-3rdeye` and writes to the `sb-admin` log. Without `sb-auror` the fences, brewing and smuggling still work, and ropes, robbery and reports wait until it's running.
- `sb-stmungos` needs `sb-ui`. It puts its options on `sb-3rdeye`, uses potions from `sb-inventory`, takes ward fees from the vault through `sb-gringotts`, reports curse wounds to `sb-auror` and writes to the `sb-admin` log, each only when that module is running.

None of them import each other's code. Where one uses another, it goes through the public API and checks it's there first, the same way [your resources should](/build/your-first-resource#using-the-other-modules).

## Each module has its own config

Modules that have settings write a `config/` folder inside their own resource folder the first time they run. Every file and every field is on the [config reference](/reference/config).

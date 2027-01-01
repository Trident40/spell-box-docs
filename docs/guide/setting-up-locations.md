# Setting up locations

Spell-Box knows where Hogwarts' classrooms, common rooms and the Great Hall are, because the game tells it. It does not know where *you* want your shops, job routes, bank counters or back-alley fences. Every server lays its world out differently, so **most places ship unplaced and you set them yourself, in game**.

It's quick: walk to the spot, run one command (or press one button), done. Nothing needs a restart, and everything you place is saved.

::: tip Do this once after installing or updating
A feature with no place simply stays quiet: a shop that isn't placed has no counter, a job with no route says "No route laid out yet" on the job board. Nothing breaks. Work down the list below and tick things off.
:::

## What comes placed, and what doesn't

| Already placed | You place it |
| --- | --- |
| Classrooms, common rooms, the Great Hall, the library ([sb-school](/modules/sb-school)) | Shops: clothiers, pubs, sweet shops, every counter ([sb-shops](/modules/sb-shops)) |
| Caretaker rounds: 13 classrooms and 5 corridors | Hogsmeade job routes: street sweeping, shopfront windows, Owl Post rounds, shop errands, and every job's desk ([sb-jobs](/modules/sb-jobs)) |
| Castle window rounds, greenhouse beds, creature pens (walk them once to check they can be reached) | Fences, hidden cauldrons, gather spots and smuggling drop points ([sb-crime](/modules/sb-crime)) |
| | Gringotts teller counters ([sb-gringotts](/modules/sb-gringotts)) |
| | Owl Post Offices ([sb-owlpost](/modules/sb-owlpost)) |
| | Creature pens with a living animal ([sb-creatures](/modules/sb-creatures)) |
| | Herb plots, cauldrons and foraging spots ([sb-potions](/modules/sb-potions)) |
| | Holding cells and Azkaban ([sb-auror](/modules/sb-auror)) |
| | Ward beds at St Mungo's and the school hospital wing ([sb-stmungos](/modules/sb-stmungos)) |
| | Homes ([sb-housing](/modules/sb-housing)) |
| | The courtroom ([sb-wizengamot](/modules/sb-wizengamot)) |
| | Daily Prophet newsstands ([sb-prophet](/modules/sb-prophet)) |
| | Trunks and chests ([sb-inventory](/modules/sb-inventory)), extra wake-up spots ([sb-characters](/modules/sb-characters)), boards and signs ([sb-billboards](/modules/sb-billboards)) |

## The commands

Stand where the thing should be, facing the way a customer or worker would stand, then:

| What | Command | Permission |
| --- | --- | --- |
| A shop | `/shopadmin create` and pick a ready-made shop (Gladrags, Madam Malkin's, the Three Broomsticks, Honeydukes...) or start an empty one | `admin.shops` |
| A stop on a job's round | `/jobpoint add <job> <pool> [name]`, for example `/jobpoint add hogsmeade_sweeper streets High Street` | `admin.jobs` |
| A job's desk (where rounds can be started) | `/jobpoint add <job> desk` | `admin.jobs` |
| A fence | `/crimeplace fence <id> [label]` | `admin.crime` |
| A hidden cauldron | `/crimeplace still <id>` | `admin.crime` |
| A gather spot | `/crimeplace gather <id> <item>` | `admin.crime` |
| A smuggling drop point | `/crimeplace drop <id> [label]` | `admin.crime` |
| A Gringotts teller | `/gringotts here`, then paste the line it prints into `counters` in `gringotts.json` | `admin.gringotts` |
| An Owl Post Office | `/owlpost add <label>` | `admin.owlpost` |
| A herb plot | `/potionplace plot [small\|medium\|large]` | `admin.potions` |
| A cauldron | `/potionplace cauldron [name]`, for example `/potionplace cauldron Potions Classroom` | `admin.potions` |
| A foraging spot | `/potionplace forage <item>`, for example `/potionplace forage horklump_juice` | `admin.potions` |
| A creature pen | `/creatureplace pen <species>`, for example `/creatureplace pen Puffskein` | `admin.creatures` |
| A wild ground, where a creature roams to be tamed | `/creatureplace wild <species>`, for example `/creatureplace wild Hippogriff` | `admin.creatures` |
| A holding cell, Azkaban, the release point | `/aurorplace cell <name> [label]`, `/aurorplace azkaban`, `/aurorplace release` | `admin.auror` |
| A ward bed, a hospital wing bed, where patients walk out | `/mungoplace bed <name> [label]`, `/mungoplace wing <name> [label]`, `/mungoplace exit` | `admin.stmungos` |
| A home, standing at its front door | `/homeadmin create <price> <rent> <name>`, for example `/homeadmin create 400g 12g Honeysuckle Cottage` | `admin.housing` |
| The courtroom, one spot at a time | `/courtplace bench`, then `dock`, `prosecution`, `defence`, `witness`, `gallery` and `exit` | `admin.court` |
| A Daily Prophet newsstand | `/prophetadmin stand [name]` | `admin.prophet` |
| A trunk or chest | Satchel, then **Keeper's tools**, then *Trunks & chests* (or `/stash add ...`) | `admin.stashes` |
| A wake-up spot | `/spawnspot add <id> <name>` | `admin.spawns` |
| A classroom you want somewhere else | `/place set <id>` | `school.places` |

Every one of them has a `list` and a `remove`, so a misplaced counter is a ten second fix. The full syntax is on the [commands](/reference/commands) page.

The owner and admin roles have every `admin.*` permission already. See [permissions](/core/permissions) to hand single ones to other staff.

## A sensible order

1. **Shops first.** Job routes for shop assistants and parcel rounds use your shop counters as stops, so they fill in by themselves once shops exist.
2. **Job desks and Hogsmeade routes.** Three to six stops per pool is plenty. A round picks a few at random each time.
3. **Gringotts tellers and Owl Post Offices.**
4. **Cells and Azkaban**, if you run sb-auror.
5. **Crime spots last**, somewhere out of the way. Two or three fences that take turns work better than one.

## Job pools that need you

| Job | Pool | Ships with |
| --- | --- | --- |
| `hogwarts_caretaker` | `classrooms`, `corridors` | 18 stops |
| `window_cleaner` | `castle` | 7 stops |
| `window_cleaner` | `shopfronts` | nothing, place them |
| `greenhouse` | `beds` | 5 stops |
| `creature_keeper` | `pens`, `paddock` | 4 stops |
| `hogsmeade_sweeper` | `streets` | nothing, place them |
| `owl_post` | `office`, `doors` | nothing, place them |
| `shop_assistant` | `errands` | nothing, place them (shop counters are added on their own) |
| every job | `desk` | nothing, place it |

`/jobpoint list <job>` shows what a job has right now.

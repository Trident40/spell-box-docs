# Permissions

Every permission the built-in modules check, and which roles have it out of the box. How the system works is on [the permissions page](/core/permissions).

## The list

| Permission | Unlocks | Module |
| --- | --- | --- |
| `admin.accounts` | `/sbaccount info`, `unlock`, `reset`, `unlink` | sb-core |
| `admin.errors` | `/testerror`, the full text of server errors in the [error box](/core/error-box), and the boxes themselves when `errors.show` is `staff` | sb-core |
| `admin.creator` | `/creatorspot` | sb-characters |
| `admin.spawns` | `/spawnspot`, setting up the spots players can wake up at | sb-characters |
| `admin.panel` | The staff menu (F7, `/admin`) and staying signed in to the web panel | sb-admin |
| `admin.players` | The player list and player cards | sb-admin |
| `admin.kick` | `/kick` | sb-admin |
| `admin.warn` | `/warn`, and taking a warning back | sb-admin |
| `admin.ban` | `/ban`, `/unban`, kick everyone, and seeing IPs and hardware ids | sb-admin |
| `admin.notes` | `/note`: staff-only notes on a player | sb-admin |
| `admin.history` | The History tab: every ban, warn, kick, note and character edit | sb-admin |
| `admin.dm` | `/dm`: a message on the player's screen | sb-admin |
| `admin.announce` | `/announce` | sb-admin |
| `admin.teleport` | `/goto`, `/bring`, `/sendback`, `/tp`, `/tpm` | sb-admin |
| `admin.spectate` | `/spectate` | sb-admin |
| `admin.freeze` | `/freeze` | sb-admin |
| `admin.heal` | `/heal` | sb-admin |
| `admin.ghost` | `/invisible`, `/god` | sb-admin |
| `admin.ids` | `/ids`: session numbers over heads | sb-admin |
| `admin.reports` | The Reports tab: take and close player reports | sb-admin |
| `admin.world` | `/settime`, `/setweather` | sb-admin |
| `admin.server` | `/restartin`, scheduled restarts | sb-admin |
| `admin.web` | `/panel`: a web panel login link | sb-admin |
| `admin.console` | The web panel's live console, and running console commands from it | sb-admin |
| `admin.roles` | The web panel's Staff roles page: hand roles out and take them away | sb-admin |
| `admin.money` | `/givemoney`, `/takemoney`, `/setmoney`, and Money on the player card | sb-admin |
| `admin.items` | `/giveitem`, `/takeitem`, `/givebroom`, `/takebroom`, `/brooms` and the Item and Broom tiles of the staff menu (sb-admin), `/gearids`, `/wardrobe` and Wardrobe in the satchel's Keeper's tools (sb-inventory) | sb-admin, sb-inventory |
| `admin.character` | `/setname`, `/charselect`, and Name & details / Character select on the player card | sb-admin |
| `admin.school` | `/setyear`, `/sethouse`, `/setstage`, `/setexam`, and the Hogwarts buttons on the player card: year, house, graduate or back to school, O.W.L.s and N.E.W.T.s, house points, school roles | sb-admin |
| `admin.spells` | Spells on the player card: teach a spell or take one away | sb-admin |
| `admin.level` | Level on the player card: set a level, give or take XP | sb-admin |
| `admin.stashes` | `/stash`, and Trunks & chests in the satchel's Keeper's tools | sb-inventory |
| `admin.getloc` | `/getloc` | sb-admin |
| `admin.noclip` | `/noclip` | sb-admin |
| `admin.doors` | `/doors`, `/door`: unlock and lock the game's own doors for everyone | sb-admin |
| `admin.jobs` | `/setjob`, `/setgang`, `/jobpoint` (sb-jobs), `/removejob` and the Work buttons on the player card: any job at any grade, remove job, duty, group (sb-admin) | sb-jobs, sb-admin |
| `admin.leveling` | `/givexp`, `/setlevel`, `/levelfx` | sb-leveling |
| `admin.billboards` | `/billboard`: put up, move, change and take down boards, and manage board models | sb-billboards |
| `admin.auror` | `/aurorplace`, `/release`, `/clearrecord` | sb-auror |
| `admin.court` | `/courtplace`: place and remove courtroom points. `/courtdismiss`: strike a case from the court list | sb-wizengamot |
| `admin.crime` | `/crimeplace`: put down and remove fences, hidden cauldrons, gather spots and drop points | sb-crime |
| `admin.creatures` | `/creatureplace`: place, list and remove pens and wild grounds | sb-creatures |
| `admin.owlpost` | `/owlpost`: list offices, place new ones and remove staff placements | sb-owlpost |
| `admin.potions` | `/potionplace`: put down and remove herb plots, cauldrons and foraging spots, and clear anyone's plot | sb-potions |
| `admin.stmungos` | `/mungoplace`: put down and remove ward beds, hospital wing beds and the way out. `/mend` | sb-stmungos |
| `admin.shops` | `/shopadmin`: put up, move and take down shops, hand out and take back deeds; run any shop's shelves and staff (never its till) | sb-shops |
| `admin.housing` | `/homeadmin`: put up, move and take down homes, set prices and rents, hand out deeds and evict; walk into any home and work the lock of any home somebody lives in | sb-housing |
| `admin.prophet` | `/prophetadmin`: newsstands, withdrawing printed stories, barring writers, the cover price; `/newsroom` with an editor's powers (never the till or the paper's staff) | sb-prophet |
| `admin.3rdeye` | `/3rdeye list`, `/3rdeye debug` | sb-3rdeye |
| `admin.gringotts` | `/gringotts here`: prints where you stand as a line for `counters` in `gringotts.json` | sb-gringotts |
| `admin.lookup` | **Who is this? (staff)** on the 3rd eye: session number, ids, job and purse of the player you're looking at | sb-3rdeye |
| `school.teach` | `/class`, `/passlesson`, `/transcript`, `/outofbed`, `/advanceyear`, `/graduate`, `/sortplayer`, `/schoolrole`, `/detention`, `/teachspell`, `/forgetspell` | sb-school, sb-spells |
| `school.points` | `/points` (sb-school), and **Award / Take house points** on the 3rd eye up to `interactions.staffMaxPoints` (sb-3rdeye) | sb-school, sb-3rdeye |
| `school.exam` | `/exam` | sb-school |
| `school.housecup` | `/housecup end` | sb-school |
| `school.places` | `/place`: set or move where the classrooms are | sb-school |

## The default roles

| Role | Patterns | In plain words |
| --- | --- | --- |
| `owner` | `*` | Everything, including permissions from resources you add later. |
| `admin` | `admin.*`, `school.*` | Every staff command above. |
| `headmaster` | `school.*` | The whole school, including ending the House Cup. |
| `professor` | `school.teach`, `school.points`, `school.exam` | Run classes, give points, record exams, teach spells. |
| `prefect` | `school.points` | Give and take points with `/points`. |
| `moderator` | `admin.panel`, `admin.players`, `admin.kick`, `admin.warn`, `admin.dm`, `admin.spectate`, `admin.teleport`, `admin.freeze`, `admin.heal`, `admin.reports`, `admin.notes`, `admin.history`, `admin.noclip`, `admin.ids` | Day-to-day staff: the staff menu, kicks, warnings, notes, reports, spectate, freeze, teleport, heal and noclip. No bans, money, items, character edits or server controls. |

::: info Two kinds of prefect
The `prefect` *role* above is a staff role on an account. Most servers will want the `prefect` *school role* instead, which goes on a student character with `/schoolrole` and gives them the limited `/prefect` command. See [sb-school](/modules/sb-school#prefects).
:::

## Changing them

Roles live in `sb-core/config/core.json`:

```json
"permissions": {
  "roles": {
    "owner": ["*"],
    "admin": ["admin.*", "school.*"],
    "headmaster": ["school.*"],
    "professor": ["school.teach", "school.points", "school.exam"],
    "prefect": ["school.points"],
    "moderator": ["admin.panel", "admin.players", "admin.kick", "admin.warn", "admin.dm", "admin.spectate", "admin.teleport", "admin.freeze", "admin.heal", "admin.reports", "admin.notes", "admin.history", "admin.noclip", "admin.ids"]
  },
  "owners": ["SB-7KQ2MX"]
}
```

Then give them out from the server console:

```
sbadmin role add <who> moderator
```

## Permissions from other resources

Resources you install can check permissions of their own. They should tell you the names in their readme. Add them to whichever roles should have them. Anyone with `*` has them already.

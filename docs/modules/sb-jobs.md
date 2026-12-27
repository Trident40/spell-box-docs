# sb-jobs

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Going on duty and getting paid. Every few minutes everyone with a paying job gets their wages in their Gringotts vault. Jobs with `dutyRequired` only pay while you're on duty.

The jobs themselves live in `sb-core`'s `jobs.json`, so every resource sees the same list. [Jobs & gangs](/core/jobs-and-gangs) explains how they're defined. This module is everything you *do* with one.

The default set is properly wizarding: the Auror Office, Magical Law Enforcement, St Mungo's, the Ministry, Gringotts, an apothecary, a wandmaker, the Three Broomsticks and Hogwarts staff. Since 0.2.37 there are seven working jobs as well, with [rounds of work](#rounds-of-work) to do.

It has its own pages now, in the Spell-Box look, so it needs [sb-ui](/modules/sb-ui) running and starts after it.

## Your post

`/job` (or **J**) opens your post: go on or off duty, your wages and a countdown to the next ones, and the ranks of your workplace. While you're on duty the HUD tracker shows it, with the time to your next wages. The page also shows what you earned today, wages and piece work together.

`/duty` still works from chat. Without a post (the default job) it's refused with a note saying so, rather than putting you "on duty" at nothing.

## The job board

Jobs marked `"open": true` in `jobs.json` go on the Ministry job board (`/jobs`), pinned up as parchment notices with the starting grade and pay. Each one says whether you qualify, and if not, exactly what you're missing (an O.W.L., a N.E.W.T., a level). Anyone who meets the requirements can sign up at the lowest grade, from the notice or with `/applyjob`.

Each notice also says what the job involves, what it pays up to at the top grade, and whether it has piece work. A job whose rounds have nowhere to go yet says "No route laid out yet".

Out of the box that's the Patrol, the Ministry, the apothecary, the wandmaker, the Three Broomsticks and the seven working jobs. The Auror Office, St Mungo's and Gringotts hire through their bosses.

## Running a workplace

Every job has someone in charge: the grades marked `isBoss`, and always the top grade (Head of the Auror Office, the Landlord of the Three Broomsticks, and so on). If a server's own `jobs.json` forgets to mark one, the top grade is the boss anyway, so every workplace always has someone who can hire, fire and promote. The console mentions any job like that once at start-up, in case you want to mark it.

Bosses get `/boss`, the staff page: the whole team, in town or not, with who's on duty and when the others were last seen. Promote or demote anyone below you, let them go (it asks twice), or take on someone who's in town.

A job offer pops up for the other player to accept or turn down, so nobody gets hired by surprise. The offer is checked against the job's requirements before it's sent, and if the person doesn't meet them the boss hears exactly what's missing: even the Head of the Auror Office can't hire someone without the N.E.W.T.s. Each person can only have one open offer at a time.

### Staff who are away

Bosses can manage staff who aren't in town too, from the staff page or with `/promote` and `/fire` and their citizen id. The change waits in the **staff book** and lands the next time they play, with an owl saying who did it. Promotions keep people on duty.

The staff book is a table, `sb_jobs_roster`, created on first start. Nothing to set up.

## Rounds of work

Seven jobs come with actual work:

| Job | id | Rounds | Wage by grade |
| --- | --- | --- | --- |
| Hogwarts caretaker's staff | `hogwarts_caretaker` | Classroom rounds, corridor rounds | 8g, 12g, 20g |
| Hogsmeade street sweepers | `hogsmeade_sweeper` | Street sweeping, litter round | 7g, 10g, 18g |
| Scourgify & Shine Window Cleaners | `window_cleaner` | Castle windows, shopfronts | 7g, 11g, 18g |
| Hogwarts greenhouses | `greenhouse` | Watering, repotting, pruning | 8g, 12g, 20g |
| Owl Post Office | `owl_post` | Parcel round, express owl (both against the clock) | 8g, 12g, 22g |
| Hogsmeade Shopkeepers' Guild | `shop_assistant` | Restocking, errands | 7g, 11g, 20g |
| Magical creature keepers | `creature_keeper` | Feeding, grooming, mucking out, paddock check | 9g, 14g, 24g |

All seven are on the job board, need you on duty, and have three grades. The top grade is the boss, with the staff page like any other workplace.

A **round** is a handful of stops picked at random from a pool of points in the world.

1. Start one from the **Rounds** tab of the job page, from the job's desk on the 3rd eye, or with `/round`.
2. The next stop is marked on the map and shown on the HUD tracker.
3. Walk there and hold **H**, pick the option on the 3rd eye, or type `/work`. A short bar fills while your character kneels down to it.
4. The last stop pays the round's piece work into your vault, on top of your wage.

Owl post rounds start at the post office counter and run against the clock. Late parcels pay half (`tasks.lateShare`).

### What keeps it honest

- You have to be on duty.
- The server checks where you're standing, and that the bar really ran its time.
- The stops are random, so there's no one spot to stand on.
- There's a pause between rounds (`tasks.cooldownSeconds`) and a cap per hour on rounds and on piece work.
- Nothing happens while you're tied up or held by the Patrol ([sb-auror](/modules/sb-auror)) or marked away ([sb-leveling](/modules/sb-leveling)).
- Going off duty, changing job or leaving the round alone for `tasks.roundMinutes` drops it, unpaid.

The pause and the hourly caps are kept in memory, so a restart clears them.

### Chores for students

Students can do the caretaker's and the greenhouse rounds as paid chores without holding the job. They get half the piece work and no wage, and not during a lesson or after curfew (those two checks need [sb-school](/modules/sb-school)). The job page opens on a **Chores** tab for them. `students` in the config turns it off, picks other jobs or changes the share.

### Routes

The work is plain data in `sb-jobs/config/routes.json`, written with the shipped routes on first start. Per job: an `about` line for the job board, `pools` of points, and the `rounds` that draw from them.

```json
{
  "hogsmeade_sweeper": {
    "about": "Keep Hogsmeade tidy: sweep the cobbles of the High Street and clear what the wind blew in.",
    "pools": {
      "streets": [{ "id": "broomsticks", "label": "Outside the Three Broomsticks", "x": 0, "y": 0, "z": 0 }],
      "desk": []
    },
    "rounds": [
      { "id": "sweeping", "label": "Street sweeping", "action": "Sweep the cobbles", "icon": "broom", "pool": "streets", "stops": 5, "bonus": "5g" }
    ]
  }
}
```

| Round setting | What it does |
| --- | --- |
| `id`, `label`, `action`, `icon` | Its name, what's done at each stop, and a glyph. |
| `pool` | The pool the stops come from, or a list of pools. |
| `stops` | How many points a round visits, 1 to 12. A smaller pool gives a shorter round that pays in proportion. |
| `bonus` | The piece work for a whole round, like `"5g"`. |
| `holdSeconds` | Its own bar time. Left out: `tasks.holdSeconds`. |
| `pickup`, `pickupAction` | A delivery: the round starts with one stop from this pool. |
| `timeLimitSeconds` | A round against the clock. |
| `minGrade` | The lowest grade that may start it. |

A point has `id`, `label`, `x`, `y`, `z` (world centimetres, what `/getloc` prints), and optionally `area` and its own `radius`.

Two pool names mean something:

- `desk` is the job's own counter. A point there offers "Start a round" on the 3rd eye.
- `@shops` is every shop counter [sb-shops](/modules/sb-shops) knows about. Restocking and the parcel rounds use it.

The shipped names and texts are translated. Change one in the file and yours is shown as written.

### Which pools have points

Where the game's own data has a spot, the pool ships with it. There is no such data for Hogsmeade, so those pools ship empty and the page and the job board say there's no route yet.

| Job | Pool | Ships with |
| --- | --- | --- |
| `hogwarts_caretaker` | `classrooms` | 13 classrooms |
| `hogwarts_caretaker` | `corridors` | 5 corridor spots |
| `window_cleaner` | `castle` | 7 rooms with tall windows (worked from the room's spot, 7 m reach) |
| `window_cleaner` | `shopfronts` | empty |
| `greenhouse` | `beds` | 5 beds: the first is the game's Herbology spot, the other four are spaced down the room from it and want a walk in game |
| `creature_keeper` | `pens` | 3 spots at the Beasts classroom and pens |
| `creature_keeper` | `paddock` | 1 spot |
| `hogsmeade_sweeper` | `streets` | empty |
| `owl_post` | `office`, `doors` | empty (rounds also use `@shops`) |
| `shop_assistant` | `errands` | empty (restocking uses `@shops`) |
| every job | `desk` | empty |

Staff with `admin.jobs` fill a pool standing on the spot:

```
/jobpoint add hogsmeade_sweeper streets Outside the Three Broomsticks
/jobpoint list hogsmeade_sweeper
/jobpoint remove hogsmeade_sweeper streets <id>
```

Placed points are kept in the database (`sb_jobs_points`) and merged with the file. In `/jobpoint list`, a `*` marks points that come from the file.

### Servers set up before 0.2.37

You get the seven jobs without doing anything. `sb-core` never rewrites your `config/jobs.json`, so `sb-jobs` adds the ones your file doesn't have when it starts, and says so in the console.

- **Don't want one?** List it in `hideJobs` in `sb-jobs/config/jobs.json`: `"hideJobs": ["window_cleaner"]`.
- **Want to change wages, grades or names?** `sb-jobs` writes the added jobs to `sb-jobs/config/jobs-to-add.json`. Copy the one you want into `sb-core/config/jobs.json`, change it there and restart. Whatever is in your `jobs.json` always wins.

### The books

Wages and piece work are written down per character, per day and per job (`sb_jobs_days`). Workers see today's on the job page. Bosses get **Rounds this week** on the staff page: who did how many rounds and what it paid. A day is the server's UTC day.

## Wages

- Paid every `paycheckMinutes` (15 by default).
- The amount is the `pay` of the character's grade in `jobs.json`.
- It goes into the Gringotts vault, with a line on their statement.
- Jobs with `dutyRequired` only pay while on duty. `/duty` toggles it.

Students aren't paid wages. They get [pocket money](/modules/sb-school#config) from the school instead.

## Config

`config/jobs.json` (the one in `sb-jobs`, not the job list in `sb-core`). A file from before 0.2.37 keeps working: whatever is missing takes its default.

| Setting | Default | What it does |
| --- | --- | --- |
| `paycheckMinutes` | `15` | How often wages are paid. |
| `key` | `"j"` | Opens the job page. `""` for no key. |
| `workKey` | `"h"` | Does the task at the stop you're standing at. `""` for no key. |
| `tasks.enabled` | `true` | Rounds of work on or off. |
| `tasks.cooldownSeconds` | `45` | Pause between two rounds. |
| `tasks.holdSeconds` | `6` | How long the bar takes at a stop. |
| `tasks.reach` | `400` | How close you have to stand, in cm. |
| `tasks.maxRoundsPerHour` | `10` | Paid rounds per hour, per character. |
| `tasks.maxBonusPerHour` | `"60g"` | Piece work per hour, per character. |
| `tasks.roundMinutes` | `20` | A round left alone this long is dropped. |
| `tasks.lateShare` | `0.5` | Share of the piece work a late timed round still pays, `0` to `1`. |
| `tasks.payInto` | `"gringotts"` | Where piece work lands: `"gringotts"` or `"purse"`. |
| `tasks.clip` | the game's crouch | The animation played while the bar fills. `""` for none. |
| `students.chores` | `true` | Students may do rounds as chores. |
| `students.jobs` | `["hogwarts_caretaker", "greenhouse"]` | Which jobs' rounds. |
| `students.payPercent` | `50` | Their share of the piece work. |
| `students.duringClass` | `false` | Allowed while a lesson is on. |
| `students.duringCurfew` | `false` | Allowed after curfew. |
| `hideJobs` | `[]` | Working jobs that come with sb-jobs but you don't want, by id: `["window_cleaner"]`. |

The routes are in `config/routes.json`, [above](#routes).

## Keys

| Key | What it does |
| --- | --- |
| **J** | The job page. |
| **H** | Work at the stop you're standing at. |

Both come from the config, and each player can rebind them in the game's key settings. Inside the page, **1** to **4** switch tabs.

## Commands

| Command | Who |
| --- | --- |
| `/job` | Your post, wages and duty (opens the page). |
| `/duty` | Graduates with a post: on or off duty. |
| `/jobs` | The Ministry job board (opens the page). |
| `/applyjob <job>` | Graduates: sign up for a job on the board. |
| `/quitjob` | Hand in your notice. |
| `/round [name]`, `/round list`, `/round stop` | Start a round, see what's on offer, or drop the one you're on. |
| `/work` | Do the task at the stop you're standing at. |
| `/boss` | Bosses: the staff page. |
| `/hire <id>` | Bosses: offer someone in town a job. |
| `/promote <id or citizen id> <grade>`, `/fire <id or citizen id>` | Bosses. A citizen id reaches staff who are away. |
| `/setjob <id> <job> <grade>` | `admin.jobs` |
| `/setgang <id> <gang> <grade>` | `admin.jobs` |
| `/jobpoint add <job> <pool> [name]`, `/jobpoint remove <job> <pool> <id>`, `/jobpoint list [job] [pool]` | `admin.jobs`: task points, placed where you stand. |

## For developers

```ts
import { getJobs } from '@spellbox/sdk';

const jobs = getJobs();

jobs?.apply(player, 'three_broomsticks');   // a Result
jobs?.quit(player);
await jobs?.hire(boss, target);             // resolves once they've answered the offer
jobs?.setGrade(boss, target, 1);
jobs?.fire(boss, target);
jobs?.payday();                             // run one round of wages right now

// New in 0.2.35 (not on the SDK's type yet, see the API page)
jobs?.isBoss(player);                       // runs their workplace?
await jobs?.manage(boss, 'AB12CD34', { grade: 2 });   // in town or not
await jobs?.open(player, 'board');          // 'job', 'work', 'board' or 'staff'
jobs?.nextPayday();                         // ms until the next wages
```

Giving your own job its work takes one call:

```ts
jobs?.tasks.register('broom_maker', {
  about: 'Bind twigs and polish handles for the broom shop.',
  pools: { benches: [{ id: 'bench_1', label: 'Workbench', x: 0, y: 0, z: 0 }] },
  rounds: [{ id: 'binding', label: 'Twig binding', action: 'Bind the twigs', pool: 'benches', stops: 1, bonus: '3g' }],
}, 'my-resource');

sb.on('jobs:roundFinished', (player, round, pay) => { /* pay is in Knuts */ });
```

Changing a job fires the core's `player:jobChanged`, and going on or off duty fires `player:dutyChanged`. More on the [jobs API page](/api/jobs).

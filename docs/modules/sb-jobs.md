# sb-jobs

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Going on duty and getting paid. Every few minutes everyone with a paying job gets their wages in their Gringotts vault. Jobs with `dutyRequired` only pay while you're on duty.

The jobs themselves live in `sb-core`'s `jobs.json`, so every resource sees the same list. [Jobs & gangs](/core/jobs-and-gangs) explains how they're defined. This module is everything you *do* with one.

The default set is properly wizarding: the Auror Office, Magical Law Enforcement, St Mungo's, the Ministry, Gringotts, an apothecary, a wandmaker, the Three Broomsticks and Hogwarts staff.

It has its own pages now, in the Spell-Box look, so it needs [sb-ui](/modules/sb-ui) running and starts after it.

## Your post

`/job` opens your post: go on or off duty, your wages and a countdown to the next ones, and the ranks of your workplace. While you're on duty the HUD tracker shows it, with the time to your next wages.

`/duty` still works from chat. Without a post (the default job) it's refused with a note saying so, rather than putting you "on duty" at nothing.

## The job board

Jobs marked `"open": true` in `jobs.json` go on the Ministry job board (`/jobs`), pinned up as parchment notices with the starting grade and pay. Each one says whether you qualify, and if not, exactly what you're missing (an O.W.L., a N.E.W.T., a level). Anyone who meets the requirements can sign up at the lowest grade, from the notice or with `/applyjob`.

Out of the box that's the Patrol, the Ministry, the apothecary, the wandmaker and the Three Broomsticks. The Auror Office, St Mungo's and Gringotts hire through their bosses.

## Running a workplace

Every job has someone in charge: the grades marked `isBoss`, and always the top grade (Head of the Auror Office, the Landlord of the Three Broomsticks, and so on). If a server's own `jobs.json` forgets to mark one, the top grade is the boss anyway, so every workplace always has someone who can hire, fire and promote. The console mentions any job like that once at start-up, in case you want to mark it.

Bosses get `/boss`, the staff page: the whole team, in town or not, with who's on duty and when the others were last seen. Promote or demote anyone below you, let them go (it asks twice), or take on someone who's in town.

A job offer pops up for the other player to accept or turn down, so nobody gets hired by surprise. The offer is checked against the job's requirements before it's sent, and if the person doesn't meet them the boss hears exactly what's missing: even the Head of the Auror Office can't hire someone without the N.E.W.T.s. Each person can only have one open offer at a time.

### Staff who are away

Bosses can manage staff who aren't in town too, from the staff page or with `/promote` and `/fire` and their citizen id. The change waits in the **staff book** and lands the next time they play, with an owl saying who did it. Promotions keep people on duty.

The staff book is a table, `sb_jobs_roster`, created on first start. Nothing to set up.

## Wages

- Paid every `paycheckMinutes` (15 by default).
- The amount is the `pay` of the character's grade in `jobs.json`.
- It goes into the Gringotts vault, with a line on their statement.
- Jobs with `dutyRequired` only pay while on duty. `/duty` toggles it.

Students aren't paid wages. They get [pocket money](/modules/sb-school#config) from the school instead.

## Config

`config/jobs.json` (the one in `sb-jobs`, not the job list in `sb-core`) has one setting:

| Setting | Default | What it does |
| --- | --- | --- |
| `paycheckMinutes` | `15` | How often wages are paid. |

## Commands

| Command | Who |
| --- | --- |
| `/job` | Your post, wages and duty (opens the page). |
| `/duty` | Graduates with a post: on or off duty. |
| `/jobs` | The Ministry job board (opens the page). |
| `/applyjob <job>` | Graduates: sign up for a job on the board. |
| `/quitjob` | Hand in your notice. |
| `/boss` | Bosses: the staff page. |
| `/hire <id>` | Bosses: offer someone in town a job. |
| `/promote <id or citizen id> <grade>`, `/fire <id or citizen id>` | Bosses. A citizen id reaches staff who are away. |
| `/setjob <id> <job> <grade>` | `admin.jobs` |
| `/setgang <id> <gang> <grade>` | `admin.jobs` |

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
await jobs?.open(player, 'board');          // 'job', 'board' or 'staff'
jobs?.nextPayday();                         // ms until the next wages
```

Changing a job fires the core's `player:jobChanged`, and going on or off duty fires `player:dutyChanged`. More on the [jobs API page](/api/jobs).

# sb-jobs

<div class="api-meta"><span class="tag server">Server</span></div>

Going on duty and getting paid. Every few minutes everyone with a paying job gets their wages in their Gringotts vault. Jobs with `dutyRequired` only pay while you're on duty.

The jobs themselves live in `sb-core`'s `jobs.json`, so every resource sees the same list. [Jobs & gangs](/core/jobs-and-gangs) explains how they're defined. This module is everything you *do* with one.

The default set is properly wizarding: the Auror Office, Magical Law Enforcement, St Mungo's, the Ministry, Gringotts, an apothecary, a wandmaker, the Three Broomsticks and Hogwarts staff.

## The job board

Jobs marked `"open": true` in `jobs.json` go on the Ministry job board (`/jobs`). Anyone who meets the requirements can sign up at the lowest grade with `/applyjob`.

Out of the box that's the Patrol, the Ministry, the apothecary, the wandmaker and the Three Broomsticks. The Auror Office, St Mungo's and Gringotts hire through their bosses.

## Running a workplace

Every job has a top grade marked `isBoss`: Head of the Auror Office, the Landlord of the Three Broomsticks, and so on. If a server's own `jobs.json` forgets to mark one, the top grade becomes the boss anyway, so every workplace always has someone who can hire, fire and promote.

Bosses get `/boss`, a menu with their staff who are in town. From there they can promote or demote someone to any grade below their own, let them go, or hire someone new.

A job offer pops up for the other player to accept or turn down, so nobody gets hired by surprise. And the job's requirements still apply: even the Head of the Auror Office can't hire someone without the N.E.W.T.s.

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
| `/job` | Your job and wages. |
| `/duty` | Graduates: on or off duty. |
| `/jobs` | The Ministry job board. |
| `/applyjob <job>` | Graduates: sign up for a job on the board. |
| `/quitjob` | Hand in your notice. |
| `/boss` | Bosses: manage your staff. |
| `/hire <id>`, `/promote <id> <grade>`, `/fire <id>` | Bosses. |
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
```

Changing a job fires the core's `player:jobChanged`, and going on or off duty fires `player:dutyChanged`. More on the [jobs API page](/api/jobs).

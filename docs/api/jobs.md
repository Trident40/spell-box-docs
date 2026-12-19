# Jobs

<div class="api-meta"><span class="tag server">Server</span><span class="tag">SpellBoxJobsApi</span></div>

The `jobs` export of [`sb-jobs`](/modules/sb-jobs).

```ts
import { getJobs } from '@spellbox/sdk';

const jobs = getJobs();   // undefined when the server doesn't run sb-jobs
```

::: info Two things called "jobs"
`sb.jobs` (on the core) is the *list* of jobs from `jobs.json`. `getJobs()` (this page) is what people *do* with them: applying, hiring, wages. To simply put someone in a job, use [`player.setJob`](/api/player#player-setjob).
:::

## `apply`

```ts
apply(player: SpellBoxPlayer, job: string): Result
```

Signs up for an open job (one on the job board) at its lowest grade. Refused if the job isn't open or they don't meet its requirements.

## `quit`

```ts
quit(player: SpellBoxPlayer): Result
```

Back to the default job.

## `hire`

```ts
hire(boss: SpellBoxPlayer, target: SpellBoxPlayer): Promise<Result>
```

A boss offers someone a job at grade 0 in their own workplace. The other player gets a menu to accept or turn it down, and this resolves once they've answered. The offer is checked against the job's requirements first (the reason says what's missing), and a player can only have one open offer at a time.

```ts
const r = await jobs?.hire(boss, target);
if (r && !r.ok) boss.notify(r.reason, 'error');
```

## `setGrade`

```ts
setGrade(boss: SpellBoxPlayer, target: SpellBoxPlayer, grade: number): Result
```

A boss moves an employee to another grade below their own.

## `fire`

```ts
fire(boss: SpellBoxPlayer, target: SpellBoxPlayer): Result
```

## `manage`

```ts
manage(boss: SpellBoxPlayer, citizenId: string, action: { fire: true } | { grade: number }): Promise<Result & { queued?: boolean }>
```

A boss promotes, demotes or lets go of someone by citizen id, in town or not. For someone who's away the change waits in the staff book and lands, with an owl, the next time they play; then the result has `queued: true`. This is what `/promote`, `/fire` and the staff page use.

```ts
const r = await jobs?.manage(boss, 'AB12CD34', { grade: 2 });
if (r?.ok) boss.notify(r.queued ? 'They\'ll hear about it when they\'re back.' : 'Done.', 'success');
```

## `isBoss`

```ts
isBoss(player: SpellBoxPlayer): boolean
```

Whether this character runs their workplace: their grade is marked `isBoss`, or it's the top grade of their job.

## `open`

```ts
open(player: SpellBoxPlayer, tab?: 'job' | 'board' | 'staff'): Promise<void>
```

Puts the workplace page on the player's screen, on a tab: their post, the job board, or the staff page (bosses only). Defaults to `job`.

## `nextPayday`

```ts
nextPayday(): number
```

Milliseconds until the next round of wages. Handy for your own HUD line or a "payday in 4 minutes" note.

::: warning Not on the SDK's type yet
`manage`, `isBoss`, `open` and `nextPayday` are on the `jobs` export, but `SpellBoxJobsApi` in the SDK doesn't list them yet. Until it does, widen the type yourself:

```ts
type JobsExtras = {
  isBoss(player: SpellBoxPlayer): boolean;
  open(player: SpellBoxPlayer, tab?: string): Promise<void>;
  manage(boss: SpellBoxPlayer, citizenId: string, action: { fire: true } | { grade: number }): Promise<{ ok: boolean; reason?: string; queued?: boolean }>;
  nextPayday(): number;
};
const jobs = getJobs() as (SpellBoxJobsApi & JobsExtras) | undefined;
```
:::

## `payday`

```ts
payday(): void
```

Runs one round of wages right now. It normally runs on a timer, every `paycheckMinutes`.

## Events

Job changes fire the core's events:

| Event | Arguments |
| --- | --- |
| `player:jobChanged` | `player, job, previous` |
| `player:dutyChanged` | `player, onDuty` |

## The workplace page

If you write your own page instead, the server pushes `jobs:open` with the whole view when the page should open, and `jobs:update` with a fresh one while it's open (someone joined the team, wages landed). The page talks back through the `sb-jobs:view`, `duty`, `apply`, `quit`, `hire`, `grade`, `fire` and `close` callbacks.

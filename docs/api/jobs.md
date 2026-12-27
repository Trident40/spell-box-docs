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
open(player: SpellBoxPlayer, tab?: 'job' | 'work' | 'board' | 'staff'): Promise<void>
```

Puts the workplace page on the player's screen, on a tab: their post, their rounds (`work`, only when they have any), the job board, or the staff page (bosses only). Defaults to `job`.

## `nextPayday`

```ts
nextPayday(): number
```

Milliseconds until the next round of wages. Handy for your own HUD line or a "payday in 4 minutes" note.

## `payday`

```ts
payday(): void
```

Runs one round of wages right now. It normally runs on a timer, every `paycheckMinutes`.

## `tasks`

Rounds of work: the task routes, and the rounds players are on. New in 0.2.37. Everything that crosses is plain data, and amounts are Knuts.

```ts
interface JobTaskPoint { id: string; label: string; x: number; y: number; z: number; area?: string; radius?: number }

interface JobTaskRound {
  id: string;
  label: string;
  action: string;              // what's done at each stop
  icon?: string;
  pool: string | string[];     // '@shops' is every counter sb-shops knows
  stops: number;               // 1 to 12
  bonus: number | string;      // Knuts, or '5g'
  holdSeconds?: number;
  pickup?: string;             // a delivery: one stop from this pool first
  pickupAction?: string;
  timeLimitSeconds?: number;
  minGrade?: number;
}

interface JobTaskRoute { about?: string; pools: Record<string, JobTaskPoint[]>; rounds: JobTaskRound[] }
```

### `tasks.register`

```ts
register(job: string, route: JobTaskRoute, resource?: string): Result
```

Gives a job its work. The job has to exist in `jobs.json`. A route for the same job in `sb-jobs/config/routes.json` wins, so owners can always override yours. Pass your resource's name so the route is easy to trace. Texts you pass are shown as written, so translate them yourself if you need to.

```ts
const jobs = getJobs();
const r = jobs?.tasks.register('broom_maker', {
  about: 'Bind twigs and polish handles for the broom shop.',
  pools: { benches: [{ id: 'bench_1', label: 'Workbench', x: 351200, y: -461000, z: -82200 }], desk: [] },
  rounds: [{ id: 'binding', label: 'Twig binding', action: 'Bind the twigs', icon: 'broom', pool: 'benches', stops: 1, bonus: '3g' }],
}, 'my-resource');
if (r && !r.ok) console.warn(r.reason);
```

A pool called `desk` is the job's counter: points there offer "Start a round" on the 3rd eye.

### `tasks.unregister`

```ts
unregister(job: string): boolean
```

Takes a registered route away again. Rounds under way on it are dropped. `false` for routes that come from the config file.

### `tasks.routes`

```ts
routes(): Record<string, JobTaskRoute>
```

Every route, with the points staff placed in game merged in. `bonus` is always a number here.

### `tasks.start`

```ts
start(player: SpellBoxPlayer, round?: string, job?: string): Result
```

Starts a round for this player: the one named, or any of theirs that has somewhere to go. It runs the same checks as the job page (on duty, the pause, the hourly caps, not restrained, not away).

### `tasks.work`

```ts
work(player: SpellBoxPlayer): Promise<Result>
```

Does the task at the stop they're standing at. Resolves when the bar is done.

### `tasks.cancel`

```ts
cancel(player: SpellBoxPlayer): boolean
```

Drops their round, unpaid. `false` when there isn't one.

### `tasks.active`

```ts
active(player: SpellBoxPlayer): JobRoundInfo | null
```

```ts
interface JobRoundInfo {
  job: string;
  round: string;
  label: string;
  icon: string;
  chore: boolean;              // a student doing it without holding the job
  total: number;
  done: number;
  pay: number;                 // what the round is worth, Knuts
  startedAt: string;
  endsInMs: number | null;     // null when the round has no clock
  point: (JobTaskPoint & { action: string }) | null;
  stops: { label: string; done: boolean }[];
}
```

### `tasks.addPoint`, `tasks.removePoint`

```ts
addPoint(job: string, pool: string, point: Omit<JobTaskPoint, 'id'> & { id?: string }): Promise<Result & { id?: string }>
removePoint(job: string, pool: string, id: string): Promise<Result>
```

What `/jobpoint add` and `remove` do. Placed points are saved in the database. Points from the config file can't be removed this way.

## Events

Job changes fire the core's events:

| Event | Arguments |
| --- | --- |
| `player:jobChanged` | `player, job, previous` |
| `player:dutyChanged` | `player, onDuty` |

Rounds fire their own:

| Event | Arguments | When |
| --- | --- | --- |
| `jobs:roundStarted` | `player, round` | A worker set off on a round. |
| `jobs:pointDone` | `player, round, done` | A stop was done. `done` counts from 1. |
| `jobs:roundFinished` | `player, round, pay` | The last stop was done. `pay` is what landed, in Knuts, after the hourly cap. |
| `jobs:roundAbandoned` | `player, round` | A round ended unpaid: dropped, off duty, timed out, restrained. |

`round` is a `JobRoundInfo`.

## The workplace page

If you write your own page instead, the server pushes `jobs:open` with the whole view when the page should open, and `jobs:update` with a fresh one while it's open (someone joined the team, wages landed). The page talks back through the `sb-jobs:view`, `duty`, `apply`, `quit`, `hire`, `grade`, `fire`, `start`, `abandon` and `close` callbacks. The client also gets `jobs:keys` (the two configured keys) and `jobs:point` (the next stop, for the map marker).

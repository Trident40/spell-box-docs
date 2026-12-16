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

A boss offers someone a job at grade 0 in their own workplace. The other player gets a menu to accept or turn it down, and this resolves once they've answered.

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

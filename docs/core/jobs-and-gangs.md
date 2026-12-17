# Jobs & gangs

The lists of jobs and gangs live in the core, so every resource sees the same ones. What you *do* with a job (wages, duty, hiring) is [`sb-jobs`](/modules/sb-jobs).

## A job

Jobs are in `sb-core/config/jobs.json`. Here's the Auror Office:

```json
"auror": {
  "label": "Auror Office",
  "dutyRequired": true,
  "requires": {
    "stage": "graduate",
    "newts": { "defence": "E", "charms": "E", "potions": "E", "transfiguration": "E" }
  },
  "grades": {
    "0": { "label": "Trainee Auror", "pay": "30g" },
    "1": { "label": "Auror", "pay": "50g" },
    "2": { "label": "Senior Auror", "pay": "70g" },
    "3": { "label": "Head of the Auror Office", "pay": "100g", "isBoss": true }
  }
}
```

| Field | Means |
| --- | --- |
| `label` | The name players see. |
| `grades` | The ranks, numbered from `0`. Each has a `label`, its `pay` per paycheck, and optionally `isBoss`. |
| `requires` | What a character needs to hold the job at all. Optional. |
| `dutyRequired` | They only get paid while on duty. |
| `open` | It's listed on the Ministry job board, so anyone who qualifies can sign up at grade 0. |

::: tip The top grade is always a boss
Every job and gang (except the default `unemployed` and `none`) has a boss, so somebody can always hire, let go and promote. If the highest grade isn't marked `isBoss`, sb-core marks it at start-up and says so in the console. You can still make lower grades bosses too.
:::

## Requirements

This is where the school pays off. A job (or a gang) can ask for any mix of these:

| Requirement | Example | Means |
| --- | --- | --- |
| `stage` | `"graduate"` | Students needn't apply. |
| `newts` | `{ "defence": "E" }` | At least this N.E.W.T. grade in each subject listed. |
| `owls` | `{ "potions": "A" }` | Same, for O.W.L.s. |
| `minYear` | `5` | For student roles: at least this school year. |
| `house` | `["Slytherin"]` | Only these houses. |
| `level` | `20` | At least this level, from [sb-leveling](/modules/sb-leveling). Without it everyone counts as level 1. |

Grades run **O, E, A, P, D, T**, best to worst. O, E and A are passes. "At least E" means O or E.

When a character doesn't qualify, `setJob` refuses and tells you why in words you can show them:

```ts
const result = player.setJob('auror', 0);
// { ok: false, reason: 'You need at least E in your Defence Against the Dark Arts N.E.W.T.' }
if (!result.ok) player.notify(result.reason, 'error');
```

The check lives in the core, so it applies no matter who's asking: the job board, a boss hiring, a staff command, or your resource.

## Setting a job

```ts
player.setJob('healer', 1);   // a Result
player.setDuty(true);
player.data.job;
// { name: 'healer', label: "St Mungo's Hospital...", grade: 1, gradeLabel: 'Healer',
//   pay: 22185, onDuty: true, isBoss: false }
```

`player:jobChanged` and `player:dutyChanged` fire so the rest of the server can react:

```ts
sb.on('player:jobChanged', (player, job, previous) => {
  if (job.name === 'auror') player.items.add('auror_badge', 1);
  if (previous.name === 'auror') player.items.remove('auror_badge', 1);
});
```

Everyone has a job at all times. The default is `unemployed`, and that's where quitting or getting fired puts you. You can change which job is the default with `jobs.default` in `core.json`.

## The jobs that ship

| Job | On the board? | Needs |
| --- | --- | --- |
| Auror Office | Hired by the boss | E in Defence, Charms, Potions and Transfiguration N.E.W.T.s |
| Magical Law Enforcement Patrol | Yes | Graduate |
| St Mungo's | Hired by the boss | E in Potions and Herbology N.E.W.T.s |
| Ministry of Magic | Yes | Graduate |
| Gringotts Wizarding Bank | Hired by the boss | A in the Arithmancy O.W.L. |
| Apothecary | Yes | A in the Potions O.W.L. |
| Wandmaker | Yes | A in the Charms N.E.W.T. |
| The Three Broomsticks | Yes | Graduate |
| Hogwarts Staff | Hired by the boss | Graduate |

## Gangs

Gangs work exactly like jobs, minus the wages. They live in `gangs.json`, they have grades and a boss, and they can have requirements. Spell-Box ships none, because what a "gang" is depends entirely on your server: a duelling club, a pure-blood society, a smuggling ring out of Knockturn Alley.

```json
"knockturn_runners": {
  "label": "The Knockturn Runners",
  "requires": { "stage": "graduate" },
  "grades": {
    "0": { "label": "Lookout" },
    "1": { "label": "Runner" },
    "2": { "label": "Fence", "isBoss": true }
  }
}
```

```ts
player.setGang('knockturn_runners', 0);
sb.on('player:gangChanged', (player, gang, previous) => { /* ... */ });
```

A character can have one job and one gang at the same time.

## Reading the lists

```ts
sb.jobs.get('auror');   // the definition
sb.jobs.all();
sb.jobs.default;        // 'unemployed'
sb.gangs.all();
```

# School

<div class="api-meta"><span class="tag server">Server</span><span class="tag">SpellBoxSchoolApi</span></div>

The `school` export of [`sb-school`](/modules/sb-school).

```ts
import { getSchool } from '@spellbox/sdk';

const school = getSchool();   // undefined when the server doesn't run sb-school
```

Most of these return a [`Result`](/api/#reading-these-pages): `{ ok: true }` or `{ ok: false, reason }`.

## A student's record

### `sort`

```ts
sort(player: SpellBoxPlayer, house: 'Gryffindor' | 'Hufflepuff' | 'Ravenclaw' | 'Slytherin', force?: boolean): Result
```

Applies a house from the Sorting. It works once per character, unless you pass `force` for a staff re-sort. Fires `player:sorted`.

```ts
school?.sort(player, 'Ravenclaw');
```

### `enroll`

```ts
enroll(player: SpellBoxPlayer, subject: string): Result
```

Signs a student up for a subject taught in their year.

### `passLesson`

```ts
passLesson(player: SpellBoxPlayer, subject: string, lessonId: string): Result
```

Marks a lesson as passed. If the lesson has `grantsSpell`, they learn the spell through `sb-spells`. Fires `player:lessonPassed`.

```ts
school?.passLesson(player, 'charms', 'lumos');
```

### `recordExam`

```ts
recordExam(player: SpellBoxPlayer, kind: 'owl' | 'newt', subject: string, grade: ExamGrade): Result
```

Grades are `'O' | 'E' | 'A' | 'P' | 'D' | 'T'`. Fires `player:examRecorded`.

### `advanceYear`

```ts
advanceYear(player: SpellBoxPlayer): { ok: true; year: number } | { ok: false; reason: string }
```

Moves a student up a year and sorts out their core classes for the new one. Fires `player:yearAdvanced`.

### `graduate`

```ts
graduate(player: SpellBoxPlayer): Result
```

Checks the graduation rules in `school.json`, then makes them a graduate. Fires `player:graduated` (and the core's `player:stageChanged`).

### `addRole` / `removeRole`

```ts
addRole(player: SpellBoxPlayer, role: string): void
removeRole(player: SpellBoxPlayer, role: string): void
```

School roles such as `prefect`, `head_student` or `quidditch_captain`. Make up your own.

### `isPrefect`

```ts
isPrefect(player: SpellBoxPlayer): boolean
```

Whether this student holds one of the roles listed under `prefects.roles` in `school.json`.

## House points

### `awardPoints`

```ts
awardPoints(player: SpellBoxPlayer, points: number, reason: string): Result
```

Gives points to the student's house, or takes them with a negative number. Counts on their own record too.

```ts
school?.awardPoints(player, 10, 'won the duelling club');
school?.awardPoints(player, -5, 'out of bed after hours');
```

### `housePoints`

```ts
housePoints(): Promise<Record<string, number>>
```

The House Cup standings this term.

```ts
const standings = await school?.housePoints();
// { Gryffindor: 120, Hufflepuff: 95, Ravenclaw: 140, Slytherin: 110 }
```

## Classes

### `classes.start`

```ts
classes.start(teacherSource: number, subject: string, lesson?: string): Result
```

Starts a live class. Students who take the subject are told to `/attend`. Fires `school:classStarted`.

### `classes.attend`

```ts
classes.attend(player: SpellBoxPlayer, subject?: string): Result
```

Takes a seat. With no subject, it picks the running class the student is enrolled in.

### `classes.end`

```ts
classes.end(subject: string, pass?: boolean):
  { ok: true; present: number; passed: number } | { ok: false; reason: string }
```

Ends the class. Everyone present gets attendance points, and with `pass` they pass the lesson too. Fires `school:classEnded`.

### `classes.running`

```ts
classes.running(): { subject: string; lesson?: string; teacher: string; attendees: number }[]
```

```ts
school?.classes.start(source, 'charms', 'lumos');
// ...students /attend...
const result = school?.classes.end('charms', true);
if (result?.ok) console.log(`${result.present} came, ${result.passed} passed`);
```

## Timetable

### `timetable`

```ts
timetable(year?: number): { day: string; time: string; subject: string; room: string; at: string }[]
```

Upcoming timetabled classes, soonest first. `at` is an ISO time. Pass a year to leave out classes that year doesn't take.

## The House Cup

### `houseCup.end`

```ts
houseCup.end(endedBy: string): Promise<{ winners: string[]; standings: Record<string, number>; endedAt: string }>
```

Ends the term: crowns the winner, keeps the result, and resets every house to zero. More than one winner means a tie. Fires `school:houseCupWon`.

### `houseCup.history`

```ts
houseCup.history(limit?: number): Promise<{ winners: string[]; standings: Record<string, number>; endedAt: string }[]>
```

Past results, newest first.

## Events

| Event | Arguments |
| --- | --- |
| `player:sorted` | `player, house` |
| `player:lessonPassed` | `player, subject, lessonId` |
| `player:examRecorded` | `player, kind, subject, grade` |
| `player:yearAdvanced` | `player, year` |
| `player:graduated` | `player` |
| `school:classStarted` | `subject, lesson, teacherSource` |
| `school:classEnded` | `subject, lesson, attendees` (citizen ids) |
| `school:houseCupWon` | `winners, standings` |

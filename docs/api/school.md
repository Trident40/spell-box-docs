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

Puts a student in a house: on the character and on the game's own player. It works once per character, unless you pass `force` for a staff re-sort. Fires `player:sorted`.

This is the whole Sorting as far as the school is concerned. [`sb-sorting`](/modules/sb-sorting) calls it, staff's `/sortplayer` calls it, and so can [a ceremony of your own](/modules/sb-sorting#your-own-sorting-ceremony).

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
passLesson(player: SpellBoxPlayer, subject: string, lessonId: string, options?: { practised?: boolean }): Result
```

Marks a lesson as passed, skipping theory and practice. If the lesson has `grantsSpell`, they learn the spell through `sb-spells`, and the game's wand lesson plays for it unless you pass `practised: true` (they've just done it). Fires `player:lessonPassed`.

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

### `pointsLog`

```ts
pointsLog(limit?: number): { house: string; citizenId: string; name: string; points: number; reason: string; at: string }[]
```

This term's latest awards and deductions, newest first: what the planner's House Cup page lists. `points` is negative for points taken, `at` is an ISO time, and `reason` is the text the student was shown (so it's in their language). Up to 60 are kept in memory; the list starts again when a term ends.

```ts
for (const e of school?.pointsLog(5) ?? []) {
  console.log(`${e.name} (${e.house}) ${e.points > 0 ? '+' : ''}${e.points}: ${e.reason}`);
}
```

## Classes

### `classes.start`

```ts
classes.start(teacherSource: number, subject: string, lesson?: string): Result
```

Starts a live class. If the timetable's self-run lesson in that subject is on, the professor takes it over and keeps its students. Students who take the subject are told and shown the way. Fires `school:classStarted`.

### `classes.attend`

```ts
classes.attend(player: SpellBoxPlayer, subject?: string): Result
```

Takes a seat. With no subject, it picks the class on now that the student belongs in. Classrooms ship placed, so they have to be standing in it (`classes.attendInRoom`).

### `classes.end`

```ts
classes.end(subject: string, pass?: boolean):
  { ok: true; present: number; passed: number } | { ok: false; reason: string }
```

Ends the class. Everyone who stayed gets attendance points. With `pass` they've had the lesson's theory: a lesson with a spell goes on to practice (the game's wand lesson), one without is passed. Fires `school:classEnded`.

### `classes.running`

```ts
classes.running(): { subject: string; lesson?: string; teacher: string; attendees: number; kind: 'auto' | 'live' }[]
```

`auto` classes are the school day's self-run ones, `live` ones a professor runs.

```ts
school?.classes.start(source, 'charms', 'lumos');
// ...students /attend...
const result = school?.classes.end('charms', true);
if (result?.ok) console.log(`${result.present} came, ${result.passed} passed`);
```

## The school day

### `day`

```ts
day(): { kind: 'class' | 'lunch' | 'free' | 'curfew'; gameTime: string; endsAt: string; enabled: boolean }
```

Where the [school day](/modules/sb-school#the-school-day) is now. `gameTime` is the in-game time like `"14:20"`, `endsAt` an ISO time.

### `nextClass`

```ts
nextClass(player: SpellBoxPlayer): { subject: string; label: string; place: string; at: string; now: boolean } | null
```

The student's next class: one that's on now (`now: true`, they're not seated yet) or the next one coming up. `place` is the place id to route to.

### `timetable`

```ts
timetable(year?: number): { day: string; time: string; subject: string; room: string; at: string }[]
```

The fixed timetable extras from `school.json`, soonest first. `at` is an ISO time. Pass a year to leave out classes that year doesn't take.

## Finding the way

### `guide`

```ts
guide(player: SpellBoxPlayer, place: string): Result
```

Shows the game's gold route on the map, minimap and compass to a place: a subject id, `"library"`, `"great_hall"`, `"common_<house>"`, any place you added to `places.json`, or `"next"` for their next class. It comes down once they get there. Fails when the place has no position (out of the box that's only the Great Hall and the Library, until staff set them).

```ts
school?.guide(player, 'library');
```

### `clearGuide`

```ts
clearGuide(player: SpellBoxPlayer): void
```

Takes the route down.

### `places.get`

```ts
places.get(id: string): { label: string; position: { x: number; y: number; z: number } | null; radius: number; region: string } | undefined
```

A place from `config/places.json`. Positions are in centimetres, the radius in metres.

### `places.isIn`

```ts
places.isIn(player: SpellBoxPlayer, id: string): boolean
```

Whether the player is standing in that place right now: inside the room's shape for the rooms that ship placed, or within the radius for ones staff set. Handy for your own "only in the library" rules.

## Spells and practice

### `practise`

```ts
practise(player: SpellBoxPlayer, which?: string): Result
```

Starts practice (the game's wand lesson) for a spell the student has had the theory for, like `/practice` does. `which` is a subject, lesson id or spell name; left out, the first one waiting.

## Records

### `transcript`

```ts
transcript(citizenId: string): Promise<{
  citizenId: string; name: string; house: string; stage: string; year: number; graduatedAt: string | null;
  owls: Record<string, ExamGrade>; newts: Record<string, ExamGrade>; spells: string[]; classes: number; updatedAt: string;
} | null>
```

A character's Hogwarts record, in play or not. It's what `/transcript` shows. Null for a citizen id nobody has.

```ts
const record = await school?.transcript(applicant.citizenId);
if (record && record.newts.defence === 'O') hire(applicant);
```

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

## The school planner

### `planner.open`

```ts
planner.open(player: SpellBoxPlayer, tab?: 'timetable' | 'cup' | 'record' | 'staff'): Promise<boolean>
```

Opens the [school planner](/modules/sb-school#the-school-planner) on the player's screen, on that page (the timetable when left out). `staff` falls back to the timetable for anyone who has no staff page.

Resolves `false` when they have no planner: it's switched off in `school.json`, or their page hasn't loaded yet. Say whatever you had to say in chat instead.

```ts
// A noticeboard in the Entrance Hall that shows the House Cup.
if (!(await school?.planner.open(player, 'cup'))) {
  player.notify(player.t('myresource.seeTheHourglasses'));
}
```

## Events

| Event | Arguments |
| --- | --- |
| `player:sorted` | `player, house` |
| `player:needsSorting` | `player` |
| `player:lessonPassed` | `player, subject, lessonId, practised` |
| `player:examRecorded` | `player, kind, subject, grade` |
| `player:yearAdvanced` | `player, year` |
| `player:graduated` | `player` |
| `school:classStarted` | `subject, lesson, teacherSource` |
| `school:classEnded` | `subject, lesson, attendees` (citizen ids) |
| `school:houseCupWon` | `winners, standings` |

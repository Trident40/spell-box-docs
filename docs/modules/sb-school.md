# sb-school

<div class="api-meta"><span class="tag server">Server</span></div>

Hogwarts. Every new character arrives as a first year and gets sorted. From there it's classes, lessons, house points, moving up a year, O.W.L.s in fifth year, N.E.W.T.s in seventh, and finally graduation into adult life.

Exam results stick with the character, so [jobs](/core/jobs-and-gangs#requirements) can ask for them. The Auror Office wants decent N.E.W.T.s.

::: tip No school on your server?
Leave this resource out and set `characters.startingStage` to `"graduate"` in `sb-core`'s `core.json`. Everyone starts as an adult.
:::

## A student's seven years

1. **The Sorting.** Random, the player's choice, or a professor in person. It only happens once, unless staff re-sort someone.
2. **Classes.** Core subjects are enrolled automatically each year. Electives (Care of Magical Creatures, Arithmancy) open in third year and students pick them with `/enroll`.
3. **Lessons.** Each subject has lessons. Pass one and it goes on your record, and if it teaches a spell, you learn it.
4. **House points.** Earned and lost all term, counted towards the House Cup.
5. **Moving up.** A professor moves a student on with `/advanceyear`.
6. **O.W.L.s** in fifth year, **N.E.W.T.s** in seventh. Graded O, E, A, P, D or T.
7. **Graduation.** They become a graduate, the vault and the job board open, and the record stays with them.

## Running a class

The timetable says when classes *should* happen, and a professor actually runs them:

1. `/class start charms lumos` opens Charms, teaching the Lumos lesson. Every student taking Charms gets a notification.
2. Students type `/attend` to take their seat.
3. `/class end charms pass` dismisses the class. Everyone still there gets attendance points for their house, and with `pass` they pass the lesson too, which teaches them the spell. Leave off `pass` for a class where nobody quite managed it.

`/class list` shows what's running right now. If the professor logs off mid-lesson, the class just closes.

The roleplay in the middle is yours. Spell-Box takes the register and keeps the records; what a Charms lesson actually looks like on your server is up to your professors.

## Subjects and lessons

`config/subjects.json` has the classes: which years teach them, whether they're core (everyone's enrolled), and the lessons in each.

```json
"charms": {
  "label": "Charms",
  "years": [1, 2, 3, 4, 5, 6, 7],
  "core": true,
  "lessons": [
    { "id": "levitation", "label": "Levitation Charm", "year": 1, "grantsSpell": "Levioso" },
    { "id": "lumos", "label": "Wand-Lighting Charm", "year": 1, "grantsSpell": "Lumos" }
  ]
}
```

A lesson with `grantsSpell` teaches that spell through [`sb-spells`](/modules/sb-spells). The spell name is the game's own name for it.

Out of the box you get Charms, Defence Against the Dark Arts, Transfiguration, Potions, Herbology, Astronomy, Flying, History of Magic, and the electives Care of Magical Creatures and Arithmancy. Add Divination, Ancient Runes, Muggle Studies, whatever your server teaches.

The subject ids here are the ones jobs use in their requirements, so `"newts": { "defence": "E" }` means the `defence` subject.

## The House Cup

Points add up over a term. When the term's over, someone with `school.housecup` (the headmaster or an admin) types `/housecup end`. The winner gets announced to everyone online, the result is saved, and every house starts again from zero.

`/housecup` shows this term's standings and the last few winners.

## Prefects

Give a student the `prefect` school role:

```
/schoolrole <id> add prefect
```

Prefects can give or take a few points with `/prefect` (never to themselves, nice try) and hand out detention. Only staff can let someone off detention.

Which school roles count as prefects, and how many points they can move at once, is in the config below.

## Exams

A professor records each result:

```
/exam <id> owl potions E
/exam <id> newt defence O
```

How the exam itself is run is roleplay. Spell-Box just needs the grade.

## Config

`config/school.json`:

| Setting | Default | What it does |
| --- | --- | --- |
| `sorting` | `"random"` | `random`: the Hat decides on creation. `choice`: players pick in the creator. `staff`: a professor sorts them with `/sortplayer`. |
| `allowMatureStudents` | `false` | Lets new characters skip school and start as graduates. |
| `studentAllowance` | `"5s"` | Pocket money for students... |
| `allowanceMinutes` | `15` | ...paid this often. |
| `graduation.minYear` | `7` | Year they need to reach to graduate. |
| `graduation.minNewtPasses` | `0` | Passed N.E.W.T.s needed to graduate. |
| `maxPointsPerAward` | `50` | Most points one `/points` can give or take. |
| `timetable` | a week of evening classes | When classes are, in the server's local time. |
| `classes.attendancePoints` | `5` | House points for every student who stays to the end of a class. |
| `classes.reminderMinutes` | `5` | Students get a heads-up this long before a timetabled class. `0` turns it off. |
| `prefects.roles` | `["prefect", "head_student"]` | School roles that count as prefects. |
| `prefects.maxPoints` | `5` | Most points a prefect can give or take at once. |

A timetable entry looks like this. Add `years` for a class only some years take:

```json
{ "day": "saturday", "time": "18:00", "subject": "flying", "room": "the Quidditch pitch", "years": [1] }
```

## Commands

| Command | Who |
| --- | --- |
| `/school` | Students: your record. |
| `/timetable` | When your classes are, and what's on right now. |
| `/subjects`, `/enroll <subject>` | Students: see and join classes. |
| `/attend [subject]` | Students: take your seat in a class that's started. |
| `/sort <house>` | Students, only with `"sorting": "choice"`. |
| `/housepoints` | Anyone: the standings. |
| `/housecup` | Anyone: this term's standings and past winners. |
| `/prefect <id> <+/-n> <reason>` | Prefects. |
| `/detention <id> <reason>` | Prefects and `school.teach`. |
| `/detention clear <id>` | `school.teach` |
| `/class start <subject> [lesson]`, `/class end <subject> [pass]`, `/class list` | `school.teach` |
| `/points <id> <+/-n> <reason>` | `school.points` |
| `/passlesson <id> <subject> <lesson>` | `school.teach` |
| `/exam <id> owl\|newt <subject> <grade>` | `school.exam` |
| `/advanceyear <id>`, `/graduate <id>` | `school.teach` |
| `/sortplayer <id> <house>` | `school.teach` |
| `/schoolrole <id> add\|remove <role>` | `school.teach` |
| `/housecup end` | `school.housecup` |

`<id>` is a session number (from `/id`) or a Spell-Box id.

## For developers

```ts
import { getSchool } from '@spellbox/sdk';

getSchool()?.awardPoints(player, 10, 'won the duelling club');
```

It fires `player:sorted`, `player:lessonPassed`, `player:examRecorded`, `player:yearAdvanced`, `player:graduated`, `school:classStarted`, `school:classEnded` and `school:houseCupWon` on the shared bus.

Classes, the timetable and the House Cup are on the API too, so you could build a proper timetable screen or a trophy room on top. Everything is on the [school API page](/api/school).

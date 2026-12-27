# sb-school

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Hogwarts. Every new character arrives as a first year and gets sorted. From there it's a living school day: bells, classes in real classrooms, lunch in the Great Hall, curfew in your common room. Along the way students pick up spells, house points, O.W.L.s and N.E.W.T.s, then graduate into adult life.

School is the opening chapter, not the whole book. Out of the box a student gets through all seven years in about 8 to 10 hours of play, which is a day or two for most people. Every bit of that pacing is in the config.

Exam results stick with the character as their [Hogwarts record](#hogwarts-records), so [jobs](/core/jobs-and-gangs#requirements) can ask for them and employers can look them up. The Auror Office wants decent N.E.W.T.s.

::: tip No school on your server?
Leave this resource out and set `characters.startingStage` to `"graduate"` in `sb-core`'s `core.json`. Everyone starts as an adult.
:::

## The Sorting Hat's questions

Out of the box the Hat just decides (`"sorting": "random"`). Set `"sorting": "quiz"` in `school.json` and it asks first: a handful of questions in the character creator, then it calls the house the answers point to. Nobody sees their house until that moment.

The questions live in `config/sorting.json`, written on first boot with eight to get you started. Each one looks like this:

```json
{
  "id": "table",
  "question": "Four things sit on a table. Which do you reach for?",
  "answers": [
    { "text": "A sword with a nicked blade", "houses": { "Gryffindor": 1 } },
    { "text": "A warm loaf, enough to share", "houses": { "Hufflepuff": 1 } },
    { "text": "A book with no title", "houses": { "Ravenclaw": 1 } },
    { "text": "A silver ring that fits perfectly", "houses": { "Slytherin": 1 } }
  ]
}
```

- `id` is a short name of your own (lower case letters, numbers and `_`). It has to be unique.
- `answers` takes 2 to 6. `houses` is how many points an answer is worth to each house, so one answer can lean two ways: `{ "Gryffindor": 2, "Slytherin": 1 }`.
- Most points at the end wins. If two houses are level at the top, the Hat picks between those two.

`sortingQuiz.questions` in `school.json` is how many each new character is asked (6 by default), drawn at random from the file, so two players rarely get the same sitting. Write as many as you like.

A few things worth knowing:

- The scoring stays on the server. The page only ever gets the questions and the answers, never which house an answer leans towards, and the house a character gets is the one the Hat called.
- If your file gives a house no answers at all, sb-school refuses to start and tells you which house, rather than quietly never sorting anyone there.
- The shipped questions come in all twelve languages. A question you rewrite shows as you wrote it.
- Graduates made with `allowMatureStudents` sit the questions too. It's how the Hat remembers which house they were in.
- A character made without the creator (`/newchar` in chat) skips the questions and the Hat decides on its own.
## The school planner

Press **O** (or type `/school`) and the school planner opens. It's one screen for everything players used to read out of the chat, with four pages:

| Page | What's on it |
| --- | --- |
| **Timetable** | The rolling day: the class that's on now and your next one picked out, where each is, a countdown to the bell, lunch and curfew. *Show me the way* puts up the gold route (the same as `/nextclass`), *Point Me* casts the Four-Point Spell (`/pointme`), *Take your seat* is `/attend`, and there are one-click routes to your common room, the library and the Great Hall. A switch turns the automatic routes at each bell on or off. |
| **House Cup** | The four hourglasses with this term's points and who leads, the latest awards and deductions with who got them and why, what you've earned for your house this term and over all your years, and past winners. |
| **My record** | Your year and how far through it you are, every subject with lessons passed and the one that comes next, O.W.L. and N.E.W.T. grades, spells mastered, any detention, and buttons to practise a spell, study a missed lesson and enrol in an elective. Graduates see the record they left with. |
| **Staff** | Only shown to people who can already do these things by command: see below. |

The planner stays up to date while it's open: the bell, a class starting, points landing. **1** to **4** switch pages and **Esc** closes it.

### The staff page

Professors and staff (`school.teach`, `school.points`, `school.housecup`) and prefects get a fourth page. What's on it depends on what they're allowed:

- **Classes** (`school.teach`): pick a subject and a lesson from the drop-downs and start the class. Every running class is listed with who's seated and who came late. Dismiss it, or dismiss and pass.
- **A student**: pick one from the drop-down. Students within 30 metres are listed first, under *Nearby*. Then give or take house points (an amount and a reason), mark them present in a running class wherever they're standing, pass them a lesson, or hand out a detention. Staff can lift a detention too.
- **Patrol** (prefects and `school.teach`): whether it's curfew, who's out of bed, and who's in detention.
- **End the term** (`school.housecup`) sits on the House Cup page, behind a second click.

Nothing on the page is trusted. Every button calls the same code as the chat command behind it, on the server, with the same checks: 50 points a go for staff (`maxPointsPerAward`), 5 for prefects (`prefects.maxPoints`), prefects can't give themselves points, only staff lift detention. A prefect sees the page with a prefect's limits and no class controls.

### Commands still work

Every chat command is still there. The ones that only printed information now open the planner on the right page for players who have it, and answer in chat like before for anyone who doesn't:

| Command | Opens |
| --- | --- |
| `/school` (or `/school cup`, `/school record`, `/school staff`) | The planner |
| `/timetable` | Timetable |
| `/housecup`, `/housepoints` | House Cup |
| `/subjects`, `/transcript` on its own | My record |
| `/points` and `/class` on their own | House Cup, and the staff page |

### The key

O is the default. Players can move it in the game's Controls, under your server's name. `planner.key` in `school.json` sets a different default for your server (the game keeps `escape`, `f9` and `f12` for itself). Set `planner.enabled` to `false` and there's no screen and no key: the commands answer in chat the way they did before 0.2.37.

The planner needs [sb-ui](/modules/sb-ui), like the other screens.

### On the 3rd eye

If you run [sb-3rdeye](/modules/sb-3rdeye), professors and prefects looking at a student get a few more options, next to the eye's own **Award / Take house points**:

| Option | Who sees it |
| --- | --- |
| **Mark present** | `school.teach`, when the student has a class running they aren't seated in yet |
| **Give detention** | Prefects and `school.teach`. Asks for the reason. |
| **Lift detention** | `school.teach`, on a student who has one |
| **Open in the school planner** | Anyone with a staff page: opens it with that student already picked |

sb-3rdeye is optional. Without it the planner and the commands do the same jobs.

## The school day

A school day is a cycle of blocks that repeats around the clock, so whenever someone logs on there's a lesson coming up. The default day is 4 hours long:

| Block | Real time | Game clock | Great Hall |
| --- | --- | --- | --- |
| 5 classes, 15 min each | 75 min | 08:00 to 12:00 | breakfast |
| Lunch | 30 min | 12:00 to 13:00 | lunch |
| 5 classes, 15 min each | 75 min | 13:00 to 17:00 | plates out |
| Free time | 30 min | 17:00 to 21:00 | dinner |
| Curfew | 30 min | 21:00 to 08:00 | cleared |

The game's own clock follows along. ArcaneMP lets the server run the sun, so morning lessons are in daylight and curfew really is at night, for everyone. The Great Hall tables are laid to match. Since the day is 4 hours, it lines up with the real clock: a new day starts at midnight, 4am, 8am and so on (move that with `day.startsAt`).

::: warning The game clock is server-wide
Adults out in Hogsmeade see the same sun as the students. If you'd rather run your own day and night, set `day.syncGameClock` to `false`.
:::

On the HUD, students see what's on under their purse with a countdown: the lesson and its room ("starts in", then "left"), then Lunch, Free time or Curfew. The card always answers "where should I be?": "Head to the Charms Classroom" until they're in the room, then "In your seat" with the lesson being taught. In a free period or free time it says what's next and at what time on the castle clock ("Next: Potions at 14:00"). Everyone sees the castle clock next to where they are. Both come from `sb-school`, through [`player.ui.track`](/api/player#player-ui-track) and sb-ui's clock.

### Sections

Hundreds of students can't all fit in one Charms classroom, so each year is split into **sections** by the classic house pairings: Gryffindor with Slytherin, Hufflepuff with Ravenclaw. That's 14 sections across the seven years. Change the pairings in `day.pairings`; a house left out of every pair gets a section of its own.

Every class slot, the timetable rotates each year through its subjects. A classroom holds one year at a time, and by default both halves of a year share it (`day.sectionsPerRoom: 2`), just like the books. If a year has nothing free, that section gets a free period: a good time for the library.

`/timetable` shows a student their section, the in-game time, and their next few classes, with the slot that's on right now marked with ».

### Lessons run themselves

When the bell goes, every student with a lesson gets told where it is and is shown the way. The first 3 minutes are for walking (`day.walkMinutes`). Then the lesson starts, the professor's lines come up as it goes (`theory` in `subjects.json`), and at the end everyone who stayed gets their house points and the lesson.

Nobody has to be online to teach. When a professor *is* online, they can take over any class (see [Professors](#professors)).

### A school run by staff

Want professors in charge of everything? One setting does it:

```json
"school": "staff"
```

Classes then only happen when a professor teaches them, students move up a year when staff say so (`/advanceyear`), and O.W.L.s, N.E.W.T.s and graduation wait for staff too. The staff page of the [school planner](#the-school-planner) has all of it on buttons.

`"school": "auto"` (the default) uses the four settings underneath exactly as you wrote them, so that's where you mix and match: `day.autoLessons`, `progression.mode`, `progression.autoExams` and `progression.autoGraduate`.

Turn self-run lessons off with `day.autoLessons: false` if you only want classes when staff run them. Turn the whole school day off with `day.enabled: false` and you're back to staff-run classes plus the fixed `timetable` extras.

### Being in the room

Every subject has a **place**: a classroom, Greenhouse Three, the Quidditch pitch for Flying, the top of the Astronomy Tower. A student standing inside that place when their class is on is marked present automatically. Nothing to type.

- **Late:** arrive more than 2 minutes into the lesson (`classes.lateAfterMinutes`) and you're marked late. No attendance points by default (`classes.latePoints`).
- **Leaving early:** a student has to spend most of the lesson in the room (`classes.minPresence`, 60%), or it doesn't count.
- **Full classes:** a class takes 40 students (`classes.seats`). Anyone after that is sent to the library to catch up.

`/attend` still works too. You have to be in the room for it (`classes.attendInRoom`).

### Lunch and curfew

At lunch, students are pointed at the Great Hall. At curfew they're sent back to their own common room. Five minutes in (`curfew.graceMinutes`), anyone still wandering the corridors is **out of bed**. Prefects and staff can see who with `/outofbed`, and it's up to them what happens next. Set `curfew.autoPoints` if you'd rather the castle docked points on its own.

Astronomy is the exception: it meets at night, at the start of curfew, one year a night in turn. When it's dismissed, students get the curfew grace and the route back to their common room before they count as out of bed.

## Finding your way to class

At every bell, a student gets the game's own **gold mission route** to their next classroom, on the map and the minimap, with a marker and distance on the compass. It disappears once they arrive.

- `/nextclass` says what's next and puts the route up.
- `/nextclass library`, `/nextclass great_hall` or `/nextclass common` routes to those places.
- `/nextclass off` turns the automatic routes off for that student; `/nextclass on` brings them back.
- `/pointme` casts the Four-Point Spell: the wand says which way to turn, how far it is, and how many floors up or down.

If the game ever refuses to draw a route, the student gets the Point Me directions instead.

## Setting up the classrooms

You mostly don't have to. Every classroom and all four common rooms come already placed in `config/places.json`, using the game's own room data: a spot in each room for the route to lead to, and the room's real shape, so "in class" and "in bed" mean inside the walls, not near a dot on the map.

Two places aren't in that data: the **Great Hall** and the **Library**. Stand in the middle of each in game and type

```
/place set great_hall
/place set library 25
```

That saves your position to `config/places.json` straight away. The number is a radius in metres. If the game has its own name for the spot you're in, that's saved too, and anyone the game puts in that room counts as inside, whatever the radius.

| Place id | Where | Comes placed |
| --- | --- | --- |
| a subject id (`charms`, `defence`, `transfiguration`, `potions`, `herbology`, `history_of_magic`, `flying`, `astronomy`, `care_of_magical_creatures`, `arithmancy`, `divination`) | that subject's classroom | yes |
| `great_hall` | lunch | no, use `/place set` |
| `library` | `/study`, and practice | no, use `/place set` |
| `common_gryffindor`, `common_hufflepuff`, `common_ravenclaw`, `common_slytherin` | curfew | yes |

### Moving a class somewhere else

- `/place set <id> [radius]` puts it where you're standing.
- `/place use <id> <game room>` points it at one of the game's other rooms, like `/place use arithmancy HOG_Class_MuggleStudies`.
- `/place rooms [filter]` lists the game's rooms: every classroom (Alchemy, Muggle Studies, Music, Art Appreciation and Detention included), their doorways, where each professor stands, and the common rooms. `/place rooms class` narrows it down.
- `/place clear <id>` puts it back to the game's own room (or unsets the Great Hall and Library).
- `/place list` shows every place and what it uses.
- `/place here` tells you which places you're standing in.

You need the `school.places` permission. Admins and headmasters have it through `school.*`.

Already running a server with a `places.json` from an older version? sb-school fills in the game's rooms for every place nobody had set, and leaves the ones you set alone. Nothing to delete.

### Using /getloc instead

Prefer editing the file? `/getloc` (from [`sb-admin`](/modules/sb-admin)) copies your position to the clipboard in exactly the format `places.json` uses. Paste it into the place's entry, and take out its `volume` if it has one (a place with a `volume` counts anyone inside that box, not around the position):

```json
"charms": {
  "label": "the Charms Classroom",
  "position": { "x": 123456, "y": -98765, "z": -4321 }, "yaw": 90,
  "radius": 12,
  "region": ""
}
```

Restart `sb-school` to pick up the file.

## Learning spells

Every spell belongs to the subject it's taught in, in the year it's usually learned. Lumos and Wingardium Leviosa are first-year Charms, Expelliarmus is second-year Defence, Evanesco is fifth-year Transfiguration. Spell-Box refuses to start if one spell is taught in two subjects.

Learning one takes two steps:

1. **Theory.** Sit through the lesson in class. At the end you've got the theory.
2. **Practice.** The game's own wand-tracing lesson pops up. Trace it right and you know the spell. Fumble it and try again later with `/practice`, in that classroom or the library.

Lessons without a spell (most of Potions and Herbology, say) are passed on the theory alone. For spells the game has no wand lesson for, practice is a short "practising" bar instead.

Missed a class? `/study <subject>` in the library reads up on your next lesson in that subject. It takes 3 minutes, gives no house points, and has a cooldown (`learning.studyMinutes`, `learning.studyCooldownMinutes`). After that, practise as normal.

A self-run class always teaches each student their *own* next lesson, earlier years included. Nobody gets stuck behind.

Turn practice off with `learning.practice: false` and the theory alone teaches the spell.

## Moving through the years

With `progression.mode: "auto"` (the default), a student moves up a year after attending 4 classes in it (`progression.classesPerYear`). After each class they're told how far along they are ("2 of 4 classes done in year 3"), and `/school` shows the same. Then:

- At the end of **year 5** they sit their **O.W.L.s**, and at the end of **year 7** their **N.E.W.T.s**, in every subject they take. The grade comes from how much of that subject they've mastered: 90% of its lessons is an O, 70% an E, 50% an A, and so on down to T. A grade a professor already gave with `/exam` is kept. Results arrive by owl. (`progression.autoExams`)
- After year 7 they **graduate** automatically, as long as they meet the `graduation` rules (`progression.autoGraduate`).
- From year 5, a student who's had enough can type `/leaveschool` and go straight to adult life, without N.E.W.T.s (`progression.leaveFromYear`, `0` to switch it off).

Set `progression.mode` to `"staff"` and only `/advanceyear` moves students on, the old-fashioned way.

## Professors

A professor is anyone with the `professor` role (from the server console: `sbadmin role add <SB-id> professor`). That gives `/class`, `/points`, `/passlesson` and `/exam`, and the [staff page](#the-staff-page) of the school planner, where all of this is a drop-down and a button.

A professor can run a class whenever they like:

1. `/class start charms lumos` opens Charms, teaching the Lumos lesson. If the timetable's self-run Charms lesson is on right now, the professor takes it over and the students already seated stay seated. Every student taking Charms is told and shown the way.
2. Students in the classroom are seated as they arrive, or type `/attend`.
3. `/class end charms pass` dismisses the class. Everyone who stayed gets attendance points. With `pass`, they've had the theory, so spell lessons go on to practice and the rest are passed. Leave off `pass` for a class where nobody quite managed it.

`/class list` shows what's running, self-run classes included. `/class present <id> [subject]` marks a student present wherever they're standing (handy when someone is stuck outside the door). If the professor logs off mid-lesson, their class just closes.

During Defence lessons that teach a spell, the duelling table rises out of the classroom floor (`day.duelingTable`).

## Hogwarts records

Every character carries their Hogwarts record for life: house, how far they got, O.W.L.s, N.E.W.T.s, spells mastered and classes attended. It's kept in the database, so it can be looked up when they're offline too.

- `/transcript <id>` pulls someone's record. It works for staff, the boss of any job, and anyone on duty in a job listed in `transcripts.readers` (the Auror Office, the Magical Law Enforcement Patrol and the Ministry by default). The record shows on a card and in chat, and the character is told someone asked (`transcripts.notify`).
- `/showrecord <id>` hands your own record to someone, for a job interview.

`<id>` is a session number, a Spell-Box id, or a citizen id (for someone who's offline).

## The hourglasses

The four giant hourglasses in the Reception Hall fill to the server's house points, the same for everyone. Points given in a burst (forty students dismissed from a lesson at once) turn the hourglasses once and reach the database as one write per house. When the game tries to hand out points of its own (a single-player quest, say), it's refused by default, so only Spell-Box's points count. Set `hourglasses.gameAwards` to `"count"` to let those through as well.

When a term ends with a clear winner, their banners go up in the Great Hall.

## The House Cup

Points add up over a term. When the term's over, someone with `school.housecup` (the headmaster or an admin) types `/housecup end`. The winner gets announced to everyone online, the result is saved, the hourglasses empty and every house starts again from zero.

`/housecup` shows this term's standings and the last few winners: on the planner's House Cup page for players who have it, in chat otherwise.

Every award and deduction this term is kept in `sb_house_points_log` (who, how many, why), so the House Cup page can list the latest ones and they're still there after a restart. The list starts again with each new term, and old rows are swept so the table stays small.

## Prefects

Give a student the `prefect` school role:

```
/schoolrole <id> add prefect
```

Prefects can give or take a few points with `/prefect` (never to themselves, nice try), hand out detention and check `/outofbed` at curfew. Only staff can let someone off detention.

## Subjects and lessons

`config/subjects.json` has the classes: which years teach them, whether they're core (everyone's enrolled), whether they only meet at night, and the lessons in each.

```json
"charms": {
  "label": "Charms",
  "years": [1, 2, 3, 4, 5, 6, 7],
  "core": true,
  "lessons": [
    {
      "id": "lumos", "label": "Wand-Lighting Charm", "year": 1, "grantsSpell": "Lumos",
      "theory": ["Wands up, everyone. A clear, steady voice: Lumos.", "And to put it out again, Nox. Lovely."]
    }
  ]
}
```

- `grantsSpell` is the spell the lesson teaches, through [`sb-spells`](/modules/sb-spells), by the game's own name for it.
- `theory` is what the professor says during a self-run lesson, one line at a time (up to three).
- `"night": true` on a subject means it's only taught during curfew (Astronomy).

Out of the box you get Charms, Defence Against the Dark Arts, Transfiguration, Potions, Herbology, History of Magic, Flying, Astronomy, and the electives Care of Magical Creatures, Arithmancy and Divination. Electives open in third year and students pick them with `/enroll`. Add a subject and give it a place in `places.json` (or `/place set` or `/place use` it).

The subject ids are the ones jobs use in their requirements, so `"newts": { "defence": "E" }` means the `defence` subject.

## Config

`config/school.json`:

| Setting | Default | What it does |
| --- | --- | --- |
| `school` | `"auto"` | Who runs the school. `auto`: the settings below are used as written (out of the box, a school that runs itself). `staff`: professors and staff run it. Classes only happen when someone teaches them, and years, exams and graduation wait for staff. It switches `day.autoLessons` off, `progression.mode` to `staff`, and `progression.autoExams` and `autoGraduate` off, whatever those four say. |
| `sorting` | `"random"` | `random`: the Hat decides on creation. `quiz`: the Hat asks [its questions](#the-sorting-hat-s-questions) in the creator and decides from the answers. `choice`: players pick in the creator. `staff`: a professor sorts them with `/sortplayer`. |
| `sortingQuiz.questions` | `6` | With `quiz`: how many questions each new character gets, drawn at random from `sorting.json`. `0` asks all of them. |
| `sortingQuiz.shuffle` | `true` | With `quiz`: a different order every time, answers too. |
| `allowMatureStudents` | `false` | Lets new characters skip school and start as graduates. |
| `studentAllowance` | `"5s"` | Pocket money for students... |
| `allowanceMinutes` | `15` | ...paid this often. |
| `graduation.minYear` | `7` | Year they need to reach to graduate. |
| `graduation.minNewtPasses` | `0` | Passed N.E.W.T.s needed to graduate. |
| `progression.mode` | `"auto"` | `auto`: students move up on their own. `staff`: only `/advanceyear`. |
| `progression.classesPerYear` | `4` | Classes a student attends before moving up a year. |
| `progression.autoExams` | `true` | Grade O.W.L.s and N.E.W.T.s from the lessons mastered. |
| `progression.autoGraduate` | `true` | Graduate automatically after year 7. |
| `progression.leaveFromYear` | `5` | Year from which `/leaveschool` works. `0` turns it off. |
| `maxPointsPerAward` | `50` | Most points one `/points` can give or take. |
| `day.enabled` | `true` | The school day cycle. Off: classes only when staff run them. |
| `day.classMinutes` | `15` | One class slot, bell to bell. |
| `day.walkMinutes` | `3` | Walking time after the bell, before the lesson starts. |
| `day.blocks` | see above | The day's blocks, in order. `{ "type": "classes", "count": 5, "from": "08:00", "meal": "breakfast" }` or `{ "type": "lunch" \| "free" \| "curfew", "minutes": 30, "from": "12:00" }`. `from` is the in-game time the block starts. |
| `day.startsAt` | `"00:00"` | Real time of day a cycle starts. |
| `day.syncGameClock` | `true` | Drive the game clock and the Great Hall's tables from the school day. |
| `day.pairings` | G+S, H+R | Houses that share lessons. |
| `day.sectionsPerRoom` | `2` | Sections (of the same year) one classroom holds at once. |
| `day.autoLessons` | `true` | Lessons run themselves when no professor takes them. |
| `day.duelingTable` | `true` | Raise the duelling table during Defence spell lessons. |
| `timetable` | `[]` | Extra classes at fixed times, in the server's local time. |
| `classes.attendancePoints` | `5` | House points for every student who stays to the end. |
| `classes.latePoints` | `0` | Points for a late arrival instead. Negative takes points. |
| `classes.lateAfterMinutes` | `2` | Minutes into the lesson before an arrival is late. |
| `classes.minPresence` | `0.6` | Share of the lesson a student must spend in the room. |
| `classes.seats` | `40` | Students per class. `0` is no limit. |
| `classes.attendInRoom` | `true` | `/attend` only works in the classroom (once it's set). |
| `classes.reminderMinutes` | `5` | Heads-up before a fixed `timetable` class. `0` turns it off. |
| `learning.practice` | `true` | Spells need practice after the theory. |
| `learning.practiceCooldownSeconds` | `60` | Time between practice attempts. |
| `learning.studyMinutes` | `3` | How long `/study` takes. |
| `learning.studyCooldownMinutes` | `20` | Time between two `/study` sessions. |
| `guidance.auto` | `true` | Students get the gold route at every bell, lunch and curfew. |
| `curfew.graceMinutes` | `5` | Minutes into curfew before someone is out of bed. |
| `curfew.autoPoints` | `0` | Points the castle takes for being out of bed, once a night. `0` leaves it to prefects. |
| `hourglasses.enabled` | `true` | The Reception Hall hourglasses follow the server's points. |
| `hourglasses.gameAwards` | `"refuse"` | `refuse` or `count` the game's own point awards. |
| `transcripts.readers` | `["auror", "mlep", "ministry"]` | Jobs that can `/transcript` anyone while on duty. Bosses of any job can too. |
| `transcripts.notify` | `true` | Tell the character when their record is pulled. |
| `prefects.roles` | `["prefect", "head_student"]` | School roles that count as prefects. |
| `prefects.maxPoints` | `5` | Most points a prefect can give or take at once. |
| `planner.enabled` | `true` | The [school planner](#the-school-planner) screen and its key. Off: the commands answer in chat. |
| `planner.key` | `"o"` | The default key that opens it. Players can move it under Controls. Not `escape`, `f9` or `f12`. |

A fixed timetable extra looks like this. Add `years` for a class only some years take:

```json
{ "day": "saturday", "time": "18:00", "subject": "flying", "room": "the Quidditch pitch", "years": [1] }
```

`config/places.json` has the [places](#setting-up-the-classrooms): `label`, `position` (or `null`), `yaw`, `radius` in metres, `region`, the game's own room name, and `volume`, the room's shape (classrooms and common rooms ship with both).

## Commands

| Command | Who |
| --- | --- |
| `/school [timetable\|cup\|record\|staff]` (or **O**) | Anyone: the [school planner](#the-school-planner). Without the screen, students get their record in chat. |
| `/timetable` | The time at Hogwarts, your section and your next classes. |
| `/nextclass [off\|on\|<place>]` | Students: the gold route to your next class (or a place). |
| `/pointme` | Students: which way to your next class. |
| `/attend [subject]` | Students: take your seat in a class that's on. |
| `/practice [spell]` | Students: practise a spell you've had the theory for. |
| `/study <subject>` | Students: catch up on a lesson in the library. |
| `/leaveschool confirm` | Students, from year 5: leave Hogwarts early. |
| `/subjects`, `/enroll <subject>` | Students: see and join classes. |
| `/sort <house>` | Students, only with `"sorting": "choice"`. |
| `/showrecord <id>` | Anyone: hand someone your Hogwarts record. |
| `/transcript <id>` | Staff, job bosses, and on-duty `transcripts.readers`. |
| `/outofbed` | Prefects and `school.teach`: who's out after curfew. |
| `/housepoints` | Anyone: the standings. |
| `/housecup` | Anyone: this term's standings and past winners. |
| `/prefect <id> <+/-n> <reason>` | Prefects. |
| `/detention <id> <reason>` | Prefects and `school.teach`. |
| `/detention clear <id>` | `school.teach` |
| `/class start <subject> [lesson]`, `/class end <subject> [pass]`, `/class present <id> [subject]`, `/class list` | `school.teach` |
| `/points <id> <+/-n> <reason>` | `school.points` |
| `/passlesson <id> <subject> <lesson>` | `school.teach` |
| `/exam <id> owl\|newt <subject> <grade>` | `school.exam` |
| `/advanceyear <id>`, `/graduate <id>` | `school.teach` |
| `/sortplayer <id> <house>` | `school.teach` |
| `/schoolrole <id> add\|remove <role>` | `school.teach` |
| `/place set <id> [radius]`, `/place clear <id>`, `/place list`, `/place here` | `school.places` |
| `/housecup end` | `school.housecup` |

`<id>` is a session number (from `/id`) or a Spell-Box id.

## For developers

```ts
import { getSchool } from '@spellbox/sdk';

const school = getSchool();
school?.awardPoints(player, 10, 'won the duelling club');
school?.guide(player, 'next');            // the gold route to their next class
const record = await school?.transcript(citizenId);
await school?.planner.open(player, 'cup'); // the planner on the House Cup page
```

It fires `player:sorted`, `player:lessonPassed`, `player:examRecorded`, `player:yearAdvanced`, `player:graduated`, `school:classStarted`, `school:classEnded` and `school:houseCupWon` on the shared bus.

The school day, next classes, routes, places, records and the term's list of awards are on the API too, so you could build a Ministry records office, a trophy room or a noticeboard on top. Everything is on the [school API page](/api/school).

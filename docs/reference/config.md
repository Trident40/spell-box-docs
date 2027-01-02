# Config files

Every config file in Spell-Box, and every field in them.

## How config works

- Each resource keeps its settings in a `config/` folder **inside its own resource folder**.
- The files are written with defaults the **first time the resource runs**.
- After that they're yours. **Spell-Box never overwrites a config file.**
- A field you leave out uses its default, so your files only need the lines you've changed.
- Every file is checked at start-up. A mistake stops the boot with a message naming the file and the field.
- Changes take effect when the resource restarts.

| File | In | For |
| --- | --- | --- |
| [`core.json`](#core-json) | sb-core | Database, login, characters, languages, roles, the error box, the server count |
| [`items.json`](#items-json) | sb-core | The item list |
| [`jobs.json`](#jobs-json) | sb-core | The job list |
| [`gangs.json`](#gangs-json) | sb-core | The gang list |
| [`creator.json`](#creator-json) | sb-characters | The character screen's camera and scene |
| [`spawns.json`](#spawns-json) | sb-characters | Where players can wake up after picking a character |
| [`school.json`](#school-json) | sb-school | The school day, pacing, points, records |
| [`places.json`](#places-json) | sb-school | Where the classrooms, Great Hall, library and common rooms are |
| [`subjects.json`](#subjects-json) | sb-school | Subjects and their lessons |
| [`sorting.json`](#sorting-json) | sb-sorting | How and when the Sorting Hat sorts, and the school supplies list |
| [`questions.json`](#questions-json) | sb-sorting | The Sorting Hat's questions, for `"mode": "quiz"` |
| [`spells.json`](#spells-json) | sb-spells | Spell locks and starter spells |
| [`spells.json`](#spells-json) | sb-spells | Spell locks, starter spells and the spellbook key |
| [`menu.json`](#menu-json) | sb-menu | The quick menu's key, hidden entries and your own entries |
| [`creatures.json`](/modules/sb-creatures#server-settings) | sb-creatures | Pens, care times, the key game's keys and levels, wild creatures |
| [`potions.json`](/modules/sb-potions#config) | sb-potions | Growing, brewing and foraging times and limits, ranks, and your own plants, recipes and potions |
| [`jobs.json`](#sb-jobs-jobs-json) | sb-jobs | How often wages are paid |
| [`gringotts.json`](#gringotts-json) | sb-gringotts | Transfer fee and limits, teller spots |
| [`jobs.json`](#sb-jobs-jobs-json) | sb-jobs | How often wages are paid, the keys, rounds of work, student chores |
| [`routes.json`](#sb-jobs-routes-json) | sb-jobs | The task routes: pools of points and the rounds that use them |
| [`gringotts.json`](#gringotts-json) | sb-gringotts | Transfer fee and limit |
| [`inventory.json`](#inventory-json) | sb-inventory | Carry weight, hotbar, clothes, item pictures, the ground |
| [`wardrobe.json`](#wardrobe-json) | sb-inventory | Clothes that can be worn |
| [`hud.json`](#hud-json) | sb-ui | What the HUD shows, and the breath rules |
| [`leveling.json`](#leveling-json) | sb-leveling | The level curve, titles, AFK rules, the level-up, rewards |
| [`billboards.json`](#billboards-json) | sb-billboards | Board limits, links and web pages, ranges, board models |
| [`shops.json`](#shops-json) | sb-shops | The levy, deeds, reach, price limits, price lists, shops written in config |
| [`housing.json`](#housing-json) | sb-housing | Payments, mortgages, keys, the chest, forcing doors, homes written in config |
| [`voicecast.json`](#voicecast-json) | sb-voicecast | The server switch, who listens, strictness, extra words, toggle or hold, the key, the gap between casts, blocked spells |
| [`prophet.json`](#prophet-json) | sb-prophet | Who can write, review and publish, the cover price, edition and story limits, pictures, writers' pay, newsstands |
| [`3rdeye.json`](#_3rdeye-json) | sb-3rdeye | The eye key, reach, and the built-in player options |
| [`auror.json`](#auror-json) | sb-auror | Which jobs are law enforcement, powers by grade, ropes, cells, Azkaban, fines, charges, warrants, bounties, investigations |
| [`court.json`](#court-json) | sb-wizengamot | Powers by rank, the defence, courtrooms, summonses, votes, sentences, contempt, appeals, the court list |
| [`crime.json`](#crime-json) | sb-crime | Who can take part, illicit goods, fences and the market, brewing, binding ropes, robbery, smuggling |
| [`stmungos.json`](#stmungos-json) | sb-stmungos | Which jobs are Healers, powers by grade, the wounded wait, Rennervate and Episkey, remedies, the ward, fees, Healer pay, the stores |

### Writing money

Anywhere a setting wants an amount of money:

| You write | It means |
| --- | --- |
| `25` | 25 Galleons |
| `"25g"` | 25 Galleons |
| `"5s"` | 5 Sickles |
| `"2g 8s 14k"` | 2 Galleons, 8 Sickles, 14 Knuts |

## sb-core

### core.json

The file a fresh install writes:

```json
{
  "logLevel": "info",
  "database": {
    "driver": "mysql",
    "mysql": { "host": "127.0.0.1", "port": 3306, "user": "spellbox", "password": "change-me", "database": "spellbox", "connectionLimit": 20 },
    "sqlite": { "file": "spellbox.db" }
  },
  "characters": { "maxCharacters": 3, "startingMoney": { "purse": "20g", "gringotts": 0 } },
  "accounts": { "login": true, "pinLength": { "min": 4, "max": 6 }, "maxAttempts": 5, "lockMinutes": 15 },
  "permissions": { "owners": [] },
  "counter": { "enabled": true }
}
```

That's only the settings you're most likely to touch. Everything below works too; add the line to change it.

#### General

| Setting | Default | What it does |
| --- | --- | --- |
| `logLevel` | `"info"` | How chatty the console is: `debug`, `info`, `warn` or `error`. |

#### database

| Setting | Default | What it does |
| --- | --- | --- |
| `database.driver` | `"mysql"` | `mysql` for live servers (MySQL 8+ or MariaDB 10.6+). `sqlite` for local tinkering only. |
| `database.mysql.host` | `"127.0.0.1"` | Where MySQL is. |
| `database.mysql.port` | `3306` | |
| `database.mysql.user` | `"spellbox"` | |
| `database.mysql.password` | `""` | |
| `database.mysql.database` | `"spellbox"` | The database name. |
| `database.mysql.connectionLimit` | `20` | Connections kept in the pool, 1 to 200. Twenty comfortably covers a few hundred players. |
| `database.sqlite.file` | `"spellbox.db"` | The SQLite file, inside the `sb-core` folder. |
| `database.slowQueryMs` | `1000` | Any query slower than this (in ms) gets a warning in the console, with the start of the query. At most one warning every 10 seconds, with a count of the ones it skipped. `0` turns it off. |

#### characters

| Setting | Default | What it does |
| --- | --- | --- |
| `characters.maxCharacters` | `3` | Characters per account, 1 to 10. |
| `characters.nameMinLength` | `2` | Shortest first or last name. |
| `characters.nameMaxLength` | `20` | Longest. |
| `characters.startingMoney.purse` | `"20g"` | What a new character carries. |
| `characters.startingMoney.gringotts` | `0` | What's in their vault. Students carry it all in their purse. |
| `characters.startingStage` | `"student"` | `student` or `graduate`. Set `graduate` for a server with no school. |
| `characters.keepGameLookChanges` | `false` | Save face and hair changes the game itself reports. Off, so a tampered client can't rewrite its own face for good. |

#### accounts

| Setting | Default | What it does |
| --- | --- | --- |
| `accounts.login` | `true` | The login screen before character select. Off: players go straight in, and still get a Spell-Box id. |
| `accounts.pinLength.min` | `4` | Fewest digits in a PIN (4 to 12). |
| `accounts.pinLength.max` | `6` | Most digits in a PIN (4 to 12). |
| `accounts.rejectSimplePins` | `true` | Refuse PINs like `0000`, `1111` and `1234`. |
| `accounts.passwordMinLength` | `8` | Shortest password (6 to 64). |
| `accounts.maxAttempts` | `5` | Wrong PINs or passwords before the account locks (3 to 20). |
| `accounts.lockMinutes` | `15` | The first lockout. Each one after that doubles, up to a day, until there's a good login. |
| `accounts.kickAfter` | `8` | Wrong guesses in one visit before the player is kicked (3 to 50). |
| `accounts.loginTimeoutSeconds` | `300` | Kick anyone still on the login screen after this long. `0` never kicks. |
| `accounts.allowRegistration` | `true` | New players can make an account. Turn it off to close the doors to newcomers. |

#### language

The [languages](/core/languages) players see.

| Setting | Default | What it does |
| --- | --- | --- |
| `language.default` | `"en"` | The server's language: what everyone sees until they pick their own, and what console-made text uses. |
| `language.available` | all twelve | Codes players can pick from: `en`, `de`, `nl`, `es`, `fr`, `it`, `hu`, `pl`, `pt`, `th`, `tr`, `no`. Empty means every language Spell-Box ships. |
| `language.detect` | `true` | Start new players in their own system's language when it's on the list. |
| `language.choose` | `true` | Players may pick their own (login screen picker and `/language`). Off: everyone sees `language.default`. |

To reword any line, or add a language, put a `config/locales/<code>.json` next to `core.json`. See [Changing any line](/core/languages#changing-any-line).

#### errors

The [error box](/core/error-box).

| Setting | Default | What it does |
| --- | --- | --- |
| `errors.enabled` | `true` | The whole thing on or off. |
| `errors.show` | `"everyone"` | Who sees the red boxes and the log: `everyone`, `staff` (`admin.errors`) or `off`. The console gets every error either way. |
| `errors.serverDetail` | `"staff"` | Who sees the real text of server errors. Everyone else gets a plain message and the reference. `everyone` shows it, scrubbed, to all. |
| `errors.serverErrorsToStaff` | `true` | Server errors that aren't one player's go to staff who are online. |
| `errors.logClientErrors` | `true` | Print players' client and page errors in the console. |
| `errors.fadeSeconds` | `12` | How long a box stays (0 to 600). `0` keeps it until the log is opened. |
| `errors.maxOnScreen` | `3` | Boxes on screen at once (1 to 8). |

#### counter

The [server count](/core/server-count).

| Setting | Default | What it does |
| --- | --- | --- |
| `counter.enabled` | `true` | Send the anonymous "still here" ping (a random id, the version and a rough player count) about twice a day. `false` opts out. |
| `counter.url` | the Spell-Box counter | Where it's sent. Leave it alone unless you run your own counter. |

#### economy and jobs

| Setting | Default | What it does |
| --- | --- | --- |
| `economy.accounts` | `["purse", "gringotts"]` | The money accounts every character has. Add your own. |
| `economy.moneyLogDays` | `0` | Days of [money history](/core/database#the-money-log) to keep in `sb_money_log`. `0` keeps everything. With `90`, rows older than three months are deleted once an hour, a few thousand at a time. |
| `jobs.default` | `"unemployed"` | The job everyone starts with, and goes back to when they quit. Must exist in `jobs.json`. |
| `jobs.defaultGang` | `"none"` | Same, for gangs. |

#### permissions

| Setting | Default | What it does |
| --- | --- | --- |
| `permissions.roles` | See [the defaults](/reference/permissions#the-default-roles) | Role name to a list of permission patterns. `"*"` grants everything. |
| `permissions.owners` | `[]` | Spell-Box ids (or ArcaneMP account ids) that always hold the `owner` role. |

### items.json

One entry per item, keyed by its name. Names are what code and commands use, so keep them lowercase with underscores.

```json
{
  "chocolate_frog": {
    "label": "Chocolate Frog",
    "weight": 50,
    "stack": true,
    "usable": true,
    "consume": true,
    "description": "Comes with a collectable card."
  }
}
```

| Field | Default | What it does |
| --- | --- | --- |
| `label` | required | The name players see. |
| `weight` | `0` | In grams. |
| `stack` | `true` | Several fit in one slot. |
| `usable` | `false` | It can be used. Something still has to say what using it does. |
| `consume` | `false` | One is used up after a successful use. |
| `description` | none | Shown in the satchel. |
| `image` | none | A picture for the satchel, in place of the wax-seal medallion. |

An item here beats one with the same name defined by a resource. More in [Items](/core/items).

### jobs.json

One entry per job. More in [Jobs & gangs](/core/jobs-and-gangs).

```json
{
  "three_broomsticks": {
    "label": "The Three Broomsticks",
    "open": true,
    "requires": { "stage": "graduate" },
    "grades": {
      "0": { "label": "Barmaid / Barman", "pay": "10g" },
      "1": { "label": "Cook", "pay": "14g" },
      "2": { "label": "Landlord", "pay": "28g", "isBoss": true }
    }
  }
}
```

| Field | Default | What it does |
| --- | --- | --- |
| `label` | required | The name players see. |
| `grades` | required | Ranks keyed `"0"`, `"1"`, `"2"`... Each has a `label`, `pay` per paycheck, and optionally `isBoss`. |
| `requires` | none | What a character needs. See below. |
| `dutyRequired` | `false` | Only paid while on duty. |
| `open` | `false` | Listed on the Ministry job board. |

#### requires

| Field | Example | Means |
| --- | --- | --- |
| `stage` | `"graduate"` | `student` or `graduate`. |
| `newts` | `{ "defence": "E" }` | Minimum N.E.W.T. grade per subject id. |
| `owls` | `{ "potions": "A" }` | Minimum O.W.L. grade per subject id. |
| `minYear` | `5` | Minimum school year, for student roles. |
| `house` | `["Slytherin"]` | Only these houses. |

Grades are `O`, `E`, `A`, `P`, `D`, `T`, best to worst. Subject ids come from [`subjects.json`](#subjects-json).

### gangs.json

The same shape as jobs, without `pay`, `dutyRequired` or `open`.

```json
{
  "none": { "label": "None", "grades": { "0": { "label": "None" } } }
}
```

## sb-characters

### creator.json

```json
{
  "camera": {
    "body": { "dist": 340, "height": 30, "pitch": -5, "fov": 70, "shift": 0 },
    "face": { "dist": 200, "height": 70, "pitch": -3, "fov": 36, "shift": 0 }
  },
  "scene": {
    "enabled": true,
    "position": null,
    "yaw": 0,
    "floo": ["Falbarton Castle", "Hogwarts Valley", "Lower Hogsfield", "Keenbridge", "Brocburrow"],
    "hour": 17,
    "minute": 30
  }
}
```

#### camera

Two framings: `body` is full length and `face` is the close-up. The easy way to set these is to press `F7` in the creator and [copy the result](/modules/sb-characters#lining-up-the-camera).

| Field | Range | Means |
| --- | --- | --- |
| `dist` | 10 to 3000 | How far in front of the character the camera stands, in cm. |
| `height` | -300 to 400 | How high the camera sits, in cm above the player's origin. |
| `pitch` | -89 to 89 | Tilt in degrees. Negative looks down. |
| `fov` | 5 to 120 | Horizontal field of view in degrees. Lower is more zoomed in. |
| `shift` | -500 to 500 | Moves the character left (negative) or right on screen, in cm. |

#### scene

Where players stand while they choose or make a character.

| Field | Default | Means |
| --- | --- | --- |
| `enabled` | `true` | Off: they stay wherever they are. |
| `position` | `null` | An exact spot, `{ "x": .., "y": .., "z": .. }`. Set it by standing there and typing `/creatorspot`. |
| `yaw` | `0` | Which way they face, in degrees. |
| `floo` | five Floo Flames | With no `position`, the first of these the game knows is used. |
| `hour`, `minute` | `17`, `30` | The time of day players see on the screen. |

### spawns.json

Where players can wake up after picking a character. See [Waking up](/modules/sb-characters#waking-up).

```json
{
  "enabled": true,
  "lastLocation": true,
  "commonRooms": true,
  "loadingScreen": true,
  "commonRoomSpots": {
    "Gryffindor": { "x": 356266, "y": -450406, "z": -80796, "yaw": 0 },
    "Hufflepuff": { "x": 364171, "y": -449072, "z": -83794, "yaw": 0 },
    "Ravenclaw": { "x": 356963, "y": -457631, "z": -78100, "yaw": 0 },
    "Slytherin": { "x": 360037, "y": -456090, "z": -86300, "yaw": 0 }
  },
  "spots": [
    { "id": "hogsmeade", "label": "Hogsmeade", "icon": "home", "position": null, "yaw": 0, "floo": "Hogsmeade", "for": "everyone", "jobs": [], "permission": null },
    { "id": "great_hall", "label": "The Great Hall", "icon": "tower", "position": null, "yaw": 0, "floo": "Great Hall", "for": "students", "jobs": [], "permission": null }
  ],
  "sampleSeconds": 10,
  "saveSeconds": 60
}
```

| Field | Default | Means |
| --- | --- | --- |
| `enabled` | `true` | Show the "where will you wake up?" step. Off: everyone wakes up where they left off. |
| `lastLocation` | `true` | Remember where characters were and offer it. |
| `commonRooms` | `true` | Offer Sorted students their own common room. |
| `loadingScreen` | `true` | Cover the screen with "Waking up" from the pick until they're standing where they wake up. |
| `commonRoomSpots` | the game's rooms | Where each house's common room spawn is. |
| `spots` | Hogsmeade, the Great Hall | Your spots, in the order they show. Add them in game with `/spawnspot add`. |
| `sampleSeconds` | `10` | How often to note where people are, 2 to 600. |
| `saveSeconds` | `60` | How often to write it down, 10 to 3600. It's also written when they leave. |

#### spots

| Field | Means |
| --- | --- |
| `id` | Short name: lowercase letters, numbers and `_`. `last` and `common_room` are taken. |
| `label` | What players see. The shipped names are translated unless you change them. |
| `icon` | A glyph from the ui-kit, such as `home`, `tower`, `pin`, `door` or `globe`. |
| `position` | An exact place, `{ "x": .., "y": .., "z": .. }`, or `null`. Wins over `floo`. |
| `yaw` | Which way they face, in degrees. |
| `floo` | A Floo Flame by its map name (part of it is enough) or its id. |
| `for` | `everyone`, `students` or `graduates`. |
| `jobs` | Only these jobs, by their `jobs.json` name. Empty: anyone. |
| `permission` | Only accounts with this permission, or `null`. |

A spot needs a `position` or a `floo`.

## sb-school

### school.json

The full list, with what each one does, is on the [sb-school page](/modules/sb-school#config). The ones you'll most likely touch:

| Setting | Default | What it does |
| --- | --- | --- |
| `school` | `"auto"` | Who runs the school. `auto`: the settings below are used as written (out of the box, a school that runs itself). `staff`: professors and staff run it. Classes only happen when someone teaches them, and years, exams and graduation wait for staff. It switches `day.autoLessons` off, `progression.mode` to `staff`, and `progression.autoExams` and `autoGraduate` off, whatever those four say. |
| `progression.classesPerYear` | `4` | Classes before a student moves up a year. All seven years take about 8 to 10 hours of play. |
| `progression.mode` | `"auto"` | `staff` to move students up only with `/advanceyear`. |
| `progression.leaveFromYear` | `5` | When `/leaveschool` opens. `0` turns it off. |
| `day.enabled` | `true` | The repeating school day with self-run lessons. |
| `day.classMinutes` | `15` | One class slot. |
| `day.blocks` | 5 classes, lunch, 5 classes, free time, curfew | The day's blocks and their in-game times. |
| `day.syncGameClock` | `true` | The game clock (and Great Hall meals) follow the school day. |
| `day.autoLessons` | `true` | Lessons run themselves when no professor is on. |
| `classes.seats` | `40` | Students per class. |
| `learning.practice` | `true` | Spells need the game's wand lesson after the theory. |
| `curfew.autoPoints` | `0` | Points the castle takes for being out of bed. |
| `hourglasses.gameAwards` | `"refuse"` | Whether the game's own point awards count. |
| `planner.enabled` | `true` | The [school planner](/modules/sb-school#the-school-planner) screen. Off: the commands answer in chat. |
| `planner.key` | `"o"` | The default key for it. Players can move it under Controls. |
| `transcripts.readers` | `["auror", "mlep", "ministry"]` | Jobs that can pull Hogwarts records on duty. |
| `timetable` | `[]` | Extra classes at fixed times. See below. |

#### timetable

Extra classes at fixed times, on top of the school day, in the server's local time:

```json
"timetable": [
  { "day": "monday", "time": "19:00", "subject": "charms", "room": "Charms Classroom" },
  { "day": "saturday", "time": "18:00", "subject": "flying", "room": "the Quidditch pitch", "years": [1] }
]
```

| Field | Means |
| --- | --- |
| `day` | `monday` to `sunday`. |
| `time` | 24 hour, like `"19:30"`. |
| `subject` | A subject id from `subjects.json`. |
| `room` | Where it's held. Shown to students. |
| `years` | Optional. Only these years take the class. |

### subjects.json

```json
{
  "charms": {
    "label": "Charms",
    "years": [1, 2, 3, 4, 5, 6, 7],
    "core": true,
    "lessons": [
      { "id": "lumos", "label": "Wand-Lighting Charm", "year": 1, "grantsSpell": "Lumos", "theory": ["Wands up, everyone."] }
    ]
  }
}
```

A subject can also have `"night": true` (only taught during curfew, like Astronomy), and a lesson a `theory` list: the professor's lines during a self-run lesson. One spell can only be taught by one subject.

| Field | Default | Means |
| --- | --- | --- |
| `label` | required | The name players see. |
| `years` | required | Which years are taught it. |
| `core` | `false` | Everyone in those years is enrolled automatically. Otherwise students `/enroll`. |
| `lessons` | required | The lessons, each with an `id`, a `label`, the `year` it's taught in, and optionally `grantsSpell`. |

`grantsSpell` is the game's own name for the spell.

The subject's key (`charms`) is its id. That's what goes in timetables, in job requirements and in commands.

### sorting.json

In `sb-sorting`. How the Sorting Hat sorts. The full write-up is on the [sb-sorting page](/modules/sb-sorting).

| Setting | Default | What it does |
| --- | --- | --- |
| `mode` | `"random"` | `random`, `quiz`, `choice` or `off` (this resource sorts nobody). |
| `when` | `"creation"` | `creation`: in the character creator. `arrival`: in game with `/sort`. |
| `quiz.questions` | `6` | With `quiz`: questions asked per sitting, drawn from [`questions.json`](#questions-json). `0` is all of them. |
| `quiz.shuffle` | `true` | With `quiz`: a different order every time, answers too. |
| `supplies.required` | `false` | Nobody is sorted until they carry everything in `supplies.items`. Sorting then happens in game. |
| `supplies.items` | quill, parchment, ink bottle | `{ "item": "<name>", "count": 1 }` each. |

### questions.json

In `sb-sorting`. The Sorting Hat's questions, used when `sorting.json` has `"mode": "quiz"`. A list of questions:

| Setting | What it does |
| --- | --- |
| `id` | Your own short name for the question. Unique, lower case letters, numbers and `_`. |
| `question` | What the Hat asks. |
| `answers` | 2 to 6 answers, each with `text` and `houses`. |
| `answers[].houses` | Points the answer gives each house, like `{ "Ravenclaw": 1 }`. Most points wins. |

More on how it plays on the [sb-sorting page](/modules/sb-sorting#the-sorting-hat-s-questions).

### places.json

Where things are. Every classroom and common room ships placed from the game's own room data. The Great Hall and the Library you set in game with `/place set <id>` (see [Setting up the classrooms](/modules/sb-school#setting-up-the-classrooms)), or paste a `/getloc` line in.

```json
"potions": {
  "label": "the Potions Classroom",
  "position": { "x": 357404.28, "y": -462495.94, "z": -85650 },
  "radius": 12,
  "region": "HOG_Class_Potions",
  "volume": {
    "center": { "x": 357404.28, "y": -462495.94, "z": -85543.96 },
    "extent": { "x": 418.85, "y": 1014.06, "z": 183.66 },
    "yaw": -63
  }
}
```

| Field | Default | Means |
| --- | --- | --- |
| `label` | required | How it's named to players. |
| `position` | the game's room, or `null` | Centimetres, as `/getloc` gives it. Where routes lead. `null` until someone sets it. |
| `yaw` | none | Facing, from `/getloc`. |
| `radius` | `12` | Metres. Anyone this close is in the room. Not used when there's a `volume`. |
| `region` | the game's room, or `""` | The game's own room name, like `HOG_Class_Potions`. Being in it counts too. |
| `volume` | the game's room, or none | The room's shape: a box with a `center`, an `extent` (half its size on each axis, in centimetres) and a `yaw` in degrees. Anyone inside it (give or take 1.5 m) is in the room. `/place set` drops it. |

## sb-spells

### spells.json

| Setting | Default | What it does |
| --- | --- | --- |
| `lockSpells` | `true` | Characters can only cast what they've learned. Off: everyone can cast everything. |
| `starterSpells` | `[]` | Spells every new character already knows, like `["Lumos"]`. |
| `key` | `"b"` | The default key for the [spellbook](/modules/sb-spells#the-spellbook). Players can move it in Controls. F9, F12 and Escape can't be used. |

## sb-voicecast

### voicecast.json

| Setting | Default | What it does |
| --- | --- | --- |
| `engine` | `"spellbox"` | Who listens for [voice casting](/modules/sb-voicecast): `"spellbox"` (the recogniser that ships with the resource) or `"game"` (the game's own speech feature). |
| `strictness` | `0.7` | How sure it has to be that a spell was said, from 0.4 to 0.95. |
| `words` | `{}` | More spells to listen for, or more ways to say one: `{ "Stupefy": ["stupefy", "stupify"] }`. See [Teaching it more words](/modules/sb-voicecast#teaching-it-more-words). |
| `microphone` | `"talking"` | `"talking"`: the microphone is held only while they talk. `"open"`: for as long as voice casting is on. |
| `enabled` | `true` | The server's own switch. Off: every spoken cast is refused. |
| `mode` | `"toggle"` | `"toggle"`: the key switches voice casting on and off, and the wand listens while they talk in voice chat. `"hold"`: the wand listens while the key is held. |
| `key` | `"f11"` | The default key. Players can move it in Controls. `""` for no key. |
| `onByDefault` | `false` | Whether a character who has never touched the setting starts with voice casting on. |
| `cooldownSeconds` | `1.5` | The shortest gap between two spoken casts by one player, from 0.5 to 60. |
| `blocked` | `[]` | Spells nobody may cast by voice, like `["AvadaKedavra", "Crucio", "Imperius"]`. |
| `fizzle` | `true` | Play the game's failed cast when a spoken cast is refused. |
| `hud` | `true` | Show "Wand listening" on the HUD while it's on. |
| `debug` | `false` | For setting up: each player gets a toast for everything it hears, which spell it took that for and what came of it. Leave it off on a live server. |

## sb-menu

### menu.json

| Setting | Default | What it does |
| --- | --- | --- |
| `key` | `"f6"` | The default key for the [quick menu](/modules/sb-menu). Players can move it in Controls. F9, F12 and Escape can't be used; F1 to F4 are the game's spell sets and M is its map. |
| `showKeys` | `true` | Show the Keys list beside the entries. |
| `hide` | `[]` | Ids of entries you don't want listed, like `["housecup", "jobs"]`. Works for built-in entries and ones other resources add. |
| `entries` | `[]` | Your own entries. Each needs an `id`, a `label` and a `command` (no slash needed), and can have `description`, `glyph`, `section`, `order`, `stage` (`"student"` or `"graduate"`), `permission` and `confirm`. |

```json
{
  "hide": ["housecup"],
  "entries": [
    { "id": "rules", "label": "Server rules", "description": "Read before you play", "command": "rules", "glyph": "scroll", "section": "help", "order": 1 }
  ]
}
```

## sb-jobs

### sb-jobs/jobs.json

Not to be confused with the job *list*, which is `jobs.json` in `sb-core`.

| Setting | Default | What it does |
| --- | --- | --- |
| `paycheckMinutes` | `15` | How often wages are paid. |
| `key` | `"j"` | Opens the job page. `""` for no key. |
| `workKey` | `"h"` | Does the task at the stop you're standing at. `""` for no key. |
| `tasks.enabled` | `true` | Rounds of work on or off. |
| `tasks.cooldownSeconds` | `45` | Pause between two rounds. |
| `tasks.holdSeconds` | `6` | How long the bar takes at a stop. A round can set its own. |
| `tasks.reach` | `400` | How close you have to stand, in cm. A point can set its own `radius`. |
| `tasks.maxRoundsPerHour` | `10` | Paid rounds per hour, per character. |
| `tasks.maxBonusPerHour` | `"60g"` | Piece work per hour, per character. |
| `tasks.roundMinutes` | `20` | A round left alone this long is dropped. |
| `tasks.lateShare` | `0.5` | Share of the piece work a late timed round still pays, `0` to `1`. |
| `tasks.payInto` | `"gringotts"` | Where piece work lands: `"gringotts"` or `"purse"`. |
| `tasks.clip` | the game's crouch | The animation played while the bar fills. `""` for none. |
| `students.chores` | `true` | Students may do rounds as paid chores without holding the job. |
| `students.jobs` | `["hogwarts_caretaker", "greenhouse"]` | Which jobs' rounds. |
| `students.payPercent` | `50` | Their share of the piece work. |
| `students.duringClass` | `false` | Allowed while a lesson is on (needs sb-school). |
| `students.duringCurfew` | `false` | Allowed after curfew (needs sb-school). |
| `hideJobs` | `[]` | Working jobs that come with sb-jobs but you don't want, by id: `["window_cleaner"]`. |

Everything but `paycheckMinutes` is new in 0.2.37. An older file keeps working: whatever is missing takes its default.

### sb-jobs/routes.json

One entry per job that has rounds of work: `about`, `pools` and `rounds`. Written with the shipped routes on first start. The settings, and which pools ship with points, are on the [sb-jobs page](/modules/sb-jobs#routes).

## sb-gringotts

### gringotts.json

| Setting | Default | What it does |
| --- | --- | --- |
| `transferFee` | `0.01` | The goblins' cut on transfers, from `0` to `0.2`. `0.01` is 1%, and it's always at least one Knut. `0` makes transfers free. |
| `maxTransfer` | `0` | Most that can be sent at once, like `"5000g"`. `0` means no limit. |
| `dailyLimit` | `0` | Most one character can send in a day (midnight to midnight, UTC), fees not counted. `0` means no limit. |
| `transferCooldownSeconds` | `2` | Seconds a character waits between two transfers. `0` for none. |
| `confirmAbove` | `"500g"` | The counter asks for a second click on a deposit or withdrawal of this much or more, and marks a transfer slip as a large sum. `0` never asks. |
| `counters` | `[]` | Where the tellers are: `[{ "x": 0, "y": 0, "z": 0, "radius": 250, "areaId": "Overland" }]` (cm; `radius` and `areaId` are optional). Each one becomes a 3rd-eye spot. Stand at a desk and type `/gringotts here` (staff) to get the line to paste. |
| `requireCounter` | `false` | `true`: the bank only works within a few steps of one of `counters`, page and chat commands alike. Ignored while `counters` is empty. |
| `nearbyRadius` | `800` | Graduates standing this close (cm) are offered as payees on the Transfer tab. `0` offers nobody. |

## sb-inventory

### inventory.json

| Setting | Default | What it does |
| --- | --- | --- |
| `maxWeight` | `25000` | How much a character can carry, in grams. `0` means no limit. Worn clothes don't count. |
| `hotbar` | `5` | How many of the first satchel slots are the hotbar (0 to 10). |
| `gearStats` | `false` | `false`: clothes are looks only. `true`: they keep the game's stats and traits. |
| `blockGameMenus` | `true` | Grey out the game's own Inventory and Gear pages. |
| `mirrorLight` | `1.8` | How brightly your character is lit in the Looking Glass. `1` is the game's own studio light. |
| `takeWornClothes` | `true` | On a character's first load, turn what they're wearing into items. |
| `giveReach` | `400` | How close you have to be to hand something over, in cm. |
| `stashReach` | `250` | Default reach for stashes placed with `/stash`, in cm. |
| `icons.cdn` | `"https://cdn.tools.deniz.cyou/icons/"` | Where item pictures load from. `""` turns it off. |
| `ground.enabled` | `true` | Let people drop things on the ground. |
| `ground.reach` | `250` | How close a pile has to be to see it, in cm. |
| `ground.minutes` | `30` | Untouched piles vanish after this long. |
| `ground.slots` | `30` | How much fits in one pile. |
| `ground.persist` | `true` | Keep what's on the ground through a restart (saved in `sb_ground_piles`). `false`: a restart clears it. |
| `ground.maxPiles` | `400` | Most piles on the ground at once, server-wide. Past that a new pile is refused; adding to one that's there still works. |
| `thirdEye` | `true` | Add "Open" to placed trunks and chests and "Look through what's lying here" to the ground, when sb-3rdeye is running. |

### wardrobe.json

Everything that can be worn, by item name. Written with a starter set the first time the server starts. `slot` is `head`, `face`, `neck`, `hands`, `back`, `outfit` or `wand`; `id` is the game's GearID (find it in the satchel's Keeper's tools under Wardrobe, or with `/wardrobe worn` or `/gearids`).

```json
{
  "robe_traditional": { "label": "Traditional School Robe", "slot": "back", "id": "Back_001", "weight": 900 }
}
```

An item with the same name in sb-core's `items.json` wins. See [sb-inventory](/modules/sb-inventory#wardrobe-json).

## sb-ui

### hud.json

What the HUD shows, and the breath (stamina) rules. See [sb-ui](/modules/sb-ui#config).

| Setting | Default | What it does |
| --- | --- | --- |
| `health.show` | `true` | The health bar. |
| `health.numbers` | `true` | "184 / 220" next to it. |
| `health.lowAt` | `25` | At or under this percentage the heart beats and the screen edges go red. `0` turns that off. |
| `stamina.enabled` | `true` | `false`: no breath meter, and sprinting is the game's own. |
| `stamina.max` | `100` | How much breath there is. |
| `stamina.sprintPerSecond` | `12` | Spent per second of sprinting. |
| `stamina.jumpCost` | `6` | Spent per jump. |
| `stamina.dodgeCost` | `10` | Spent per dodge roll. |
| `stamina.regenPerSecond` | `18` | Comes back per second... |
| `stamina.regenDelay` | `1.2` | ...once nothing has spent it for this many seconds. |
| `stamina.windedBelow` | `30` | Run out and you can't sprint until it's back above this percentage. |
| `mounts` | `true` | Broom boost and the mount's health while riding. |
| `location` | `true` | Where you are, above the name card. |
| `clock` | `true` | The castle clock, when sb-school runs the game's time. |
| `tracker` | `true` | Lines resources keep on screen (the lesson that's on, a shift). |
| `session` | `true` | Their session number next to their name. |
| `brand.show` | `true` | The little mark under the meters. |
| `brand.text` | `""` | Your server's name. Empty shows Spell-Box. |
| `scale` | `1` | Bigger or smaller, 0.6 to 1.6. It already scales with screen height. |
| `vitals` | `"bottom-centre"` | Or `"bottom-left"` (the game's minimap is there). |
| `crests` | `"crests/{house}.webp"` | The house crests on the name card: the ones that ship in sb-ui's `dist/ui/crests/`, your own files there, or an address. `{house}` or `{house_lower}` in it. A drawn shield shows if one doesn't load or this is `""`. |
| `house.style` | `"text"` | How a student's house shows on the name card. `"text"`: one line, "Ravenclaw · Year 3". `"crest"`: a small crest beside that line. `"off"`: the year only. Adults show their job, never a house. |
| `spells` | `"auto"` | Our row of the four slotted spells over the health bar. `"auto"` shows it whenever the game's own spell display is hidden; `true` and `false` force it. |
| `hideGameHud.health` | `true` | Hide the game's own health bar. Ours replaces it. |
| `hideGameHud.spells` | `true` | Hide the game's own spell diamond. Our spell row replaces it. |
| `hideGameHud.groups` | `[]` | More of the game's HUD groups to hide, by exact name. The client console lists the names when a character loads. |
| `hideGameHud.useGameSettings` | `false` | Only if the game has no HUD group for health or spells: switch them off through the player's own HUD options, and put those back when they leave. |
| `fadeWhenIdle` | `12` | Seconds of calm (full health, full breath, not riding, nothing new in the purse or on the tracker) before the meters and the name card fade back. 0 to 600. `0` keeps them at full strength all the time. |

An older file's `"hideGameHud": []` (the old default) is read as the new default; a list with names in it still hides exactly those groups. See [the game's own HUD](/modules/sb-ui#the-game-s-own-hud).

## sb-login

No config file. The login screen's settings are in [`core.json` under `accounts`](#accounts).

## sb-admin

### admin.json

| Setting | Default | What it does |
| --- | --- | --- |
| `menuKey` | `"f7"` | The default key for the staff menu. Staff can rebind it in Controls. |
| `bans.appeal` | `""` | A link (Discord, website) shown on the ban screen. Empty shows none. |
| `bans.matchHardware` | `true` | Bans also stick to the PC's hardware id, so a fresh account doesn't get round them. |
| `bans.matchIp` | `false` | Bans also stick to the IP address. Off because of shared houses and networks. |
| `bans.durations` | `["1h", "6h", "1d", "3d", "1w", "2w", "30d", "perm"]` | The quick picks in the ban dialog. Any of `30m`, `6h`, `3d`, `2w`, `1mo`, `perm` works when typed. |
| `warns.holdSeconds` | `6` | How long the warning box waits before *I understand* can be clicked. |
| `reports.enabled` | `true` | Turns `/report` on or off. |
| `reports.cooldownSeconds` | `60` | Time between reports from one player. |
| `announce.seconds` | `12` | How long an announcement stays on screen. |
| `restarts.times` | `[]` | Daily restarts by the server's clock, like `["06:00", "18:00"]`. |
| `restarts.warnAt` | `[30, 15, 5, 1]` | Minutes before a restart when everyone's warned. |
| `restarts.exit` | `true` | Save everyone and stop the server process at zero, so your host brings it back up. `false` only kicks everyone. |
| `world.weather` | `[]` | Weather names offered in the menus. You can still type any. |
| `web.enabled` | `true` | The web panel. |
| `web.port` | `40125` | Its port. Open it on your box (TCP) to use the panel from elsewhere. |
| `web.host` | `"0.0.0.0"` | The address it listens on. `"127.0.0.1"` keeps it to the box itself, for a reverse proxy. |
| `web.publicUrl` | `""` | The address staff open, like `https://staff.myserver.net`, if it's behind a proxy. Login links use it. |
| `web.sessionHours` | `12` | How long a web panel login lasts. |
| `web.idleMinutes` | `120` | A login that does nothing for this long is signed out. `0` turns that off. |
| `web.maxSessions` | `5` | How many browsers one staff member can be signed in from. One more signs the oldest out. |
| `audit.keepDays` | `180` | How long the staff activity log is kept. `0` keeps it for good. |
| `players.pageSize` | `50` | Players on one page of the list, in the menu and the web panel (10 to 200). |

## sb-leveling

### leveling.json

| Setting | Default | What it does |
| --- | --- | --- |
| `maxLevel` | `100` | The top level (2 to 1000). |
| `hoursToMax` | `500` | Hours of active play from level 1 to the top. |
| `curve` | `2` | How steep the climb is, `0.5` to `5`. `1` makes every level take as long; higher makes early levels quicker and late ones longer. |
| `xpPerMinute` | `10` | XP for each active minute. |
| `titles` | `{ "1": "Fledgling", "10": "Novice", ... "100": "Legendary" }` | Titles by the level they start at. A level with no entry keeps the title below it. |
| `afk.awayAfterMinutes` | `3` | Quiet minutes before someone's marked away and stops earning. |
| `afk.proofMinutes` | `15` | How long walking and looking around keep counting after their last real action (talking, typing, casting, using something). |
| `afk.lookSeconds` | `4` | Seconds of camera movement in a minute that count as looking around. |
| `afk.moveMetres` | `3` | How far they have to move in a minute, as the server sees it, for it to count. |
| `afk.trustMinutes` | `30` | How many minutes in a row a client is believed when it's the only one saying its player did something. After that the server wants to see something itself: a chat line, a command, a cast, a few steps, their voice. |
| `xpCaps.sources` | `{}` | Most XP an hour one character gets from one source, by the source's name: `{ "sb-jobs:rounds": 300 }`. Overrides what the source asks for itself. `0` uncaps it. |
| `xpCaps.total` | `0` | Most XP an hour one character gets from all capped sources together. `0` for no ceiling. Time XP is never capped. |
| `native.mirror` | `true` | Show the level on the game's own level and XP bar too, spread over the game's shorter ladder. |
| `celebration.effect` | `"auto"` | The burst everyone nearby sees: an effect path, `"auto"` (a magic effect from the game's catalog) or `""` for none. `/levelfx list` shows them. |
| `celebration.effectScale` | `1` | Size of that burst. Milestones are bigger anyway. |
| `celebration.sound` | `""` | A game sound event played where they stand. The screen has its own chime either way. |
| `celebration.chime` | `0.6` | Volume of the level-up chime, `0` to `1`. |
| `celebration.announceEvery` | `10` | Tell the whole server in chat when someone reaches a multiple of this. `0` for never. |
| `celebration.glow` | `true` | The gold camera glow on a level-up. |
| `bar` | `true` | The thin XP bar along the bottom of the screen. |
| `rewards` | `{}` | Rewards by level: `{ "10": { "purse": "5g", "gringotts": "10g", "items": { "chocolate_frog": 3 }, "message": "..." } }`. |

## sb-3rdeye

### 3rdeye.json

| Setting | Default | What it does |
| --- | --- | --- |
| `key` | `"lalt"` | The default eye key: `lalt`, `g`, `mouse4` and so on. Players can move it in Controls. |
| `mode` | `"hold"` | `"hold"` the key, or `"toggle"` it with a press. |
| `selectKey` | `"mouse1"` | Opens the menu on what you're looking at. |
| `rayLength` | `1500` | How far the eye sees, in cm. |
| `defaultDistance` | `300` | How close you have to be for an option that doesn't set its own, in cm. |
| `traceIntervalMs` | `50` | How often the eye looks again while the camera moves (16 at the least). |
| `idleTraceMs` | `250` | How often it looks again while the camera is still (16 at the least). |
| `traceCharacters` | `true` | Also trace character bodies. Leave it on, or players are only seen while duelling you. |
| `freezeMovement` | `false` | Stop the player walking while the eye is open. Casting is always held off. |
| `zoneGridCm` | `25` | How far the aim has to move before zones are checked again. |
| `resolvePerSecond` | `20` | How many "what's here?" questions a player can ask a second. |
| `distanceToleranceCm` | `150` | Slack on the server's distance check. |
| `canInteractTimeoutMs` | `250` | A `canInteract` slower than this counts as no. |
| `debug` | `false` | Log looks and picks to the server console. |
| `quickPick` | `true` | With exactly one option under the eye, the click runs it straight away instead of opening a one-row menu. |
| `numberKeys` | `true` | 1 to 9 pick from the list beside the eye without opening the menu first. |
| `doubleTapLatch` | `true` | In hold mode, tapping the eye key twice keeps the eye open until the next press (for players who can't or don't want to hold a key). |
| `interactions.enabled` | `true` | Every built-in player option, on or off. |
| `interactions.reach` | `250` | How close you have to be for them, in cm. |
| `interactions.introduce`, `papers`, `coin`, `items`, `jobs`, `housePoints`, `staffLookup` | `true` | Each built-in option on its own. |
| `interactions.maxCoin` | `"100g"` | Most coin in one hand-over. `0` for no limit. |
| `interactions.prefectMaxPoints` | `5` | Most house points a prefect gives or takes at once. |
| `interactions.staffMaxPoints` | `50` | Same, for staff with `school.points`. |
| `interactions.cooldownSeconds` | `20` | Before someone can introduce themselves or show papers to the same player again. |


## sb-auror

### auror.json

| Setting | Default | What it does |
| --- | --- | --- |
| `key` | `"f5"` | Opens the Auror Office. Players can move it in Controls. F9 and F12 can't be used. |
| `dutyRequired` | `true` | Officers only have their powers while on duty. |
| `forces` | `auror`, `mlep` | Which jobs are law enforcement, and the lowest grade that gets each power: `restrain`, `escort`, `search`, `wand`, `cell`, `fine`, `azkaban`, `warrant`, `records`, `pardon`. Leave a power out and nobody in that job has it. |
| `reach` | `250` | How close an officer has to be for anything hands-on, in cm. |
| `restrain.castMs` | `1500` | How long casting Incarcerous takes, in ms. |
| `restrain.struggle` | `true` | Tied-up players can press Space to struggle. |
| `restrain.struggleMs` | `5000` | How long one struggle takes, in ms. |
| `restrain.breakChance` | `0.2` | Chance one struggle works, 0 to 1. |
| `restrain.struggleCooldown` | `30` | Seconds between struggles. |
| `restrain.clip` | `""` | An animation to hold tied-up players in, or `""` for none. |
| `restrain.keepOnLogout` | `true` | Logging out doesn't untie you. You come back tied up where you were. |
| `escort.distance` | `140` | How far behind the officer they walk, in cm. |
| `search.contraband` | `["dark_artefact"]` | Items any officer can seize. Everything else is only looked at. Other resources add to this while they run ([sb-crime](/modules/sb-crime) flags all its goods). |
| `search.seizeAnythingFrom` | `2` | Officers of this grade or higher can seize anything. `-1` for nobody. |
| `search.bounty.enabled` | `true` | Seizing contraband pays a bounty. |
| `search.bounty.payTo` | `"officer"` | `"officer"` pays it into the officer's vault. `"treasury"` pays the Ministry treasury. |
| `search.bounty.classC` / `classB` / `classA` | `"1g"` / `"3g"` / `"8g"` | The bounty for each class of contraband. |
| `search.bounty.cooldownMinutes` | `30` | How long before the same suspect is worth another bounty to the same officer. |
| `investigations.enabled` | `true` | Crime reports and the evidence locker, and the Investigations page in the Office. Off, seized goods still go to the locker but nothing is reported. |
| `investigations.maxOpen` | `60` | Most reports open at once. Past that, the oldest goes cold. |
| `cells.maxMinutes` | `15` | Longest stay in a holding cell. |
| `cells.defaultMinutes` | `5` | How long a cell holds someone when the officer doesn't say. |
| `cells.radius` | `180` | How far a prisoner can wander from the middle of the cell, in cm. |
| `azkaban.maxMinutes` | `60` | Longest Azkaban sentence. Only time in town counts. |
| `azkaban.radius` | `1500` | How far a prisoner can wander from the Azkaban spot, in cm. |
| `fines.max` | `"1000g"` | Biggest fine on one case. |
| `fines.mode` | `"vanish"` | `"vanish"` takes fines out of the game. `"treasury"` keeps them in a Ministry treasury the Office can see. |
| `fines.fromVault` | `true` | Take what's missing from the Gringotts vault when the purse runs short. |
| `charges` | 18 charges | Each one is `{ "label": "Theft", "fine": "40g", "minutes": 5 }`. Fines and minutes add up across a case. Add your own, or rename ours (a renamed label isn't translated any more). |
| `warrants.maxReward` | `"500g"` | Biggest reward a warrant can carry. |
| `warrants.announceArrivals` | `true` | On-duty officers hear when someone wanted comes into town. |
| `billboards.enabled` | `true` | Put wanted posters on sb-billboards boards. |
| `billboards.match` | `"wanted"` | Boards whose name has this in it get the posters. |
| `billboards.emptyNotice` | `true` | When nobody is wanted, those boards say so. |
| `backup.seconds` | `180` | How long a call for backup stays on officers' maps. |
| `backup.cooldown` | `30` | Seconds between calls from the same officer. |

The charges that ship: disturbing the peace (10g), hexing (25g), apparating without a licence (20g), misuse of Muggle artefacts (30g), theft (40g, 5 min), resisting arrest (20g, 5 min), cursing someone (50g, 10 min), a dark artefact (75g, 10 min), impersonating a Ministry official (60g, 10 min), an unregistered Animagus (100g, 15 min), breaching the Statute of Secrecy (150g, 20 min) and an Unforgivable Curse (500g, 60 min). Six more go with [sb-crime](/modules/sb-crime): possession of Non-Tradeable Goods, trading in them, brewing illicit potions, smuggling, unlawfully binding a witch or wizard, and robbery. An `auror.json` written before 0.2.37 doesn't have those six, so sb-crime adds them while it runs.

The places (Azkaban, the release point and holding cells) aren't in this file. Staff set them in game with [`/aurorplace`](/reference/commands#auror-office).

## sb-wizengamot

### court.json

Money is written [the usual way](#writing-money).

| Setting | Default | What it does |
| --- | --- | --- |
| `key` | `"u"` | Opens the court screen. Players can move it in Controls. F9 and F12 can't be used. |
| `dutyRequired` | `true` | Members and advocates only have their powers while on duty. |
| `court.job` | `"wizengamot"` | The job that sits on the bench. |
| `court.powers` | `record` 0, `prosecute` 1, `preside` 2, `overturn` 3 | The lowest grade of that job that gets each power. |
| `defence.job` | `"advocate"` | The job that defends. It can't be the same as `court.job`. |
| `defence.grade` | `0` | The lowest grade that can take a case. |
| `defence.legalAid` | `"15g"` | Paid into the defender's vault when their case closes. `"0"` for none. |
| `referral.aurorPower` | `"fine"` | Officers with this [Auror power](/modules/sb-auror#who-can-do-what) can send a case up for trial. |
| `room.label` | `"Courtroom Ten"` | What the first courtroom is called. |
| `room.radius` | `2500` | How far from the bench still counts as in court, in cm. |
| `dock.chains` | `true` | The bench can bind the accused in the chair. |
| `dock.radius` | `150` | How far the chair lets them move, in cm. |
| `summons.teleport` | `true` | A summons offers to take the accused to the dock. |
| `summons.answerSeconds` | `60` | How long they have to answer the prompt. |
| `session.needsProsecutor` | `true` | A trial can't open without a prosecutor. |
| `session.absentAfterMinutes` | `5` | How long after a summons the bench can hear a case without the accused. |
| `verdict.mode` | `"auto"` | `"judge"`: the bench decides. `"vote"`: the members in court always vote. `"auto"`: a vote once `quorum` members are in court. |
| `verdict.quorum` | `3` | Members in court before `"auto"` calls for a vote. |
| `verdict.voteSeconds` | `45` | How long a vote stays open. |
| `sentence.maxFine` | `"2500g"` | The most the bench can fine. |
| `sentence.azkabanMultiplier` | `2` | How many times the charge sheet's Azkaban time the court can hand down. `azkaban.maxMinutes` in `auror.json` still caps it. |
| `sentence.absentWarrant` | `true` | A verdict given without the accused can put out a warrant. |
| `contempt.fine` | `"25g"` | The fine for contempt of court. |
| `contempt.cooldown` | `60` | Seconds before the same person can be fined for it again. |
| `appeals.enabled` | `true` | Convictions can be appealed. |
| `appeals.days` | `7` | How old a conviction can be and still be appealed. |
| `appeals.fee` | `"10g"` | What lodging an appeal costs. It isn't paid back. |
| `appeals.refundFines` | `true` | An overturned conviction pays the fine back into their vault. |
| `docket.public` | `true` | Everyone can read the court list and judgments. Off, only the court, advocates, officers and the people named in a case can. |
| `docket.maxOpen` | `40` | How many cases can be open at once. |
| `docket.perAccused` | `3` | How many open cases one person can have. |
| `billboards.enabled` | `true` | Put the court list on [sb-billboards](/modules/sb-billboards) boards. |
| `billboards.match` | `"court"` | Boards with this in their name get the list. |
| `addJobs` | `true` | Adds the Wizengamot and Advocates' Chambers jobs when `jobs.json` doesn't have them. |

## sb-crime

### crime.json

| Setting | Default | What it does |
| --- | --- | --- |
| `adultsOnly` | `true` | Only graduated characters can deal, brew, tie, be tied, rob, run crates or drink the potions. |
| `blockOnDuty` | `true` | Aurors and the Patrol can't take part while on duty. |
| `reach` | `300` | How close you have to be to a place or a person, in cm. |
| `safeZones.regions` | `["hogwarts", "hog_"]` | Ropes and robbery don't work where the game's region name contains one of these (any case). `[]` for nowhere. |
| `goods` | 12 goods | Each one is `{ "label", "description", "weight", "category", "severity", "value", "sell", "drink" }`. `severity` is 1 (Class C) to 3 (Class A). `value` is what a fence pays, `sell` what a fence charges (`0` for not sold). `drink: true` makes it a potion that can be drunk. A new name here becomes a new item. |
| `gather.enabled` | `true` | Gather spots work. |
| `gather.ms` | `6000` | How long picking takes, in ms. |
| `gather.cooldownSeconds` | `300` | How long a spot is picked clean for the character who picked it. |
| `gather.min` / `max` | `1` / `2` | How many come up. |
| `brewing.enabled` | `true` | Hidden cauldrons work. |
| `brewing.recipes` | 3 recipes | Each one is `{ "output", "count", "inputs": { "item": 2 }, "seconds", "failChance" }`. |
| `brewing.reportChance` | `0.1` | Chance a finished batch gets reported to the Office, 0 to 1. |
| `brewing.effects` | no effects | Per potion, `{ "effect": "", "seconds": 60 }`. Name a game effect and it's applied on drinking. Empty means words only. |
| `fences.enabled` | `true` | Fences deal. |
| `fences.rotateMinutes` | `45` | How often the dealing moves to the next fence. `0` keeps them all open. |
| `fences.openAtOnce` | `1` | How many fences deal at the same time. |
| `fences.hours` | `{ "from": 0, "to": 24 }` | Server-time hours they deal in. `{ "from": 20, "to": 6 }` is nights only. |
| `fences.sells` | `{ "binding_rope": "2g" }` | Other things fences sell, with their price. |
| `fences.dropPerSale` | `0.04` | How much less the next one is worth after each one sold. |
| `fences.floor` | `0.35` | The least a fence ever pays, as a share of `value`. |
| `fences.recoverPerHour` | `6` | How many sales' worth of glut the market forgets each hour. |
| `fences.maxPerDeal` | `10` | Most of one thing in a single deal. |
| `fences.reportChance` | `0.05` | Chance a deal gets reported, 0 to 1. |
| `restraint.enabled` | `true` | Binding ropes work. |
| `restraint.item` | `"binding_rope"` | The item that's used up. |
| `restraint.tieMs` / `untieMs` | `4000` / `3000` | How long tying and cutting take, in ms. |
| `restraint.maxSeconds` | `300` | A rope falls away after this long. |
| `restraint.cooldownSeconds` | `600` | Wait before the same character can tie someone again. |
| `restraint.protectMinutes` | `30` | After a rope comes off, how long before anyone can tie them again. |
| `restraint.consentSeconds` | `20` | How long the other character has to answer. No answer is a no. |
| `restraint.yieldSeconds` | `120` | How long hands stay up. |
| `restraint.yieldKey` | `"y"` | The hands-up key. Players can move it in Controls. |
| `restraint.allowForce` | `false` | `true` ties anyone without asking. |
| `robbery.enabled` | `true` | Roped characters can be robbed. |
| `robbery.ms` | `3000` | How long rummaging takes before the menu opens, in ms. |
| `robbery.maxCoin` | `"15g"` | Most coin one robbery takes. |
| `robbery.maxCoinShare` | `0.5` | And never more than this share of the purse. |
| `robbery.maxItems` | `2` | Most items one robbery takes. |
| `robbery.victimCooldownMinutes` | `120` | How long before the same victim can be robbed again by anyone. |
| `robbery.pairCooldownHours` | `24` | How long before the same robber can rob the same victim. |
| `robbery.cooldownMinutes` | `20` | Wait before the robber can rob anyone else. |
| `robbery.protectedCategories` | `["wand", "document", "clothing"]` | Item categories that can't be taken. |
| `robbery.protectedItems` | `[]` | Item names that can't be taken. |
| `smuggling.enabled` | `true` | Fences hand out runs. |
| `smuggling.item` | `"smuggler_crate"` | The crate. |
| `smuggling.minutes` | `8` | Time to deliver. |
| `smuggling.pay` / `payPer100m` / `maxPay` | `"12g"` / `"4s"` / `"40g"` | The pay: a base, plus distance, up to a cap. |
| `smuggling.cooldownMinutes` | `20` | Wait between runs. |
| `smuggling.tipChance` | `0.5` | Chance officers on duty are tipped off, 0 to 1. |
| `smuggling.tipDelaySeconds` | `90` | How far into the run the tip goes out. |
| `smuggling.minDistance` | `3000` | A drop point has to be at least this far from the fence, in cm. |

The fences, cauldrons, gather spots and drop points aren't in this file. Staff set them in game with [`/crimeplace`](/modules/sb-crime#setting-it-up).

## sb-stmungos

### stmungos.json

| Setting | Default | What it does |
| --- | --- | --- |
| `key` | `"k"` | Opens the Healer's Office. Players can move it under Controls. |
| `dutyRequired` | `true` | Healers only have their powers while on duty. |
| `staff` | `{ "healer": { ... } }` | Which jobs are Healers, and the lowest grade that gets each power: `treat`, `revive`, `records`, `dispensary` (grade 0 by default), `admit`, `discharge`, `report` (grade 1). Leave a power out and nobody in that job has it. |
| `reach` | `300` | How close a Healer has to be, in cm. |
| `wounded.enabled` | `true` | People who go down wait for a Healer. Off: the game respawns them as it always did, and Healers only treat the injured. |
| `wounded.bleedOutSeconds` | `300` | How long someone lies wounded before they're carried to the ward anyway. |
| `wounded.waitSeconds` | `120` | How long before they can ask for the ward themselves while a Healer is on duty. |
| `wounded.waitSecondsNoHealers` | `20` | The same wait when no Healer is on duty. |
| `wounded.students` | `true` | Students wait for help too, and wake in the hospital wing. Off: students respawn the game's way. |
| `wounded.logout` | `"ward"` | Logging out while wounded: `"ward"` wakes them in the ward when they're back, with the bill. `"forgive"` lets it go. |
| `revive.castMs` | `8000` | How long Rennervate takes, in ms. |
| `revive.health` | `25` | Share of full health someone stands up with after Rennervate. |
| `treat.castMs` | `4000` | How long Episkey takes, in ms. |
| `treat.heal` | `30` | Share of full health Episkey gives back. |
| `treat.cooldownSeconds` | `45` | Seconds before the same Healer can cast Episkey again. Potions have no wait. |
| `firstAid.enabled` | `true` | Anyone carrying a remedy that can bring someone round may use it on the wounded. |
| `firstAid.onlyWithoutHealers` | `true` | Only while no Healer is on duty. |
| `remedies` | 3 potions | Items Healers can treat with. Each one is `{ "heal", "revive", "castMs" }`: `heal` is the share of full health it gives back, `revive` the share someone stands up with (`null` when it can't bring anyone round). Ships with `wiggenweld_potion` (40, null), `essence_of_dittany` (70, 50) and `blood_replenishing_potion` (100, 80). Items that don't exist on your server are skipped. |
| `ward.restSeconds` | `45` | How long a patient rests before they're let out. `0` lets them walk straight out. |
| `ward.health` | `60` | Share of full health they wake with. |
| `ward.radius` | `250` | How far a resting patient can move from the bed, in cm. |
| `fees.ward` | `"10g"` | What waking in the ward costs. |
| `fees.revive` | `"0"` | What being brought round by a Healer costs the patient. |
| `fees.treat` | `"0"` | What being treated by a Healer costs the patient. |
| `fees.students` | `false` | Students pay too. |
| `fees.fromVault` | `true` | Take what the purse can't cover from the Gringotts vault. What's still missing is let go. |
| `fees.mode` | `"vanish"` | `"vanish"` takes fees out of the game. `"fund"` keeps them in the hospital fund, which the Healer-in-Charge sees on the ward page. |
| `pay.revive` | `"6g"` | What the hospital pays a Healer for bringing someone round, on top of their wage. |
| `pay.treat` | `"2g"` | The same for treating someone. |
| `pay.cooldownMinutes` | `10` | Minutes before the same patient earns the same Healer another payment. |
| `dispensary` | 3 potions | What Healers can draw from the stores and what each costs them: `{ "wiggenweld_potion": "1g", "essence_of_dittany": "3g", "blood_replenishing_potion": "5g" }`. `{}` closes the stores. |
| `dispensaryLimit` | `5` | The most of one remedy a Healer can be carrying when they draw more. |
| `auror.reports` | `true` | Healers with the `report` power can send a patient's curse wounds to the Auror Office. |

The beds and the way out aren't in this file. Staff set them in game with [`/mungoplace`](/modules/sb-stmungos#the-ward).

Essence of Dittany and Blood-Replenishing Potion are added as items when nothing else on the server has defined them already.

## sb-billboards

### billboards.json

| Setting | Default | What it does |
| --- | --- | --- |
| `maxBoards` | `200` | Most boards on the server (1 to 250). Each player's game draws 256 custom textures at most, across every resource. |
| `allowImageLinks` | `true` | Staff can put their own pictures on boards by link (Imgur and the like). |
| `allowUrls` | `true` | Staff can put outside web pages on boards. |
| `streamRange` | `30000` | Players this close (cm) get a board's mesh. |
| `drawDistance` | `20000` | Players stop drawing a board beyond this (cm). `0` never stops. |
| `webRange` | `3000` | Live boards (designs, picture links, web pages) only run for players this close (cm). Server images ignore this. |
| `collision` | `true` | Players bump into boards. |
| `ghostMesh` | `true` | While placing, show the staff member the real mesh with the picture on it, not just the outline. |
| `houseCupSeconds` | `60` | How often House Cup boards check the standings. `0` turns it off. |
| `clientBudget` | `200` | Most boards one player's game paints at once, nearest first (1 to 250). Leave some of the 256 texture slots for other resources. |
| `maxLivePages` | `24` | Most live boards (designs, picture links, web pages) one player's game runs at once, nearest first (1 to 128). |
| `undoSteps` | `20` | How many of their own changes each staff member can undo (0 to 100). `0` turns undo off. |
| `models` | `{}` | Board models by name. Most servers pick them in game instead (those live in the database). |

A model looks like this:

```json
"shop_sign": {
  "label": "Hanging shop sign",
  "mesh": "/Game/Environment/.../SM_ShopSign_A.SM_ShopSign_A",
  "slot": 0,
  "parameter": "Diffuse Map",
  "size": { "width": 180, "height": 90, "depth": 6 },
  "pivotUp": 90,
  "faceYaw": 0
}
```

`slot` and `parameter` say where the picture goes on the mesh's material, `size` is in cm at scale 1, `pivotUp` is how far the mesh's own origin sits above its bottom edge, and `faceYaw` is which way its front faces when it isn't turned (`180` fixes one that's back to front). Add `"material"` with a material path for a mesh whose own material has no picture slot.

## sb-prophet

### prophet.json

The full write-up is on the [sb-prophet page](/modules/sb-prophet). Amounts take `"5k"`, `"2s"`, `"1g 3s"` or a bare number of Galleons.

| Key | Default | What it does |
| --- | --- | --- |
| `job` | `"prophet"` | The job that is the paper's staff. |
| `defineJob` | `true` | Add the Daily Prophet job when `jobs.json` doesn't have one of that name. A job of yours with the same name always wins. |
| `grades.write` | `0` | The lowest grade that can write and hand in stories. |
| `grades.review` | `3` | The lowest grade that can read the desk, edit, approve, send back and spike. |
| `grades.publish` | `3` | The lowest grade that can put an edition in order and send it to press. |
| `grades.manage` | `4` | The lowest grade that can set the cover price and withdraw printed stories. The top grade always can, and only the top grade gets the till and the Staff page. |
| `dutyRequired` | `false` | `true` makes staff go on duty before the newsroom opens. |
| `price` | `"5k"` | The cover price to start with. The Editor-in-Chief changes it in the Front office. |
| `maxPrice` | `"1g"` | The most the cover price can be set to. |
| `edition.minArticles` | `1` | Fewest stories in an edition. |
| `edition.maxArticles` | `12` | Most stories in an edition. |
| `edition.cooldownMinutes` | `0` | Minutes the presses rest between editions. |
| `edition.announce` | `true` | Tell everyone in play when an edition comes out. |
| `article.headline` | `90` | Longest headline, in characters. |
| `article.strap` | `160` | Longest line under the headline. |
| `article.maxChars` | `6000` | Longest story. |
| `article.maxOpen` | `12` | How many unprinted stories one reporter can have at once. |
| `pictures.enabled` | `true` | Photographs by link. |
| `pictures.hosts` | `[]` | Sites pictures may come from (`["i.imgur.com"]`). Empty allows any `https://` link. |
| `pictures.max` | `3` | Photographs per story. |
| `pay.perArticle` | `"2g"` | Paid into the writer's vault when their story is printed. |
| `pay.leadBonus` | `"1g"` | Extra for the front page story. |
| `stands.reach` | `350` | How close you have to stand to a newsstand, in cm. |
| `stands.backIssues` | `3` | How many older editions a stand sells besides the newest. |
| `subscriptions` | `true` | Let readers have each edition brought by owl. |
| `bannedWords` | `[]` | Words a story can't be handed in with. |
| `newsroom.key` | `""` | A key that opens the newsroom for staff (say `"f11"`). Empty means no key. `f9`, `f12` and `esc` aren't allowed. |

## sb-shops

### shops.json

| Setting | Default | What it does |
| --- | --- | --- |
| `levy` | `0.05` | The Ministry's cut of every sale in trade and deed shops (0 to 0.5). `0` turns it off. |
| `deedRefund` | `0.5` | How much of the deed price the Ministry pays back when a Proprietor sells up. |
| `maxDeeds` | `1` | How many deeds one character can hold. |
| `reach` | `300` | How close to the counter you have to stand, in cm. |
| `maxPrice` | `"10000g"` | The most anything can cost. |
| `maxListings` | `80` | Lines on a shop's shelves (and on its "we buy" list). Shelves filled from a price list can go over it. |
| `defaultDeedPrice` | `"500g"` | What a new deed costs when staff don't say. |
| `shipped` | `true` | Keep the price lists, ready-made shops and food effects that come with sb-shops even when this file doesn't list them, so an update can bring new ones. Yours always win by name. |
| `wholesale` | `0.6` | What a trade or deed shop pays its supplier, as a share of the list price. `0` turns ordering off. |
| `clothing.tryOn` | `true` | The looking glass: customers can try clothes on at the counter. |
| `clothing.wearBought` | `true` | Something bought while it was being tried on is put on straight away (needs sb-inventory). |
| `consumables.enabled` | `true` | sb-shops makes its food and drink usable. `false` leaves that to another resource. |
| `consumables.items` | 25 things | Per item: `{ "kind": "food" \| "drink" \| "potion", "heal": 8, "seconds": 3, "ofAge": false }`. `heal` is percent of full health. `false` takes an item off the list. |
| `catalogues` | Three clothiers, the Three Broomsticks, the Hog's Head, Honeydukes, the Hogwarts Kitchens, Scrivenshaft's, J. Pippin's Potions | Price lists: `{ "label": "...", "items": { "chocolate_frog": "7s", "Head_020": "5g" } }`. A key is an item name, or a GearID for clothing. |
| `templates` | Nine ready-made shops | What `/shopadmin create` offers: `{ "label", "kind", "type", "catalogue" \| "job" \| "deedPrice" }`. `false` takes one of ours off the list. |
| `shops` | `[]` | Shops written into config instead of put up in game: `{ "id", "label", "kind", "type", "spot": { "area", "x", "y", "z" }, "catalogue", "job" \| "deedPrice", "reach" }`. `catalogue` fills a Ministry shop's shelves, and is the supplier of a trade or deed shop. Use `/getloc` at the counter for the spot. |

Prices take Galleons, Sickles and Knuts: `"1g 2s 10k"`, `"7s"`, or a plain number of Galleons.

The starter price lists sell things sb-core's `items.json` doesn't have, so sb-shops adds them: a dozen Honeydukes sweets (Bertie Bott's Every Flavour Beans, Pepper Imps, Acid Pops, Sugar Quills, Liquorice Wands, Fizzing Whizzbees, Drooble's gum, Peppermint Toads, Chocoballs), Cauldron Cakes, Pumpkin Pasties, treacle tart, bread and cheese, stew, shepherd's pie, Gillywater, mulled mead, Firewhisky, cherry syrup and soda, hot chocolate, tea, a Bottle of Ink, Edurus and Maxima Potions, and the clothes on the three clothiers' lists. An item of the same name in your `items.json` always wins, and a piece of clothing that sb-inventory's wardrobe already has is used as it is.

### Updating from 0.2.36

Nothing in `config/shops.json` needs changing, and nothing in it is rewritten.

- The new price lists, ready-made shops and food effects are there after the update even though your file doesn't mention them (`shipped`). If your file has a price list with the same name as one of ours (`honeydukes`, `three_broomsticks`...), yours is used exactly as you wrote it, so it won't grow the new sweets or drinks by itself: add lines to it, or delete it from your file to get ours.
- Shops that are already up keep their shelves, prices, tills and staff. They count as `general` until you say otherwise with `/shopadmin type`. To put new lines on a Ministry shop that's already open, use `/shopadmin restock <id>` (or `restock <id> <list>` to add another list's lines).
- Butterbeer, pumpkin juice, Chocolate Frogs and Wiggenweld Potions that players already carry become usable. If another resource of yours already calls `sb.items.useable` for them, set `consumables.enabled` to `false` or take those items off the list with `false`.
- `maxListings` is 80 on a fresh install. Your file keeps whatever it says (40 if you never touched it); raise it if your shopkeepers want longer shelves.
- One new database column (`sb_shops.type`), added by a migration when the resource starts.

A whole file with one shop of each kind:

```json
{
  "levy": 0.05,
  "shops": [
    { "id": "honeydukes", "label": "Honeydukes", "kind": "ministry", "catalogue": "honeydukes",
      "spot": { "area": "Overland", "x": 1200, "y": -340, "z": 95 } },
    { "id": "pippins", "label": "J. Pippin's Potions", "kind": "trade", "job": "apothecary",
      "spot": { "area": "Overland", "x": 4100, "y": 220, "z": 90 } },
    { "id": "high_street_5", "label": "5 High Street", "kind": "deed", "deedPrice": "750g", "reach": 400,
      "spot": { "area": "Overland", "x": 6020, "y": 870, "z": 102 } },
    { "id": "gladrags", "label": "Gladrags Wizardwear", "kind": "ministry", "type": "clothing", "catalogue": "gladrags",
      "spot": { "area": "Overland", "x": 5200, "y": 610, "z": 98 } },
    { "id": "tailor", "label": "Twilfitt and Tatting's", "kind": "deed", "type": "clothing", "catalogue": "malkins", "deedPrice": "400g",
      "spot": { "area": "Overland", "x": 5600, "y": 700, "z": 99 } }
  ]
}
```

Shops put up in game with `/shopadmin create` live in the database, not in this file. A config shop with the same id as one put up in game wins.

## sb-housing

### housing.json

How homes are bought, rented and paid for. The homes themselves are put up in game with [`/homeadmin`](/modules/sb-housing#putting-up-a-home), or written under `homes`.

| Field | Default | What it does |
| --- | --- | --- |
| `reach` | `300` | How close to the door you have to stand, in cm (50 to 5000), unless a home says otherwise. |
| `maxHomes` | `1` | How many homes one character may hold at once: bought, mortgaged or rented (0 to 20). |
| `maxKeys` | `6` | How many keys a home can have out at once (0 to 30). |
| `graduatesOnly` | `true` | Only those who've left Hogwarts may buy or rent. |
| `paymentHours` | `168` | Hours of real time between payments, for rent and mortgage instalments (0.01 to 2160). 168 is a week. |
| `warnings` | `2` | Missed payments that only bring a warning. The one after that loses the home (0 to 20). |
| `mortgage.enabled` | `true` | Whether the goblins lend on houses at all. |
| `mortgage.deposit` | `0.2` | The share of the price paid on the day, 0 to 0.9. `0.2` is a fifth. |
| `mortgage.interest` | `0.1` | What the goblins add to the rest, 0 to 2. `0.1` is 10% on top. |
| `mortgage.instalments` | `8` | How many instalments the rest is paid in (1 to 520). |
| `sellBack` | `0.5` | How much of what was paid towards a home the Ministry gives back when its owner sells up, 0 to 1. |
| `allowTransfer` | `true` | Owners can hand the deed on to another character for a price they agree. |
| `viewings` | `true` | A home nobody lives in can be walked into, so buyers can look around. |
| `showResident` | `true` | The notice on the door says who lives there. |
| `alohomora` | `false` | Alohomora and the game's lockpicking work on a home's real door. The resident hears about it. |
| `forceEntry.jobs` | `["auror"]` | Jobs that may force a locked door while on duty. An empty list turns it off. |
| `forceEntry.minGrade` | `0` | The lowest grade in those jobs that may do it. |
| `chest.enabled` | `true` | Homes have a storage chest (needs sb-inventory). |
| `chest.slots` | `40` | How many slots a chest has (1 to 200), unless staff set it for that home. |
| `chest.maxWeight` | `0` | The most a chest can hold, in grams. `0` is no limit. |
| `chest.keysOpen` | `true` | Keyholders can open the chest too, not just the resident. |
| `chest.keepDays` | `7` | Days of real time someone who lost a home can still collect what was in its chest (0 to 365). `0` is no grace. |
| `worldBase` | `5200` | Virtual worlds for homes with a private inside are numbered up from here (1 to 1000000). |
| `letterFrom` | `"Gringotts Wizarding Bank"` | Who the owls about rent and mortgages come from. Up to 60 letters. |
| `defaultPrice` | `"400g"` | The price of a home in `homes` that doesn't give one. |
| `defaultRent` | `"12g"` | The rent of a home in `homes` that doesn't give one. |
| `homes` | `[]` | Homes written into config instead of put up in game. |

Each entry in `homes`:

| Field | What it does |
| --- | --- |
| `id` | Required. Lower-case letters, digits, `_` and `-`, up to 32. |
| `label` | Required. The name on the notice, up to 64 letters. |
| `spot` | Required. The front door: `{ "area": "Overland", "x": 0, "y": 0, "z": 0 }`. Stand there and use `/getloc`. `area` is `Overland` when left out. |
| `price`, `rent` | Amounts like `"400g"` or `"12g 8s"`. `0` is not for sale, or not to let. A home needs at least one of the two. |
| `reach` | How close you have to stand at this home, in cm (50 to 5000). |
| `door` | One of the game's own doors to lock for real: its id, actor name or asset path. `/homeadmin door` shows the ones nearby. |
| `inside` | Where "Go inside" arrives: a spot like `spot`, with an optional `yaw`. |
| `world` | A virtual world for the inside, so several homes can share one set of rooms. Needs `inside`. |
| `chest` | Where the chest stands. Without one it's opened from just inside the door. |
| `chestSlots` | How many slots this home's chest has (1 to 200). |

```json
{
  "paymentHours": 168,
  "mortgage": { "deposit": 0.25, "instalments": 12 },
  "homes": [
    { "id": "rose_cottage", "label": "Rose Cottage", "spot": { "area": "Overland", "x": 0, "y": 0, "z": 0 }, "price": "650g", "rent": 0 },
    { "id": "room_above_the_inn", "label": "The Room above the Inn", "spot": { "area": "Overland", "x": 0, "y": 0, "z": 0 }, "price": 0, "rent": "8g" }
  ]
}
```

You only write what you want to change. Anything left out of `mortgage`, `forceEntry` or `chest` keeps its default.

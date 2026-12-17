# First hour on your server

You're installed and you're the owner. Here's what I'd do next, roughly in this order.

## Decide how the Sorting works

Open `sb-school/config/school.json`. The `sorting` setting is the big one:

| Value | What happens |
| --- | --- |
| `"random"` | The Hat decides when the character is made. This is the default. |
| `"choice"` | Players pick their own house in the creator. |
| `"staff"` | New students arrive unsorted and a professor sorts them in person with `/sortplayer`. Lovely for a proper ceremony. |

While you're in there, `allowMatureStudents` lets new characters skip school and start as graduates. It's off by default.

Running a server with no school at all? Leave `sb-school` out and set `characters.startingStage` to `"graduate"` in `sb-core/config/core.json`. Everyone starts as an adult.

## Give your staff their roles

Roles live in `core.json`. Out of the box you get these:

| Role | Can do |
| --- | --- |
| `owner` | Everything. |
| `admin` | Every `admin.*` and `school.*` command. |
| `headmaster` | Everything to do with the school, including ending the House Cup. |
| `professor` | Run classes, give and take points, record exams. |
| `prefect` | Give and take points. |
| `moderator` | Day-to-day staff: the staff menu, kicks, warnings, notes, reports, spectate, freeze, teleport, heal and noclip. No bans, money or items. |

Hand them out from the server console. `<who>` can be a Spell-Box id, an account name, or the session number of someone online:

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

You can change what each role is allowed to do, or invent your own roles. That's all on the [permissions page](/core/permissions).

## Pick a spot for the character screen

While someone's choosing or making a character they stand somewhere scenic (by default, out in Hogwarts Valley at golden hour). To use your own spot, walk there in game, face the way you want them to face, and type:

```
/creatorspot
```

Done. It's saved to `sb-characters/config/creator.json`.

## Mark the classrooms

Hogwarts runs itself: a school day of bells, classes, lunch and curfew repeats every 4 hours, and students are shown the way to each class with the game's gold route. For that, Spell-Box needs to know where the rooms are.

Walk to each classroom (noclip helps), stand in the middle and type:

```
/place set charms
/place set flying 60
/place set great_hall 30
```

The number is the radius in metres, for rooms bigger or smaller than usual. `/place list` shows what's still missing, and the server console lists them at startup too. The full list (every classroom, the Great Hall, the library and the four common rooms) is on the [sb-school page](/modules/sb-school#setting-up-the-classrooms).

Until a room is set, its classes still happen. Students just aren't guided there or seated automatically, and they use `/attend`.

## Have a look at the economy

A few numbers worth knowing before players start earning:

| Setting | Where | Default |
| --- | --- | --- |
| Starting money | `core.json` → `characters.startingMoney` | 20 Galleons in the purse |
| Student pocket money | `school.json` → `studentAllowance` | 5 Sickles every 15 minutes |
| Wages | `sb-core/config/jobs.json`, per grade | 10 to 100 Galleons a paycheck |
| How often wages are paid | `sb-jobs/config/jobs.json` → `paycheckMinutes` | 15 |
| Gringotts transfer fee | `gringotts.json` → `transferFee` | 1% |

Anywhere config wants money you can write a plain number (that's Galleons) or spell it out: `"25g"`, `"5s"`, `"2g 8s 14k"`.

## Decide about spell locks

By default a character can only cast what they've actually learned, the same way spells unlock in the single-player game. If you'd rather everyone can cast everything from day one, set `lockSpells` to `false` in `sb-spells/config/spells.json`. Or meet in the middle and hand every new character a few with `starterSpells`.

## Try it as a player

Honestly the best thing you can do now is play through it once:

1. Make a character and go through the Sorting.
2. `/timetable` to see your section and what's next, then `/nextclass` and follow the gold route.
3. Walk in and you're seated. Stay for the lesson, then trace the wand movement when practice pops up.
4. Give yourself the professor role and take over a class with `/class start charms lumos`, then `/class end charms pass`.
5. `/graduate <id>` yourself, then try `/jobs`, `/gringotts` and the satchel on **I**.

Every command is listed on the [commands page](/reference/commands).

# sb-leveling

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Every character has a level, 1 to 100, and the only way up is to actually play. Not sit there. Play.

Once a minute Spell-Box checks whether you were really around for it, and if you were, that minute earns XP. With the default config that's about 4 hours of play to level 10, a day and a bit to 25, around 120 hours to 50 and 500 hours to the top. Early levels come quickly so new players feel it straight away. The last ones are for the people who basically live on your server.

## The level-up

A level-up gets a proper moment. A gold sigil draws itself across the screen, the number lands with a burst of sparks and a little glass-bell chime, the camera glows gold for a second, and everyone standing near you sees a burst of magic go off around you. A new title gets its own stamp, and any rewards are listed underneath.

<figure>
  <img src="/img/level-up.jpg" alt="The level-up screen" loading="lazy">
  <figcaption>Level 24. The sparks pick up your house colours.</figcaption>
</figure>

Every tenth level is a milestone and goes bigger: an extra ring, more light, house colours in the glow and a lower, fuller chime. Level-ups happen wherever you are and never take the mouse or keyboard, so nobody gets stuck in a menu mid-duel.

<figure>
  <img src="/img/level-up-milestone.jpg" alt="A milestone level-up with a new title" loading="lazy">
  <figcaption>Level 30, a milestone and a new title.</figcaption>
</figure>

Along the bottom edge of the screen there's a thin gold XP bar with your level on the left. It gets out of the way when the satchel or another Spell-Box screen is open, and turns grey with an **Away** note when your time isn't counting.

## /level

Press **L** (players can move it in the game's Controls, under your server's name) or type `/level` for your page: your level and title, the next title and when it comes, how long until the next level, total XP, time played, what you've earned this visit, the title ladder and a Hall of Fame of the top ten on the server.

The page keeps itself up to date while it's open. Keys `1` `2` `3` (or the arrow keys) switch tabs, and `Esc` or the key that opened it closes it. The Hall of Fame shows everyone's title, crowns the top three, and if you're not in the top ten your own place is shown underneath. The recent XP list says when each one landed ("2m ago"), and coming back from being away shows a little "Welcome back" note. Several XP notes in quick succession merge into one instead of piling up.

<figure>
  <img src="/img/level-page.jpg" alt="The /level page" loading="lazy">
  <figcaption>The /level page.</figcaption>
</figure>

<figure>
  <img src="/img/level-titles.jpg" alt="The title ladder" loading="lazy">
  <figcaption>The titles, from Fledgling to Legendary.</figcaption>
</figure>

## Why AFK farming doesn't work

Each minute is judged on two kinds of signal:

- **Real ones.** Talking on voice, a chat line, a command, casting, using an item, opening a door or a chest, looting, an emote, brewing, tending a herb plot, reading a letter, a lesson, a fight, and typing or clicking in any Spell-Box screen (the satchel, a shop, a menu). A mouse jiggler can't fake these.
- **Light ones.** Walking about (the server checks your position itself) and looking around (the camera turning).

A minute with a real signal always counts. A minute with only light signals counts as long as you've done something real in the last 15 minutes (`afk.proofMinutes`). Someone flying around exploring keeps earning. Auto-walk into a wall, running in circles, a weighted key or a jiggler stops paying after a few minutes.

Three quiet minutes (`afk.awayAfterMinutes`) and you're marked **away**. Do anything real and you're back on the spot.

Voice has one exception. A mic left open next to a television or music talks for the whole minute, every minute, with nothing else going on. After `afk.proofMinutes` of that in a row, voice stops counting until they do anything else. Ordinary conversation, with its pauses, is never affected.

::: details What stops someone faking it from their client?
The client sends one small report a minute (how long the camera turned, how long you moved, voice, actions). Movement only counts if the server saw you move as well, every number is clamped, reports are rate limited and reports from the same minute are added up as one. Chat lines, commands, item use, lessons and the game's own events (doors, loot, casts, fights) are seen by the server directly, so they can't be made up, and the server hears voice arriving for itself.

On top of that, a client is only believed as the *sole* witness for so long. If for 30 minutes in a row (`afk.trustMinutes`) the only sign of life is the client saying "I clicked something", with no chat line, no command, no cast, not a step taken and no voice heard by the server, its word stops counting until the server sees something itself. Anyone really playing does one of those without thinking about it.

What this can't catch: a modified client that also walks its character about. Movement is a light signal on purpose (people do wander for half an hour without casting anything), so that gap stays open rather than punishing explorers.
:::

## XP from jobs, lessons and other things

Time is the backbone, but other resources can give XP too: a job round, a lesson, a quest. Those come with an hourly cap per source, so nobody can grind one task to the top. When a cap is reached the note above the bar says **No XP this time** instead of a number, and it flows again as the hour moves on.

Server owners can tune it in `config/leveling.json`:

```json
"xpCaps": {
  "sources": { "sb-jobs:rounds": 300, "sb-school:lesson": 400 },
  "total": 900
}
```

`sources` sets your own cap for one source (it wins over the number the resource asks for; `0` uncaps it), and `total` is a ceiling over all capped sources together per character per hour. Time XP is never capped. Resource authors: see [`addXp`](/api/leveling#addxp).

## The game's own level

The game has its own level and XP bar, which shows up in the pause menu and decides how much health you have. With `native.mirror` on (the default), Spell-Box puts your level on it too, spread over the game's shorter ladder. A level 100 character sits at the game's top level, and health grows as you climb. The game's own level-up banner is kept quiet so ours is the one you see.

## Rewards

Give something at certain levels from config:

```json
"rewards": {
  "10": { "purse": "5g", "message": "The Ministry has heard of you." },
  "25": { "items": { "chocolate_frog": 3 } },
  "50": { "gringotts": "100g" }
}
```

Each reward is given once, when the level is reached, and listed on the level-up screen. Students get `gringotts` rewards in their purse, since they don't have a vault yet. Other resources can add their own with [`onLevelUp`](/api/leveling#onlevelup).

## Jobs that need a level

Any job or gang can ask for a level with `requires.level`. See [jobs and gangs](/core/jobs-and-gangs#requirements).

```json
"curse_breaker": {
  "label": "Curse-Breaker",
  "open": true,
  "requires": { "stage": "graduate", "level": 20 },
  "grades": { "0": { "label": "Trainee", "pay": "30g" } }
}
```

## Config

`config/leveling.json`. Every field is on the [config reference](/reference/config#leveling-json).

| Setting | Default | What it does |
| --- | --- | --- |
| `maxLevel` | `100` | The top level. |
| `hoursToMax` | `500` | Hours of active play from level 1 to the top. |
| `curve` | `2` | How steep the climb is. `1` makes every level take as long. Higher makes early levels quicker and late ones longer. |
| `xpPerMinute` | `10` | XP for each active minute. |
| `titles` | Fledgling ... Legendary | Titles by the level they start at. |
| `afk` | | What counts as being at the keyboard, and how long a client is believed on its own (`trustMinutes`). |
| `xpCaps` | none | Hourly ceilings on XP from jobs, lessons and other sources. |
| `native.mirror` | `true` | Show the level on the game's own level bar. |
| `celebration` | | The burst, sound, chime, glow and server-wide announcements. |
| `bar` | `true` | The thin XP bar along the bottom. |
| `rewards` | `{}` | Rewards by level. |

## Commands

| Command | Who | Does |
| --- | --- | --- |
| `/level` | Everyone | Your level page. The **L** key does the same. |
| `/leveltop` | Everyone | The top ten in chat. |
| `/givexp <id> <amount> [reason]` | `admin.leveling` | Give XP. A negative amount takes it away. |
| `/setlevel <id> <level>` | `admin.leveling` | Put someone at the start of a level. |
| `/levelfx [list \| <number> \| <path>]` | `admin.leveling` | Play the level-up on yourself, with any effect from the game's catalog. |

::: tip Picking the burst
`celebration.effect` is `"auto"` out of the box, which picks a magic effect from the game's own catalog. Type `/levelfx list` to see the others, `/levelfx 4` to try one on yourself, and put the path you like into the config.
:::

## For developers

The [leveling API](/api/leveling) gives XP (with a reason and an hourly cap per source), changes XP on the way in, hooks level-ups, vouches for a player being active (`touch`) and reads anyone's level, online or not. Events: `player:xpGained`, `player:levelChanged` and `player:awayChanged`.

The level is kept on the character in metadata (`leveling`: `{ level, xp, minutes }`), and the table `sb_leveling` keeps a copy for lookups and the Hall of Fame.

To keep the once-a-minute check cheap, time XP goes onto the character every five minutes rather than every minute. A level change, XP from `addXp` and staff changes go on at once, so `level` in metadata is always current for job requirements. The leaderboard row is written when they leave, and the next load takes whichever copy is further along, so logging out between batches loses nothing. The Hall of Fame is cached for 30 seconds. Always read XP through `getLeveling().get(player)`, not straight from metadata.

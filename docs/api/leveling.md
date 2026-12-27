# Leveling

<div class="api-meta"><span class="tag server">Server</span><span class="tag">SpellBoxLevelingApi</span></div>

The `leveling` export of [`sb-leveling`](/modules/sb-leveling).

```ts
import { getLeveling } from '@spellbox/sdk';

const leveling = getLeveling();   // undefined when the server doesn't run sb-leveling
```

Levels go from 1 to `maxLevel` (100 by default). XP is a running total and never resets on a level-up.

## `get`

```ts
get(player: SpellBoxPlayer): LevelInfo
```

Everything about where they are:

```ts
interface LevelInfo {
  level: number;
  xp: number;                 // total XP
  into: number;               // XP since this level started
  needed: number;             // XP this level takes (0 at the top)
  progress: number;           // 0 to 1 through this level
  maxLevel: number;
  title: string;              // "Apprentice"
  next: { level: number; title: string } | null;   // the next title up
  activeMinutes: number;      // lifetime minutes of real play
  away: boolean;              // true while their time isn't counting
}
```

## `level`

```ts
level(player: SpellBoxPlayer): number
```

Just the number.

## `addXp`

```ts
addXp(player, amount, reason, options?: XpOptions): XpResult

interface XpOptions {
  silent?: boolean;         // no "+XP" note on their screen
  skipModifiers?: boolean;  // exactly this much: no double-XP weekend (staff tools)
  source?: string;          // who is giving it: "sb-jobs:rounds", "my-quests:daily"
  hourlyCap?: number;       // most XP an hour one character gets from `source`
}
interface XpResult {
  gained: number;           // what landed, after the cap and the modifiers
  level: number;
  levelsGained: number;
  capped?: boolean;         // a cap held some or all of it back
  capLeft?: number;         // what's left under the source's cap this hour
}
```

Gives XP for something your resource does. It goes through [modifiers](#addmodifier) first, shows a little "+XP" note above their bar (unless `silent`), and plays the level-up for any levels crossed, running [level-up hooks](#onlevelup) and config rewards on the way.

`reason` is what the player reads next to the "+XP", so hand it over in their language (`player.t('my.reason')`).

```ts
leveling?.addXp(player, 250, player.t('post.delivered'));
```

### Anything a player can repeat needs a cap

A job round, a lesson, a mini-game: if a player can do it again and again, name a `source` and an `hourlyCap`. Otherwise the fastest clicker on the server sets the pace of the whole ladder.

```ts
const r = leveling?.addXp(player, 40, player.t('jobs.round.done'), { source: 'sb-jobs:rounds', hourlyCap: 300 });
if (r?.capped && r.gained === 0) player.notify(player.t('jobs.round.noMoreXp'));
```

- The cap is per character, per source, over any 60 minutes. What's over it isn't given: `gained` is what did land (possibly 0) and `capped` is true.
- It counts the amount you asked for, before modifiers, so a double-XP weekend still doubles what gets through.
- It follows the character through a relog. A server restart forgets it, which is an hour's worth at most.
- When nothing got through, the player gets a quiet "No XP this time" note (at most every ten minutes per source), so it's no mystery. `silent` skips that too.
- Server owners can set their own number for your source in `config/leveling.json` (`xpCaps.sources`), and a ceiling over all capped sources together (`xpCaps.total`). Theirs wins over yours.
- XP with no `source` is never capped, and neither is time XP.

As a yardstick: time alone pays `xpPerMinute` × 60 an hour (600 by default). A cap of a few hundred an hour makes a job or lessons worth doing without making standing around pointless.

## `xpLeft`

```ts
xpLeft(player, source: string, hourlyCap?: number): number
```

How much XP this character can still get from a source this hour, for a "you've learned all you can for now" line before they start. `Infinity` when nothing caps it.

## `touch`

```ts
touch(player): void
```

Vouches for a player being at the keyboard right now: they answered in your lesson, finished a task on your job round, made a move in your mini-game. It counts like a chat line or a spell cast for [time XP](/modules/sb-leveling#why-afk-farming-doesn-t-work) and brings them back from away. Call it when they do something, not on a timer.

## `removeXp`

```ts
removeXp(player, amount, reason): { level: number }
```

Takes XP away, never below 0. It can drop the level. There's no ceremony for that. An amount that isn't a number takes nothing.

## `setLevel`

```ts
setLevel(player, level, reason): { level: number }
```

Puts them at the start of a level. Meant for staff tools: level-up rewards and hooks don't run. A level that isn't a number changes nothing.

## `addModifier`

```ts
addModifier(modifier: (player, amount, reason) => number): () => void
```

Changes XP on its way in. Return the amount that should land. Modifiers run in the order they were added, and apply to time XP too. Returns a function that removes it.

```ts
// Double XP at weekends
const stop = leveling?.addModifier((player, amount) => (isWeekend() ? amount * 2 : amount));
```

## `onLevelUp`

```ts
onLevelUp(handler: (player, level) => string | string[] | void | Promise<...>): () => void
```

Runs once for every level crossed. Return a line (or lines) and they're shown on the level-up screen. Returns a function that removes the hook.

```ts
leveling?.onLevelUp((player, level) => {
  if (level !== 30) return;
  player.items.add('apparition_licence', 1);
  return 'You can now sit your Apparition test';
});
```

## `isAway`

```ts
isAway(player): boolean
```

True while they're not counted as at the keyboard.

## `lookup`

```ts
lookup(citizenId: string): Promise<{ level: number; xp: number; activeMinutes: number } | null>
```

Anyone's level, in play or not. `null` for a citizen id nobody has.

## `top`

```ts
top(limit?: number): Promise<{ citizenId: string; name: string; level: number; xp: number }[]>
```

The highest characters by XP, for your own leaderboards. Deleted characters are left out.

## `xpFor`, `levelFor`, `title`

```ts
xpFor(level: number): number     // total XP needed to reach a level
levelFor(xp: number): number     // the level a total lands on
title(level: number): string     // the title for a level
```

## `celebrate`

```ts
celebrate(player, from: number, to: number, lines?: string[]): void
```

Plays the level-up screen and effects without changing anything. Handy for a cutscene or a graduation.

## Events

| Event | Arguments | When |
| --- | --- | --- |
| `player:xpGained` | `player, amount, reason, total` | XP landed. `amount` is after modifiers. |
| `player:levelChanged` | `player, level, previous` | The level changed. Once per change, not once per level crossed. |
| `player:awayChanged` | `player, away` | They went away or came back. |

## On the client

```ts
const info = Imports.get('sb-leveling')?.leveling?.get();   // LevelInfo, or null before a character is in play
```

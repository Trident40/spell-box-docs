# Spells

<div class="api-meta"><span class="tag server">Server</span><span class="tag">SpellBoxSpellsApi</span></div>

The `spells` export of [`sb-spells`](/modules/sb-spells).

```ts
import { getSpells } from '@spellbox/sdk';

const spells = getSpells();   // undefined when the server doesn't run sb-spells
```

Spell names are the game's own: `Lumos`, `Accio`, `Protego`, `PetrificusTotalus`, and so on.

## `list`

```ts
list(player: SpellBoxPlayer): string[]
```

Every spell the character knows.

## `has`

```ts
has(player: SpellBoxPlayer, spell: string): boolean
```

```ts
if (!spells?.has(player, 'Alohomora')) return player.notify("The lock doesn't budge.", 'error');
```

## `grant`

```ts
grant(player: SpellBoxPlayer, spell: string, options?: { lesson?: boolean; quiet?: boolean }): boolean
```

Teaches a spell, unlocks it, and plays the game's lesson for it when it has one. `false` if they already knew it.

Pass `{ lesson: false }` to skip the lesson, for when you're handing out several at once.

```ts
spells?.grant(player, 'Accio');
spells?.grant(player, 'Lumos', { lesson: false });
```

Fires `player:spellLearned`.

## `revoke`

```ts
revoke(player: SpellBoxPlayer, spell: string): boolean
```

Takes a spell away. With spell locking on, it's locked again and comes off their spell sets. `false` if they didn't know it.

Fires `player:spellForgotten`.

## `open`

```ts
open(player: SpellBoxPlayer): void
```

Opens the [spellbook](/modules/sb-spells#the-spellbook) on their screen, the same as `/spells` or the spellbook key.

```ts
sb.items.useable('spellbook', (player) => { getSpells()?.open(player); });
```

## `locked`

```ts
locked(): boolean
```

Whether unlearned spells are locked (`lockSpells` in `spells.json`). `false` means everyone can cast everything, so there's no point checking `has`.

## Events

| Event | Arguments |
| --- | --- |
| `player:spellLearned` | `player, spell` |
| `player:spellForgotten` | `player, spell` |

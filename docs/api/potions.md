# Potions

<div class="api-meta"><span class="tag server">Server</span><span class="tag">SpellBoxPotionsApi</span></div>

The `potions` export of [`sb-potions`](/modules/sb-potions).

```ts
import { getPotions } from '@spellbox/sdk';

const potions = getPotions();   // undefined when the server doesn't run sb-potions
```

Everything a plot or a cauldron gives is an ordinary item, so most of the time you don't need this page at all: count it, take it, sell it like anything else. This API is for the other half: knowing what a potion does, making one take hold on somebody, and adding potions, recipes and plants of your own.

## A quick example

A hospital ward that treats a broken bone with whatever the healer is carrying:

```ts
import { getPotions, waitForSpellBox } from '@spellbox/sdk';

const sb = await waitForSpellBox();

async function treat(healer: SpellBoxPlayer, patient: SpellBoxPlayer, injury: string) {
  const potions = getPotions();
  if (!potions) return false;
  const bottle = potions.treats(injury).find((p) => healer.items.count(p.item) > 0);
  if (!bottle) return false;
  return (await potions.administer(healer, patient, bottle.item)).ok;
}

// However the potion reached them (a healer, a friend, their own satchel), this fires.
sb.on('potions:cured', (player, tags) => {
  if (tags.includes('bones')) clearInjury(player, 'bones');
});
```

## Reading potions

```ts
list(): PotionInfo[]
get(item: string): PotionInfo | undefined
treats(tag: string): PotionInfo[]
recipes(): PotionRecipeInfo[]
plants(): PotionPlantInfo[]
```

```ts
interface PotionInfo {
  item: string;             // the item's name, 'skele_gro'
  label: string;
  effects: PotionEffect[];  // { type: 'heal', percent: 25 }, { type: 'cure', tags: ['bones'] } ...
  cures: string[];          // every tag its cure effects name
  recipe: string | null;    // the recipe that makes it, when there is one
}
```

`treats('wounds')` is every potion with a `cure` effect that names that tag. The tags that ship are `wounds`, `burns`, `bleeding`, `bones`, `poison`, `cold`, `panic`, `shock`, `petrified` and `curse`. They're only words: use your own in your own potions and ask for them the same way.

`recipes()` gives `{ id, makes, count, inputs, seconds, level }` and `plants()` gives `{ id, label, seed, gives, yield, minutes, size, level }`. `level` is the rank needed, 0 (Novice) to 4 (Master). All of these are plain copies.

## `apply`

```ts
apply(target: SpellBoxPlayer, item: string, options?: { by?: SpellBoxPlayer }): Promise<PotionResult>
```

The potion takes hold on `target`. Nothing is taken from anyone, so this is the one for a ward with its own stock, a quest reward or a trap. `by` is passed along to the events as whoever gave it.

```ts
type PotionResult =
  | { ok: true; item: string; healed: boolean; cured: string[] }
  | { ok: false; reason: string };
```

It says no when the item isn't a potion, the target has left, or the same timed potion is still at work on them.

## `administer`

```ts
administer(from: SpellBoxPlayer, target: SpellBoxPlayer, item: string): Promise<PotionResult>
```

Takes one bottle from `from`'s satchel and gives the effect to `target`. When the potion can't work (still at work, target gone) the bottle goes back. It doesn't ask the target and doesn't check how far apart they are: that's your call. The 3rd eye's **Offer a potion** asks first and then calls this.

## `drink`

```ts
drink(player: SpellBoxPlayer, item: string): Promise<boolean>
```

What using the potion from the satchel does: the moment it takes to drink, then the effect. True when it was drunk. It doesn't take the bottle, because the item's own `consume` does that. [`sb-shops`](/modules/sb-shops) calls this for the potions it sells.

## `active` and `clear`

```ts
active(player: SpellBoxPlayer): { item: string; endsAt: number }[]
clear(player: SpellBoxPlayer, item?: string): number
```

The timed potions at work on someone, and ending one (or all of them) early. `clear` undoes what they did and says how many it ended. A character who leaves has theirs cleared by itself.

## Skill

```ts
skill(player: SpellBoxPlayer, craft: 'potions' | 'herbology'): PotionSkill
addSkill(player: SpellBoxPlayer, craft: 'potions' | 'herbology', points: number): PotionSkill
```

```ts
interface PotionSkill {
  points: number;
  rank: number;         // 0 Novice, 1 Apprentice, 2 Journeyman, 3 Adept, 4 Master
  title: string;        // in the player's language
  next: number | null;  // points where the next rank starts
}
```

The points live in the character's metadata under `potions:skill`.

## Adding your own

```ts
definePotion(item: string, potion: { effects: PotionEffect[]; seconds?: number }): boolean
defineRecipe(id: string, recipe: { makes: string; count: number; inputs: Record<string, number>; seconds: number; level: number }): boolean
definePlant(id: string, plant: { label: string; seed: string; gives: string; yield: number; minutes: number; size: 'small' | 'medium' | 'large'; level: number }): boolean
```

Define the items first with `sb.items.define`. Each one answers false when an item it names doesn't exist. A recipe or plant id can only be taken once, so an owner's own entry in `potions.json` always wins over yours.

```ts
sb.items.define('unicorn_hair', { label: 'Unicorn Hair', weight: 10, stack: true, usable: false, consume: false });
sb.items.define('draught_of_purity', { label: 'Draught of Purity', weight: 200, stack: true, usable: true, consume: true });

const potions = getPotions();
potions?.definePotion('draught_of_purity', { effects: [{ type: 'heal', percent: 100 }, { type: 'cure', tags: ['curse', 'poison'] }] });
potions?.defineRecipe('draught_of_purity', { makes: 'draught_of_purity', count: 1, inputs: { unicorn_hair: 1, dittany_leaves: 2 }, seconds: 120, level: 3 });
```

From then on it's in every cauldron. An item marked `usable` can be drunk from the satchel. One that isn't can still be given with `apply` and `administer`.

What you define lasts until sb-potions restarts, and it may well start after you. `onPotions` takes care of both: it runs your function now if sb-potions is up, and again every time it starts.

```ts
import { onPotions, waitForSpellBox } from '@spellbox/sdk';

const sb = await waitForSpellBox();
onPotions(sb, (potions) => {
  potions.definePotion('draught_of_purity', { effects: [{ type: 'heal', percent: 100 }] });
  potions.defineRecipe('draught_of_purity', { makes: 'draught_of_purity', count: 1, inputs: { unicorn_hair: 1 }, seconds: 120, level: 3 });
});
```

## `registerEffect`

```ts
registerEffect(type: string, handler: (ctx: PotionEffectContext) => void | boolean | (() => void)): void

interface PotionEffectContext {
  player: SpellBoxPlayer;       // who it is taking hold on
  item: string;
  effect: PotionEffect;         // the entry from the potion, with your own options on it
  by: SpellBoxPlayer | null;    // who gave it, or null
}
```

A new kind of effect. Return `false` when it did nothing (full health, say). Return a function and it's called when the effect ends: when its `seconds` run out, when somebody clears it, or when the character leaves.

```ts
potions?.registerEffect('glow', ({ player, effect }) => {
  startGlow(player.source, String(effect.colour));
  return () => stopGlow(player.source);
});
// in potions.json or definePotion: { "type": "glow", "colour": "green", "seconds": 30 }
```

The built-in kinds are on the [module page](/modules/sb-potions#config).

## Events

| Event | Arguments | When |
| --- | --- | --- |
| `potions:ready` | none | sb-potions has started (or restarted). `onPotions` listens for you. |
| `potions:brewed` | `player, recipe, item, count` | A batch was bottled. |
| `potions:harvested` | `player, plant, item, count` | A plant was picked. |
| `potions:drunk` | `player, item, by` | A potion took hold on `player`. `by` is who gave it, or `null`. |
| `potions:cured` | `player, tags, item, by` | Straight after `potions:drunk`, when the potion treats something. |

# Items

Items are the things in a character's satchel. `sb-core` owns the list and the slots; [`sb-inventory`](/modules/sb-inventory) is the screen players see.

## What an item is

Every item has a definition:

| Field | Means |
| --- | --- |
| `label` | The name players see: `"Chocolate Frog"`. |
| `weight` | In grams. |
| `stack` | Whether several fit in one slot. |
| `usable` | Whether it can be used at all. |
| `consume` | Whether one is used up after a successful use. |
| `description` | Optional. Shown in the satchel. |
| `image` | Optional. Shown in the satchel in place of the wax-seal medallion. |

## Where items come from

Two places, and the order matters.

**1. `items.json`.** The server owner's list, in `sb-core/config/items.json`:

```json
{
  "chocolate_frog": {
    "label": "Chocolate Frog", "weight": 50, "stack": true,
    "usable": true, "consume": true,
    "description": "Comes with a collectable card."
  }
}
```

**2. Resources.** Your resource can add its own, so nobody has to edit a file to install it:

```ts
sb.items.define('sugar_quill', {
  label: 'Sugar Quill', weight: 10, stack: true, usable: true, consume: true,
  description: 'Looks like a quill. Tastes much better.',
});
```

If an owner already has an item with that name in `items.json`, **theirs wins** and `define` returns `false`. That's on purpose. Owners get the final say over their own server, and it means they can rename or rebalance your item without touching your code.

## Giving and taking

```ts
player.items.add('butterbeer', 2);       // false if it won't fit
player.items.remove('butterbeer', 1);    // false if they haven't got one
player.items.count('butterbeer');        // 1
player.items.list();                     // every slot: [{ slot, name, count, metadata }]
```

`add` can take metadata too, for when two of the same item aren't really the same:

```ts
player.items.add('wand_holly', 1, { core: 'phoenix feather', length: '11"' });
```

Always check what `add` returns before you take someone's money. If their pockets are full, give the coins back:

```ts
if (!player.items.add('sugar_quill', 1)) {
  player.money.add('purse', price, 'Honeydukes refund: pockets full');
  return player.notify('Your pockets are full.', 'error');
}
```

## Making an item do something

Register what happens when it's used:

```ts
sb.items.useable('sugar_quill', (player, slot) => {
  player.notify('Sweet. Nobody noticed you chewing it in class.');
});
```

Return `false` and the use is cancelled, so the item isn't used up:

```ts
sb.items.useable('wiggenweld_potion', (player) => {
  if (isAtFullHealth(player)) {
    player.notify("You're feeling fine already.");
    return false;
  }
  heal(player);
});
```

When an item with `consume: true` is used and your handler doesn't cancel it, one is removed for you. `player:itemUsed` fires afterwards for anyone else who wants to know.

You can also use an item on a player's behalf, as if they'd done it themselves:

```ts
await sb.items.use(player, 4);   // slot 4
```

## Looking things up

```ts
sb.items.get('butterbeer');   // the definition, or undefined
sb.items.all();               // everything, from items.json and from resources
```

## What ships by default

Chocolate Frogs, Pumpkin Juice, Butterbeer, Wiggenweld Potion, *The Standard Book of Spells*, quills, parchment, a Hogsmeade permission slip and an Apparition licence. They're a starting point. Delete them, rename them, add two hundred more.

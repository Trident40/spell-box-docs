# Walkthrough: Ollivanders

`examples/ollivanders` in the Spell-Box repo is a tiny wand shop. It's about a hundred lines and it shows most of what a resource needs. Copy it, rename it, make it yours.

::: tip Copying it out of the repo
Inside the repo its `package.json` points at the SDK with `"@spellbox/sdk": "workspace:*"`. Once you copy the folder somewhere else, copy `packages/sdk` in beside it as `spellbox-sdk`, change that line to `"@spellbox/sdk": "file:./spellbox-sdk"`, then `npm install` and `npm run build`. Its `tsconfig.json` (and the SDK's) extend the repo's base config, so swap them for the one in [Your first resource](/build/your-first-resource#_1-set-up) and delete `spellbox-sdk/tsconfig.json`.
:::

Here's the whole thing, a piece at a time.

## The stock

```ts
import { coins, formatCoins, waitForSpellBox, type SpellBoxPlayer, type SpellBoxServerApi } from '@spellbox/sdk';

interface Wand { id: string; wood: string; core: string; length: string; flex: string; price: number }

const WANDS: Wand[] = [
  { id: 'wand_holly', wood: 'Holly', core: 'phoenix feather', length: '11"', flex: 'unyielding', price: coins(7) },
  { id: 'wand_yew', wood: 'Yew', core: 'dragon heartstring', length: '13½"', flex: 'rigid', price: coins(8, 5) },
  { id: 'wand_willow', wood: 'Willow', core: 'unicorn hair', length: '10¼"', flex: 'swishy', price: coins(6, 12) },
  { id: 'wand_vine', wood: 'Vine', core: 'dragon heartstring', length: '10¾"', flex: 'supple', price: coins(7, 3, 20) },
];
```

Prices are built with `coins(galleons, sickles, knuts)`, so they're whole Knuts from the very start.

## Waiting for the core

```ts
waitForSpellBox().then(open).catch((e: Error) => console.error(`[ollivanders] ${e.message}`));
```

`sb-core` connects to the database before it's ready, so wait for it. The `catch` is worth having: if the core never starts, you get a clear line in the console.

## 1. Our own items

```ts
function open(sb: SpellBoxServerApi) {
  for (const w of WANDS) {
    sb.items.define(w.id, {
      label: `${w.wood} wand`, weight: 30, stack: false, usable: false, consume: false,
      description: `${w.length}, ${w.core} core, ${w.flex}.`,
    });
  }
```

No editing `items.json`. If the server owner already has an item with one of these names, theirs wins, which is exactly what you want.

## 2. A command

```ts
  sb.commands.register('ollivanders', { help: 'Visit Ollivanders and find your wand' }, async (player) => {
    if (!player) return;
    await visit(player);
  });
```

## 3. An event

```ts
  sb.on('player:graduated', (player) => {
    player.money.add('gringotts', coins(10), 'Ollivanders graduation voucher');
    player.notify('An owl from Ollivanders: "Congratulations! 10 Galleons are waiting in your Gringotts vault."', 'info');
  });
```

`player:graduated` comes from `sb-school`. Ollivanders doesn't import the school or even check it exists. It just listens, and if the server has no school, the event never fires.

## 4. A callback

```ts
  sb.callbacks.register('ollivanders:stock', () =>
    WANDS.map((w) => ({ id: w.id, name: `${w.wood}, ${w.core}`, price: w.price, priceText: formatCoins(w.price) })),
  );
}
```

This is for when you build a client-side screen. It could ask for the stock with `getSpellBoxClient().callbacks.trigger('ollivanders:stock')`.

## The visit

Now the fun part.

```ts
async function visit(player: SpellBoxPlayer) {
  const owned = player.metadata.get<string>('ollivanders:wand');
  if (owned) {
    player.notify('Mr Ollivander peers at you. "I never forget a wand. You already have yours."');
    return;
  }
```

One wand per witch or wizard. Metadata is how the shop remembers.

### 5. A menu

```ts
  const pick = await player.ui.menu('Ollivanders', [
    ...WANDS.map((w) => ({
      label: `${w.wood}, ${w.core}`,
      description: `${w.length}, ${w.flex} · ${formatCoins(w.price)}`,
      value: w.id,
    })),
    { label: 'Leave the shop', value: 'leave' },
  ], 'Makers of fine wands since long before you were born');

  const wand = WANDS.find((w) => w.id === pick);
  if (!wand) return;
```

The menu resolves with the `value` they picked, or `null` if they walked out. Looking the wand up again with `find` covers both "leave" and "closed it" in one line.

### 6. Can they afford it?

```ts
  if (player.money.get('purse') < wand.price) {
    player.notify(`That wand is ${formatCoins(wand.price)}. Your purse is a little light.`, 'error');
    return;
  }
```

This check is only so we can say something nice *before* the progress bar. The real protection is `remove` further down, which refuses on its own.

### 7. A progress bar

```ts
  const done = await player.ui.progress('Mr Ollivander is measuring you', 4000);
  if (!done) return;
```

`false` means they cancelled or left.

### Taking the money, giving the wand

```ts
  if (!player.money.remove('purse', wand.price, `Ollivanders: ${wand.wood} wand`)) return;
  if (!player.items.add(wand.id, 1)) {
    player.money.add('purse', wand.price, 'Ollivanders refund: pockets full');
    player.notify('Your pockets are full. Mr Ollivander hands your money back.', 'error');
    return;
  }
```

This is the pattern to copy for anything you sell:

1. Take the money. If that fails, stop.
2. Give the item. If *that* fails, give the money back.

Four seconds passed during the progress bar, and they might have spent their Galleons elsewhere in that time. That's why the check that counts is the one at the moment of payment.

### 8. Remembering

```ts
  player.metadata.set('ollivanders:wand', wand.id);
  player.notify(`The ${wand.wood.toLowerCase()} wand chooses you. Curious... very curious.`, 'success');
}
```

## Ideas for making it yours

- Let the wand choose the wizard: pick one based on their house or their best subject.
- Put the wand's details in item metadata so every wand is one of a kind.
- Make it need a `wandmaker` on duty, and pay them a cut with `sb.money.addOffline`.
- Add a proper shop screen with [a web view](/build/client-and-ui).

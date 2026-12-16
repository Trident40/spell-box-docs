# House rules

A few habits that keep servers safe and resources pleasant to live with. None of them are enforced. All of them will save you from a bad day.

## Never trust the client

Prices, amounts, who gets what: work it out on the server. A client can send any callback, with any input, as often as the rate limit allows.

```ts
// No: the client tells you the price
sb.callbacks.register('shop:buy', (player, { item, price }) => { /* ... */ });

// Yes: the client says what it wants, the server knows what it costs
sb.callbacks.register('shop:buy', (player, item) => {
  const entry = STOCK.find((s) => s.id === item);
  if (!entry) return { ok: false };
  // ...
}, { validate: (i) => { if (typeof i !== 'string') throw new Error('bad item'); return i; } });
```

Give every callback a `validate`. It costs one line.

## Key everything on the right id

| For | Use | Never |
| --- | --- | --- |
| A character | `citizenId` | `source`, a session number |
| A person | The Spell-Box id (`player.data.accountId`) | Steam or Discord ids from the client |
| Someone online right now | `source` | Storing it anywhere |

`source` and session numbers change every time someone joins.

## Always give money a reason

```ts
player.money.add('purse', coins(5), 'Daily Prophet: delivery round');
```

The reason goes in the money log. Make it something a server owner can read at a glance: where it came from, and what for.

## Take first, then give

When you sell something, take the money before handing over the goods, and refund if the handover fails. When you move an item between players, take it from one before giving it to the other.

```ts
if (!player.money.remove('purse', price, reason)) return;
if (!player.items.add(item, 1)) player.money.add('purse', price, `${reason} (refund)`);
```

Do it in that order and a crash or a full satchel can lose a sale, but it can never create free stuff.

## Check again after you `await`

While you were waiting on a menu or a progress bar, the world moved on. They may have spent the money, dropped the item, or logged out. Check at the moment you act, not before you asked.

## Handle "no answer"

`player.ui.menu` and `input` resolve to `null`, and `progress` to `false`, when the player closes them, disconnects, or the server has no UI module. Every one of those is normal. Write the `if (!answer) return;`.

## Prefix your names

Metadata keys, callback names, event names, item names, table names, permissions:

```
honeydukes:quills      honeydukes:buy      honeydukes:sold
honeydukes_stock       honeydukes.manage
```

Two resources with a metadata key called `level` will ruin each other's day.

## Check optional modules are there

```ts
getSchool()?.awardPoints(player, 5, 'tidy handwriting');
```

`getSchool()`, `getSpells()`, `getJobs()`, `getGringotts()` and `getSpellBoxUi()` are `undefined` on a server that doesn't run that module. If you can't live without one, put it in `resourceDependencies`.

## Let owners have the last word

- If they've defined an item with your name in `items.json`, theirs wins. Don't fight it.
- Put your numbers in [a config file](/build/config).
- Don't overwrite their config, ever.
- Invent permissions with your prefix and let them decide which roles get them.

## Leave input to the focus manager

Make web views with `createManagedView`. Don't call `Web.focusView` or `Game.lockControls`. [Here's why](/core/focus-manager).

## Lore matters

It's Galleons, not dollars. A Gringotts vault, not a bank account. An owl, not a text message. A satchel, a purse, a permission slip.

Players notice, and it's most of what makes a server feel like the wizarding world. Use `formatCoins` any time you show money and you're halfway there.

## Don't hold the server up

- `await` your database calls; never block.
- Don't do heavy work in `player:moneyChanged` or other events that fire constantly.
- Use `sb.every` for timers so they stop cleanly.

## Share it

Built something good? Other server owners would love it. Give it a config file, a short readme with its commands and permissions, and put it out there. 🦉

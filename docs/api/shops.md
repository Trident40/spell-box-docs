# Shops

<div class="api-meta"><span class="tag server">Server</span><span class="tag">SpellBoxShopsApi</span></div>

The `shops` export of [`sb-shops`](/modules/sb-shops). Fill a shop's shelves from a crafting bench, pay a business for a job done, keep Auror kit off the shelves for everyone else, or give a house a discount at its favourite sweet shop.

```ts
import { getShops } from '@spellbox/sdk';

const shops = getShops();   // undefined when the server doesn't run sb-shops
```

Every amount is in Knuts. Use [`coins()`](/api/money) to write them: `coins(2)` is two Galleons, `coins(0, 7)` is seven Sickles.

## A quick example

```ts
import { coins, getShops } from '@spellbox/sdk';

const shops = getShops();

// Only Aurors can buy restraints.
shops?.canBuy((player, shop, item) =>
  item === 'restraints' && player.data.job.name !== 'auror' ? 'Ministry issue only.' : undefined);

// Hufflepuffs get 10% off at Honeydukes.
shops?.priceModifier((player, shop, _item, price) =>
  shop.id === 'honeydukes' && player.data.school.house === 'Hufflepuff' ? price * 0.9 : price);

// A cauldron that fills its shop's shelves.
shops?.addStock('pippins', 'edurus_potion', 3, coins(2));
```

## Reading shops

```ts
list(): ShopInfo[]
get(id: string): ShopInfo | undefined
```

Both hand back plain copies. Changing one does nothing; use the methods below.

```ts
interface ShopInfo {
  id: string;
  label: string;
  kind: 'ministry' | 'trade' | 'deed';
  type: 'general' | 'clothing' | 'food'; // what it's for: a clothier has a looking glass, a pub sorts food from drink
  catalogue: string | null;              // the price list it was filled from (Ministry) or orders from (trade, deed)
  job: string | null;                    // trade shops: the job that runs it
  deedPrice: number;                     // deed shops: what the deed costs
  spot: { area: string; x: number; y: number; z: number };
  reach: number;                         // cm
  fromConfig: boolean;                   // written in config/shops.json, so staff can't move it in game
  owner: { citizenId: string; name: string } | null;   // deed shops: the Proprietor, null while for sale
  staff: { citizenId: string; name: string; grade: number }[];
  closed: boolean;
  till: number;                          // always 0 in Ministry shops
  stock: { item: string; count: number | null; price: number }[];   // count null never runs out, price 0 isn't for sale
  buys: { item: string; price: number; wanted: number | null }[];   // the "we buy" list, wanted null takes any amount
}
```

`type` and `catalogue` are new in 0.2.37. Clothes on a shelf are ordinary items with a `gear` field, so `sb.items.get(line.item)?.gear` tells you what a line is and where it's worn.

## `rankOf`

```ts
rankOf(player: SpellBoxPlayer, id: string): number
```

Where the player stands in that shop: `-1` nobody, `0` Shop Assistant, `1` Shopkeeper, `2` Manager, `3` the Proprietor (or the job's boss, in a trade shop). The table of what each rank can do is on the [module page](/modules/sb-shops#who-can-do-what).

## `open`

```ts
open(player: SpellBoxPlayer, id: string, tab?: string): Promise<Result>
```

Opens the counter on their screen, wherever they are. `tab` is one of `shelves`, `sell`, `stock`, `till`, `staff`, `deed`. Opened this way it works from a distance, so it's how a phone-style app or a ledger book item would get to the back room. Buying still needs them at the counter.

## Changing the shelves

```ts
addStock(id: string, item: string, count: number, price?: number): boolean
removeStock(id: string, item: string, count: number): number
setPrice(id: string, item: string, price: number): boolean
```

- `addStock` puts things on the shelves, and sets the price too when you pass one (a price over `maxPrice` is ignored). A new line with no price waits in the back room until someone prices it. In a Ministry shop the shelves never run out, so a new line there needs a price and the count doesn't matter. False if the shop or item doesn't exist, or the shelves are full (`maxListings`).
- `removeStock` takes up to `count` off and says how many it took. They're gone, not handed to anyone. Ministry lines never run out, so it takes nothing from those.
- `setPrice` with `0` takes a line off sale. It stays in the back room.

## `addCatalogue`

```ts
addCatalogue(id: string, list: { label: string; items: Record<string, number | string>; template?: { label: string; kind: 'ministry'; type: string } }): number
```

Adds lines to one of the Ministry's price lists (the `catalogues` in `shops.json`), or starts a new list. It's how another resource gets its items onto shelves without anyone editing a file: [`sb-potions`](/modules/sb-potions#shops) adds its ingredients to the apothecary this way.

- Prices are Knuts, or text like `"2g 8s"`.
- A line the list already has is left alone, so an owner's price always wins. Items that don't exist are skipped.
- `template` also adds a ready-made shop to `/shopadmin create`.
- It answers with how many lines were new.

A Ministry shop that's already open only restocks what was on its list when it opened. `/shopadmin restock <shop> <list>` fills the new lines in.

## `payTill`

```ts
payTill(id: string, amount: number, reason: string): boolean
```

Pays into a shop's till, or with a negative amount takes from it. False if there isn't enough in it, or it's a Ministry shop (they have no till). It shows in the till's ledger with your `reason`.

## `canBuy`

```ts
canBuy(check: (player, shop: ShopInfo, item: string, count: number) => string | void | Promise<string | void>): void
```

Runs before every sale, once for each item in the basket. Return a reason and the whole sale stops with that message on the customer's screen. Return nothing to let it through.

## `priceModifier`

```ts
priceModifier(fn: (player, shop: ShopInfo, item: string, price: number) => number | Promise<number>): void
```

Changes what this customer pays for one of `item`. Modifiers run in the order they were added, each getting the last one's price. The result is rounded to whole Knuts and can't go below zero. The till gets what the customer actually paid, less the levy.

## Food, drink and your own items

sb-shops registers a use handler (`sb.items.useable`) for every item under `consumables.items` in [`shops.json`](/reference/config#shops-json): a progress bar, a share of health back through the game's own health call, a line on the screen. An owner can add any usable item of yours to that list in config, and you don't have to write a line of code.

If your resource wants to decide what a Butterbeer does instead, the owner sets that item to `false` (or `consumables.enabled` to `false`) and you call `sb.items.useable('butterbeer', ...)` yourself. Whoever registers last wins, so don't rely on start order. A sale of something to eat still raises `shop:purchased`, and eating it raises sb-core's `player:itemUsed`.

A stock order from a supplier shows in the till's ledger with the kind `supply`.

## Events

| Event | Arguments | When |
| --- | --- | --- |
| `shop:purchased` | `player, shopId, lines, total` | A customer paid at the counter. `lines` is `{ item, count, price }[]`, `total` what they paid. |
| `shop:sold` | `player, shopId, item, count, total` | A player sold something to a shop's "we buy" list. |
| `shop:deedChanged` | `shopId, owner, previous` | A deed shop changed hands: bought, handed on, sold back, or set by staff. Citizen ids, `null` for the Ministry. |

```ts
sb.on('shop:purchased', (player, shopId, lines, total) => {
  if (shopId === 'honeydukes' && total >= coins(1)) player.notify('Honeydukes thanks you for your custom!');
});
```

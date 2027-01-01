# Housing

<div class="api-meta"><span class="tag server">Server</span><span class="tag">SpellBoxHousingApi</span></div>

The `housing` export of [`sb-housing`](/modules/sb-housing). Find out who lives where, open a home's page from your own resource, lock a door for a story event, or make buying a house need a Ministry permit.

```ts
import { getHousing } from '@spellbox/sdk';

const housing = getHousing();   // undefined when the server doesn't run sb-housing
```

Every amount is in Knuts. Use [`coins()`](/api/money) to write them and `formatCoins()` to show them.

## A quick example

```ts
import { coins, formatCoins, getHousing, waitForSpellBox } from '@spellbox/sdk';

const sb = await waitForSpellBox();
const housing = getHousing();

// One house is kept for the Auror Office, and the goblins want to see savings before they lend.
housing?.canBuy((player, home, how) => {
  if (home.id === 'aurors_lodge' && player.data.job.name !== 'auror') return 'This one is kept for the Auror Office.';
  if (how === 'mortgage' && player.money.get('gringotts') < coins(50)) return 'The goblins want to see 50 Galleons in your vault before they lend.';
});

// Remind people who are behind on their payments when they wake up.
sb.on('player:loaded', (player) => {
  const behind = housing?.homesOf(player.citizenId).filter((home) => home.arrears > 0) ?? [];
  for (const home of behind) player.notify(`You owe ${formatCoins(home.arrears, 'short')} on ${home.plate ?? home.label}.`, 'warning');
});

// Keep an eye on repossessions.
sb.on('housing:vacated', (homeId, citizenId, reason) => {
  if (reason === 'repossessed') console.log(`${citizenId} lost ${homeId} to the goblins`);
});
```

## Reading homes

```ts
list(): HomeInfo[]
get(id: string): HomeInfo | undefined
homesOf(citizenId: string): HomeInfo[]
```

`list` is every home, lived in or not. `homesOf` is the homes a character lives in (owned, mortgaged or rented), whether they're in play or not. Homes they only hold a key to aren't included.

All three hand back plain copies. Changing one does nothing; use the methods below.

```ts
type HomeTenure = 'owned' | 'mortgage' | 'rent';

interface HomeInfo {
  id: string;
  label: string;
  plate: string | null;                  // what its resident calls it, if they've put a name on the door
  spot: { area: string; x: number; y: number; z: number };   // the front door
  reach: number;                         // cm
  price: number;                         // 0: not for sale
  rent: number;                          // one payment of rent. 0: not to let
  door: string | null;                   // the game's own door it locks, if it has one
  hasInside: boolean;                    // whether "Go inside" takes you somewhere
  fromConfig: boolean;                   // written in config/housing.json, so staff can't move it in game
  tenure: HomeTenure | null;             // null while nobody lives there
  resident: { citizenId: string; name: string } | null;
  keys: { citizenId: string; name: string }[];
  locked: boolean;
  nextDue: string | null;                // when the next rent or instalment is due (ISO)
  missed: number;                        // payments missed since the arrears were last paid
  arrears: number;                       // owed from missed payments
  owed: number;                          // mortgage: still owed to Gringotts
}
```

`price` and `rent` are what the notice on the door says today. A resident keeps the terms they moved in on, so these can differ from what they're paying.

## `hasKey`

```ts
hasKey(citizenId: string, id: string): boolean
```

True when this character lives there or holds one of its keys. False for a home that doesn't exist.

## `inside`

```ts
inside(player: SpellBoxPlayer): string | null
```

The id of the home a player walked into with "Go inside", or `null`. Homes that only have a real door don't count: the game doesn't say who's behind one.

## `open`

```ts
open(player: SpellBoxPlayer, id: string): Promise<Result>
```

Opens the home's page on their screen, wherever they are. It's what `/myhome` does. From a distance they can see to payments and keys. Locking, walking in and the chest still need them at the home.

It opens for anyone you pass, so check `hasKey` first if the page is only meant for people who live there.

## `setLocked`

```ts
setLocked(id: string, locked: boolean): boolean
```

Locks or unlocks the front door, for a warrant or a story event. If the home has a real door, that door is locked or unlocked with it. False when there's no such home or nobody lives there. It fires `housing:locked` with `by` as `null` and `how` as `'system'`.

## `evict`

```ts
evict(id: string): Promise<boolean>
```

Puts the resident out and the home back on the market, the same as `/homeadmin evict`. Keys stop working, anyone indoors is shown out, and the resident gets a letter saying it was by order of the Ministry. They can still collect what was in the chest for `chest.keepDays`. Nothing is paid back. False when there's no such home or nobody lives there.

## `canBuy`

```ts
type HomeBuyCheck = (player: SpellBoxPlayer, home: HomeInfo, how: 'outright' | 'mortgage' | 'rent') => string | void | Promise<string | void>;

canBuy(check: HomeBuyCheck): void
```

Runs before anyone buys, mortgages or rents a home, after sb-housing's own rules (left Hogwarts, `maxHomes`, enough coin) have passed. Return a reason and the deal stops with that message on their screen. Return nothing to let it through.

Checks run in the order they were added and can be async. While one is thinking, nobody else can take that home. If a check throws, the deal is refused.

It doesn't run when an owner hands the deed on to another character, or when staff use `/homeadmin setowner`.

## Events

| Event | Arguments | When |
| --- | --- | --- |
| `housing:movedIn` | `homeId, citizenId, tenure` | A character bought, mortgaged or rented a home, or was handed its deed. `tenure` is `'owned'`, `'mortgage'` or `'rent'`. |
| `housing:paidOff` | `homeId, citizenId` | The last of a mortgage was paid. The home's `tenure` is `'owned'` from here. |
| `housing:vacated` | `homeId, citizenId, reason` | A resident left. `reason` is `'sold'` (sold back to the Ministry), `'transferred'` (the deed was handed to another character), `'ended'` (a tenant gave it up), `'evicted'` (unpaid rent), `'repossessed'` (unpaid mortgage) or `'staff'`. |
| `housing:payment` | `homeId, citizenId, amount, ok` | A rent or mortgage payment came due. `ok` false is a missed one. |
| `housing:keyChanged` | `homeId, citizenId, given` | A key was handed out (`given` true), taken back or handed in. |
| `housing:locked` | `homeId, locked, by, how` | The front door was locked or unlocked. `by` is the player, or `null` for a resource. `how` is `'key'`, `'forced'` (Alohomora or the Ministry) or `'system'`. |
| `housing:entered` | `player, homeId` | Someone walked in through "Go inside". |
| `housing:left` | `player, homeId` | Someone stepped back outside, or was shown out because the home changed hands. |

When a deed is handed on, `housing:vacated` fires for the seller (with `'transferred'`) and then `housing:movedIn` for the buyer. When the last of a mortgage is paid, by an instalment or all at once, `housing:paidOff` fires and the home is `owned` from there.

```ts
sb.on('housing:payment', (homeId, citizenId, amount, ok) => {
  if (!ok) console.log(`${citizenId} missed ${formatCoins(amount, 'short')} on ${homeId}`);
});
```

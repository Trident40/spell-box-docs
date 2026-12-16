# Money helpers

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Galleons, Sickles and Knuts. Everything in Spell-Box is stored as whole Knuts, and these helpers mean you never do the sums yourself. They work on the server, on the client and in web pages.

```ts
import { coins, formatCoins, parseCoins, splitCoins } from '@spellbox/sdk';
```

## `coins`

```ts
function coins(galleons?: number, sickles?: number, knuts?: number): number
```

Builds an amount in Knuts.

```ts
coins(5)          // 2465  (5 Galleons)
coins(0, 3)       // 87    (3 Sickles)
coins(2, 8, 14)   // 1232  (2 Galleons, 8 Sickles, 14 Knuts)
coins(0.5)        // 247   (half a Galleon, rounded to a whole Knut)
```

## `formatCoins`

```ts
function formatCoins(total: number, style?: 'long' | 'short'): string
```

Money a person can read. Coins you have none of are left out.

```ts
formatCoins(2500)            // "5 Galleons, 1 Sickle, 6 Knuts"
formatCoins(2500, 'short')   // "5G 1S 6K"
formatCoins(493)             // "1 Galleon"
formatCoins(0)               // "0 Knuts"
```

Use it any time you show money to a player.

## `parseCoins`

```ts
function parseCoins(input: string | number): number | null
```

Reads money people type. Returns Knuts, or `null` when it doesn't make sense.

```ts
parseCoins('5g 3s 2k')              // 2554
parseCoins('5g')                    // 2465
parseCoins('12s')                   // 348
parseCoins('5 galleons 2 sickles')  // 2523
parseCoins('25')                    // 12325  (a bare number is Galleons)
parseCoins(25)                      // 12325
parseCoins('a lot')                 // null
```

Always check for `null`, and for negatives if that matters to you:

```ts
const amount = parseCoins(args.join(' '));
if (amount === null || amount <= 0) return player.notify('Amounts look like 5g, 12s or 5g 3s 2k.', 'error');
```

## `splitCoins`

```ts
function splitCoins(total: number): { galleons: number; sickles: number; knuts: number }
```

Splits Knuts back into coins, for when you're drawing them yourself.

```ts
splitCoins(2500)   // { galleons: 5, sickles: 1, knuts: 6 }
```

## The constants

```ts
KNUTS_PER_SICKLE     // 29
SICKLES_PER_GALLEON  // 17
KNUTS_PER_GALLEON    // 493
```

## Exam grades

Not money, but they live in the same toolbox:

```ts
import { GRADE_ORDER, PASSING_GRADES } from '@spellbox/sdk';

GRADE_ORDER      // ['O', 'E', 'A', 'P', 'D', 'T'], best to worst
PASSING_GRADES   // ['O', 'E', 'A']
```

# Money

It's Galleons, Sickles and Knuts here. No dollars, no decimals.

## The coins

| Coin | Worth |
| --- | --- |
| 1 Galleon | 17 Sickles (493 Knuts) |
| 1 Sickle | 29 Knuts |
| 1 Knut | the smallest coin there is |

Under the hood, **every amount is a whole number of Knuts**. That's the trick that means nothing ever rounds: there's no such thing as half a Knut, so 5 Galleons split three ways can't quietly lose a coin.

You never do that maths yourself. The SDK has helpers:

```ts
import { coins, formatCoins, parseCoins, splitCoins } from '@spellbox/sdk';

const price = coins(2, 8);        // 2 Galleons, 8 Sickles -> 1218 Knuts
formatCoins(price);               // "2 Galleons, 8 Sickles"
formatCoins(price, 'short');      // "2G 8S"
parseCoins('5g 3s');              // 2552
splitCoins(2500);                 // { galleons: 5, sickles: 1, knuts: 6 }
```

All of them are covered on the [money helpers page](/api/money).

## Purse and vault

Every character has two accounts:

- **`purse`** is the coin they carry on them.
- **`gringotts`** is their vault at the bank.

```ts
player.money.get('purse');                                   // balance in Knuts
player.money.add('gringotts', coins(50), 'Ministry bonus');  // true
player.money.remove('purse', coins(0, 3), 'Honeydukes: sweets'); // false if they can't afford it
player.money.set('purse', coins(20), 'staff reset');
```

`remove` never lets a balance go below zero. It returns `false` and takes nothing, so the usual pattern is just:

```ts
if (!player.money.remove('purse', price, 'Honeydukes: sugar quill')) {
  return player.notify(`That's ${formatCoins(price)}. Your purse is a little light.`, 'error');
}
player.items.add('sugar_quill', 1);
```

### Students don't have a vault yet

A character's Gringotts vault opens when they leave Hogwarts. Until then, anything you pay into `gringotts` for a student lands in their purse instead. You don't have to check the stage yourself, it just happens.

### More accounts

`purse` and `gringotts` are the defaults. Add your own in `core.json` and they work everywhere straight away:

```json
"economy": { "accounts": ["purse", "gringotts", "house_cup_winnings"] }
```

## Always say why

The last argument to every money call is a reason, and it isn't optional.

Every coin that moves is written to the money log (the `sb_money_log` table): who, which account, how much, the balance afterwards, when, and your reason. When a server owner is chasing down a dupe at two in the morning, that reason is the difference between finding it in a minute and not finding it at all.

Write reasons a person can read later: `'Honeydukes: sugar quill'`, not `'purchase'`.

```ts
const recent = await sb.money.history(player.citizenId, 10);
// [{ account: 'purse', delta: -87, balance: 9773, reason: 'Honeydukes: sugar quill', at: '...' }, ...]
```

## Paying someone who's offline

Rent, a shop sale while the owner's asleep, an owl-post delivery. `addOffline` works whether the character is in play or not:

```ts
await sb.money.addOffline(citizenId, 'gringotts', coins(5), 'rent: flat above the Leaky Cauldron');
```

A negative amount takes money instead. It returns `false` if it can't be done (no such character, no such account, or not enough in there).

If that character is in the middle of being saved (they've just logged out), `addOffline` waits for the save to finish before it writes, so the payment can't be lost under it. That's usually a few milliseconds.

For a proper vault-to-vault transfer with the goblins' fee and a note on both statements, use [`sb-gringotts`](/modules/sb-gringotts) instead.

## Reacting to money

```ts
sb.on('player:moneyChanged', (player, account, balance, delta, reason) => {
  if (account === 'gringotts' && balance > coins(10_000)) {
    // somebody's doing well for themselves
  }
});
```

## Money in config files

Anywhere a config file wants an amount, you can write it two ways:

| You write | It means |
| --- | --- |
| `25` | 25 Galleons |
| `"25g"` | 25 Galleons |
| `"5s"` | 5 Sickles |
| `"2g 8s 14k"` | 2 Galleons, 8 Sickles, 14 Knuts |

Staff commands read amounts the same way: `/givemoney 3 purse 5g 3s`.

## Where the money comes from out of the box

| Source | Who | Default |
| --- | --- | --- |
| Starting money | New characters | 20 Galleons in the purse |
| Pocket money | Students | 5 Sickles every 15 minutes |
| Wages | Graduates with a paying job | Per job grade, into the vault every 15 minutes |

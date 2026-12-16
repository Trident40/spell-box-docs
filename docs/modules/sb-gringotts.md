# sb-gringotts

<div class="api-meta"><span class="tag server">Server</span></div>

The bank. Once you've left Hogwarts you have a vault, and this is how you use it.

Type `/gringotts` for the counter (a menu: deposit, withdraw, send money, statement), or use the commands directly.

Money you send lands in the other person's vault straight away, even if they're offline, and they get an owl about it if they're around. The goblins take a small cut on transfers, because of course they do.

## How transfers work

You send to a **citizen id**, the permanent id of a character. People find theirs with `/me`.

```
/transfer AB12CD34 25g
```

- The fee is taken from the sender, on top of the amount.
- Both sides get a line on their statement.
- If the other character doesn't exist, or is still a student with no vault, nothing leaves yours.

## Config

`config/gringotts.json`:

| Setting | Default | What it does |
| --- | --- | --- |
| `transferFee` | `0.01` | The goblins' cut on transfers. `0.01` is 1%, and it's always at least one Knut. `0` for free transfers. |
| `maxTransfer` | `0` | Most that can be sent at once, like `"5000g"`. `0` means no limit. |

## Commands

Graduates only. Students don't have a vault yet.

| Command | Does |
| --- | --- |
| `/gringotts` | The counter menu. |
| `/deposit <amount>` | Purse to vault, like `/deposit 5g 3s`. |
| `/withdraw <amount>` | Vault to purse. |
| `/transfer <citizen id> <amount>` | Send money to someone's vault. |
| `/statement` | Your last few vault transactions. |

## For developers

```ts
import { coins, getGringotts } from '@spellbox/sdk';

const bank = getGringotts();

bank?.deposit(player, coins(5));
bank?.withdraw(player, coins(2, 8));
await bank?.transfer(player, 'AB12CD34', coins(25), 'rent for the flat above the Leaky Cauldron');
bank?.fee(coins(100));   // what the goblins would take on 100 Galleons
```

Each one returns `{ ok: true, message }` or `{ ok: false, reason }`, both ready to show the player.

To pay someone who might be offline *without* it being a vault-to-vault transfer (wages, a shop sale, a fine), use the core's [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline) instead. More on the [Gringotts API page](/api/gringotts).

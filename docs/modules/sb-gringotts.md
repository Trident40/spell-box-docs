# sb-gringotts

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

The bank. Once you've left Hogwarts you have a vault, and this is how you use it.

Type `/gringotts` for the counter, or use the commands directly.

Money you send lands in the other person's vault straight away, even if they're offline, and they get an owl about it if they're around. The goblins take a small cut on transfers, because of course they do.

It needs [sb-ui](/modules/sb-ui) running (the counter is a page with the Spell-Box look), so start it after sb-ui.

## The counter

`/gringotts` opens a proper page now, with your vault and purse side by side. They stay live while it's open: wages landing, a shop sale, a friend's transfer all show up as they happen. Three tabs:

- **Counter**: deposit or withdraw, with quick amounts (1G, 10G, 50G, 100G, All) and a line under the box that reads back what you typed ("5 Galleons, 3 Sickles") before you commit.
- **Transfer**: their vault number (citizen id), the amount and an optional note. You get a sealed transfer slip to check first (who it reaches, the goblins' fee, what's left in your vault) and nothing moves until you seal it. People you've paid lately are one click away.
- **Statement**: your latest vault lines with dates and the balance after each.

`/gringotts send` (or `transfer`) and `/gringotts statement` open it straight on that tab.

## How transfers work

You send to a **citizen id**, the permanent id of a character. People find theirs with `/me`.

```
/transfer AB12CD34 25g
```

- The fee is taken from the sender, on top of the amount.
- Both sides get a line on their statement.
- If the other character doesn't exist, or is still a student with no vault, nothing leaves yours.
- A transfer happens in full or not at all. If the other vault can't take it, the whole sum comes back, fee included.
- Sending the same transfer twice by accident (a double click) is refused while the first is still being counted.
- Add a note after the amount and it goes on both statements: `/transfer AB12CD34 10g rent for May`.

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
| `/gringotts [send\|statement]` | The counter, optionally open on a tab. |
| `/deposit <amount>` | Purse to vault, like `/deposit 5g 3s`. |
| `/withdraw <amount>` | Vault to purse. |
| `/transfer <citizen id> <amount> [note]` | Send money to someone's vault, with an optional note. |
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

Each one returns `{ ok: true, message }` or `{ ok: false, reason }`, both ready to show the player. Amounts are whole Knuts; anything else is refused.

The export also has `quote(player, to, amount)` (who it would reach and what it would cost, without moving anything), `statement(player, limit)` (vault lines, newest first) and `open(player, tab)` (puts the counter on their screen). See the [API page](/api/gringotts#quote).

To pay someone who might be offline *without* it being a vault-to-vault transfer (wages, a shop sale, a fine), use the core's [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline) instead. More on the [Gringotts API page](/api/gringotts).

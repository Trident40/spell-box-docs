# sb-gringotts

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

The bank. Once you've left Hogwarts you have a vault, and this is how you use it.

Type `/gringotts` for the counter, or use the commands directly.

Money you send lands in the other person's vault straight away, even if they're offline, and they get an owl about it if they're around. The goblins take a small cut on transfers, because of course they do.

It needs [sb-ui](/modules/sb-ui) running (the counter is a page with the Spell-Box look), so start it after sb-ui.

## The counter

`/gringotts` opens a proper page now, with your vault and purse side by side. They stay live while it's open: wages landing, a shop sale, a friend's transfer all show up as they happen. Three tabs:

- **Counter**: deposit or withdraw, with quick amounts (1G, 10G, 50G, 100G, All) and a line under the box that reads back what you typed ("5 Galleons, 3 Sickles") before you commit. A large sum (500 Galleons or more by default) takes a second click: the button spells the amount out and waits a few seconds.
- **Transfer**: who to pay, the amount (with quick amounts) and an optional note. Click the box and it lists the people standing next to you and the people you've paid lately; type a few letters of a name to narrow it down, or type a full vault number (citizen id) for anyone else. You get a sealed transfer slip to check first (who it reaches, the goblins' fee, what's left in your vault, and a warning on a large sum) and nothing moves until you seal it.
- **Statement**: your latest vault lines with dates and the balance after each. Wages and Ministry fines are tagged, a search box finds a name, a note or an amount, and the filters (Wages, Fines, Transfers, Counter) show one kind at a time with what came in and went out underneath.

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

## Tellers in the world

Put the tellers' positions in `counters` and each one becomes a spot for the [3rd eye](/modules/sb-3rdeye): hold Alt, look at the desk, and pick **Speak to a teller** or **Ask for your statement**. Students see the option greyed out with "Vaults open when you leave Hogwarts".

To add one, stand where the teller is and type `/gringotts here` (permission `admin.gringotts`). It prints a line like `{"x":35120,"y":-48210,"z":1040,"radius":250,"areaId":"Overland"}` to paste into `counters` in `config/gringotts.json`, then restart sb-gringotts.

With `requireCounter` on, the bank only works within a few steps of a teller: the page and the chat commands alike. Leave it off and `/gringotts` works anywhere, with the tellers as a nicer way in.

## Keeping coin safe

- Every move is all or nothing. A deposit or withdrawal that can't finish is put back; a transfer that can't land comes back in full, fee included, even if the sender has logged out by then.
- One transfer per character at a time, and a short pause between two (`transferCooldownSeconds`), so a double click or a script can't send twice.
- A vault can't go below nothing, whatever races with whatever: a transfer of everything and a withdrawal of everything at the same moment, and one of them is refused.
- Amounts are whole Knuts. Fractions, negatives and nonsense are refused.
- `maxTransfer` caps one transfer and `dailyLimit` caps a character's day (midnight to midnight, UTC; the counter shows how much is left).
- The page's requests only count while the counter is actually open for that player.

## Config

`config/gringotts.json`:

| Setting | Default | What it does |
| --- | --- | --- |
| `transferFee` | `0.01` | The goblins' cut on transfers. `0.01` is 1%, and it's always at least one Knut. `0` for free transfers. |
| `maxTransfer` | `0` | Most that can be sent at once, like `"5000g"`. `0` means no limit. |
| `dailyLimit` | `0` | Most one character can send in a day, like `"2000g"`. `0` means no limit. |
| `transferCooldownSeconds` | `2` | Seconds between two transfers from the same character. |
| `confirmAbove` | `"500g"` | Sums this large take a second click at the counter and get a warning on the transfer slip. `0` never asks. |
| `counters` | `[]` | Where the tellers are: `[{ "x": 0, "y": 0, "z": 0, "radius": 250 }]`. `/gringotts here` prints the line for where you stand. |
| `requireCounter` | `false` | Only let the bank be used at a teller. |
| `nearbyRadius` | `800` | How close (cm) someone has to stand to be offered as a payee. `0` offers nobody. |

## Commands

Graduates only. Students don't have a vault yet.

| Command | Does |
| --- | --- |
| `/gringotts [send\|statement]` | The counter, optionally open on a tab. |
| `/deposit <amount>` | Purse to vault, like `/deposit 5g 3s`. |
| `/withdraw <amount>` | Vault to purse. |
| `/transfer <citizen id> <amount> [note]` | Send money to someone's vault, with an optional note. |
| `/statement` | Your last few vault transactions. |
| `/gringotts here` | Staff (`admin.gringotts`): where you stand, as a line for `counters`. |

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

The export also has `quote(player, to, amount)` (who it would reach and what it would cost, without moving anything), `statement(player, limit)` (vault lines, newest first, each with a `kind`: wage, fine, transfer...), `sentToday(player)` and `open(player, tab)` (puts the counter on their screen). See the [API page](/api/gringotts#quote).

To pay someone who might be offline *without* it being a vault-to-vault transfer (wages, a shop sale, a fine), use the core's [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline) instead. More on the [Gringotts API page](/api/gringotts).

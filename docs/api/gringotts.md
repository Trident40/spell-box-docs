# Gringotts

<div class="api-meta"><span class="tag server">Server</span><span class="tag">SpellBoxGringottsApi</span></div>

The `gringotts` export of [`sb-gringotts`](/modules/sb-gringotts). Amounts are in Knuts.

```ts
import { coins, getGringotts } from '@spellbox/sdk';

const bank = getGringotts();   // undefined when the server doesn't run sb-gringotts
```

Amounts are whole Knuts: anything else is refused. The bank calls return a `BankResult`, with text ready to show the player either way:

```ts
type BankResult = { ok: true; message: string } | { ok: false; reason: string };
```

Students don't have a vault, so every call is refused for them with a reason saying so.

## `deposit`

```ts
deposit(player: SpellBoxPlayer, amount: number): BankResult
```

Purse to vault.

## `withdraw`

```ts
withdraw(player: SpellBoxPlayer, amount: number): BankResult
```

Vault to purse.

```ts
const r = bank?.withdraw(player, coins(5));
if (r) player.notify(r.ok ? r.message : r.reason, r.ok ? 'success' : 'error');
```

## `transfer`

```ts
transfer(player: SpellBoxPlayer, toCitizenId: string, amount: number, note?: string): Promise<BankResult>
```

Sends money from the player's vault to another character's, whether that character is in play or not. The goblins' fee is taken from the sender on top of the amount. It happens in full or not at all: if the money can't be delivered, the sender gets all of it back, fee included. A second identical transfer while the first is still going is refused. `note` (up to 60 characters) goes on both statements.

```ts
await bank?.transfer(player, 'AB12CD34', coins(25), 'rent for the flat above the Leaky Cauldron');
```

It's refused if the amount is over `maxTransfer`, the recipient doesn't exist or is still a student, or the sender can't cover the amount plus the fee.

## `fee`

```ts
fee(amount: number): number
```

The goblins' cut on a transfer of this size, in Knuts.

```ts
const cut = bank?.fee(coins(100)) ?? 0;
player.notify(`Sending 100 Galleons costs ${formatCoins(cut)}.`);
```

## `quote`

```ts
quote(player: SpellBoxPlayer, toCitizenId: string, amount: number): Promise<Quote>

type Quote =
  | { ok: true; to: string; name: string; amount: number; fee: number; total: number; after: number }
  | { ok: false; reason: string };
```

What a transfer would look like, without moving anything: who it reaches (`name`), the goblins' `fee`, the `total` leaving the vault and what's left `after`. The counter's transfer slip is drawn from this.

## `statement`

```ts
statement(player: SpellBoxPlayer, limit?: number): Promise<StatementLine[]>

interface StatementLine { at: string; delta: number; balance: number; reason: string; kind: LineKind }
type LineKind = 'wage' | 'fine' | 'transferIn' | 'transferOut' | 'deposit' | 'withdrawal' | 'refund' | 'other';
```

The player's latest vault lines, newest first, with the balance after each. At most 50.

`kind` says what the line is, so a page can mark wages and fines and filter by them. Ledger lines are stored as text in whatever language the player had at the time, so the bank recognises its own lines, sb-jobs wages and sb-auror fines in every shipped language. Everything else (a shop, your own resource) is `'other'`.

## `sentToday`

```ts
sentToday(player: SpellBoxPlayer): number
```

How much of the day's transfer allowance (`dailyLimit`) this character has used, in Knuts. Always 0 when no limit is set.

## `open`

```ts
open(player: SpellBoxPlayer, tab?: 'counter' | 'send' | 'statement'): Promise<void>
```

Puts the counter page on their screen, on a tab. Students get a note that they don't have a vault yet instead, and with `requireCounter` on, so does anyone who isn't at a teller.

## `attachEye`

```ts
attachEye(): number
```

Puts the teller spots from `counters` on the [3rd eye](/api/thirdeye) and returns how many. sb-gringotts calls it when it starts and whenever sb-3rdeye restarts, so you rarely need to.

## The counter page

If you write your own page, the server pushes `gringotts:open` with the whole view (purse, vault, fee, limits, `payees` paid lately, `nearby` graduates, `confirmAbove`, `dailyLimit`, `sentToday` and statement lines), and `gringotts:balance` (`{ purse, vault, line, sentToday }`) whenever money moves while it's open. The page talks back through the `sb-gringotts:deposit`, `withdraw`, `quote`, `transfer`, `statement` and `close` callbacks. Those only answer while the counter is open for that player: a deposit "from the page" with no page open is refused.

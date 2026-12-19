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

interface StatementLine { at: string; delta: number; balance: number; reason: string }
```

The player's latest vault lines, newest first, with the balance after each. At most 50.

## `open`

```ts
open(player: SpellBoxPlayer, tab?: 'counter' | 'send' | 'statement'): Promise<void>
```

Puts the counter page on their screen, on a tab. Students get a note that they don't have a vault yet instead.

::: warning Not on the SDK's type yet
`quote`, `statement` and `open` are on the `gringotts` export, but `SpellBoxGringottsApi` in the SDK doesn't list them yet. Until it does, widen the type yourself (`getGringotts() as SpellBoxGringottsApi & { open(player: SpellBoxPlayer, tab?: string): Promise<void> }` and so on).
:::

## The counter page

If you write your own page, the server pushes `gringotts:open` with the whole view (purse, vault, fee, recent payees and statement lines), and `gringotts:balance` (`{ purse, vault, line }`) whenever money moves while it's open. The page talks back through the `sb-gringotts:deposit`, `withdraw`, `quote`, `transfer`, `statement` and `close` callbacks.

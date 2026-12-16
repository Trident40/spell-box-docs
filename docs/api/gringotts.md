# Gringotts

<div class="api-meta"><span class="tag server">Server</span><span class="tag">SpellBoxGringottsApi</span></div>

The `gringotts` export of [`sb-gringotts`](/modules/sb-gringotts). Amounts are in Knuts.

```ts
import { coins, getGringotts } from '@spellbox/sdk';

const bank = getGringotts();   // undefined when the server doesn't run sb-gringotts
```

Everything returns a `BankResult`, with text ready to show the player either way:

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

Sends money from the player's vault to another character's, whether that character is in play or not. The goblins' fee is taken from the sender on top of the amount. If the money can't be delivered, the sender gets all of it back.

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

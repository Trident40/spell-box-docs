# St Mungo's

<div class="api-meta"><span class="tag server">Server</span><span class="tag">SpellBoxStMungosApi</span></div>

The `stmungos` export of [`sb-stmungos`](/modules/sb-stmungos). Teach the hospital new remedies, heal or bring people round from your own resource, and keep your arenas out of it.

```ts
import { getStMungos, waitForSpellBox } from '@spellbox/sdk';

const sb = await waitForSpellBox();

// a potions resource: Healers can treat with its Murtlap Essence while they carry some
const teach = () => getStMungos()?.remedies.register('murtlap_essence', { heal: 25, revive: null, castMs: 1500, source: 'my-potions' });
teach();
sb.on('stmungos:ready', teach);   // St Mungo's started after you, or restarted
```

`getStMungos()` is `undefined` when the server doesn't run sb-stmungos. Shares of health are 0 to 100, money is in Knuts.

Calls that take `by` check that Healer's powers, duty and reach, and play the cast. Leave `by` out and your resource is doing it: no checks, no cast time.

## Remedies

```ts
remedies.register(item: string, remedy: { heal?: number; revive?: number | null; castMs?: number; source?: string }): boolean
remedies.unregister(item: string): boolean
remedies.get(item: string): MungosRemedy | null
remedies.list(): MungosRemedy[]
```

A remedy is an item a Healer can treat with. Once it's registered it shows up in their treatment menu whenever they carry one, and one is used up each time.

| Field | What it means |
| --- | --- |
| `heal` | Share of full health it gives back to someone who's hurt but standing. |
| `revive` | The share of full health a gravely wounded patient stands up with. `null` when it can't bring anyone round. |
| `castMs` | How long giving it takes. Defaults to `2000`. |
| `source` | Your resource's name, so owners can see who listed it. |

`register` returns `false` when the item is already listed under `remedies` in `stmungos.json`: the owner's numbers win. Registrations last until sb-stmungos restarts, so register again on `stmungos:ready`.

A remedy with a `revive` also works for [first aid](/modules/sb-stmungos#healing), so anyone carrying it can help the wounded when no Healer is on duty.

## Who's a Healer

```ts
powers(player: SpellBoxPlayer): HealerPower[]
can(player: SpellBoxPlayer, power: HealerPower): boolean
healersOnDuty(): number
```

The powers are `'treat'`, `'revive'`, `'admit'`, `'discharge'`, `'records'`, `'dispensary'` and `'report'`. `powers` is empty for someone off duty (unless `dutyRequired` is off) or who isn't a Healer.

## The wounded and the ward

```ts
isWounded(player: SpellBoxPlayer): boolean
casualties(): MungosCasualty[]
patients(): MungosPatient[]
```

`casualties` is everyone lying wounded right now: `{ citizenId, name, cause, since, secondsLeft, waitLeft, position, claimedBy }`. `cause` is `'creature'`, `'curse'` or `'accident'`. `patients` is everyone resting in a bed: `{ citizenId, name, bed, secondsLeft, since }`.

## Healing from your resource

```ts
revive(target: SpellBoxPlayer, by?: SpellBoxPlayer, options?: { health?: number; remedy?: string }): Promise<Result>
treat(target: SpellBoxPlayer, by?: SpellBoxPlayer, options?: { heal?: number; remedy?: string }): Promise<Result>
admit(target: SpellBoxPlayer, by?: SpellBoxPlayer): Promise<Result>
discharge(citizenId: string, by?: SpellBoxPlayer): Promise<Result>
```

`revive` brings a wounded player round where they lie. `treat` gives health back to someone who's hurt but standing. `admit` carries a wounded player to a ward bed now, and `discharge` lets a resting patient out early.

```ts
// a phoenix familiar: its owner never stays down for long
sb.on('stmungos:wounded', (player) => {
  if (hasPhoenix(player)) void getStMungos()?.revive(player, undefined, { health: 100 });
});
```

Each one returns `{ ok: true }` or `{ ok: false, reason }`, with the reason already in the right language for whoever asked.

## exempt

```ts
exempt(player: SpellBoxPlayer, on: boolean): void
```

Leaves one player's falls to the game's own respawn for as long as it's on. Use it for a duelling club, an arena or an event, where going down is part of the fun and nobody wants a hospital bill. It lasts until you switch it off or they leave.

```ts
function duelStarts(a: SpellBoxPlayer, b: SpellBoxPlayer) {
  getStMungos()?.exempt(a, true);
  getStMungos()?.exempt(b, true);
}
```

## Notes and the fund

```ts
records(citizenId: string): Promise<MungosRecord[]>
fund(): Promise<number>
```

`records` is a patient's notes, newest first: `{ ref, citizenId, patient, healer, healerCitizenId, kind, cause, remedy, notes, fee, createdAt }`. `kind` is `'revived'`, `'treated'`, `'admitted'` or `'discharged'`. `remedy` is the item used, `'rennervate'` or `'episkey'` for a wand, or `null`.

`fund` is the hospital fund in Knuts. It only fills when `fees.mode` is `"fund"`.

## Events

| Event | Arguments | When |
| --- | --- | --- |
| `stmungos:ready` | | sb-stmungos is up, or up again. Register your remedies here. |
| `stmungos:wounded` | `player, cause` | Someone fell and is waiting for a Healer. |
| `stmungos:revived` | `player, by, remedy` | Someone was brought round where they lay. `by` is `null` when a resource or staff did it. |
| `stmungos:treated` | `player, by, remedy, healed` | Someone was treated. `healed` is the share of full health they got back. |
| `stmungos:admitted` | `player, bed, why` | Someone woke in the ward. `why` is `'gaveUp'`, `'bledOut'`, `'healer'` or `'returned'` (they logged out wounded). |
| `stmungos:discharged` | `citizenId, early` | Someone left the ward. `early` is true when a Healer or staff let them go. |

```ts
sb.on('stmungos:wounded', (player, cause) => {
  if (cause === 'creature') sb.logger('my-resource').info(`${player.citizenId} lost a fight with something with teeth`);
});
```

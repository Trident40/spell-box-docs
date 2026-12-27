# Crime

<div class="api-meta"><span class="tag server">Server</span><span class="tag">SpellBoxCrimeApi</span></div>

The `crime` export of [`sb-crime`](/modules/sb-crime). Make your own items illegal, read what the fences are paying, and check whether a character can take part before your resource offers them something shady.

```ts
import { getCrime } from '@spellbox/sdk';

const crime = getCrime();   // undefined when the server doesn't run sb-crime

// a poaching resource: its pelts are Class B, and fences pay 8 Galleons for one
crime?.flag('demiguise_pelt', 2, { value: coins(8), charge: 'contraband' });
```

Amounts are in Knuts.

## Who can take part

```ts
allowed(player: SpellBoxPlayer): boolean
inSafeZone(player: SpellBoxPlayer): boolean
```

`allowed` is false for students (unless `adultsOnly` is off) and for officers on duty. `inSafeZone` is true where ropes and robbery are switched off, which is Hogwarts by default.

## flag

```ts
flag(item: string, severity: 1 | 2 | 3, options?: { value?: number; charge?: string }): boolean
isContraband(item: string): boolean
goods(): { item: string; severity: 1 | 2 | 3; value: number }[]
```

`flag` makes an item contraband: `1` is Class C, `2` Class B, `3` Class A. sb-crime tells [sb-auror](/api/auror#contraband) straight away and again whenever sb-auror restarts, so officers see it in searches. Give it a `value` and fences buy it at that price. `charge` is the id of the charge an officer would usually pick for it. It returns `false` when there's no item with that name.

Flags last until sb-crime restarts, so call it when your resource starts.

## The market

```ts
priceOf(item: string): number
fences(): CrimeFence[]
```

`priceOf` is what a fence pays for one right now, after everything that's been sold lately, or `0` for something they don't want.

```ts
interface CrimeFence {
  id: string;
  label: string;
  spot: { area: string; x: number; y: number; z: number };
  open: boolean;      // dealing right now: the hours, and whose turn it is
}
```

## Ropes and runs

```ts
tie(by: SpellBoxPlayer, target: SpellBoxPlayer): Promise<Result>
smuggling(player: SpellBoxPlayer): boolean
```

`tie` does exactly what the 3rd eye option does, with every check: the rope in `by`'s satchel, reach, safe zones, cooldowns and asking the target first. The reason it hands back on a refusal is in `by`'s language.

To tie someone up from a script without any of that, use [`getAuror().restrain()`](/api/auror#ropes-and-wands) with `{ kind: 'rope' }`.

## Events

Listen with [`sb.on`](/api/server#sb-on).

| Event | Arguments | When |
| --- | --- | --- |
| `crime:robbed` | `robber, victim, taken` | A robbery ended with something taken. `taken` is `{ coin, items: { name, count }[] }`. |
| `crime:brewed` | `player, recipe, ok` | A batch finished. `ok` is false when it was ruined. |
| `crime:fenced` | `player, fence, side, item, count, total` | A deal at a fence. `side` is `'sold'` or `'bought'`. |
| `crime:smuggled` | `player, outcome, pay` | A run ended: `'delivered'`, `'late'` or `'lost'`. |

```ts
sb.on('crime:robbed', (robber, victim, taken) => {
  if (taken.coin >= coins(10)) getLeveling()?.addXp(robber, 25, 'A proper robbery');
});
```

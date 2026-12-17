# Auror

<div class="api-meta"><span class="tag server">Server</span><span class="tag">SpellBoxAurorApi</span></div>

The `auror` export of [`sb-auror`](/modules/sb-auror). Tie people up, file cases, put out warrants and read criminal records from your own resource.

```ts
import { getAuror } from '@spellbox/sdk';

const auror = getAuror();   // undefined when the server doesn't run sb-auror

// a shopkeeper's alarm: put a warrant out on whoever nicked something
await auror?.warrant({ citizenId: thief.citizenId, charges: ['theft'], reason: 'Took a cauldron from the shop' });
```

## Officers or trusted?

Most calls take an optional `by`. Pass the officer and the call checks exactly what the game checks: their powers for that grade, that they're on duty, and that they're close enough. Leave `by` out and your resource is trusted: no checks, and the record says "the Ministry". That's the one for quests, an anticheat, or a script that locks someone up for a scene.

Calls that can be refused hand back `{ ok: true }` or `{ ok: false, reason }`. When there is an officer, the reason is in their language, ready to show them.

## Powers

```ts
powers(player: SpellBoxPlayer): AurorPower[]
can(player: SpellBoxPlayer, power: AurorPower): boolean
```

`AurorPower` is one of `restrain`, `escort`, `search`, `wand`, `cell`, `fine`, `azkaban`, `warrant`, `records`, `pardon`. Someone who isn't law enforcement, or is off duty when `dutyRequired` is on, has none.

## Ropes and wands

```ts
isRestrained(player): boolean
restrain(target, by?): Promise<Result>       // the Incarcerous cast, then ropes
release(target, by?): Result                  // Relashio
escort(target, by): Result                    // walk behind the officer
stopEscort(target): Result
hasWand(player): boolean
takeWand(target, by?): Result
returnWand(target, by?): Result
```

A restrained player can't walk, cast, or touch their satchel. Being restrained is also on the character as `player.metadata.get('restrained') === true`, so your own resource can check it without importing anything.

## Cases

```ts
charge(input: {
  citizenId: string;
  charges: string[];                 // ids from config charges
  outcome: 'caution' | 'fine' | 'cell' | 'azkaban';
  notes?: string;
  minutes?: number;                  // defaults to what the charges add up to
  cell?: string;                     // a holding cell by name, or the emptiest one
  by?: SpellBoxPlayer;
}): Promise<{ ok: true; record: AurorCase } | { ok: false; reason: string }>
```

Writes the case and carries it out. Fines (for every outcome except a caution) come out of the purse, then the vault. `cell` and `azkaban` need them in play and restrained (when there's an officer), and the place set up with `/aurorplace`. Any open warrants for them are marked served.

```ts
interface AurorCase {
  ref: string;              // C-7KQ2MX
  citizenId: string;
  suspect: string;
  officer: string;
  officerCitizenId: string | null;
  charges: string[];
  notes: string;
  fine: number;             // Knuts
  finePaid: number;         // what actually came out, less when they couldn't pay
  minutes: number;
  outcome: 'caution' | 'fine' | 'cell' | 'azkaban';
  createdAt: string;
  pardonedAt: string | null;
  pardonedBy: string | null;
}
```

## Custody

```ts
custody(citizenId): AurorCustody | null
prisoners(): Promise<AurorCustody[]>         // in play or not
free(citizenId, by?): Promise<Result>        // let out now
```

```ts
interface AurorCustody {
  citizenId: string;
  name: string;
  kind: 'cell' | 'azkaban';
  place: string;            // the cell's name, or "azkaban"
  secondsLeft: number;      // only counts down while they're in town
  caseRef: string | null;
  since: string;
}
```

## Warrants

```ts
warrant(input: { citizenId: string; charges: string[]; reason?: string; reward?: number; by?: SpellBoxPlayer }): Promise<{ ok: true; warrant: AurorWarrant } | { ok: false; reason: string }>
closeWarrant(ref: string, reason: string, by?): Promise<Result>
wanted(): Promise<AurorWarrant[]>            // open ones, newest first
```

`reward` is in Knuts and only goes on the poster. Paying it out is up to whoever brings them in.

```ts
interface AurorWarrant {
  ref: string;              // W-7KQ2MX
  citizenId: string;
  suspect: string;
  charges: string[];
  reason: string;
  reward: number;
  issuedBy: string;
  createdAt: string;
  closedAt: string | null;
  closedBy: string | null;
  closedReason: string | null;   // "served" when they were brought in
}
```

## Records and the treasury

```ts
record(citizenId): Promise<{ cases: AurorCase[]; warrants: AurorWarrant[] }>
treasury(): Promise<number>
```

`record` is everything on file, newest first, pardoned cases included. `treasury` is what the Ministry has collected in fines, in Knuts, when `fines.mode` is `"treasury"` (otherwise fines vanish and it stays at 0).

## Events

Listen with [`sb.on`](/api/server#sb-on). The full list is on the [events reference](/reference/events#auror).

```ts
sb.on('auror:charged', (c) => {
  postToDiscord(`${c.officer} filed ${c.ref} against ${c.suspect}: ${c.charges.join(', ')}`);
});

sb.on('auror:released', (target, by, how) => {
  if (how === 'escaped') target.notify('Run!');
});
```

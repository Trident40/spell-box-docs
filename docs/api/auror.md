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
restrain(target, by?, options?): Promise<Result>   // the Incarcerous cast, then ropes
release(target, by?): Result                        // Relashio
restraint(player): AurorRestraint | null            // how they're tied up, or null
escort(target, by): Result                    // walk behind the officer
stopEscort(target): Result
hasWand(player): boolean
takeWand(target, by?): Result
returnWand(target, by?): Result
```

`options` only counts when there's no `by`. It lets your resource tie someone its own way:

```ts
// an ordinary rope: no cast, falls away after two minutes, anyone can cut it
await auror.restrain(target, undefined, { kind: 'rope', maxSeconds: 120, label: 'A bounty hunter', quiet: true });
```

| Option | What it does |
| --- | --- |
| `kind` | `'incarcerous'` (default) or `'rope'`. |
| `maxSeconds` | The ropes come off by themselves after this long. `auror:released` fires with `'expired'`. |
| `label` | Who did it, for the staff log and `restraint().by`. |
| `quiet` | Don't tell the target. Your resource has its own words for it. |

```ts
interface AurorRestraint {
  kind: 'incarcerous' | 'rope';
  by: string | null;            // who did it, as the logs name them
  since: string;
  escorted: boolean;
  secondsLeft: number | null;   // null when there's no time limit
}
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
  fine?: number;                     // trusted callers: your own fine in Knuts, in place of the charges' total
  as?: string;                       // trusted callers: the name that signs the file
}): Promise<{ ok: true; record: AurorCase } | { ok: false; reason: string }>
```

Writes the case and carries it out. Fines (for every outcome except a caution) come out of the purse, then the vault. `cell` and `azkaban` need them in play and restrained (when there's an officer), and the place set up with `/aurorplace`. Any open warrants for them are marked served. `fine` and `as` are only read when there's no `by`: that's how [the Wizengamot](/modules/sb-wizengamot) hands down its own sentence and signs it.

```ts
pardon(ref: string, by?: SpellBoxPlayer, as?: string): Promise<{ ok: true; record: AurorCase } | { ok: false; reason: string }>
```

Strikes a case from the record. If that case is what's holding them, they walk free. With `by`, the officer needs the `pardon` power. It fires `auror:pardoned`.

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
warrant(input: { citizenId: string; charges: string[]; reason?: string; reward?: number; by?: SpellBoxPlayer; as?: string }): Promise<{ ok: true; warrant: AurorWarrant } | { ok: false; reason: string }>
closeWarrant(ref: string, reason: string, by?): Promise<Result>
wanted(): Promise<AurorWarrant[]>            // open ones, newest first
```

`reward` is in Knuts and only goes on the poster. `as` is the name on the warrant when there's no `by`. Paying it out is up to whoever brings them in.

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

## Contraband

```ts
contraband.flag(item: string, severity: 1 | 2 | 3, options?: { charge?: string; source?: string }): boolean
contraband.unflag(item: string): boolean
contraband.get(item: string): AurorContraband | null
contraband.list(): AurorContraband[]
```

Flagged items are what any officer can seize in a search. `severity` is the Ministry class: `1` is Class C, `2` Class B, `3` Class A. Searches list the worst first, and the [seizure bounty](/modules/sb-auror#seizure-bounty) goes by class. `charge` is the id of the charge that usually goes with it.

Items in `search.contraband` in `auror.json` are flagged at start. Flags from a resource last until sb-auror restarts, so flag again when it comes back. `flag` returns `false` when there's no item with that name.

```ts
interface AurorContraband {
  item: string;
  severity: 1 | 2 | 3;
  charge: string | null;
  source: string;           // "config", or whoever flagged it
}
```

## Charges

```ts
addCharge(id: string, charge: { label: string; fine: number; minutes: number }): boolean
charges(): { id: string; label: string; fine: number; minutes: number }[]
```

Adds a charge officers can pick on a case file. `fine` is in Knuts. A charge the owner already has in `auror.json` under the same id wins, and you get `false`. `charges()` is the whole charge sheet as it stands, the owner's and the added ones, with `fine` in Knuts.

## Reports and evidence

```ts
report(input: {
  kind: string;                    // "robbery", "poaching"... lower case
  summary: string;                 // one line on what happened
  where?: string;                  // in words
  position?: { x: number; y: number; z: number } | null;
  description?: string;            // what a witness could say. Never a name.
  source?: string;                 // your resource
  notify?: boolean;                // tell officers on duty now
  marker?: boolean;                // and put it on their map for a while (needs position)
}): Promise<AurorReport | null>
reports(status?: 'open' | 'closed' | 'all'): Promise<AurorReport[]>   // newest first, open by default
closeReport(ref: string, outcome: string, by?): Promise<Result>
evidence(reportRef?: string): Promise<AurorEvidence[]>                // what's held, or what's on one report
```

`report` opens a crime report on the [Investigations page](/modules/sb-auror#investigations). It returns `null` when `investigations.enabled` is off.

```ts
await auror?.report({
  kind: 'poaching',
  summary: 'A Demiguise was taken from the reserve.',
  where: 'Forbidden Forest',
  description: 'Two wizards in travelling cloaks',
  source: 'my-poaching',
  notify: true,
});
```

```ts
interface AurorReport {
  ref: string;                       // R-7KQ2MX
  kind: string;
  summary: string;
  where: string;
  position: { x: number; y: number; z: number } | null;
  description: string;
  suspectCitizenId: string | null;   // linked by an officer
  suspectName: string | null;
  source: string;
  status: 'open' | 'closed';
  outcome: string | null;            // "charged", "cold", or what the officer wrote
  caseRef: string | null;            // the case file it ended in
  createdAt: string;
  closedAt: string | null;
  closedBy: string | null;
}

interface AurorEvidence {
  ref: string;                       // E-7KQ2MX
  reportRef: string | null;
  item: string;
  count: number;
  metadata: Record<string, unknown>;
  severity: 1 | 2 | 3 | null;        // null for something that isn't contraband
  fromCitizenId: string;
  fromName: string;
  seizedBy: string;
  seizedAt: string;
  status: 'held' | 'disposed' | 'returned';
}
```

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

# Wizengamot

<div class="api-meta"><span class="tag server">Server</span><span class="tag">SpellBoxWizengamotApi</span></div>

The `wizengamot` export of [`sb-wizengamot`](/modules/sb-wizengamot). Send people up for trial, read the court list and follow cases to their verdict from your own resource.

```ts
import { getWizengamot } from '@spellbox/sdk';

const court = getWizengamot();   // undefined when the server doesn't run sb-wizengamot

// a shop's alarm: anyone caught three times goes before the court instead of paying a fine
const filed = await court?.file({
  citizenId: thief.citizenId,
  charges: ['theft'],
  summary: 'Third time at the same till.',
  as: 'Flourish and Blotts',
});
if (filed?.ok) console.log(`On the court list as ${filed.case.ref}`);
```

## By a player or trusted?

Calls that take `by` check that player's rank and duty, the same way the court screen does. Leave `by` out and your resource is trusted: nothing is checked and no fee is taken.

## Powers

```ts
powers(player: SpellBoxPlayer): CourtPower[]
can(player: SpellBoxPlayer, power: CourtPower): boolean
```

`CourtPower` is one of `record`, `prosecute`, `preside`, `overturn` (the bench, by grade in `court.json`), `defend` (advocates) and `refer` (officers who can send a case up). Someone off duty when `dutyRequired` is on has none.

## Cases

```ts
file(input: { citizenId: string; charges: string[]; summary?: string; by?: SpellBoxPlayer; as?: string }): Promise<CourtCaseResult>
appeal(input: { caseRef: string; grounds: string; citizenId?: string; by?: SpellBoxPlayer }): Promise<CourtCaseResult>
get(ref: string): Promise<CourtCase | undefined>
docket(): Promise<CourtCase[]>                   // waiting or being heard, oldest first
casesFor(citizenId: string): Promise<CourtCase[]> // one character's cases, newest first
dismiss(ref: string, reason: string, by?: SpellBoxPlayer): Promise<Result>

type CourtCaseResult = { ok: true; case: CourtCase } | { ok: false; reason: string }
```

`file` puts someone up for trial. `charges` are ids from the [Auror charge sheet](/api/auror#charges), and `as` is the name on the file when there's no `by`. `appeal` is against an Auror case (`C-7KQ2MX`): with `by`, only the person convicted or an advocate can lodge it, the time limit applies and the fee is taken. An advocate or a resource says whose case it is with `citizenId`. `dismiss` throws a case out without a hearing.

```ts
interface CourtCase {
  ref: string;                    // T-7KQ2MX
  kind: 'trial' | 'appeal';
  citizenId: string;
  accused: string;
  charges: string[];
  summary: string;                // the prosecution's statement, or the grounds of an appeal
  filedBy: string;
  filedByCitizenId: string | null;
  sourceCaseRef: string | null;   // the Auror case an appeal is against
  prosecutor: CourtParty | null;  // { citizenId, name }
  defender: CourtParty | null;    // null while the accused speaks for themselves
  judge: string | null;
  plea: 'guilty' | 'not_guilty' | null;
  status: 'filed' | 'session' | 'closed';
  stage: CourtStage | null;       // opening, plea, prosecution, defence, closing, deliberation
  room: string | null;
  hearingAt: string | null;
  summonedAt: string | null;
  verdict: 'guilty' | 'not_guilty' | 'dismissed' | 'withdrawn' | 'upheld' | 'overturned' | null;
  convicted: string[];            // the charges that stuck
  sentence: { outcome: 'caution' | 'fine' | 'cell' | 'azkaban'; fine: number; minutes: number } | null;
  aurorCaseRef: string | null;    // the Auror case file the sentence went on
  judgment: string;
  createdAt: string;
  closedAt: string | null;
}
```

## Exhibits and the record

```ts
exhibits(ref: string): Promise<CourtExhibit[]>
transcript(ref: string): Promise<CourtEntry[]>
```

```ts
interface CourtExhibit {
  ref: string;                    // X-7KQ2MX
  caseRef: string;
  side: 'prosecution' | 'defence';
  title: string;
  body: string;
  lockerRef: string | null;       // an Auror evidence reference, when it came from the locker
  addedBy: string;
  at: string;
  ruling: 'admitted' | 'struck' | null;
}

interface CourtEntry {
  caseRef: string;
  at: string;
  speaker: string;
  kind: string;                   // what happened: 'filed', 'opened', 'plea.not_guilty', 'verdict.guilty', ...
  text: string;                   // what was said or written, when there is any
  vars: Record<string, string | number>;
}
```

## Hearings

```ts
sessions(): CourtSession[]
```

The hearings going on right now.

```ts
interface CourtSession {
  room: string;
  roomLabel: string;
  caseRef: string;
  judge: CourtParty;
  stage: CourtStage;
  startedAt: string;
  absent: boolean;                // being heard without the accused
  chained: boolean;               // the chair has them bound
}
```

## Events

Listen with [`sb.on`](/api/server#sb-on). The full list is on the [events reference](/reference/events#wizengamot).

```ts
sb.on('wizengamot:closed', (c) => {
  if (c.verdict === 'guilty') postToDiscord(`${c.accused} was convicted in ${c.ref}: ${c.judgment}`);
});
```

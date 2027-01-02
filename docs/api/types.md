# Types

The shapes you'll meet in the API. All of them are exported from `@spellbox/sdk`.

```ts
import type { PlayerData, SchoolRecord, CharacterLook } from '@spellbox/sdk';
```

## The basics

```ts
type House = 'Gryffindor' | 'Hufflepuff' | 'Ravenclaw' | 'Slytherin' | 'Unaffiliated';
type LifeStage = 'student' | 'graduate';
type ExamGrade = 'O' | 'E' | 'A' | 'P' | 'D' | 'T';

type Result = { ok: true } | { ok: false; reason: string };
type Unsubscribe = () => void;

interface MenuItem { label: string; description?: string; value: string }
```

`'Unaffiliated'` is a character's house before the Sorting.

## `PlayerData`

Everything a resource can read about the character in play. It's `player.data` on the server and `getPlayerData()` on the client.

```ts
interface PlayerData {
  source: number;                       // their connection right now
  accountId: string;                    // the Spell-Box id (SB-XXXXXX) that owns them
  citizenId: string;                    // the permanent character id
  charinfo: CharInfo;
  stage: LifeStage;
  school: SchoolRecord;
  job: JobState;
  gang: GangState;
  money: MoneyAccounts;
  items: ItemSlot[];
  metadata: Record<string, unknown>;
  appearance: CharacterLook | null;
}
```

### `CharInfo`

```ts
interface CharInfo {
  firstName: string;
  lastName: string;
  birthdate: string;                    // ISO date, in-world
  gender: 'male' | 'female';
  nationality: string;
}
```

### `SchoolRecord`

```ts
interface SchoolRecord {
  house: House;
  year: number;                         // 1 to 7; the last year reached once graduated
  enrolled: string[];                   // subject ids this year
  lessonsPassed: Record<string, string[]>;  // subject id -> lesson ids, in the order passed
  owls: Record<string, ExamGrade>;      // subject id -> grade
  newts: Record<string, ExamGrade>;
  housePoints: number;                  // earned or lost by this character, lifetime
  roles: string[];                      // prefect, head_student, quidditch_captain...
  graduatedAt: string | null;
}
```

The record is kept for life. A graduate still has their house, their results and the year they left in.

### `JobState` and `GangState`

```ts
interface JobState {
  name: string;                         // 'auror'
  label: string;                        // 'Auror Office'
  grade: number;
  gradeLabel: string;                   // 'Senior Auror'
  pay: number;                          // per paycheck, in Knuts
  onDuty: boolean;
  isBoss: boolean;
}

interface GangState {
  name: string;
  label: string;
  grade: number;
  gradeLabel: string;
  isBoss: boolean;
}
```

### `MoneyAccounts`

```ts
type MoneyAccounts = Record<string, number> & { purse: number; gringotts: number };
```

In Knuts. `purse` and `gringotts` are always there; servers can add more.

### `MoneyAccount`

```ts
type MoneyAccount = 'purse' | 'gringotts' | (string & {});
```

The name of an account, as the money calls take it. Your editor suggests the two every server has; any account from `economy.accounts` is accepted.

### `ItemSlot`

```ts
interface ItemSlot {
  slot: number;
  name: string;
  count: number;
  metadata: Record<string, unknown>;
}
```

## `CharacterLook`

The body half of a character: everything the creator decides. Clothes are left out on purpose.

```ts
interface CharacterLook {
  format: 'arcanemp-look';
  version: number;
  gender: 'male' | 'female';            // the body; charinfo.gender is the Witch/Wizard pick
  presets: Record<string, string>;      // creator category -> preset id
  faceGear?: string;                    // spectacles
  facialHair?: string;                  // a beard piece, or "" for clean-shaven
  facialHairColor?: string;             // "hair", a "#rrggbb" colour, or ""
  boneScales?: Record<string, number>;  // Head, Hands and Feet, 0.75 to 1.25
  voice?: { tone: number; pitch: number };  // tone 0 or 1, pitch -2 to 2
  pronoun?: 'witch' | 'wizard';
  name?: { first: string; last: string };
}
```

A `presets` entry looks like `{ hairStyle: 'HairFemale040', hairColour: '#8e6a4e' }`.

## Accounts

```ts
interface SpellBoxAccount {
  spellboxId: string | null;            // null only for a brand-new player still on the login screen
  username: string | null;              // their login name, when the login screen is on
  sessionId: number;                    // the short number for this visit
  signedIn: boolean;                    // past the login screen
}
```

## Characters

```ts
interface CharacterSummary {            // one line on a character select screen
  citizenId: string;
  slot: number;
  name: string;
  stage: LifeStage;
  house: House;
  year: number;
  job: string;
}

interface NewCharacterInput {           // what a character creator sends
  firstName: string;
  lastName: string;
  birthdate?: string;
  gender?: 'male' | 'female';
  nationality?: string;
  matureStudent?: boolean;              // skip Hogwarts, if sb-school allows it
  house?: House;                        // for servers where players pick
  appearance?: CharacterLook;
  npcLook?: string;                     // a game character id from characters.npcLooks.creator
  extra?: Record<string, unknown>;      // anything your creation hooks want to read
}
```

`extra` is the place to pass things from your own creator to your own creation hooks.

## Definitions

These are what server owners write in config, as your code sees them.

```ts
interface ItemDefinition {
  name: string;
  label: string;
  weight: number;                       // grams
  stack: boolean;
  usable: boolean;
  consume: boolean;                     // remove one after a successful use
  description?: string;
  image?: string;
}

interface JobDefinition {
  label: string;
  grades: Record<string, GradeDefinition>;   // keyed "0", "1", "2"...
  requires?: Requirements;
  dutyRequired?: boolean;
  open?: boolean;                       // listed on the job board
}

interface GradeDefinition {
  label: string;
  pay: number;                          // per paycheck, in Knuts
  isBoss?: boolean;
}

interface GangDefinition {
  label: string;
  grades: Record<string, { label: string; isBoss?: boolean }>;
  requires?: Requirements;
}

interface Requirements {
  stage?: LifeStage;
  newts?: Record<string, ExamGrade>;    // minimum grade per subject
  owls?: Record<string, ExamGrade>;
  minYear?: number;                     // students only
  house?: House[];
}

interface SubjectDefinition {
  label: string;
  years: number[];
  core: boolean;
  lessons: LessonDefinition[];
}

interface LessonDefinition {
  id: string;
  label: string;
  year: number;
  grantsSpell?: string;                 // the game's name for the spell
}
```

## Commands and callbacks

```ts
interface CommandOptions {
  help: string;
  permission?: string;
  studentsOnly?: boolean;
  graduatesOnly?: boolean;
  preLogin?: boolean;
}

type CommandHandler =
  (player: SpellBoxPlayer | undefined, args: string[], source: number) => void | Promise<void>;

type CallbackHandler<I = unknown, O = unknown> =
  (player: SpellBoxPlayer, input: I) => O | Promise<O>;

type CharacterHook =
  (draft: PlayerData, input: NewCharacterInput) =>
    string | PlayerData | void | Promise<string | PlayerData | void>;
```

## The API interfaces

| Interface | What it is | Page |
| --- | --- | --- |
| `SpellBoxServerApi` | `sb` | [sb (server)](/api/server) |
| `SpellBoxPlayer` | A character in play | [The player](/api/player) |
| `SpellBoxEvents` | Every built-in event and its arguments | [Events](/reference/events) |
| `SpellBoxClientApi` | The core on the client | [Client](/api/client) |
| `SpellBoxUiApi` | `sb-ui` | [UI](/api/ui) |
| `SpellBoxSchoolApi` | `sb-school` | [School](/api/school) |
| `SpellBoxSpellsApi` | `sb-spells` | [Spells](/api/spells) |
| `SpellBoxJobsApi` | `sb-jobs` | [Jobs](/api/jobs) |
| `SpellBoxGringottsApi` | `sb-gringotts` | [Gringotts](/api/gringotts) |
| `SpellBoxFocusApi`, `ManagedView` | Input and web views | [Managed views & focus](/api/views-and-focus) |

If you're replacing a module, these are the shapes to match.

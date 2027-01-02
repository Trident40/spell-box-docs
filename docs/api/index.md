# Getting the API

Everything you can call lives in one package, `@spellbox/sdk`. It's types and a handful of small helpers; the real work happens in `sb-core` and the modules.

It isn't on npm. It comes in the `sdk` folder of every Spell-Box download (`packages/sdk` in the repo). Copy the folder into your project and install it from there:

```sh
cp -r path/to/spell-box-download/sdk ./spellbox-sdk
npm i -D ./spellbox-sdk
```

You still import it as `@spellbox/sdk`. It's a dev dependency on purpose. Your bundler pulls what it needs into your resource's own file, so there's nothing to install on the server.

## The entry points

| Import | Where | Gives you |
| --- | --- | --- |
| [`waitForSpellBox()`](#waitforspellbox) | Server | `sb`, once the core is ready |
| [`getSpellBox()`](#getspellbox) | Server | `sb`, right now |
| [`getSpellBoxClient()`](/api/client) | Client | The core's client side |
| [`getSpellBoxUi()`](/api/ui) | Client | `sb-ui`, or `undefined` |
| [`getSchool()`](/api/school) | Server | `sb-school`, or `undefined` |
| [`getSpells()`](/api/spells) | Server | `sb-spells`, or `undefined` |
| [`getVoiceCast()`](/modules/sb-voicecast#for-your-own-resources) | Server | `sb-voicecast`, or `undefined` |
| [`getJobs()`](/api/jobs) | Server | `sb-jobs`, or `undefined` |
| [`getGringotts()`](/api/gringotts) | Server | `sb-gringotts`, or `undefined` |
| [`getLeveling()`](/api/leveling) | Server | `sb-leveling`, or `undefined` |
| [`getBillboards()`](/api/billboards) | Server | `sb-billboards`, or `undefined` |
| [`getShops()`](/api/shops) | Server | `sb-shops`, or `undefined` |
| [`getHousing()`](/api/housing) | Server | `sb-housing`, or `undefined` |
| [`getPotions()`, `onPotions()`](/api/potions) | Server | `sb-potions`, or `undefined` |
| [`getProphet()`](/api/prophet) | Server | `sb-prophet`, or `undefined` |
| [`getThirdEye()`](/api/thirdeye) | Server | `sb-3rdeye`, or `undefined` |
| [`getAuror()`](/api/auror) | Server | `sb-auror`, or `undefined` |
| [`getWizengamot()`](/api/wizengamot) | Server | `sb-wizengamot`, or `undefined` |
| [`getCrime()`](/api/crime) | Server | `sb-crime`, or `undefined` |
| [`getStMungos()`](/api/stmungos) | Server | `sb-stmungos`, or `undefined` |
| [`getAdmin()`](/api/admin) | Server | `sb-admin`, or `undefined` |
| [`getMenu()`, `onMenu()`](/api/menu) | Server | `sb-menu` (the quick menu), or `undefined` |
| [`coins`, `formatCoins`, ...](/api/money) | Both | Galleons, Sickles and Knuts |
| [`createManagedView()`](/api/views-and-focus) | Client | A web view that plays by the rules |
| [`loadConfig()`](/build/config) | Server | A config file for your resource, from `@spellbox/sdk/config` |

## `waitForSpellBox`

<div class="api-meta"><span class="tag server">Server</span></div>

```ts
function waitForSpellBox(timeoutMs?: number): Promise<SpellBoxServerApi>
```

Waits for `sb-core` to finish starting (it connects to the database first), then hands you the API. This is the one to use in your resource's entry point.

```ts
import { waitForSpellBox } from '@spellbox/sdk';

waitForSpellBox()
  .then((sb) => {
    // your whole resource goes here
  })
  .catch((e: Error) => console.error(`[honeydukes] ${e.message}`));
```

It gives up after `timeoutMs` (a minute by default) and rejects with a message pointing you at the core's log.

## `getSpellBox`

<div class="api-meta"><span class="tag server">Server</span></div>

```ts
function getSpellBox(): SpellBoxServerApi
```

The same API, straight away. It throws if `sb-core` isn't running yet, so only use it where you know it is, like inside an event handler or a command.

## The optional modules

```ts
function getSchool(): SpellBoxSchoolApi | undefined
function getSpells(): SpellBoxSpellsApi | undefined
function getJobs(): SpellBoxJobsApi | undefined
function getGringotts(): SpellBoxGringottsApi | undefined
function getLeveling(): SpellBoxLevelingApi | undefined
function getBillboards(): SpellBoxBillboardsApi | undefined
function getShops(): SpellBoxShopsApi | undefined
function getAdmin(): SpellBoxAdminApi | undefined
function getThirdEye(): SpellBoxThirdEyeApi | undefined
function getSpellBoxUi(): SpellBoxUiApi | undefined   // client
```

Each returns `undefined` when the server doesn't run that module, so use `?.`:

```ts
getSchool()?.awardPoints(player, 5, 'helped a lost first year');
```

Call them when you need them, not once at the top of your file. Modules start after the core, so a module that's `undefined` at load may well be there a second later.

Calling them often costs nothing. The SDK asks the game for a module's exports once and keeps the answer until that module starts or stops, so the server console isn't filled with `Imported 1 exports from ...` lines.

## `getExport`

The same remembered lookup, for any resource, yours included:

```ts
function getExport<T>(resource: string, name: string, fresh?: boolean): T | undefined
function forgetExports(resource?: string): void
```

```ts
import { getExport } from '@spellbox/sdk';

const honeydukes = getExport<HoneydukesApi>('honeydukes', 'honeydukes');
honeydukes?.restock('chocolate_frog', 12);
```

It returns `undefined` when the resource isn't running or doesn't export that name. A miss is only trusted for a second, so a resource that publishes its exports a moment after it starts is still picked up. Use it instead of a bare `Imports.get(...)` anywhere that runs on a timer or for every player, because the server writes a debug line for every `Imports.get`.

Pass `true` as the third argument to ask the game again right now, and call `forgetExports('honeydukes')` (or `forgetExports()` for everything) if you ever need to drop what's remembered yourself.

## `RESOURCES`

The resource names, so you never typo one:

```ts
import { RESOURCES } from '@spellbox/sdk';

RESOURCES.core        // 'sb-core'
RESOURCES.ui          // 'sb-ui'
RESOURCES.characters  // 'sb-characters'
RESOURCES.school      // 'sb-school'
RESOURCES.spells      // 'sb-spells'
RESOURCES.voiceCast   // 'sb-voicecast'
RESOURCES.jobs        // 'sb-jobs'
RESOURCES.admin       // 'sb-admin'
RESOURCES.gringotts   // 'sb-gringotts'
RESOURCES.inventory   // 'sb-inventory'
RESOURCES.leveling    // 'sb-leveling'
RESOURCES.billboards  // 'sb-billboards'
RESOURCES.shops       // 'sb-shops'
RESOURCES.potions     // 'sb-potions'
RESOURCES.prophet     // 'sb-prophet'
RESOURCES.thirdEye    // 'sb-3rdeye'
RESOURCES.auror       // 'sb-auror'
RESOURCES.wizengamot  // 'sb-wizengamot'
```

## `SPELLBOX_VERSION`

The Spell-Box version the SDK came from, as a string like `'0.2.28'`. It's baked in when your resource is built, so it tells you which release you built against. To see what the server is actually running, ask `sb-core` with [`sb.version`](/api/server#sb-version).

```ts
import { SPELLBOX_VERSION } from '@spellbox/sdk';

const sb = await waitForSpellBox();
if (sb.version !== SPELLBOX_VERSION) {
  console.warn(`[honeydukes] built for Spell-Box ${SPELLBOX_VERSION}, server runs ${sb.version}`);
}
```

## Reading these pages

Signatures are TypeScript. A few shapes turn up everywhere:

```ts
type Result = { ok: true } | { ok: false; reason: string };
type Unsubscribe = () => void;
```

- A **`Result`** comes back from anything that can be refused for a reason. `reason` is written for the player, so you can show it as is.
- An **`Unsubscribe`** comes back from anything you subscribe to. Call it to stop.
- Money is **always whole Knuts**. Build amounts with [`coins()`](/api/money#coins).

Every other type is on the [types page](/api/types).

## The whole thing at a glance

<div class="cards">
  <a class="card" href="./server"><b>sb</b><span>Players, accounts, events, callbacks, characters, money, items, jobs, permissions, commands, database.</span></a>
  <a class="card" href="./player"><b>The player</b><span>Money, items, job, metadata, school record, look, notify, menus, push.</span></a>
  <a class="card" href="./client"><b>Client</b><span>Player data, pushes, callbacks, focus.</span></a>
  <a class="card" href="./ui"><b>UI</b><span>Notify, menu, input, progress.</span></a>
  <a class="card" href="./school"><b>School</b><span>Houses, lessons, exams, points, classes, the House Cup.</span></a>
  <a class="card" href="./spells"><b>Spells</b><span>List, has, grant, revoke.</span></a>
  <a class="card" href="./jobs"><b>Jobs</b><span>Apply, quit, hire, promote, fire, payday.</span></a>
  <a class="card" href="./gringotts"><b>Gringotts</b><span>Deposit, withdraw, transfer, fee.</span></a>
  <a class="card" href="./leveling"><b>Leveling</b><span>Give XP, modifiers, level-up hooks, lookup, top.</span></a>
  <a class="card" href="./money"><b>Money helpers</b><span>coins, formatCoins, parseCoins, splitCoins.</span></a>
  <a class="card" href="./views-and-focus"><b>Views & focus</b><span>createManagedView and the focus manager.</span></a>
  <a class="card" href="./types"><b>Types</b><span>PlayerData, SchoolRecord, CharacterLook and friends.</span></a>
</div>

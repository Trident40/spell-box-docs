# sb (server)

<div class="api-meta"><span class="tag server">Server</span><span class="tag">SpellBoxServerApi</span></div>

What [`waitForSpellBox()`](/api/#waitforspellbox) and `getSpellBox()` give you. By convention it's called `sb`.

```ts
import { waitForSpellBox } from '@spellbox/sdk';

waitForSpellBox().then((sb) => { /* ... */ });
```

## When you call it wrong

The API checks what you hand it, and says so in words when it's off. A call that can't work throws a `TypeError` that names the call, what it got and what it wanted:

```
sb.callbacks.register("shop:buy", handler, options): handler must be a function, got undefined
sb.commands.register("/wave", options, handler): a command name is letters, numbers, - and _ only (leave out the slash)
sb.every(ms, fn): ms must be a number above 0, got "soon"
```

A call that is wrong but harmless to answer keeps returning what it always did (`false`, `undefined`), and the console explains why, once per mistake, under `[sb-core:api]`:

```
[sb-core:api] WARN player.money: there is no account "bank". The accounts are: purse, gringotts.
[sb-core:api] WARN player.items.add("golden_snitch"): there is no such item. Add it to sb-core's config/items.json, or define it from your resource with sb.items.define().
[sb-core:api] WARN sb.getPlayer("3"): expects the game's connection number (a number). For an id someone typed (session number, SB-id, citizen id) use sb.findPlayer(), for a citizen id sb.getPlayerByCitizenId().
```

Ordinary "no" answers stay quiet: a player without enough money, a full satchel and a character who isn't online aren't bugs.

## Players

### `sb.getPlayer`

```ts
getPlayer(source: number): SpellBoxPlayer | undefined
```

The character a connected player is playing, or `undefined` if they haven't picked one. See [the player](/api/player).

```ts
const player = sb.getPlayer(source);
if (!player) return;
```

### `sb.getPlayerByCitizenId`

```ts
getPlayerByCitizenId(citizenId: string): SpellBoxPlayer | undefined
```

The same, found by character. `undefined` if that character isn't in play right now.

### `sb.findPlayer`

```ts
findPlayer(target: string | number | undefined): SpellBoxPlayer | undefined
```

The character in play that someone means when they type an id into a command: a session number from `/id` (`"3"`), a Spell-Box id (`"SB-7KQ2MX"`) or a citizen id. Use it for every `<id>` argument. `undefined` if nobody in play matches, or if `target` is empty.

```ts
sb.commands.register('slap', { help: '/slap <id>', permission: 'fun.slap' }, (_player, args, source) => {
  const target = sb.findPlayer(args[0]);
  if (!target) return sb.sendChat(source, 'Nobody in play matches that.');
  target.notify('A wet trout appears out of nowhere.');
});
```

`getPlayer` wants the game's own connection number, which players never see, so it's the wrong one for anything typed.

### `sb.getPlayers`

```ts
getPlayers(): SpellBoxPlayer[]
```

Every character in play.

### `sb.getConnected`

```ts
getConnected(): number[]
```

The `source` of everyone signed in, whether or not they've picked a character yet.

### `sb.version`

```ts
readonly version: string
```

The Spell-Box version, like `"0.2.28"`. Every `sb-*` resource in a release has the same one. If you only need it at build time, the SDK exports it too as [`SPELLBOX_VERSION`](/api/#spellbox-version).

## Accounts

How accounts work: [Accounts & Spell-Box ids](/core/accounts).

### `sb.accounts.get`

```ts
accounts.get(source: number): SpellBoxAccount | undefined
```

The account of a connected player, including one still on the login screen.

```ts
const account = sb.accounts.get(source);
// { spellboxId: 'SB-7KQ2MX', username: 'nimbus2000', sessionId: 3, signedIn: true }
```

### `sb.accounts.resolve`

```ts
accounts.resolve(target: string | number): number | undefined
```

Turns what staff type into a `source`. Takes a session number (`"3"`) or a Spell-Box id (`"SB-7KQ2MX"`). Only finds players who are online.

```ts
const source = sb.accounts.resolve(args[0]);
```

### `sb.accounts.find`

```ts
accounts.find(query: string): Promise<string | undefined>
```

Finds a Spell-Box id from a session number, a Spell-Box id, an account name or an ArcaneMP account id. Works for players who are offline.

```ts
const id = await sb.accounts.find('nimbus2000');   // 'SB-7KQ2MX'
```

### `sb.accounts.loginEnabled`

```ts
readonly accounts.loginEnabled: boolean
```

Whether the login screen is switched on for this server.

### `sb.accounts.kick`

```ts
accounts.kick(source: number, reason: string): boolean
```

Disconnects a connected player, signed in or still on the login screen. `reason` is what they see.

### `sb.accounts.details`

```ts
accounts.details(source: number): SpellBoxConnection | undefined
```

Everything the server knows about a connection, for staff tools: session number, Spell-Box id, username, ArcaneMP account id, nickname, ping, when they joined, and the ids their client reports (`ip`, `hardwareId`, `discordId`, `discordName`, `steamId`, `epicId`). Only the ArcaneMP account id is proven by the game; the rest are fine to show and to use as a second line, like sb-admin's hardware bans.

### `sb.accounts.gate`

```ts
accounts.gate(check: (who: JoinCheck) => string | void | Promise<string | void>): void
```

A check that runs on every join, before the login screen shows. Return a reason to turn them away (it's their kick message), or nothing to let them in. `who` has `source`, `arcaneId`, `spellboxId` (the account their PC is linked to, or `null`), `nickname` and the same client ids as `details`.

```ts
sb.accounts.gate((who) => {
  if (!whitelist.has(who.spellboxId ?? '')) return 'This server is whitelisted. Apply on our Discord!';
});
```

### `sb.accounts.profile`

```ts
accounts.profile(spellboxId: string): Promise<SpellBoxAccountProfile | undefined>
```

One account, online or not: username, when it was made and last signed in, whether it's locked, its language, linked PCs and every character (deleted ones too). Password and PIN hashes never leave sb-core.

### `sb.accounts.search`

```ts
accounts.search(query: string, limit?: number): Promise<{ spellboxId; username; lastLogin; characters; online }[]>
```

Accounts matching a Spell-Box id, account name, linked ArcaneMP id or character name. The web panel's player search uses it.

## Events

How they fit in: [Events, callbacks & pushes](/core/events-and-callbacks). Every built-in event: [events reference](/reference/events).

### `sb.on`

```ts
on<K extends keyof SpellBoxEvents>(event: K, handler: (...args: SpellBoxEvents[K]) => void): Unsubscribe
on(event: string, handler: (...args: any[]) => void): Unsubscribe
```

Listens on the shared bus. Built-in events are fully typed; any other name works too, for events from other people's resources.

```ts
const stop = sb.on('player:jobChanged', (player, job, previous) => { /* ... */ });
```

### `sb.emit`

```ts
emit(event: string, ...args: unknown[]): void
```

Fires an event on the shared bus. Name your own `yourresource:thing`.

```ts
sb.emit('honeydukes:sold', player, 'sugar_quill');
```

## Talking to clients

### `sb.push`

```ts
push(source: number, event: string, payload?: unknown): void
```

Sends something to a player's client, with or without a character loaded. With a character, `player.push(...)` is the same thing and reads better.

### `sb.sendChat`

```ts
sendChat(source: number, message: string): void
```

A line in one player's chat.

### `sb.callbacks.register`

```ts
callbacks.register<I, O>(
  name: string,
  handler: (player: SpellBoxPlayer, input: I) => O | Promise<O>,
  options?: { validate?: (input: unknown) => I; perSecond?: number },
): void
```

Registers a handler that clients call with [`callbacks.trigger`](/api/client#callbacks-trigger). Needs a character in play.

| Option | Default | Does |
| --- | --- | --- |
| `validate` | none | Runs on the raw input first. Throw to reject. What it returns is what your handler gets. |
| `perSecond` | `5` | How many times one player can call this per second. |

```ts
sb.callbacks.register('honeydukes:buy', (player, item) => buy(player, item), {
  perSecond: 2,
  validate: (i) => { if (typeof i !== 'string' || i.length > 40) throw new Error('bad item'); return i; },
});
```

### `sb.callbacks.registerPreLogin`

```ts
callbacks.registerPreLogin<O>(
  name: string,
  handler: (source: number, input: unknown) => O | Promise<O>,
  options?: { perSecond?: number },
): void
```

The same, but usable before a character is loaded. The handler gets the `source`. For character select screens and the like. Defaults to 2 a second.

## Characters

The character lifecycle. [`sb-characters`](/modules/sb-characters) draws the screens; this is the logic underneath.

### `sb.characters.list`

```ts
characters.list(source: number): Promise<CharacterSummary[]>
```

That account's characters, as lines for a select screen.

### `sb.characters.create`

```ts
characters.create(source: number, input: NewCharacterInput):
  Promise<{ ok: true; citizenId: string } | { ok: false; reason: string }>
```

Makes a character. Checks the slot limit and the name, runs every creation hook, then saves. Details that don't make sense (a name that's too long, a birthdate that isn't a date) come back as `{ ok: false, reason }` in the player's language, never as a thrown error, so you can pass a client's input straight in.

```ts
const result = await sb.characters.create(source, { firstName: 'Luna', lastName: 'Lovegood', gender: 'female' });
if (result.ok) await sb.characters.select(source, result.citizenId);
```

### `sb.characters.select`

```ts
characters.select(source: number, citizenId: string): Promise<Result>
```

Puts a character into play. Fires `player:loaded`.

### `sb.characters.remove`

```ts
characters.remove(source: number, citizenId: string): Promise<boolean>
```

Deletes one of that account's characters.

### `sb.characters.logout`

```ts
characters.logout(source: number): Promise<void>
```

Saves and unloads their character. They're back where character select would be.

### `sb.characters.onCreate`

```ts
characters.onCreate(hook: (draft: PlayerData, input: NewCharacterInput, source: number) =>
  string | PlayerData | void | Promise<string | PlayerData | void>): void
```

Adds a hook that runs before a new character is saved. Return a string to refuse the character with that message, or return the (changed) draft. `source` is the connection making the character. They have no character in play yet, so it's how you tie the hook to something they did earlier, like the Sorting Hat's questions.

```ts
sb.characters.onCreate((draft) => {
  draft.metadata['welcome:pending'] = true;
  return draft;
});
```

::: warning Return the draft
Your resource gets a copy, so changes only count if you hand it back.
:::

### `sb.characters.lookup`

```ts
characters.lookup(citizenId: string): Promise<{ citizenId: string; name: string; stage: LifeStage } | undefined>
```

Who a citizen id belongs to, in play or not.

### `sb.characters.findByName`

```ts
characters.findByName(name: string): Promise<{ citizenId: string; name: string; stage: LifeStage }[]>
```

Characters by name, in play or not: `"Ada Lovegood"`, or just a first or last name (or the start of one). Case doesn't matter. Exact full-name matches come first and at most 20 come back. Names aren't unique, so when there's more than one, show the list and let the player pick.

### `sb.characters.max`

```ts
readonly characters.max: number
```

How many characters an account may have.

### `sb.characters.setOption` / `options`

```ts
characters.setOption(key: string, value: unknown): void
characters.options(): Record<string, unknown>
```

Settings the character creator should know about. `sb-school` sets `allowMatureStudents` and `sorting` (to `'staff'`). `sb-sorting` sets `sorting` to its own mode, plus `sortingQuiz` when the Hat asks questions in the creator.

## NPC looks

### `sb.npcLooks`

```ts
npcLooks.enabled: boolean
npcLooks.list(): { id: string; label: string }[]
npcLooks.creator(): { id: string; label: string }[]
npcLooks.isAllowed(characterId: string): boolean
npcLooks.preview(source: number, characterId: string): boolean
```

What the server offers under `characters.npcLooks`. `list()` is everything staff and resources can give, `creator()` the ones players may pick for themselves. `preview` shows one of the creator's choices on a player who hasn't picked a character yet (`''` puts their own body back); your own character creator can use it. To dress a character in play, use [`player.npcLook.set`](/api/player#player-npclook-set).

## Money

### `sb.money.history`

```ts
money.history(citizenId: string, limit?: number, account?: string):
  Promise<{ account: string; delta: number; balance: number; reason: string; at: string }[]>
```

Recent entries from the money log, newest first. `limit` is 10 by default and 100 at most. Name an `account` (`"gringotts"`, `"purse"`) to get only that account's lines: they're picked out before the limit, so a busy purse can't crowd the vault out of the answer.

### `sb.money.addOffline`

```ts
money.addOffline(citizenId: string, account: MoneyAccount, amount: number, reason: string): Promise<boolean>
```

Adds money (or with a negative amount, takes it) whether or not the character is in play. `false` if it can't: unknown character or account, or not enough money.

```ts
await sb.money.addOffline('AB12CD34', 'gringotts', coins(5), 'rent');
```

For a character you already have in hand, use [`player.money`](/api/player#money).

## Items

### `sb.items.define`

```ts
items.define(name: string, item: Omit<ItemDefinition, 'name'>): boolean
```

Adds an item from your resource. Items already in `items.json` win; returns `false` if the name was taken.

```ts
sb.items.define('sugar_quill', { label: 'Sugar Quill', weight: 10, stack: true, usable: true, consume: true });
```

### `sb.items.useable`

```ts
items.useable(name: string,
  handler: (player: SpellBoxPlayer, slot: ItemSlot) => boolean | void | Promise<boolean | void>): void
```

What happens when the item is used. Return `false` to cancel, so the item isn't used up.

### `sb.items.use`

```ts
items.use(player: SpellBoxPlayer, slot: number): Promise<boolean>
```

Uses the item in one of the player's slots, as if they'd used it themselves.

### `sb.items.get` / `all`

```ts
items.get(name: string): ItemDefinition | undefined
items.all(): Record<string, ItemDefinition>
```

## Jobs, gangs and subjects

### `sb.jobs`

```ts
jobs.get(name: string): JobDefinition | undefined
jobs.all(): Record<string, JobDefinition>
jobs.define(name: string, job: JobDefinition): boolean
readonly jobs.default: string
```

The job list from `jobs.json`. `default` is the job everyone starts with and goes back to when they quit or are fired.

`define` adds a job that isn't in `jobs.json`, for a resource that ships its own workplace. It returns `false` when the name is taken or the definition is wrong, so whatever the owner wrote in `jobs.json` always wins. The top grade becomes the boss if you didn't mark one.

```ts
sb.jobs.define('honeydukes_staff', {
  label: 'Honeydukes',
  open: true,
  grades: { '0': { label: 'Counter Hand', pay: '5g' }, '1': { label: 'Confectioner', pay: '9g', isBoss: true } },
});
```

### `sb.gangs`

```ts
gangs.get(name: string): GangDefinition | undefined
gangs.all(): Record<string, GangDefinition>
readonly gangs.default: string
```

`default` is the group everyone starts in (`jobs.defaultGang` in core.json, `none` out of the box).

### `sb.subjects`

```ts
subjects.get(id: string): SubjectDefinition | undefined
subjects.all(): Record<string, SubjectDefinition>
subjects.register(id: string, subject: SubjectDefinition): void
```

School subjects. `sb-school` fills this from `subjects.json`. Jobs use it to name subjects in their exam requirements. If you write your own school, register your subjects here.

## Permissions

### `sb.permissions.has`

```ts
permissions.has(source: number, permission: string): boolean
```

```ts
if (!sb.permissions.has(source, 'creatures.feed')) return;
```

### `sb.permissions.grant`

```ts
permissions.grant(accountId: string, role: string, grantedBy: string): Promise<boolean>
```

Grants a role from `core.json` to an account. `false` if the role doesn't exist.

### `sb.permissions.revoke`

```ts
permissions.revoke(accountId: string, role: string): Promise<void>
```

### `sb.permissions.hasAccount`

```ts
permissions.hasAccount(accountId: string, permission: string): Promise<boolean>
```

`has` for an account that might not be online. Tools outside the game (like the web panel) use it.

### `sb.permissions.rolesOf`

```ts
permissions.rolesOf(accountId: string): Promise<string[]>
```

The roles an account holds, online or not.

### `sb.permissions.roles`

```ts
permissions.roles(): Record<string, string[]>
```

The roles as `core.json` defines them: role name to permission patterns.

### `sb.permissions.holders`

```ts
permissions.holders(): Promise<{ accountId: string; role: string; grantedBy: string; at: string }[]>
```

Every role handed out, newest first. Owners from `permissions.owners` in the config aren't in it.

## Commands

### `sb.commands.register`

```ts
commands.register(
  name: string,
  options: CommandOptions,
  handler: (player: SpellBoxPlayer | undefined, args: string[], source: number) => void | Promise<void>,
): void
```

```ts
interface CommandOptions {
  help: string;
  permission?: string;
  studentsOnly?: boolean;
  graduatesOnly?: boolean;
  preLogin?: boolean;
}
```

| Option | Does |
| --- | --- |
| `help` | Shown in `/help`. |
| `permission` | Only accounts holding it can run the command. These don't need a loaded character. |
| `studentsOnly` / `graduatesOnly` | Checks the character's stage. |
| `preLogin` | Usable before a character is picked. |

`player` is `undefined` when the command ran without a character (`preLogin` or `permission` commands). `source` is always there.

```ts
sb.commands.register('owl', { help: '/owl <message>', graduatesOnly: true }, (player, args) => {
  player!.notify(`Your owl flies off with: ${args.join(' ')}`);
});
```

### `sb.commands.list`

```ts
commands.list(source: number): { name: string; help: string }[]
```

The commands this player can use. Handy for building your own help screen.

### `sb.console.register`

```ts
console.register(command: string, handler: (args: string[]) => void | Promise<void>): void
```

A server console command: `<command> args...`.

### `sb.console.run`

```ts
console.run(line: string): boolean
```

Runs a line as if it was typed in the console. `false` when no command by that name is registered. The web panel's live console uses it.

### `sb.console.list`

```ts
console.list(): string[]
```

The console commands registered so far.

## Database

More in [Your own tables](/build/database).

### `sb.database.db`

```ts
readonly database.db: Kysely<any>
```

A [Kysely](https://kysely.dev) instance that belongs to your resource and talks to the Spell-Box database.

### `sb.database.migrate`

```ts
database.migrate(owner: string, migrations: Record<string, Migration>): Promise<void>
```

```ts
interface Migration {
  up(db: Kysely<any>): Promise<void>;
  down?(db: Kysely<any>): Promise<void>;
}
```

Runs your migrations once each, in name order, tracked per owner. `owner` is your resource's short name (letters, numbers, `-` and `_`). If a step fails, the error names the owner and carries the database's own message, and nothing after that step is applied.

### `sb.database.dialect`

```ts
readonly database.dialect: 'mysql' | 'sqlite'
```

### `sb.database.execute` / `reserve` / `release`

```ts
database.execute(sql: string, parameters?: readonly unknown[], connection?: number):
  Promise<{ rows: Record<string, unknown>[]; numAffectedRows?: number; insertId?: number }>
database.reserve(): Promise<number>
database.release(connection: number): void
```

The raw calls underneath `db`. You shouldn't need them: `reserve` holds one connection until `release`, which is how transactions work.

## Utilities

### `sb.logger`

```ts
logger(name: string): { debug(msg): void; info(msg): void; warn(msg): void; error(msg, err?): void }
```

A logger that prints `[name]` and respects the core's `logLevel`.

### `sb.logs`

```ts
logs.recent(limit?: number): LogLine[]
logs.on(handler: (line: LogLine) => void): Unsubscribe
```

The last 500 lines Spell-Box loggers printed, and new ones as they come. A `LogLine` is `{ at, level, text }`, with `level` one of `debug`, `info`, `warn`, `error`. It's what the web panel's live console shows.

### `sb.every`

```ts
every(ms: number, fn: () => void): Unsubscribe
```

A repeating timer that stops when `sb-core` stops. The shortest interval is 50 ms; anything under that runs every 50 ms and the console tells you once.

It also stops when your own resource stops, and so do your `sb.on` listeners: the SDK takes them back off `sb-core` for you, so restarting one resource on a live server leaves nothing behind. The SDK knows your resource by the folder its `dist/server.js` sits in.

```ts
const stop = sb.every(60_000, () => tick());
```

### `sb.errors.report`

```ts
errors.report(error: unknown, options?: { source?: number; resource?: string; context?: string }): string
```

Sends an error to the [error box](/core/error-box). It's printed in the console with a reference (`S-XXXXXX`), which is returned. With `source` that player sees it in their red box; without, staff who are online do. Players who aren't staff get a plain message and the reference, never your error text.

You rarely need it: errors in commands, callbacks, `sb.on` listeners, `sb.every` timers and anything logged with `sb.logger(...).error(msg, err)` are reported already.

```ts
try { await restock(); } catch (err) { sb.errors.report(err, { source: player.source, context: 'restock' }); }
```

### `sb.errors.recent`

```ts
errors.recent(limit?: number): ErrorEntry[]
```

The latest errors on the server, newest first (up to 100). It's what the `sberrors` console command prints.


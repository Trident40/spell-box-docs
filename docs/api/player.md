# The player

<div class="api-meta"><span class="tag server">Server</span><span class="tag">SpellBoxPlayer</span></div>

A live character, as returned by `sb.getPlayer(source)`. Every change you make through it is saved and synced to the owning client.

```ts
const player = sb.getPlayer(source);
```

What a character *is* (stages, ids, looks) is explained on the [characters page](/core/characters).

## Reading

### `player.data`

```ts
readonly data: Readonly<PlayerData>
```

Everything about the character. Read-only: change things with the methods below. The full shape is on the [types page](/api/types#playerdata).

```ts
const { charinfo, stage, school, job, money } = player.data;
```

### `player.source` / `player.citizenId`

```ts
readonly source: number
readonly citizenId: string
```

Their connection right now, and their permanent character id.

### `player.t` / `player.language`

```ts
t(key: string, vars?: TranslationVars): string
language(): string
```

Text in this player's language, from the locales your resource registered, and the code they see (`"de"`). See [Translations](/api/i18n).

```ts
player.notify(player.t('honeydukes.welcome', { name: player.data.charinfo.firstName }));
```

## Money

Amounts are in Knuts. Build them with [`coins()`](/api/money#coins). More in [Money](/core/money).

### `player.money.get`

```ts
money.get(account: MoneyAccount): number
```

### `player.money.add`

```ts
money.add(account: MoneyAccount, amount: number, reason: string): boolean
```

`false` for an unknown account or a zero amount. Paying into `gringotts` for a student lands in their purse.

### `player.money.remove`

```ts
money.remove(account: MoneyAccount, amount: number, reason: string): boolean
```

`false`, and nothing is taken, if they haven't got enough.

### `player.money.set`

```ts
money.set(account: MoneyAccount, amount: number, reason: string): boolean
```

Sets a balance outright. The difference is logged like any other movement.

```ts
if (player.money.remove('purse', coins(0, 3), 'Honeydukes: sugar quill')) {
  player.items.add('sugar_quill', 1);
}
```

All three fire `player:moneyChanged`.

## Items

More in [Items](/core/items).

### `player.items.add`

```ts
items.add(name: string, count: number, metadata?: Record<string, unknown>): boolean
```

`false` if the item doesn't exist or there's no room.

### `player.items.remove`

```ts
items.remove(name: string, count: number): boolean
```

`false` if they don't have that many.

### `player.items.count`

```ts
items.count(name: string): number
```

### `player.items.list`

```ts
items.list(): ItemSlot[]
```

Every occupied slot: `{ slot, name, count, metadata }`.

### `player.items.at` / `size`

```ts
items.at(slot: number): ItemSlot | null
items.size(): number
```

What's in one slot (`null` if it's empty), and how many slots the satchel has (40).

### `player.items.take`

```ts
items.take(slot: number, count?: number): ItemSlot | null
```

Takes `count` (default: the lot) out of one slot and returns what came out, or `null` if there isn't that much there. Put it somewhere with `put`, or it's gone.

### `player.items.put`

```ts
items.put(item: { name: string; count: number; metadata?: Record<string, unknown> }, slot?: number): number | null
```

Puts an item into `slot`, merging with the same item (same name, same metadata) if it stacks. With no slot it goes to the first one that fits. Returns the slot it landed in, or `null` if it doesn't fit.

### `player.items.move`

```ts
items.move(from: number, to: number, count?: number): boolean
```

Exactly what dragging in the satchel does: move into an empty slot, merge into a matching stack, or swap two slots. Swapping only works with the whole stack.

## Job and gang

More in [Jobs & gangs](/core/jobs-and-gangs).

### `player.setJob`

```ts
setJob(name: string, grade: number, options?: { force?: boolean }): Result
```

Refused if the job or grade doesn't exist, or the character doesn't meet the job's requirements. `force: true` skips the requirements (staff tools use it); the job and grade still have to exist. Fires `player:jobChanged`.

```ts
const r = player.setJob('auror', 0);
if (!r.ok) player.notify(r.reason, 'error');
```

### `player.setDuty`

```ts
setDuty(onDuty: boolean): void
```

Fires `player:dutyChanged`.

### `player.setGang`

```ts
setGang(name: string, grade: number, options?: { force?: boolean }): Result
```

`force: true` skips the group's requirements, like `setJob`. Fires `player:gangChanged`.

## Who they are

### `player.setInfo`

```ts
setInfo(change: Partial<CharInfo>): Result
```

Changes the character's name, birthdate, nationality or Witch/Wizard pick (`gender`). Leave out what you're not changing. Names follow the same rules as the character creator (`characters.nameMinLength` to `nameMaxLength`, letters, spaces, hyphens and apostrophes). Birthdates are `YYYY-MM-DD`. The saved look's name follows along. Fires `player:infoChanged`.

```ts
// A Ministry marriage certificate
const r = player.setInfo({ lastName: 'Thornfield' });
if (!r.ok) player.notify(r.reason, 'error');
```

## Metadata

### `player.metadata.get` / `set`

```ts
metadata.get<T = unknown>(key: string): T | undefined
metadata.set(key: string, value: unknown): void
```

A bag for your resource's own facts about the character. Saved with them. Prefix your keys.

```ts
player.metadata.set('quidditch:position', 'seeker');
const position = player.metadata.get<string>('quidditch:position');
```

Values need to survive being turned into JSON, so stick to plain data.

## School and stage

The rules for these live in [`sb-school`](/api/school). Use that API if the server runs it; these are the raw setters underneath, for when you're writing your own school.

### `player.setStage`

```ts
setStage(stage: 'student' | 'graduate'): void
```

Fires `player:stageChanged`.

### `player.setHouse`

```ts
setHouse(house: House): void
```

Sets the house on the character and on the game's own player. Fires nothing: use [`getSchool().sort`](/api/school#sort), which also fires `player:sorted`.

### `player.updateSchool`

```ts
updateSchool(change: (school: SchoolRecord) => SchoolRecord): void
```

Changes the school record. Saved and synced afterwards.

```ts
player.updateSchool((school) => {
  school.roles.push('quidditch_captain');
  return school;
});
```

::: warning Return the record
From another resource you're handed a copy, so changing it in place does nothing.
:::

## Looks

### `player.appearance.get`

```ts
appearance.get(): CharacterLook | null
```

### `player.appearance.set`

```ts
appearance.set(look: CharacterLook): Result
```

Cleans the look, puts it on the player and saves it. Their clothes are left alone. Fires `player:appearanceChanged`.

```ts
const look = player.appearance.get();
if (look) player.appearance.set({ ...look, presets: { ...look.presets, hairColour: '#8e6a4e' } });
```

## NPC looks

The game character this character is played as, instead of their own body. Off unless the server turns on `characters.npcLooks` in `core.json`. See [NPC looks](/core/characters).

### `player.npcLook.get`

```ts
npcLook.get(): string | null
```

The game character id (`'EleazarFig'`), or `null` for their own body. Also `null` when the server no longer offers the one they had.

### `player.npcLook.set`

```ts
npcLook.set(characterId: string): Result
```

Puts it on for everyone, saves it with the character and fires `player:npcLookChanged`. Refused when NPC looks are off or the id isn't on the server's list.

```ts
// A whitelisted job that comes with a body
sb.on('player:jobChanged', (player, job) => {
  if (job.name === 'gringotts_goblin') player.npcLook.set('GoblinBanker');
  else if (player.npcLook.get() === 'GoblinBanker') player.npcLook.clear();
});
```

### `player.npcLook.clear`

```ts
npcLook.clear(): Result
```

Their own body again.

## Talking to the player

### `player.notify`

```ts
notify(message: string, kind?: 'info' | 'success' | 'warning' | 'error'): void
```

A toast on their screen, drawn by `sb-ui`. sb-ui also draws a `'warning'` toast (`'warn'` works too) in its own amber colour with a warning glyph.

### `player.ui.menu`

```ts
ui.menu(title: string, items: MenuItem[], subtitle?: string): Promise<string | null>
```

```ts
interface MenuItem { label: string; description?: string; value: string }
```

Resolves with the picked item's `value`, or `null` if they closed it, left, or two minutes passed.

### `player.ui.input`

```ts
ui.input(title: string, label: string, placeholder?: string): Promise<string | null>
```

One line of text, or `null` if cancelled.

### `player.ui.progress`

```ts
ui.progress(label: string, ms: number): Promise<boolean>
```

`true` when the bar fills, `false` if they cancelled or left.

### `player.ui.track`

```ts
ui.track(key: string, entry: HudTrack | null): void
```

```ts
interface HudTrack {
  title: string;
  detail?: string;
  icon?: string;        // any glyph name: bell, book, goblet, hourglass, case, potion... (see Glyphs & badges)
  startsInMs?: number;  // counts down to the start first
  endsInMs?: number;    // then to the end, and drops off just after
}
```

Keeps a line on their HUD, under the purse, until you replace it (same key) or clear it (`null`). Nothing to wait for. Start the key with your resource's name.

```ts
player.ui.track('honeydukes:shift', { title: 'Shift at Honeydukes', detail: 'Restock the shelves', icon: 'briefcase', endsInMs: 20 * 60_000 });
player.ui.track('honeydukes:shift', null);
```

```ts
const pick = await player.ui.menu('The Leaky Cauldron', [
  { label: 'A room for the night', description: '1 Galleon', value: 'room' },
  { label: 'Butterbeer', description: '2 Sickles', value: 'butterbeer' },
]);
if (!pick) return;
```

### `player.push`

```ts
push(event: string, payload?: unknown): void
```

Sends something to this player's client. Read it there with [`getSpellBoxClient().on(event, ...)`](/api/client#on).

## Saving

### `player.save`

```ts
save(): Promise<void>
```

Saves this character now. You rarely need it: characters are saved every minute and when they leave play.

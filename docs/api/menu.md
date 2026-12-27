# Quick menu

<div class="api-meta"><span class="tag server">Server</span><span class="tag">SpellBoxMenuApi</span></div>

The `menu` export of [`sb-menu`](/modules/sb-menu). Use it to put your resource's screens on the quick menu and your keys on its Keys list.

```ts
import { getMenu, onMenu } from '@spellbox/sdk';

const menu = getMenu();   // undefined when the server doesn't run sb-menu
```

sb-menu is optional, so don't list it in your `resourceDependencies`. That means it may start before or after you, which is what `onMenu` is for.

## `onMenu`

```ts
onMenu(sb: SpellBoxServerApi, add: (menu: SpellBoxMenuApi) => void): void
```

Runs `add` now if sb-menu is up, and again every time it starts (it fires `menu:ready` on the bus). On a server without sb-menu nothing happens.

```ts
waitForSpellBox().then((sb) => {
  onMenu(sb, (menu) => {
    menu.registerEntry({ id: 'honeydukes:orders', label: 'Sweet orders', glyph: 'food', section: 'work', command: 'orders' });
  });
});
```

Registering the same `id` twice just replaces the entry, so running `add` again is harmless.

## `registerEntry`

```ts
registerEntry(entry: MenuEntry): void
```

| Field | Type | What it does |
| --- | --- | --- |
| `id` | `string` | Unique. Prefix it with your resource: `honeydukes:orders`. |
| `label` | `string` | A locale key you registered with `sb.i18n.register`, or plain text. |
| `description` | `string?` | A second, smaller line. Locale key or text. |
| `glyph` | `string?` | A [glyph](/build/glyphs) name: `satchel`, `book`, `coins`, `briefcase`... |
| `section` | `string?` | `you`, `school`, `work`, `help` or `staff`, or your own heading (locale key or text). Default `more`. |
| `order` | `number?` | Lower comes first in its section. Default 100. |
| `stage` | `'student' \| 'graduate'?` | Only for that life stage. |
| `permission` | `string?` | Only for accounts holding it. |
| `visible` | `(player) => boolean` | Anything else. Runs each time the menu opens, so keep it quick. If it throws, the entry is hidden. |
| `ask` | `{ title, label, placeholder? }` | Ask for a line of text first. |
| `confirm` | `boolean?` | Make them press twice. |
| `key` | `string?` | The id of a key from `registerKey`, shown on the entry as a hint. |

And one of these, which is what the entry does:

| Field | What happens when it's picked |
| --- | --- |
| `command` | The chat command runs as the player, exactly as if they typed it: `'job'`, `'gringotts send'`. With `ask`, their answer goes on the end. |
| `clientEvent` | Pushed to their client with `{ entry, text? }`. Listen with `getSpellBoxClient().on(...)`. |
| `event` | Fired on the server bus with `(player, text?)`. |
| `onSelect` | Your function: `(player, text?) => void`. |

A `command` entry is hidden from anyone who can't use that command, and when nothing has registered it. One thing the menu can't see is a command's `studentsOnly` / `graduatesOnly`, so set `stage` to match:

```ts
sb.commands.register('orders', { help: 'Your sweet orders', graduatesOnly: true }, openOrders);
menu.registerEntry({ id: 'honeydukes:orders', label: 'Sweet orders', command: 'orders', stage: 'graduate' });
```

The menu closes before the entry runs, so whatever you open gets the mouse and keyboard to itself.

## `removeEntry`

```ts
removeEntry(id: string): boolean
```

Takes an entry out: yours, or a built-in one (`satchel`, `spellbook`, `level`, `planner`, `timetable`, `housecup`, `gringotts`, `job`, `jobs`, `boss`, `auror`, `report`, `language`, `characters`, `staff`). Handy when your resource replaces a stock screen:

```ts
onMenu(sb, (menu) => {
  menu.removeEntry('gringotts');
  menu.registerEntry({ id: 'mybank:vault', label: 'Gringotts', glyph: 'coins', section: 'work', stage: 'graduate', command: 'vault' });
});
```

## `registerKey`

```ts
registerKey(key: MenuKey): void
```

Adds a line to the Keys list.

| Field | Type | What it does |
| --- | --- | --- |
| `id` | `string` | Unique. Prefix it with your resource. |
| `label` | `string` | What the key does. Locale key or text. |
| `key` | `string` | The default, named as `Keybinds.define` names keys: `f6`, `lalt`, `k`. |
| `hold` | `boolean?` | It's held rather than pressed. |
| `resource`, `bind` | `string?` | Where to ask for the current key (see below). `bind` defaults to `id`. |
| `order`, `stage`, `permission`, `visible` | | As for entries. |

ArcaneMP only lets a resource read its own keybinds, so sb-menu can't look yours up. If your client script exports `spellboxKeys`, it asks you instead and shows the key the player really has it on:

```ts
// server
onMenu(sb, (menu) => menu.registerKey({ id: 'honeydukes:till', label: 'Open the till', key: 'k', resource: 'honeydukes', bind: 'till' }));

// client
Keybinds.define('till', { label: 'Open the till', category: 'Spell-Box', key: 'k' });
Exports.register('spellboxKeys', () => ({ till: Keybinds.getKey('till') }));
```

Without the export the list shows your default.

## `removeKey`

```ts
removeKey(id: string): boolean
```

## `entries`

```ts
entries(player: SpellBoxPlayer): MenuEntryView[]
```

What this player would see right now, in menu order, with the text already in their language. Each has `id`, `label`, `description`, `glyph`, `section`, `confirm` and `key`.

## `open`

```ts
open(player: SpellBoxPlayer): void
```

Opens the quick menu on their screen.

## Events

| Event | Arguments | |
| --- | --- | --- |
| `menu:ready` | none | sb-menu started. `onMenu` listens to this for you. |

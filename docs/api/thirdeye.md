# 3rd eye

<div class="api-meta"><span class="tag server">Server</span><span class="tag">SpellBoxThirdEyeApi</span></div>

The `eye` export of [`sb-3rdeye`](/modules/sb-3rdeye). Put your own options on whatever players look at.

```ts
import { getThirdEye } from '@spellbox/sdk';

const eye = getThirdEye();   // undefined when the server doesn't run sb-3rdeye

eye?.addGlobalNpc([
  { name: 'greet', label: 'Say hello', icon: 'chat', distance: 250,
    onSelect: ({ player }) => player.notify('They nod back.') },
], { resource: 'my-resource' });
```

That's the whole integration. Hold Alt, look at any NPC within 2.5 m, click, then click **Say hello**.

Always pass `{ resource: '<your resource name>' }`. Your options then go away by themselves when your resource stops or restarts, so you never end up with doubles.

## Targets

Every call takes one option or a list of them, and returns an id.

| Call | Puts options on |
| --- | --- |
| `addGlobalPlayer(options, meta?)` | Every other player, never yourself. `ctx.target` is their character. |
| `addGlobalNpc(options, meta?)` | Every NPC |
| `addGlobalBeast(options, meta?)` | Every beast |
| `addGlobalObject(options, meta?)` | Every world object (prop) |
| `addGlobalCharacter(options, meta?)` | Every scripted character |
| `addEntity(ids, options, meta?)` | Particular entities, by network id |
| `addModel(models, options, meta?)` | World objects by mesh path. `meta.match` is `'exact'` (the default) or `'contains'`. Covers props other resources spawn later, too. |
| `addLevelObject(keys, options, meta?)` | The map's own placed objects (benches, chests, doors). Turn on `/3rdeye debug`, look at one, and its key shows in the server console. |
| `addSphereZone({ center, radius, areaId? }, options, meta?)` | Any surface you look at inside a sphere |
| `addBoxZone({ center, size, heading?, areaId? }, options, meta?)` | Any surface inside a box, turned `heading` degrees |
| `add(target, options, meta?)` | The general form behind all of those |

When one thing matches several registrations (a barrel with `addEntity`, `addModel` and `addGlobalObject` options) the player sees all of them in one menu. Distances are in centimetres. Add `areaId: 'Overland'` (or a dungeon's) to a zone when the same coordinates exist on more than one map.

`meta` is `{ resource?, id?, match? }`. With an `id`, adding again under the same id replaces the old one, which is handy for options you rebuild.

```ts
type EyeTarget =
  | { type: 'global'; entityType: 'player' | 'npc' | 'worldObject' | 'beast' | 'character' | 'any' }
  | { type: 'entity'; ids: number[] }
  | { type: 'model'; models: string[]; match?: 'exact' | 'contains' }
  | { type: 'levelObject'; keys: string[] }
  | { type: 'sphere'; center: EyeVec3; radius: number; areaId?: string }
  | { type: 'box'; center: EyeVec3; size: EyeVec3; heading?: number; areaId?: string };
```

Something that makes no sense (a sphere with no radius, two options with one name) throws a readable `sb-3rdeye: ...` error from the call, so you find out when your resource starts.

## An option

```ts
interface EyeOption {
  name: string;                 // unique within this call
  label: string;                // what the menu says, or a locale key (translated per viewer)
  icon?: string;                // a glyph name, an emoji, or an image URL
  distance?: number;            // cm, default config.defaultDistance
  order?: number;               // lower first, then alphabetical
  args?: unknown;               // anything, handed back to you
  canInteract?: (ctx) => boolean | Promise<boolean>;
  disabled?: boolean | string | ((ctx) => boolean | string | null | undefined | Promise<...>);
  onSelect?: (ctx) => void | Promise<void>;   // runs on the server
  serverEvent?: string;         // sb.on(serverEvent, (ctx) => ...)
  clientEvent?: string;         // pushed to their client
}
```

On the server, `label` can be one of your [locale keys](/api/i18n): each player sees it in their own language. Anything that isn't a key shows exactly as written. Options added on the client are shown as written, so translate them there with your `t()`.

You can put `onSelect`, `serverEvent` and `clientEvent` on one option. They run in that order.

`icon` can be any of Spell-Box's [glyphs](/build/glyphs) by name, the same hand-inked pictures the rest of Spell-Box uses (`wave`, `coins`, `satchel`, `potion`, `key`, `paw` and the rest). An image works too, like `fw://resources/my-res/ui/icon.png`.

## The context

Every `canInteract` and `onSelect` gets this:

| Field | What it is |
| --- | --- |
| `player` | The [player](/api/player) doing the looking. |
| `target` | When it's another player, their character. `null` for everything else. |
| `entity` | `{ type, id, position, modelPath }` of what's under the eye, or `null` for zones and level objects. A plain copy: look the live game object up by `id` if you need it. |
| `hit` | `{ entity, levelObject, location }` from the eye's ray. |
| `distance` | Player to target in cm, measured on the server. |
| `registrationId`, `option`, `args` | Which option this is. |

`canInteract` runs when they look (to decide what to show) and again when they pick (in case things changed). Keep it quick. If it throws or takes longer than `canInteractTimeoutMs` (250 ms), the option stays hidden.

Options keep the order you registered them in between looks, however long each `canInteract` takes. The menu then sorts them by `order` and label.

## Greyed-out options

Sometimes the player should know an option is there even though they can't use it right now. That's `disabled`:

```ts
{
  name: 'buy_round',
  label: 'Buy a round',
  icon: 'goblet',
  disabled: (ctx) => ctx.player.money.get('purse') < 500 ? 'Not enough coin' : false,
  onSelect: (ctx) => { /* ... */ },
}
```

- `true` greys it out with a generic reason.
- A string is the reason shown under it. On the server it can be one of your [locale keys](/api/i18n), so each player reads it in their own language.
- A function (sync or async) decides on every look. Return a string or `true` to grey it out, or anything falsy to leave it usable.

`disabled` runs after `canInteract` says yes, so an option you hide stays hidden. The row stays on the menu, greyed out, with the reason underneath, and the keyboard skips over it. If a client tries to pick it anyway, the server refuses and tells the player the reason. A `disabled` function that's too slow to answer counts as greyed out, never as let through.

It's on the SDK's `EyeOption` type, so TypeScript knows about it.

## Opening your own screen

The eye's menu is just the list. For anything bigger (a shop, a conversation, a crafting table) use `clientEvent` and open your own [managed view](/api/views-and-focus) on the client:

```ts
// server
eye?.addEntity(shopkeeper.id, [
  { name: 'shop', label: 'Browse the shelves', icon: 'potion', clientEvent: 'honeydukes:open', args: { shop: 'honeydukes' } },
], { resource: 'honeydukes' });
```

```ts
// client
getSpellBoxClient().on('honeydukes:open', ({ args }) => openShop(args.shop));
```

Anything your screen sends back goes through a [callback](/core/events-and-callbacks), so check it there like any other client message.

## Different options for each side

`canInteract` sees both players, so each one can see something different. A duel invite:

```ts
const asked = new Map<string, string>(); // who was asked -> who asked

eye?.addGlobalPlayer([
  { name: 'duel', label: 'Challenge to a duel', icon: 'wand',
    canInteract: ({ target }) => !!target && !asked.has(target.citizenId),
    onSelect: ({ player, target }) => {
      asked.set(target!.citizenId, player.citizenId);
      target!.notify(`${player.data.charinfo.firstName} challenges you. Look at them and accept.`);
      setTimeout(() => asked.delete(target!.citizenId), 30_000);
    } },
  { name: 'accept', label: 'Accept the duel', icon: 'shield',
    // Only the one who was asked sees this, and only while looking at whoever asked.
    canInteract: ({ player, target }) => asked.get(player.citizenId) === target?.citizenId,
    onSelect: ({ player, target }) => { asked.delete(player.citizenId); startDuel(target!, player); } },
], { resource: 'my-duels' });
```

State-dependent options work the same way: give a door a **Lock** option that only shows when it's open and an **Unlock** one that only shows when it's locked.

## Taking options away

```ts
const id = eye.addGlobalNpc([...], { resource: 'my-resource' });

eye.removeOption(id, 'greet');      // one option (the registration goes once it's empty)
eye.remove(id);                     // the whole registration
eye.removeResource('my-resource');  // everything from a resource
```

With `meta.resource` set, all of that happens by itself when your resource stops.

## `setPlayerEnabled`

```ts
setPlayerEnabled(player: SpellBoxPlayer, enabled: boolean): void
```

Shuts the eye for one player (cuffed, in a cutscene, mid-duel) until you turn it back on.

## `list`

Every registration, for debugging: `{ id, resource, target, options }[]`. The `/3rdeye list` command prints the same.

## On the client

A client script can add options only that player sees, for things that need no server (a sound, a little message):

```ts
const eye = Imports.get('sb-3rdeye')?.eye as SpellBoxThirdEyeClientApi | undefined;

eye?.addLocal({ type: 'global', entityType: 'beast' }, [
  { name: 'admire', label: 'Admire', icon: 'paw', onSelect: () => Game.notify('What a magnificent beast.') },
  { name: 'snap', label: 'Take a picture', event: 'camera:snap' },          // this client's own bus
  { name: 'report', label: 'Report', serverEvent: 'reports:beast' },        // Events.emitServer(...)
], { resource: 'my-resource' });
```

Every target works except `model`. Local options are checked on that client only, so never put anything that changes the game behind one without checking it again on the server.

| Client export | Does |
| --- | --- |
| `addLocal(target, options, meta?)` | Adds local options, returns an id |
| `removeLocal(id)` | Takes them away |
| `setEnabled(on, holder?)` | Holds the eye shut while your own screen is open. Each holder counts on its own, so two resources can't fight over it. |
| `isActive()` | Whether the eye is open right now |
| `close()` | Shuts the eye and its menu |

## How it stays honest

- The client only ever says "I'm looking at X, at this spot". The server checks X exists, isn't the player, and is within reach of where the server sees them, then runs `canInteract` and sends back only what passed.
- When they pick, the server starts over: the target still exists and still matches, the distance from the server's own positions, and `canInteract` again. Only then does `onSelect` run. A client can only pick something the server offered on its last look, and only once.
- Looks are rate limited per player (`resolvePerSecond`) and need a character in play.
- The client only asks the server about kinds of things something is registered for. The server sends each client a short summary of those kinds when they join, and again (the `sb-3rdeye:interest` push) whenever registrations change it.
- Your handlers still own their own rules: can they afford it, is there room in their satchel. If yours asks the player something first, check again afterwards. People walk off.

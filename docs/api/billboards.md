# Billboards

<div class="api-meta"><span class="tag server">Server</span><span class="tag">SpellBoxBillboardsApi</span></div>

The `billboards` export of [`sb-billboards`](/modules/sb-billboards). Put boards up from your own resource: a shop that hangs its sign when it opens, a wanted poster when someone gets a bounty, a notice when an event starts.

```ts
import { getBillboards } from '@spellbox/sdk';

const boards = getBillboards();   // undefined when the server doesn't run sb-billboards
```

Everything goes through the same checks staff get: the model has to exist, the content has to be fine, and the server has to be under `maxBoards`. Methods that can be refused hand back `{ ok: false, reason }` with a reason you can show.

## `create`

```ts
create(board: {
  model: string;                              // a model name from the Models tab or config
  centre: { x: number; y: number; z: number }; // the middle of the picture, world cm
  facing: number;                             // compass direction the picture faces, degrees (0 = +X)
  scale?: number;                             // default 1
  content: BillboardContent;
  label?: string;                             // the name staff see in the list
  area?: string;                              // the map, default "Overland"
}): Promise<{ ok: true; id: string } | { ok: false; reason: string }>
```

```ts
const r = await boards.create({
  model: 'shop_sign',
  centre: { x: 12034, y: -5521, z: 880 },
  facing: 90,
  content: { kind: 'template', template: 'sign', fields: { title: 'Tomes & Scrolls', subtitle: 'Fine books' } },
  label: 'Tomes & Scrolls',
});
if (r.ok) myShop.boardId = r.id;
```

Use `/getloc` to find a spot. Its `yaw` is the way you were facing, so a board facing you back is `yaw + 180`.

## What goes on a board

```ts
type BillboardContent =
  | { kind: 'template'; template: 'notice' | 'wanted' | 'sign' | 'prophet' | 'housecup';
      fields: Record<string, string>; animated?: boolean; width?: number; height?: number }
  | { kind: 'link'; url: string; fit?: 'cover' | 'contain'; width?: number; height?: number }
  | { kind: 'image'; file: string }            // a file in sb-billboards/images/
  | { kind: 'url'; url: string; width?: number; height?: number };
```

The design fields:

| Design | Fields |
| --- | --- |
| `notice` | `title`, `body`, `footer` |
| `wanted` | `name`, `crime`, `reward`, `picture` (an https link, optional) |
| `sign` | `title`, `subtitle`, `since` |
| `prophet` | `headline`, `body`, `picture` |
| `housecup` | `title`. The standings fill themselves in from sb-school. |

A blank line in `body` starts a new paragraph. `width` and `height` are the texture size in pixels (16 to 4096); each design has a sensible default, so leave them out unless the board is an odd shape.

For `link`, Imgur page links are turned into the picture itself, `.gifv` plays as a clip, and GIFs animate. `cover` fills the board and crops the edges, `contain` shows all of it.

## `update`

```ts
update(id: string, changes: { content?: BillboardContent; label?: string; scale?: number }): Promise<{ ok: true } | { ok: false; reason: string }>
```

Changes what's on it, its name or its size. A resize keeps the middle of the picture where it was.

```ts
await boards.update(id, { content: { kind: 'link', url: 'https://i.imgur.com/AbC123.gif' } });
```

## `move`

```ts
move(id: string, to: { centre: { x: number; y: number; z: number }; facing: number; area?: string }): Promise<{ ok: true } | { ok: false; reason: string }>
```

## `remove`

```ts
remove(id: string): Promise<boolean>
```

`false` when there was no such board.

## `list`, `get` and `models`

```ts
list(): BillboardInfo[]
get(id: string): BillboardInfo | undefined
models(): Record<string, BillboardModelInfo>
```

```ts
interface BillboardInfo {
  id: string;           // like "b7k2qm"
  model: string;
  label: string;
  area: string;
  centre: { x: number; y: number; z: number };
  facing: number;
  scale: number;
  content: BillboardContent;
  entity: number;       // the mesh's network id right now (changes when it's turned or goes to another map), 0 while not spawned
}
```

## Events

`billboards:placed` (`board, by`) when a board goes up, moves or changes (staff undoing a change counts too), and `billboards:removed` (`id, by`) when one comes down. `by` is the staff member's session source, or `0` when a resource did it. See [events](/reference/events#billboards).

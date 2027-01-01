# Daily Prophet

<div class="api-meta"><span class="tag server">Server</span><span class="tag">SpellBoxProphetApi</span></div>

The `prophet` export of [`sb-prophet`](/modules/sb-prophet). File a story from your own resource, read what's in print, open the paper on someone's screen or put a copy in their satchel.

```ts
import { getProphet } from '@spellbox/sdk';

const prophet = getProphet();   // undefined when the server doesn't run sb-prophet
```

Every amount is in Knuts.

## A quick example

```ts
import { getProphet } from '@spellbox/sdk';

const prophet = getProphet();

// A wanted notice. It goes on the editors' desk like any other story.
await prophet?.file({
  headline: 'WANTED: the Hogsmeade pie thief',
  body: 'A reward of fifty Galleons is offered.\n\nAnyone with information should owl the Auror Office.',
  section: 'ministry',
  byline: 'Auror Office',
});

// Everyone who finishes your quest gets today's paper.
await prophet?.give(player);

sb.on('prophet:published', (edition) => {
  console.log(`Issue No. ${edition.number}: ${edition.headline}`);
});
```

## Reading editions

```ts
latest(): Promise<ProphetEditionInfo | null>
edition(number: number): Promise<ProphetEditionInfo | null>
editions(limit?: number): Promise<Omit<ProphetEditionInfo, 'articles'>[]>
```

`latest()` is the newest edition still on sale, or `null` before the first one. `editions()` is newest first, without the stories.

```ts
interface ProphetEditionInfo {
  number: number;
  headline: string;      // the front page headline
  publishedAt: string;   // ISO date
  publishedBy: string;
  price: number;         // the cover price, in Knuts
  sold: number;          // copies sold at newsstands and delivered by owl
  pulled: boolean;       // taken off sale
  articles: ProphetArticleInfo[];   // in page order, the ones still in print
}

interface ProphetArticleInfo {
  ref: string;           // a short reference like P-7KQ2M
  headline: string;
  strap: string;         // the line under the headline
  section: 'news' | 'ministry' | 'hogwarts' | 'sport' | 'society' | 'opinion' | 'notices';
  byline: string;
  authorId: string;      // citizen id of the writer, '' for a story a resource filed
  status: 'draft' | 'submitted' | 'returned' | 'approved' | 'published' | 'spiked' | 'pulled';
  edition: number | null;
}
```

You get the facts about a story, not its text. To show someone the paper, use `open`.

## `file`

```ts
file(story: ProphetWireStory): Promise<{ ok: true; ref: string } | { ok: false; reason: string }>

interface ProphetWireStory {
  headline: string;
  body: string;          // plain text. A blank line starts a new paragraph
  strap?: string;
  section?: ProphetSection;   // default 'news'
  byline?: string;            // default "Daily Prophet staff"
  pictures?: { url: string; caption?: string }[];
}
```

Files a story on the editors' desk. An editor still decides whether it runs, so your resource can't put words in the paper by itself. The headline, the length and the picture links are checked the same way a reporter's are, and `reason` says what was wrong.

## `open` and `give`

```ts
open(player, edition?: number): Promise<Result>
give(player, edition?: number): Promise<Result>
```

`open` shows an edition on their screen, all of it, whether they bought it or not. `give` puts a copy in their satchel for free. Both default to the newest edition, and fail when there isn't one or it's been withdrawn.

## Staff

```ts
isStaff(player): boolean
powers(player): string[]
```

`isStaff` is true for anyone on the paper, whatever their grade. `powers` is what they may do in the newsroom right now: `write`, `review`, `publish`, `manage`, `staff`, `till`, and `mod` for server staff with `admin.prophet`.

## `stands` and `price`

```ts
stands(): ProphetStandInfo[]   // { id, label, area, x, y, z, reach }
price(): number                // what the next edition will cost, in Knuts
```

## Events

| Event | Arguments | When |
| --- | --- | --- |
| `prophet:submitted` | `article` | A reporter handed a story in, or a resource filed one. |
| `prophet:published` | `edition` | An edition went to press. |
| `prophet:pulled` | `edition, articleRef, reason` | A printed story was withdrawn. `articleRef` is `null` when it's the whole edition. |
| `prophet:bought` | `player, edition, price, standId` | Someone bought a copy. `standId` is `null` for a delivery by owl, and `player` is `null` when the subscriber was offline. |

```ts
sb.on('prophet:bought', (player, edition, price, standId) => {
  if (player && standId) player.notify('Mind the ink, it is still wet.');
});
```

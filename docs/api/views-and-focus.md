# Managed views & focus

<div class="api-meta"><span class="tag client">Client</span></div>

How a client script makes a web view and takes the mouse and keyboard without ever leaving the cursor behind. The why is on [The focus manager](/core/focus-manager); the how-to is [Client scripts & web views](/build/client-and-ui). This page is the reference.

## `createManagedView`

```ts
function createManagedView(core: SpellBoxClientApi, options: ManagedViewOptions): ManagedView
```

Makes a full-screen web view that goes through the focus manager. Use it in place of `Web.createView`.

```ts
import { createManagedView, getSpellBoxClient } from '@spellbox/sdk';

const view = createManagedView(getSpellBoxClient(), {
  resource: 'honeydukes',
  name: 'shop',
  zIndex: 30,
  url: 'fw://resources/honeydukes/dist/ui/index.html',
  onRevoked: () => view.emit('close'),
});
```

### Options

```ts
interface ManagedViewOptions {
  resource: string;
  name: string;
  url: string;
  zIndex: number;
  replay?: string[];
  onRevoked?: () => void;
  onReset?: () => void;
}
```

| Option | Does |
| --- | --- |
| `resource` | Your resource's name. Shown in `sbcheck`. |
| `name` | What this view is: `"shop"`, `"scoreboard"`. Shown in `sbcheck`. |
| `url` | The page, as `fw://resources/<your-resource>/...`. |
| `zIndex` | Stacking order. It's also the view's priority: when two screens want input, the higher one gets it. |
| `replay` | Events whose last payload is sent again if the view ever has to be rebuilt. Good for a HUD's state. |
| `onRevoked` | The manager took input away without you asking, like a character loading over a pre-game screen. Close your screen. |
| `onReset` | The view was rebuilt after misbehaving, and the page is fresh. Reset whatever "is it open" state you keep. |

### What you get back

```ts
interface ManagedView {
  readonly id: number;
  readonly open: boolean;
  emit(event: string, payload?: unknown): void;
  on(event: string, handler: (payload: any) => void): void;
  take(kind: 'gate' | 'screen', reason?: string): void;
  give(): void;
  destroy(): void;
}
```

#### `view.id`

The underlying web view id, or `-1` if it couldn't be made or has been destroyed.

#### `view.open`

`true` while this view has asked for input and not given it back.

#### `view.emit`

```ts
emit(event: string, payload?: unknown): void
```

Sends an event to the page. Anything sent before the page has said `ready` is queued and delivered in order. For events listed in `replay` only the latest one waits in the queue (a HUD pushed fifty times while its page loads sends one message, not fifty). The queue holds 500 messages at most; past that the oldest are dropped, with one warning in the client console.

#### `view.on`

```ts
on(event: string, handler: (payload: any) => void): void
```

Listens for an event from the page. The payload arrives already parsed. A handler that throws is logged and doesn't break the view.

#### `view.take`

```ts
take(kind: 'gate' | 'screen', reason?: string): void
```

Asks for the mouse and keyboard.

| Kind | Use for |
| --- | --- |
| `'screen'` | Something a player opens while playing. |
| `'gate'` | Something that only exists before a character is in play. It loses input the moment a character loads. |

`reason` is a few words for `sbcheck`, like `'sweet shop'`.

#### `view.give`

```ts
give(): void
```

Gives input back. Safe to call twice, or without having taken it.

#### `view.destroy`

```ts
destroy(): void
```

Gone for good: no view, no input, nothing left behind.

## What the page has to do

| The page | Why |
| --- | --- |
| Sends `ready` once loaded | Until then, everything you `emit` is held back. |
| Sends `sb:input` with `{ t: 'a key' }` or `{ t: 'a click' }` when it gets input | So a page that still gets input after closing is caught. |
| Blurs its focused element on the `sb:blur` event | So a text box in a closed page can't keep the keyboard. |
| Sends `sb:error` with `{ message, stack }` when the page has a script error | So it shows up in the player's [error box](/core/error-box), labelled with your resource and view name. |

There's copy-and-paste code for all three in [Client scripts & web views](/build/client-and-ui#be-a-good-citizen-two-more-lines).

## The focus manager

```ts
const focus = getSpellBoxClient().focus;
```

This is what `createManagedView` talks to. You only need it directly if you're managing a view some other way.

```ts
interface SpellBoxFocusApi {
  register(info: FocusViewInfo, apply: (focused: boolean, why: FocusWhy) => void, describe?: () => FocusViewDetails): number;
  unregister(id: number): void;
  claim(id: number, kind: FocusKind, reason?: string): FocusOrder;
  release(id: number): FocusOrder;
  stray(id: number, what: string): StrayAction;
  report(): FocusReport;
}
```

### `focus.register`

Tells the manager about a view and returns an id for the other calls.

```ts
interface FocusViewInfo { resource: string; name: string; priority: number }
```

`apply` must do the real work: `Web.focusView(view, focused)`. The manager calls it when *something else* changes who has input (another screen, a character loading, the tidy-up after the last screen closes). It's never called from inside your own `claim`, `release` or `stray`; those return what to do instead.

`why` is one of `'claim' | 'release' | 'revoked' | 'sweep' | 'stray' | 'outranked'`.

### `focus.claim` / `focus.release`

Ask for input, and give it back. Both return a `FocusOrder`, and you do what it says:

```ts
interface FocusOrder { focused?: boolean; why?: FocusWhy }
```

An empty order means nothing changes: you're waiting behind a higher screen, or you already have input.

### `focus.stray`

```ts
stray(id: number, what: string): 'ok' | 'unfocus' | 'reset'
```

Call it when your page reports a key or click. `'unfocus'` means unfocus your view again. `'reset'` means destroy and rebuild it.

### `focus.report`

```ts
report(): FocusReport
```

The full picture: who has input, every registered view, and a short log of recent events. It's what `sbcheck` prints.

```ts
interface FocusReport {
  inPlay: boolean;
  owner: string | null;              // "resource/view", or null when the game has input
  controlsLocked: boolean | string;
  chatOpen: boolean | string;
  gameKeysMsAgo: number | null;
  views: FocusViewState[];
  log: string[];
}
```

### Reading a report

Two helpers turn a report into words:

```ts
import { describeFocus, focusProblems } from '@spellbox/sdk';

focusProblems(report);   // string[]: what's wrong, empty when the game has input
describeFocus(report);   // string[]: the whole report, one line each
```

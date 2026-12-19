# UI (sb-ui)

<div class="api-meta"><span class="tag client">Client</span><span class="tag">SpellBoxUiApi</span></div>

The `ui` export of [`sb-ui`](/modules/sb-ui): notifications, menus, text input, the progress bar and the HUD's tracker, from client code.

```ts
import { getSpellBoxUi } from '@spellbox/sdk';

const ui = getSpellBoxUi();   // undefined when the server runs a different UI
```

::: tip From the server, use the player
`player.notify(...)` and `await player.ui.menu(...)` do the same things and are usually what you want. See [the player](/api/player#talking-to-the-player). This page is for client scripts.
:::

## `notify`

```ts
notify(message: string, kind?: 'info' | 'success' | 'error'): void
```

```ts
ui?.notify('The owl post has arrived.');
ui?.notify('Purchase complete.', 'success');
ui?.notify("You can't do that here.", 'error');
```

sb-ui also draws a `'warning'` toast (`'warn'` works too) in its own amber colour with a warning glyph. The SDK's type only lists the three kinds above for now, so cast the kind if TypeScript complains (`'warning' as 'info'`). Sending the same message again while its toast is still up bumps a ×2, ×3 count on that toast instead of stacking another one.

## `menu`

```ts
menu(title: string, items: MenuItem[], subtitle?: string): Promise<string | null>
```

Shows a menu and resolves with the picked item's `value`, or `null` if it was closed.

```ts
const pick = await ui?.menu('Floo Network', [
  { label: 'Diagon Alley', value: 'diagon' },
  { label: 'Hogsmeade', description: 'The Three Broomsticks', value: 'hogsmeade' },
], 'Speak clearly');
```

## `input`

```ts
input(title: string, label: string, placeholder?: string): Promise<string | null>
```

Asks for a line of text. `null` if cancelled.

## `progress`

```ts
progress(label: string, ms: number): Promise<boolean>
```

Shows a progress bar. `true` when it fills, `false` if cancelled.

## `cancelProgress`

```ts
cancelProgress(): void
```

Stops the bar that's showing. Its promise resolves `false`.

## `track`

```ts
track(key: string, entry: HudTrack | null): void
```

Puts a line on the HUD's tracker, under the purse, or takes it off with `null`. The same as [`player.ui.track`](/api/player#player-ui-track) on the server, which has the details.

```ts
ui?.track('owlery:delivery', { title: 'Deliver the letter', detail: 'To Hogsmeade', icon: 'pin', endsInMs: 5 * 60_000 });
```

## Replacing sb-ui

Write your own resource that exports `ui` with these six functions and everything else keeps working. The details are on the [`sb-ui` page](/modules/sb-ui#making-it-your-own).

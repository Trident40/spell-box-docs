# UI (sb-ui)

<div class="api-meta"><span class="tag client">Client</span><span class="tag">SpellBoxUiApi</span></div>

The `ui` export of [`sb-ui`](/modules/sb-ui): notifications, menus, text input and the progress bar, from client code.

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

## Replacing sb-ui

Write your own resource that exports `ui` with these five functions and everything else keeps working. The details are on the [`sb-ui` page](/modules/sb-ui#making-it-your-own).

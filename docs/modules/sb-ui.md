# sb-ui

<div class="api-meta"><span class="tag client">Client</span></div>

The bits of UI you see while playing: the HUD in the top right (your house and year, or your job, plus your Galleons, Sickles and Knuts), the notifications, the side menu, the text input and the progress bar.

<figure>
  <img src="/img/hud.jpg" alt="The Spell-Box HUD and a menu, in game" loading="lazy">
  <figcaption>The HUD, a notification and a menu.</figcaption>
</figure>

It's all one web view in the midnight-and-gold Spell-Box look, and it's purely client side. `sb-core` tells it what to show and it sends the answers back.

## How you use it

Mostly you don't call `sb-ui` at all. You call the player from the server, and `sb-ui` is what draws it:

```ts
player.notify('The owl post has arrived.', 'info');

const pick = await player.ui.menu('Honeydukes', [
  { label: 'Sugar Quill', description: '3 Sickles', value: 'sugar_quill' },
  { label: 'Chocolate Frog', description: '5 Sickles', value: 'chocolate_frog' },
], 'Sweets for every occasion');

const name = await player.ui.input('Name your owl', 'Name', 'Hedwig');
const done = await player.ui.progress('Wrapping it up...', 3000);
```

From client code, use its export directly:

```ts
import { getSpellBoxUi } from '@spellbox/sdk';

getSpellBoxUi()?.notify('Sweets!', 'success');
```

Everything on the export is on the [UI API page](/api/ui).

## The pieces

| Piece | What it's for |
| --- | --- |
| HUD | Who you are and what's in your purse (and vault, for graduates). Updates itself. |
| Notifications | Toasts in three flavours: `info`, `success` and `error`. |
| Menu | A titled list. The player picks one or closes it. |
| Input | One line of text with a label. |
| Progress bar | A timed bar the player can cancel. |

The HUD gets out of the way on its own when the game's pause menu is open and while the character screen is showing.

## Making it your own

You can restyle it, or throw it out and write your own. If you replace it, keep the `ui` export (`notify`, `menu`, `input`, `progress`, `cancelProgress`) so everything else keeps working, and listen to these pushes from `sb-core`'s client:

| Push | What to do |
| --- | --- |
| `notify` | Show a toast: `{ message, kind }`. |
| `ui` | The server is waiting on a menu, input or progress bar. Answer with `getSpellBoxClient().respond(id, value)`. |
| `characters` | Character select is open, so hide your HUD. |

The player's data arrives through `getSpellBoxClient().onPlayerData(...)`.

```ts
const client = getSpellBoxClient();

client.on('notify', ({ message, kind }) => showToast(message, kind));
client.on('ui', async (request) => {
  // request is { id, kind: 'menu' | 'input' | 'progress', ...whatever that kind needs }
  const answer = await drawIt(request);
  client.respond(request.id, answer);
});
client.onPlayerData((data) => drawHud(data));
```

Make your view with [`createManagedView`](/build/client-and-ui) so input is handled properly.

## Config and commands

None. There's nothing to set up.

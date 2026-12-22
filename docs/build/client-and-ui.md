# Client scripts & web views

Menus, inputs and progress bars from the server cover a lot. When you want a screen of your own (a shop window, a noticeboard, a Quidditch scoreboard) you need three pieces:

```
your web page  ◀──────▶  your client script  ◀──────▶  your server script
   (the UI)      events      (in the game)     callbacks    (the rules)
                                                & pushes
```

## Tell ArcaneMP about the files

In `package.json`, list the client script and every file the client needs to download:

```json
"mafiahub": {
  "serverScripts": ["dist/server.js"],
  "clientScripts": ["dist/client.js"],
  "files": ["dist/client.js", "dist/ui/**"],
  "resourceDependencies": [{ "name": "sb-core" }]
}
```

And build three bundles. The client script is an IIFE (it runs in the game's own JavaScript engine, not Node), and so is the page script:

```sh
esbuild server/main.ts --bundle --platform=node    --target=node22    --format=cjs  --outfile=dist/server.js
esbuild client/main.ts --bundle --platform=neutral --target=es2022    --format=iife --outfile=dist/client.js
esbuild ui/app.ts      --bundle --platform=browser --target=chrome110 --format=iife --outfile=dist/ui/app.js
```

## The server: a callback and a push

```ts
// server/main.ts
import { coins, waitForSpellBox } from '@spellbox/sdk';

const STOCK = [{ id: 'sugar_quill', label: 'Sugar Quill', price: coins(0, 3) }];

waitForSpellBox().then((sb) => {
  sb.callbacks.register('honeydukes:stock', () => STOCK);

  sb.callbacks.register('honeydukes:buy', (player, item) => {
    const entry = STOCK.find((s) => s.id === item);
    if (!entry) return { ok: false, reason: "We don't sell that." };
    if (!player.money.remove('purse', entry.price, `Honeydukes: ${entry.label}`)) return { ok: false, reason: 'Your purse is a little light.' };
    player.items.add(entry.id, 1);
    return { ok: true };
  }, {
    perSecond: 2,
    validate: (i) => { if (typeof i !== 'string' || i.length > 40) throw new Error('bad item'); return i; },
  });

  // Open the shop from the server, e.g. from a command
  sb.commands.register('sweets', { help: 'Visit Honeydukes' }, (player) => player?.push('honeydukes:open'));
});
```

Notice the client only ever sends *which item*. The price comes from the server's own list.

## The client: a managed view

```ts
// client/main.ts
import { createManagedView, getSpellBoxClient } from '@spellbox/sdk';

const core = getSpellBoxClient();

const view = createManagedView(core, {
  resource: 'honeydukes',
  name: 'shop',
  zIndex: 30,
  url: 'fw://resources/honeydukes/dist/ui/index.html',
  onRevoked: () => close(),     // input was taken back, so close up
});

async function open() {
  view.emit('open', await core.callbacks.trigger('honeydukes:stock'));
  view.take('screen', 'sweet shop');   // the mouse and keyboard are ours
}

function close() {
  view.emit('close');
  view.give();                         // ...and back to the game
}

// from the server
core.on('honeydukes:open', open);

// from the page
view.on('close', close);
view.on('buy', async ({ item }) => {
  const result = await core.callbacks.trigger('honeydukes:buy', item);
  view.emit('result', result);
});

// going back to character select should close it too
core.on('characters', close);
```

`createManagedView` is doing a lot of quiet work there:

- Everything you `emit` is held until the page says it's ready.
- Payloads from the page arrive already parsed.
- Input goes through [the focus manager](/core/focus-manager), so it's always given back, and only one screen has it at a time.
- A handler that throws is logged and doesn't take the view down with it.

::: danger Please don't
Don't call `Web.focusView` or `Game.lockControls` yourself. One forgotten unfocus and the player is standing there with a cursor on screen and a character that won't move, and it's miserable to track down.
:::

Pick a `zIndex` that makes sense next to the built-in screens:

| View | zIndex |
| --- | --- |
| The satchel | 15 |
| The HUD, menus and toasts | 20 |
| Your screens | 30 and up is a safe place to start |

## The page

A page talks to its client script with two functions. The game gives every web view a global `callEvent(name, json)` for sending, and delivers what the client emits as ordinary DOM events on `window`.

```html
<!-- ui/index.html -->
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><link rel="stylesheet" href="style.css"></head>
<body>
  <div id="shop" hidden></div>
  <script src="app.js"></script>
</body>
</html>
```

```ts
// ui/app.ts
declare function callEvent(name: string, payloadJson: string): void;

const send = (name: string, payload: unknown = {}) => callEvent(name, JSON.stringify(payload));
// Only messages from the client. Some names you'll want ('input', 'reset', 'error') are also the
// browser's own events, and those bubble up to window: typing in a text box fires 'input' on every key.
const on = (name: string, fn: (detail: any) => void) =>
  window.addEventListener(name, (e) => {
    if (e instanceof UIEvent || (e.target instanceof Node && e.target !== document)) return;
    fn((e as CustomEvent).detail);
  });

const shop = document.querySelector<HTMLElement>('#shop')!;

on('open', (stock) => {
  shop.replaceChildren(...stock.map((s: any) => {
    const b = document.createElement('button');
    b.textContent = s.label;
    b.onclick = () => send('buy', { item: s.id });
    return b;
  }));
  shop.hidden = false;
});

on('close', () => { shop.hidden = true; });
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') send('close'); });

// 1. Tell the client the page is loaded. Nothing is delivered until you do.
send('ready');
```

### Be a good citizen: two more lines

The focus manager catches pages that still get input after they've closed, but it can only do that if pages say when they get a key or a click. And a text box left focused in a closed page can hang on to the keyboard, so pages should let go when asked.

Add this to your page and you're playing by the same rules as every built-in screen:

```ts
// 2. Report input, at most a few times a second
let last = 0;
const tell = (t: string) => { if (Date.now() - last > 250) { last = Date.now(); send('sb:input', { t }); } };
window.addEventListener('keydown', () => tell('a key'), true);
window.addEventListener('mousedown', () => tell('a click'), true);

// 3. Let go of the keyboard when the screen closes
window.addEventListener('sb:blur', () => (document.activeElement as HTMLElement | null)?.blur?.());
```

::: tip Working inside the Spell-Box repo?
Then import `send`, `on`, `$` and `el` from `@spellbox/ui-kit` and you get all of that for free, plus the theme, the fonts and the house crests. The build script copies `theme.css`, the fonts and the crest pictures (`crests/<House>.webp`) next to your page. `crest(house)` gives you Spell-Box's house crest art, or a drawn shield if there's no house or the picture can't load (`drawnCrest(house)` always gives the shield). For icons and labels, use Spell-Box's own [glyphs and badges](/build/glyphs) so your screens match the rest.

`on(name, fn)` returns a function that stops listening, handy for a panel you build and throw away. The kit starts loading the Spell-Box fonts straight away and puts an `sb-fonts` class on `<html>` once they're in, so you can hold back anything that would jump when the fonts swap (`html:not(.sb-fonts) .title { visibility: hidden; }`).
:::

## Reading the character on the client

No callback needed. The character's data is kept in sync for you:

```ts
const data = core.getPlayerData();          // undefined before a character is picked
core.onPlayerData((d) => view.emit('purse', d.money.purse));
```

## Notifications and menus from client code

```ts
import { getSpellBoxUi } from '@spellbox/sdk';

getSpellBoxUi()?.notify('Sweets!', 'success');
const pick = await getSpellBoxUi()?.menu('Honeydukes', [{ label: 'Sugar Quill', value: 'sugar_quill' }]);
```

It's `undefined` on a server that runs a different UI, hence the `?.`.

## A screen that's always there

For something like a HUD that never takes input, just don't call `take`. List the events that carry its state in `replay`, and if the view ever has to be rebuilt, the last payload of each is sent again:

```ts
const hud = createManagedView(core, {
  resource: 'quidditch', name: 'scoreboard', zIndex: 12,
  url: 'fw://resources/quidditch/dist/ui/index.html',
  replay: ['score'],
});

core.on('quidditch:score', (score) => hud.emit('score', score));
```

## Making it look like Spell-Box

If you want your screen to sit nicely next to the built-in ones, here's the palette:

| | |
| --- | --- |
| Background | midnight navy, `#0e0f1f` to `#07070f`, usually as translucent glass |
| Gold | `#d4af37`, highlights `#f4dc8a`, shadows `#8a6d1f` |
| Text | `#f3ead6`, dimmed `#a99f8a` |
| Headings | Cinzel, uppercase, generous letter-spacing |
| Body | Cormorant Garamond |

Both fonts are under the SIL Open Font License, so you can ship them with your resource.

## Testing without the game

Open your `dist/ui/index.html` in a normal browser. `callEvent` won't exist there, so wrap it in a `try`, and fire the events yourself from the console:

```js
window.dispatchEvent(new CustomEvent('open', { detail: [{ id: 'sugar_quill', label: 'Sugar Quill' }] }));
```

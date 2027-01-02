# The focus manager

This is the part of the core that decides which screen has the mouse and keyboard. If you never build your own web view you can skip this page. If you do, read it first. It'll save you a horrible afternoon.

## The problem it solves

ArcaneMP lets any resource focus a web view, which gives that page the cursor and the keyboard. Focus is easy to take and very easy to forget to give back. One missed "unfocus" on one code path, and the player is standing in the castle with a cursor on screen and a character that won't move.

With twenty-eight resources all opening screens, "everyone please remember to unfocus" isn't a plan. So in Spell-Box nobody focuses anything themselves. Every screen asks one manager, and the manager always takes input back.

## The rules

**One view has input at a time.** If two screens are open, the one with the higher `zIndex` has it. When that one closes, the other gets it back.

**Input always comes back to the game.** When the last screen closes, every Spell-Box view is unfocused, and then again a few more times over the next few seconds in case the game missed it.

**A character in play beats a pre-game screen.** Login and character select are "gates". The moment a character loads, every gate loses input, even one that forgot to close itself.

**A page that still gets input after closing is caught.** Pages report the keys and clicks they receive. If a closed page is still getting them, it's unfocused again. If it keeps happening, the view is thrown away and rebuilt fresh.

**No control locks.** Spell-Box never calls `Game.lockControls`. A focused view already has the input, and a lock is one more thing that can be left behind.

## Gates and screens

Every claim on input is one of two kinds:

| Kind | For | What's special |
| --- | --- | --- |
| `'gate'` | Things that only exist before a character is in play: a login, a character select. | Revoked automatically when a character loads. |
| `'screen'` | Anything a player opens while playing: a menu, the satchel, your shop. | Kept until you give it back. |

## Using it: `createManagedView`

You don't talk to the manager directly. You make your view with `createManagedView` from the SDK, in place of `Web.createView`, and it handles the conversation for you.

```ts
import { createManagedView, getSpellBoxClient } from '@spellbox/sdk';

const view = createManagedView(getSpellBoxClient(), {
  resource: 'honeydukes',
  name: 'shop',
  zIndex: 30,
  url: 'fw://resources/honeydukes/dist/ui/index.html',
  onRevoked: () => view.emit('close'),   // the manager took input back, so close your screen
});

view.on('buy', ({ item }) => { /* from the page, payload already parsed */ });
view.emit('stock', stock);               // to the page, held until the page says 'ready'

view.take('screen', 'sweet shop');       // the mouse and keyboard are yours
view.give();                             // ...and back to the game. Calling it twice is fine.
```

That's the whole dance: `take` when you open, `give` when you close.

::: danger Two things not to do
Don't call `Web.focusView` yourself, and don't call `Game.lockControls`. Both go round the manager, and both are exactly how cursors get stuck.
:::

There's a full walkthrough, including the page side, in [Client scripts & web views](/build/client-and-ui).

## What your page needs to do

Two small things:

1. Send `ready` once it has loaded. Until then, everything you `emit` is queued.
2. Use `send` and `on` from `@spellbox/ui-kit`. The kit quietly does the reporting the manager relies on: it says when the page gets a key or a click, and it lets go of any focused text box when told the screen has closed.

```ts
import { on, send } from '@spellbox/ui-kit';

on('stock', (stock) => render(stock));
send('ready');
```

## When a cursor does get stuck: `sbcheck`

Type `sbcheck` in the server console (or `sbcheck 3` for the player with session number 3). It asks the player's game and prints what it finds, in plain words:

```
Input: HELD. honeydukes/shop holds the mouse and keyboard (screen: sweet shop).
Movement keys last reached the game: 42s ago | Control lock: no | Chat open: no
  sb-ui/hud (view 1): closed, visible, last key/click never
  honeydukes/shop (view 4): HAS INPUT, visible, last key/click 3s ago
```

That tells you straight away which resource has input and why. Players can type `/sbcheck` in chat for the same report, which is handy for bug reports.

When everything's fine it says so:

```
Input: Spell-Box holds nothing. No screen is open, no page has the keyboard, no control lock.
```

If it reports a control lock, that belongs to a resource outside Spell-Box.

The clients keep an eye on themselves as well. If a character loads and something is still holding input a few seconds later, the client tells the server and a warning turns up in your console without anybody asking.

## The low-level API

If you're writing something unusual and `createManagedView` doesn't fit, the manager itself is at `getSpellBoxClient().focus`: `register`, `claim`, `release`, `stray`, `unregister` and `report`. It's documented on the [managed views & focus](/api/views-and-focus#the-focus-manager) page. Nine times out of ten you want the managed view.

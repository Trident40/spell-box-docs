# Client

<div class="api-meta"><span class="tag client">Client</span><span class="tag">SpellBoxClientApi</span></div>

The client half of `sb-core`. Apart from the [error box](/core/error-box) it draws nothing. It keeps the local copy of the character, runs callbacks, and hands everything the server pushes to whoever's listening.

```ts
import { getSpellBoxClient } from '@spellbox/sdk';

const core = getSpellBoxClient();
```

It throws if `sb-core` isn't running, so list `sb-core` in your `resourceDependencies`.

## Player data

### `getPlayerData`

```ts
getPlayerData(): PlayerData | undefined
```

The latest copy of the character this player is playing, or `undefined` before one is picked.

### `onPlayerData`

```ts
onPlayerData(handler: (data: PlayerData) => void): Unsubscribe
```

Called every time the character's data changes. If there's already a character in play, your handler is called straight away with the current data.

```ts
core.onPlayerData((data) => {
  view.emit('purse', data.money.purse);
});
```

::: info It's a copy
This is for *showing* things. A client can't change its character by editing this object. Changes happen on the server.
:::

## Pushes

### `on`

```ts
on(event: string, handler: (payload: any) => void): Unsubscribe
on<K extends keyof SpellBoxClientEvents>(event: K, handler: (payload: SpellBoxClientEvents[K]) => void): Unsubscribe
```

Listens for something the server sent with [`player.push`](/api/player#player-push) or `sb.push`. The payloads of the core's own `data`, `notify` and `signedIn` are typed (`SpellBoxClientEvents`); your own events are `any`.

```ts
core.on('honeydukes:restocked', ({ item }) => { /* ... */ });
```

If a push arrived before anyone was listening, the most recent one for that event is handed to the first listener that subscribes. So the order client scripts start in doesn't matter.

### Pushes the core sends

| Event | Payload | When |
| --- | --- | --- |
| `notify` | `{ message, kind }` | `player.notify(...)` was called. `sb-ui` shows it. |
| `ui` | `{ id, kind, ... }` | The server is waiting on a menu, input or progress bar. |
| `characters` | | The player is at character select. Close your screens. |
| `login` | See [sb-login](/modules/sb-login#building-on-it) | The login screen's state. Leave this one to the login screen: an unheard push goes to the first listener only. |
| `signedIn` | `{}` | The player is past the login screen (or the server has none). Their character list follows. Listen to this, not `login`, if you want to know they're in. |
| `error`, `errors:setup`, `errors:open`, `errors:test` | | The [error box](/core/error-box). sb-core handles these itself. |
| `lang` | `LanguageState` | The player's language changed (or they just joined). Use `core.onLanguage` or [`createClientTranslator`](/api/i18n#client) rather than listening yourself. |

## Callbacks

### `callbacks.trigger`

```ts
callbacks.trigger<O = unknown>(name: string, input?: unknown, timeoutMs?: number): Promise<O>
```

Calls a handler registered on the server with [`sb.callbacks.register`](/api/server#sb-callbacks-register) and resolves with what it returned.

```ts
const stock = await core.callbacks.trigger<Stock[]>('honeydukes:stock');
```

It rejects if the server refuses (rate limited, bad input, no character in play, the handler threw) or if there's no answer within `timeoutMs` (ten seconds by default). So wrap it:

```ts
try {
  const result = await core.callbacks.trigger('honeydukes:buy', item);
} catch (e) {
  view.emit('error', { message: 'Something went wrong.' });
}
```

## Answering the server

### `respond`

```ts
respond(requestId: number, value: unknown): void
```

Answers a server-side `player.ui.*` request. Only `sb-ui`, or your replacement for it, needs this. See [making sb-ui your own](/modules/sb-ui#making-it-your-own).

## Focus

### `focus`

```ts
focus: SpellBoxFocusApi
```

Who has the mouse and keyboard. You normally go through [`createManagedView`](/api/views-and-focus) and never touch this directly.

## Errors

### `errors`

```ts
errors: {
  report(input: ErrorInput): void;
  open(): void;
  list(): ErrorEntry[];
}
```

The [error box](/core/error-box). `report` shows an error in the player's red box and sends it to the server console; `open` opens the error log, the same as **F10**; `list` is what's in the log, newest first.

```ts
core.errors.report({ resource: 'honeydukes', message: 'No stock list', context: 'shop', stack: err.stack });
```

`ErrorInput` is `{ message, stack?, resource?, side?, context? }`. Only `message` is needed.

### `catchErrors`

```ts
import { catchErrors } from '@spellbox/sdk';
catchErrors(resource: string): (input: ErrorInput) => void
```

Not on `core` itself but the SDK helper you'll want: call it first thing in your client script and everything that goes wrong in it lands in the error box labelled with your resource. It hooks `console.error`, `Events.on` / `once` handlers and timers, and changes nothing about how they run. Returns the same `report` function as above, with your resource filled in.


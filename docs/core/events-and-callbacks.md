# Events, callbacks & pushes

There are four ways for code to talk to other code in Spell-Box. Each has one job, so picking the right one is easy.

| I want to... | Use | Direction |
| --- | --- | --- |
| Know when something happened | An **event** | Server ↔ server, across resources |
| Ask the server something from the client | A **callback** | Client → server → client |
| Tell one player's client something | A **push** | Server → client |
| Let players or staff type something | A **command** | Chat or console → server |

## Events

The shared event bus is how resources hear about each other without knowing about each other. The core fires events when things happen to accounts and characters, the modules fire their own, and you can do both.

```ts
sb.on('player:loaded', (player) => {
  player.notify(`Good to see you, ${player.data.charinfo.firstName}.`);
});

sb.on('player:moneyChanged', (player, account, balance, delta, reason) => { /* ... */ });
sb.on('player:graduated', (player) => { /* sb-school */ });
sb.on('school:houseCupWon', (winners, standings) => { /* sb-school */ });
```

`sb.on` hands back a function that stops listening:

```ts
const stop = sb.on('player:loaded', handler);
stop();
```

A listener that throws gets logged and doesn't break anyone else's. Your editor autocompletes the names and types the arguments for you. The complete list is on the [events reference](/reference/events).

### Firing your own

This is how other people get to build on *your* resource. Fire events on the same bus and prefix them with your resource's name:

```ts
sb.emit('honeydukes:sold', player, 'sugar_quill', price);

// ...and in someone else's resource
sb.on('honeydukes:sold', (player, item, price) => { /* a loyalty card, maybe */ });
```

## Callbacks

When your client script or web page needs something from the server, it asks with a callback and awaits the answer.

On the server:

```ts
sb.callbacks.register('honeydukes:stock', (player) => {
  return getStock();
});
```

On the client:

```ts
import { getSpellBoxClient } from '@spellbox/sdk';

const stock = await getSpellBoxClient().callbacks.trigger('honeydukes:stock');
```

### They're guarded for you

Clients can send anything they like, as fast as they like. So every callback is:

- **Rate limited** per player and per callback. Five a second unless you say otherwise.
- **Only answered for a character in play.** Your handler always gets a real `player`.
- **Validated**, if you give it a `validate` function. Do. It runs before your handler, and whatever it returns is what your handler receives.

```ts
sb.callbacks.register('honeydukes:buy', (player, item) => buy(player, item), {
  perSecond: 2,
  validate: (input) => {
    if (typeof input !== 'string' || input.length > 40) throw new Error('bad item');
    return input;
  },
});
```

If a handler throws, the client gets a plain "something went wrong" and the details stay in your server log, where players can't read them.

::: danger Never trust what arrives
A callback's input is whatever the client felt like sending. Send *what they want* (`'sugar_quill'`) and work out *what it costs* on the server. Never accept a price, an amount, or another player's id as fact.
:::

### Before a character is picked

Screens that exist before a character is in play (a character select of your own, say) use `registerPreLogin`. The handler gets the `source` instead of a player:

```ts
sb.callbacks.registerPreLogin('mychars:list', (source) => sb.characters.list(source));
```

## Pushes

Going the other way. To send something to one player's client:

```ts
// server
player.push('honeydukes:restocked', { item: 'sugar_quill' });

// client
getSpellBoxClient().on('honeydukes:restocked', ({ item }) => { /* ... */ });
```

For a player who hasn't picked a character yet, there's `sb.push(source, event, payload)`.

Start order on the client doesn't matter: if a push arrives before anything is listening, the latest one for that event is kept and handed over as soon as someone subscribes.

The character's own data doesn't need a push. It's synced automatically:

```ts
const client = getSpellBoxClient();
client.getPlayerData();                    // the latest copy, or undefined before one is picked
client.onPlayerData((data) => redraw(data)); // every time it changes
```

## Commands

Chat commands for players and staff:

```ts
sb.commands.register('owl', { help: '/owl <message>', graduatesOnly: true }, (player, args, source) => {
  player!.notify(`Your owl flies off with: ${args.join(' ')}`);
});
```

| Option | Does |
| --- | --- |
| `help` | The line shown in `/help`. |
| `permission` | Only accounts with this permission can run it. |
| `studentsOnly` / `graduatesOnly` | Checks the character's stage for you. |
| `preLogin` | Works before a character is picked. `player` is `undefined` then. |

Spell-Box does the checks and sends the "you can't do that" message before your handler runs. `/help` lists every command a player is allowed to use, from every resource.

And for the server console:

```ts
sb.console.register('honeydukes', (args) => {
  if (args[0] === 'restock') restock();
});
```

## Asking the player something

One more, because it's the nicest part of the API. From the server, you can open a menu, a text box or a progress bar on a player's screen and just `await` the answer:

```ts
const choice = await player.ui.menu('The Leaky Cauldron', [
  { label: 'A room for the night', description: '1 Galleon', value: 'room' },
  { label: 'Butterbeer', description: '2 Sickles', value: 'butterbeer' },
]);

const name = await player.ui.input('Name your owl', 'Name');
const finished = await player.ui.progress('Brewing...', 5000);
```

What comes back can be trusted:

- A menu only ever gives you a `value` you offered, or `null` if they closed it.
- Answers only count from the player you asked.
- If they disconnect, everything resolves to `null` or `false`.

[`sb-ui`](/modules/sb-ui) is what draws these. On a server without it, a menu times out to `null` after two minutes, so always handle "no answer".

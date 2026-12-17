# Your first resource

So you want to build something on top of Spell-Box? Nice. This is the guide I wish existed when I started poking at ArcaneMP resources.

The short version: your resource depends on `sb-core`, you grab the API with `waitForSpellBox()`, and from then on you've got players, money, jobs, the school record, items, events, callbacks and the UI. Everything's typed, so your editor will tell you what's there.

Worth knowing up front: the built-in modules use the exact same API you do. There's no secret back door. If you can see a built-in resource do something, yours can too.

::: tip In a hurry?
Copy `examples/ollivanders` from the Spell-Box repo (a little wand shop) and start changing things. There's a [line-by-line walkthrough](/build/ollivanders) of it.
:::

## 1. Set up

The SDK lives in the Spell-Box repo, in `packages/sdk`, and isn't on npm. Copy that folder into your project (call it `spellbox-sdk`) and install it from there along with the build tools:

```sh
mkdir honeydukes && cd honeydukes
npm init -y
cp -r path/to/spell-box/packages/sdk ./spellbox-sdk
rm spellbox-sdk/tsconfig.json
npm i -D ./spellbox-sdk @hogwartsmp/types esbuild typescript @types/node
```

(That `tsconfig.json` only makes sense inside the Spell-Box repo, and esbuild grumbles about it anywhere else.)

When you update Spell-Box, copy the new `packages/sdk` over the old one so your types match the server.

Your `package.json` needs a `mafiahub` block so ArcaneMP knows how to load the resource, and `sb-core` has to start first:

```json
{
  "name": "honeydukes",
  "version": "1.0.0",
  "main": "dist/server.js",
  "scripts": {
    "build": "esbuild server/main.ts --bundle --platform=node --target=node22 --format=cjs --outfile=dist/server.js"
  },
  "mafiahub": {
    "serverScripts": ["dist/server.js"],
    "resourceDependencies": [{ "name": "sb-core" }, { "name": "sb-ui" }]
  }
}
```

List `sb-ui` too if you use menus or notifications, since that's what draws them.

The build bundles everything into one CommonJS file, SDK included, so there's nothing to install on the server.

A `tsconfig.json` gets your editor (and `npx tsc` if you like checking) seeing the SDK and the game's types:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "skipLibCheck": true,
    "noEmit": true,
    "types": ["node", "@hogwartsmp/types/server"]
  },
  "include": ["server"]
}
```

## 2. Say hello

Make `server/main.ts`:

```ts
import { waitForSpellBox } from '@spellbox/sdk';

waitForSpellBox().then((sb) => {
  sb.on('player:loaded', (player) => {
    const { firstName } = player.data.charinfo;
    player.notify(player.data.stage === 'student'
      ? `Welcome back to Hogwarts, ${firstName}!`
      : `Good to see you, ${firstName}.`);
  });
});
```

Why wait? `sb-core` connects to the database before it's ready, which can take a moment. `waitForSpellBox()` resolves as soon as it's up. (`getSpellBox()` also exists, for when you know it's already running.)

Build it, drop the folder next to the `sb-*` ones in your server's `resources`, and restart:

```sh
npm run build
```

Join, pick a character, and you'll get your toast.

## 3. Add a command

```ts
sb.commands.register('sweets', { help: 'See what Honeydukes has in' }, async (player) => {
  if (!player) return;
  player.notify('Honeydukes is open!');
});
```

`/help` picks it up automatically. Options like `graduatesOnly`, `studentsOnly` and `permission` are checked for you before your handler runs. See [commands](/core/events-and-callbacks#commands).

## 4. Sell something

Let's make it a real shop. An item of our own, a menu, and taking payment:

```ts
import { coins, formatCoins, waitForSpellBox } from '@spellbox/sdk';

const PRICE = coins(0, 3);   // 3 Sickles

waitForSpellBox().then((sb) => {
  sb.items.define('sugar_quill', {
    label: 'Sugar Quill', weight: 10, stack: true, usable: true, consume: true,
    description: 'Looks like a quill. Tastes much better.',
  });

  sb.items.useable('sugar_quill', (player) => {
    player.notify('Sweet. Nobody noticed you chewing it in class.');
  });

  sb.commands.register('sweets', { help: 'Visit Honeydukes' }, async (player) => {
    if (!player) return;

    const pick = await player.ui.menu('Honeydukes', [
      { label: 'Sugar Quill', description: formatCoins(PRICE), value: 'sugar_quill' },
      { label: 'Just looking', value: 'leave' },
    ]);
    if (pick !== 'sugar_quill') return;

    if (!player.money.remove('purse', PRICE, 'Honeydukes: sugar quill')) {
      return player.notify(`That's ${formatCoins(PRICE)}. Your purse is a little light.`, 'error');
    }
    if (!player.items.add('sugar_quill', 1)) {
      player.money.add('purse', PRICE, 'Honeydukes refund: pockets full');
      return player.notify('Your pockets are full.', 'error');
    }
    player.notify('One Sugar Quill. Enjoy!', 'success');
  });
});
```

That's a working shop in about thirty lines. Notice what you *didn't* write: saving, syncing the purse to the HUD, logging the money, stopping a negative balance, or making sure the menu answer came from the right player.

## 5. Remember things

Metadata sticks to the character and saves with them:

```ts
const bought = player.metadata.get<number>('honeydukes:quills') ?? 0;
player.metadata.set('honeydukes:quills', bought + 1);

if (bought + 1 === 10) player.notify("That's your tenth. Have one on the house!");
```

Prefix your keys with your resource name so you don't stomp on anyone else's.

## 6. React to the rest of the server

```ts
sb.on('player:graduated', (player) => {
  player.items.add('sugar_quill', 5);
  player.notify('An owl from Honeydukes: "Congratulations! A little something for the journey."');
});
```

The full list of events is on the [events reference](/reference/events).

## Using the other modules

The optional modules have their own APIs. They come back `undefined` when a server doesn't run that module, so check:

```ts
import { coins, getGringotts, getJobs, getSchool, getSpells } from '@spellbox/sdk';

getSchool()?.awardPoints(player, 5, 'helped a lost first year');
getSpells()?.grant(player, 'Alohomora');
await getGringotts()?.transfer(player, 'AB12CD34', coins(10), 'my share of the Butterbeer');
getJobs()?.apply(player, 'three_broomsticks');
```

If your resource can't work without one, list it in `resourceDependencies` as well.

## Where to go from here

<div class="cards">
  <a class="card" href="./ollivanders"><b>Ollivanders</b><span>A complete example resource, explained.</span></a>
  <a class="card" href="./config"><b>Config</b><span>Give server owners a file to edit.</span></a>
  <a class="card" href="./database"><b>Your own tables</b><span>Migrations and queries.</span></a>
  <a class="card" href="./client-and-ui"><b>Client & web views</b><span>Your own screen, done properly.</span></a>
  <a class="card" href="./recipes"><b>Recipes</b><span>Short answers to "how do I...".</span></a>
  <a class="card" href="./house-rules"><b>House rules</b><span>The habits that keep a server safe.</span></a>
</div>

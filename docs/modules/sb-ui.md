# sb-ui

<div class="api-meta"><span class="tag client">Client</span><span class="tag">Server</span></div>

Everything you see while playing: the HUD, the notifications, the side menu, the text input and the progress bar. One web view in the midnight-and-gold Spell-Box look. `sb-core` tells it what to show and it sends the answers back. Its server half only reads `config/hud.json` and hands it to each player's HUD.

<figure>
  <img src="/img/hud.jpg" alt="The Spell-Box HUD on a student: location, clock, name card, purse, the lesson that's on, health and breath" loading="lazy">
  <figcaption>A third year on her way to Charms.</figcaption>
</figure>

## The HUD

**Top right**

- **Where and when.** Hogwarts Castle (and which floor), Hogsmeade or the Highlands, read off the game's minimap. Next to it the castle clock, when [`sb-school`](/modules/sb-school#the-school-day) runs the game's time, with a sun by day and a moon at night.
- **The name card.** The house crest (Spell-Box's own crest art, swappable with [`crests`](#config)), name, their session number (the one people type in commands), then house and year, or for grown-ups their job and an **On duty** tag.
- **The purse.** Galleons, Sickles and Knuts. Money coming in glints and floats off as "+ 3S"; money going out does the same in red. Grown-ups get their Gringotts vault underneath.
- **The tracker.** Lines other resources keep on screen with a countdown. `sb-school` puts the lesson that's on there, then lunch, free time and curfew. Yours can too, see [below](#putting-things-on-the-tracker).

**Bottom middle**, clear of the game's minimap

- **Health**, straight from the game. A hit leaves a pale trail that drains after a beat, healing glows, and at a quarter or less the heart beats and the edges of the screen pulse red.
- **Breath** (stamina). Spell-Box's own: sprinting, jumping and dodging spend it, and it comes back once you stop. Run it dry and you're **winded**, with no sprinting until about a third is back. It tucks itself away when full.
- **Broom and mount.** The broom's boost meter while you fly, and your Hippogriff's or Thestral's health while you ride.
- A small Spell-Box mark under the meters, or your server's name.

<figure>
  <img src="/img/hud-adult.jpg" alt="The HUD on an Auror on duty, flying a broom" loading="lazy">
  <figcaption>An Auror on patrol, on a broom.</figcaption>
</figure>

Going down darkens the screen and shows **Gravely wounded** until you're back up. The whole HUD fades out while the game's pause menu is open, while the character screen is showing, and while another resource's screen is up (the satchel, a shop: anything that claims the screen with `createManagedView`), and it scales with the screen's height.

<figure>
  <img src="/img/hud-low.jpg" alt="Low health, winded, riding a Thestral" loading="lazy">
  <figcaption>Low on health and out of breath, on a Thestral.</figcaption>
</figure>

## Config

`config/hud.json`, written with the defaults on first start. Every setting is in the [config reference](/reference/config#hud-json).

```json
{
  "health": { "show": true, "numbers": true, "lowAt": 25 },
  "stamina": { "enabled": true, "max": 100, "sprintPerSecond": 12, "jumpCost": 6, "dodgeCost": 10, "regenPerSecond": 18, "regenDelay": 1.2, "windedBelow": 30 },
  "mounts": true,
  "location": true,
  "clock": true,
  "tracker": true,
  "session": true,
  "brand": { "show": true, "text": "" },
  "scale": 1,
  "vitals": "bottom-centre",
  "crests": "crests/{house}.webp",
  "hideGameHud": []
}
```

A few worth knowing:

- `brand.text` is where your server's name goes.
- `stamina.enabled: false` drops the breath meter and gives sprinting back to the game.
- `vitals: "bottom-left"` moves the meters into the corner, if your players turn the minimap off.
- `crests` is where the house crests come from, with `{house}` in it. The default is the four crests that ship in sb-ui's `dist/ui/crests/` (character select and creation use the same art). Drop your own files over them, or point it at an address. If a picture doesn't load, a drawn shield shows.
- `hideGameHud` hides pieces of the game's own HUD while playing. When a character loads, the client console lists the names the game knows.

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

### Putting things on the tracker

```ts
player.ui.track('honeydukes:shift', {
  title: 'Shift at Honeydukes',
  detail: 'Restock the shelves',
  icon: 'briefcase',
  endsInMs: 20 * 60_000,
});

player.ui.track('honeydukes:shift', null); // take it off
```

Same key, same line: sending it again replaces it. With `startsInMs` it counts down to the start, then to the end, and it drops off a moment after it ends. The icon can be any of Spell-Box's [glyphs](/build/glyphs) by name (`bell`, `book`, `goblet`, `hourglass`, `case`, `potion`...); a name it doesn't know shows the star. Up to four lines show at once.

## The pieces

| Piece | What it's for |
| --- | --- |
| HUD | Who you are, your purse, health, breath, where you are, the time, and what's on. Updates itself. |
| Notifications | Toasts in three flavours: `info`, `success` and `error`. |
| Menu | A titled list. The player picks one or closes it. |
| Input | One line of text with a label. |
| Progress bar | A timed bar the player can cancel. |

## Making it your own

You can restyle it, or throw it out and write your own. If you replace it, keep the `ui` export (`notify`, `menu`, `input`, `progress`, `cancelProgress`, `track`) so everything else keeps working, and listen to these pushes from `sb-core`'s client:

| Push | What to do |
| --- | --- |
| `notify` | Show a toast: `{ message, kind }`. |
| `ui` | The server is waiting on a menu, input or progress bar. Answer with `getSpellBoxClient().respond(id, value)`. |
| `characters` | Character select is open, so hide your HUD. |
| `hud:track` | A tracker line: `{ key, title, detail?, icon?, startsInMs?, endsInMs? }`, or `{ key, off: true }`. |
| `hud:clock` | The game's time: `{ minute, perSecond }`, minutes after midnight and game minutes per real second. |
| `sb-ui:hud` | sb-ui's own config and the player's session number. |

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

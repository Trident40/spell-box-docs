# sb-ui

<div class="api-meta"><span class="tag client">Client</span><span class="tag">Server</span></div>

Everything you see while playing: the HUD, the notifications, the side menu, the text input and the progress bar. One web view in the midnight-and-gold Spell-Box look. `sb-core` tells it what to show and it sends the answers back. The server sends each player their HUD settings and filters the list of nearby speakers.

<figure>
  <img src="/img/hud.jpg" alt="The Spell-Box HUD on a student: location, clock, name card, purse, the lesson that's on, health and breath" loading="lazy">
  <figcaption>A third year on her way to Charms.</figcaption>
</figure>

## The HUD

**Top right**

- **Where and when.** Hogwarts Castle (and which floor), Hogsmeade or the Highlands, read off the game's minimap. Next to it the castle clock, when [`sb-school`](/modules/sb-school#the-school-day) runs the game's time, with a sun by day and a moon at night (it swaps over as dusk and dawn come round).
- **The name card.** Name, their session number (the one people type in commands), then one quiet line: house and year for a student ("Ravenclaw · Year 3"), or for grown-ups their job and an **On duty** tag. Want the crest back? [`house.style`](#the-house-line) puts a small one beside the line.
- **The purse.** Galleons, Sickles and Knuts. Money coming in counts the coins up and floats off the difference as "+ 3S"; money going out counts down and does the same in red. Grown-ups get their Gringotts vault underneath.
- **The tracker.** Lines other resources keep on screen with a countdown. `sb-school` puts the lesson that's on there, then lunch, free time and curfew. New lines slide in and finished ones slide out. Yours can go there too, see [below](#putting-things-on-the-tracker).

**Bottom middle**, clear of the game's minimap

- **Your spells.** The four slotted spells in a small row over the health bar, with the spell set (I to IV) beside it. A spell on cooldown dims and a hairline fills back up under it. This row stands in for the game's own spell diamond, which is [hidden by default](#the-game-s-own-hud).
- **Health**, straight from the game. A hit leaves a pale trail that drains after a beat, healing glows, and at a quarter or less the heart beats and the edges of the screen pulse red.
- **Breath** (stamina). Spell-Box's own: sprinting, jumping and dodging spend it, and it comes back once you stop. Run it dry and you're **winded**, with no sprinting until about a third is back. It tucks itself away when full.
- **Broom and mount.** The broom's boost meter while you fly, and your Hippogriff's or Thestral's health while you ride.
- A small Spell-Box mark under the meters, or your server's name.

<figure>
  <img src="/img/hud-adult.jpg" alt="The HUD on an Auror on duty, flying a broom" loading="lazy">
  <figcaption>An Auror on patrol, on a broom.</figcaption>
</figure>

Going down darkens the screen and shows **Gravely wounded** until you're back up. The card steps back and only your health stays: breath, broom and mount meters tuck away until you're on your feet. The whole HUD fades out while the game's pause menu is open, while the character screen is showing, and while another resource's screen is up (the satchel, a shop: anything that claims the screen with `createManagedView`). A side menu slides the name card out of its way, and a text box dims the HUD behind it. It scales with the screen's height, and with its width on narrow screens.

When nothing is happening (full health, full breath, not riding, nothing new in the purse or on the tracker) the meters and the name card fade back after `fadeWhenIdle` seconds, and come straight back the moment anything changes.

The progress bar sits above the meters and moves up with them while you ride, so the two never overlap. The same message arriving again while its toast is still up is counted on that toast (×3) instead of stacking copies.

<figure>
  <img src="/img/hud-low.jpg" alt="Low health, winded, riding a Thestral" loading="lazy">
  <figcaption>Low on health and out of breath, on a Thestral.</figcaption>
</figure>

## Voice chat

When you speak, a gold sound wave appears below your character card. If the game reports your range, you also see Whisper, Normal or Shout. The list below shows up to four nearby speakers, closest first. You only see characters in your area and virtual world who are in range and audible to you. Muted speakers stay off the list.

Both settings default to on, even with an older `config/hud.json`. Set `voice.nearby` to `false` to hide the names or `voice.show` to `false` to hide the whole indicator. These settings only affect the HUD.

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
  "house": { "style": "text" },
  "spells": "auto",
  "voice": { "show": true, "nearby": true },
  "hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false },
  "fadeWhenIdle": 12
}
```

A few worth knowing:

- `brand.text` is where your server's name goes.
- `stamina.enabled: false` drops the breath meter and gives sprinting back to the game.
- `vitals: "bottom-left"` moves the meters into the corner, if your players turn the minimap off.
- `house.style` is how a student's house shows: `"text"`, `"crest"` or `"off"`. See [the house line](#the-house-line).
- `crests` is where the house crests come from (for `house.style: "crest"`), with `{house}` in it. The default is the four crests that ship in sb-ui's `dist/ui/crests/` (character select and creation use the same art). Drop your own files over them, or point it at an address. If a picture doesn't load, a drawn shield shows.
- `hideGameHud` hides the game's own health bar and spell diamond, since ours replace them. See [the game's own HUD](#the-game-s-own-hud).
- `spells` is our row of slotted spells. `"auto"` shows it whenever the game's own spell display is hidden; `true` and `false` force it.
- `fadeWhenIdle` is how many seconds of calm before the meters and the card fade back (0 to 600). `0` keeps them at full strength all the time.

### The house line

Testers found the big crest on the name card a bit much, so the house is now one line under the name.

| `house.style` | What a student sees |
| --- | --- |
| `"text"` (default) | `Ravenclaw · Year 3`, and a thin ribbon in the house colour down the card's edge. |
| `"crest"` | The same line with a small crest beside it. |
| `"off"` | `Year 3` and nothing about the house. |

Before the Sorting it reads `Year 1 · awaiting the Sorting`. Grown-ups have left school: their line is their job (or "Between jobs"), never their house, whatever the style.

<figure>
  <img src="/img/hud-house.png" alt="The name card with the house as a line of text, and with a small crest beside it" loading="lazy">
  <figcaption>"text" on the left, "crest" on the right.</figcaption>
</figure>

### The game's own HUD

Our meters and spell row replace the game's health bar and spell diamond, so those are hidden by default:

```json
"hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false }
```

- `health` and `spells` are separate switches. Turn `spells` off and the game's diamond comes back, and (with `"spells": "auto"`) our row steps aside so you never get two.
- `groups` hides anything else, by the game's exact name for it.
- `useGameSettings` is a fallback, off by default. More on it below.

The game draws its HUD in named groups, and which groups exist is the game's business. sb-ui asks the game for its list, hides the ones named like the health bar and the spell diamond, and leaves anything named like an enemy's bar, the spell lesson, the tool wheel or the minimap alone. The hold is sb-ui's own: it doesn't change the player's HUD options, and the game drops it when they disconnect.

When a character loads, the client console says what it found and what it hid:

```
[sb-ui] the game's HUD groups: Minimap, PlayerHealth, SpellLoadout, ... Hidden: PlayerHealth, SpellLoadout.
```

If nothing in the list looked like the health bar or the spells, the same line says so. Pick the right names from the list and put them in `groups`. If the game really has no group for them, `"useGameSettings": true` switches them off through the player's own HUD options instead and puts those back when the character leaves; it's off by default because the game can save its options while they're changed.

::: tip Updating from 0.2.36 or earlier
Your `hud.json` has `"hideGameHud": []`. That empty list was the old default, so it now means the new one: the game's health and spells are hidden. If you had put group names in the list yourself, it still hides exactly those and nothing else. To keep the game's HUD exactly as it is, set `"hideGameHud": { "health": false, "spells": false }`.
:::

### Keeping it light

The HUD reads the game ten times a second only while something is moving (sprinting, catching your breath, riding, just been hit). Otherwise it's five times a second, and less again while the pause menu is up. Breath is worked out from the real time between reads, so it drains and fills at the same speed whatever the frame rate.

Nothing is sent to the page unless it changed, and the page updates what's already drawn instead of rebuilding it. Animations only move and fade things, and there's no background blur behind the card. If the page ever has to be rebuilt, it gets the meters, settings and tracker straight back.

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
| Notifications | Toasts in four flavours: `info`, `success`, `warning` (or `warn`) and `error`. The same message again while it's up shows as ×2, ×3 on the toast. |
| Menu | A titled list. The player picks one (mouse, arrows, Home/End, Enter) or closes it. |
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

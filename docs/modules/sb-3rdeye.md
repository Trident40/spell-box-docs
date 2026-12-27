# sb-3rdeye

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Hold **Left Alt** and a little eye opens in the middle of your screen. Look at something and, if there's anything you can do with it, the eye wakes up (gold iris, a slow ring of runes) and the options slide out beside it. **Click** to open the menu, then click one, or press its number.

It works on other players, NPCs, beasts, props, the map's own placed objects (benches, chests, doors) and plain spots in the world. Other resources add the options. sb-3rdeye handles the eye, the ray, the menu, the distance checks and the security.

<figure>
  <img src="/img/eye-on-player.jpg" alt="The 3rd eye resting on another player, with their options beside it" loading="lazy">
  <figcaption>Holding Alt on another student. The eye goes gold when there's something to do.</figcaption>
</figure>

## What you can do to other players

Out of the box it already does a fair bit, so a server has something on day one. Look at someone within a couple of metres:

| Option | Who sees it | What happens |
| --- | --- | --- |
| **Introduce yourself** | Everyone | They're told your name. Good manners, and how names get around in RP. |
| **Show your papers** | Everyone | A card pops up on their screen: your name, where you're from, your house and year (students) or your job (graduates), and your level when sb-leveling is running. |
| **Give coin** | Anyone with coin in their purse | Type an amount (`2g 5s`) and it goes purse to purse. 100 Galleons a go at most by default, and if they walk off while you're counting it out, it stays with you. |
| **Hand something over** | Anyone with something in their satchel | Pick an item, say how many. It goes through the satchel's own give, so carry weight counts and nothing can be duplicated. Needs sb-inventory. |
| **Offer them a job** | Bosses | They get the job offer and can say yes or no. Needs sb-jobs. |
| **Manage employee** | Bosses, looking at their own staff | Promote, demote or let them go. Needs sb-jobs. |
| **Award / Take house points** | Prefects (up to 5) and staff with `school.points` (up to 50) | Pick how many, say why, done. Goes on the House Cup record. Needs sb-school. |
| **Mark present**, **Give detention**, **Lift detention**, **Open in the school planner** | Professors and prefects, looking at a student | Added by sb-school itself: see [its page](/modules/sb-school#on-the-3rd-eye). |
| **Who is this? (staff)** | Staff with `admin.lookup` | Session number, Spell-Box id, citizen id, year or job, purse. Works from further off. |

Introductions and papers have a short cooldown per pair, so nobody can spam someone's screen. While it runs the option stays on the list, greyed out, with "Give it a moment" underneath. Every option can be switched off in config, or all of them at once if you'd rather bring your own.

<figure>
  <img src="/img/eye-menu.jpg" alt="The 3rd eye menu open, with numbered options" loading="lazy">
  <figcaption>Click and the menu opens. Pick with the mouse or 1 to 9.</figcaption>
</figure>

## Controls

| Action | Default |
| --- | --- |
| Open the eye | Hold **Left Alt**. Players can move it in the game's Controls, under your server's name. **Tap it twice** and the eye stays open until you press it again, so nobody has to hold a key down. |
| Pick straight away | **1 to 9** pick from the list beside the eye, no menu needed. With only one thing to do, a **left-click** does it. |
| Open the menu | **Left-click** |
| Pick from the menu | Click it, or **1 to 9**, or **↑/↓** (or W/S, Tab and Shift+Tab) then **Enter**. **Home** and **End** jump to the first or last. The arrows wrap round and skip greyed-out options. |
| Sub-menus | An option with a **›** opens more options. **→** or Enter goes in, **Backspace**, **←** or a right-click comes back out. |
| Close | Let go of Alt, **Esc**, **right-click**, or click anywhere else |

Look at something that has options but is too far off and the eye half wakes, with **Draw nearer** and roughly how many metres. Under the eye a short caption says what you're looking at. Walk away from someone with the menu open and the options you're now out of reach for grey out, then come back as you return.

When several resources add options to the same thing, they sit under small headings (**School staff**, **Patrol**, **Gringotts**), so a long list still reads at a glance. The option you pick flashes gold for a moment before the eye shuts, so you can see it landed.

Some options stay on the menu greyed out, with a reason underneath ("Ready again in 12 seconds", "Not enough coin"). They can't be picked until the reason goes away, and one that was only cooling down comes back by itself while you're looking.

Some options ask something first: how much coin, how many, which one, who nearby, or just "are you sure?". Close the question and nothing happens.

While the eye is open only casting is held off, so the click doesn't also throw a spell. You can still walk and look about. The eye stays shut while the satchel, a menu or the chat has the keyboard, and before a character is in play.

## Config

`config/3rdeye.json`. Every field is on the [config reference](/reference/config#_3rdeye-json).

| Setting | Default | What it does |
| --- | --- | --- |
| `key` | `"lalt"` | The default eye key. |
| `mode` | `"hold"` | `"hold"` or `"toggle"`. |
| `selectKey` | `"mouse1"` | Opens the menu. |
| `rayLength` | `1500` | How far the eye sees, in cm. |
| `defaultDistance` | `300` | How close you have to be for an option that doesn't say, in cm. |
| `traceIntervalMs` | `50` | How often the eye looks again while the camera moves, in ms. |
| `idleTraceMs` | `250` | How often it looks again while the camera is still, in ms. |
| `quickPick` | `true` | With exactly one option under the eye, the click runs it instead of opening a one-row menu. |
| `numberKeys` | `true` | 1 to 9 pick from the list beside the eye without opening the menu. |
| `doubleTapLatch` | `true` | In hold mode, two quick taps keep the eye open until the next press. |
| `freezeMovement` | `false` | Stop the player walking while the eye is open. |
| `interactions` | | The built-in player options: each one on or off, reach, coin limit, point limits, cooldown. |

## Commands

| Command | Who | Does |
| --- | --- | --- |
| `/3rdeye list` | `admin.3rdeye` | Everything registered: id, kind, resource, options. |
| `/3rdeye debug` | `admin.3rdeye` | Log what people look at and pick to the server console. Shows the keys of the map's own objects too. |

The same two work in the server console as `3rdeye list` and `3rdeye debug`.

## If the eye doesn't show

- The server console should say `[sb-3rdeye] ready`.
- Check nothing else on the player's PC uses Left Alt. Or set `key` to something else (`"g"`, `"mouse4"`), or `mode` to `"toggle"`.
- The eye stays shut while chat, the satchel or any Spell-Box menu has the keyboard.
- The eye only asks the server about kinds of things that have options registered (players, NPCs, level objects, zones...). Sweeping it across bare floor with nothing registered sends nothing, which is expected.
- Nothing on someone? Turn on `/3rdeye debug`, look at them and watch the console. `0 option(s)` means nothing matched: too far away, or every `canInteract` said no.

## For developers

Adding your own options is one call on the server. Options can sit under a heading, open a sub-menu, ask for an amount, some text, a choice, a nearby player or a yes before they run, and hold themselves off with a cooldown. All of it is on the [3rd eye API page](/api/thirdeye):

- [Targets](/api/thirdeye#targets): players, NPCs, beasts, props, the map's own objects, and spots in the world with a radius.
- [Headings and order](/api/thirdeye#headings-and-order) for when several resources add to the same thing.
- [Sub-menus](/api/thirdeye#sub-menus), [asking first](/api/thirdeye#asking-first) and [cooldowns](/api/thirdeye#cooldowns).
- [Greyed-out options](/api/thirdeye#greyed-out-options) with a reason.
- [How it stays honest](/api/thirdeye#how-it-stays-honest): what the server checks itself.

Pass `{ resource: 'your-resource' }` and your options tidy themselves away when your resource stops. Event: `3rdeye:selected`.

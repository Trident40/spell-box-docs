# sb-inventory

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Your satchel. Press **F6** (or type `/inventory`) and you get a proper inventory screen: 40 slots, a little wax-seal medallion for each item, details on the side, and buttons to use, give or destroy things. How much you're carrying is shown along the bottom.

<figure>
  <img src="/img/satchel.jpg" alt="The satchel" loading="lazy">
  <figcaption>The satchel.</figcaption>
</figure>

## The key

F6 is a proper keybind, so players can change it in the game's Controls screen. It lives in the *Spell-Box* section.

## Giving is safe

When you give something, the item leaves your satchel before it reaches theirs. If their pockets are full it comes straight back. Nothing gets duplicated, however fast anyone clicks.

## Where items come from

Items themselves (labels, weights, descriptions, which ones can be used) live in `sb-core`'s `items.json`, or come from resources. See [Items](/core/items).

Give an item an `image` and the screen uses it in place of the medallion.

## Config

`config/inventory.json`:

| Setting | Default | What it does |
| --- | --- | --- |
| `maxWeight` | `25000` | How much a character can carry, in grams. Gives that would go over are refused. `0` means no limit. |

## Commands

| Command | Does |
| --- | --- |
| `/inventory` | Open the satchel (F6 does too). |
| `/give <id> <slot> [count]` | Hand something to another player. |

## For developers

This module is a screen on top of the core's item API, so there's nothing extra to learn. `player.items.add`, `sb.items.define` and `sb.items.useable` are all you need, and whatever you add shows up in the satchel on its own.

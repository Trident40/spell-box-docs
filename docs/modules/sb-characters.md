# sb-characters

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Character select and creation. When someone joins (or types `/logout`) they get a full-screen page with their characters as cards. They can pick one, delete one (it asks twice), or make a new one in four steps: who they are, their look, the Sorting, and their Hogwarts letter. Or a Ministry letter, if your server lets mature students skip school.

<figure>
  <img src="/img/character-select.jpg" alt="Character select" loading="lazy">
  <figcaption>Character select.</figcaption>
</figure>

## The looking glass

The look step turns the middle of the screen into a standing mirror and points the game camera at the player's own character, so every pick shows up on them live. Drag (or hold `Q` / `E`) to turn them round, scroll to go from full length to a close-up of the face, or hit *Surprise me*.

<figure>
  <img src="/img/looking-glass.jpg" alt="The looking glass, choosing a hair style" loading="lazy">
  <figcaption>Choosing hair in the looking glass.</figcaption>
</figure>

What you can change comes from the game's own creator, so new options show up by themselves when ArcaneMP adds them:

- **Build**: body and the starting preset
- **Face**, **Complexion**, **Eyes**, **Brows**, **Marks**
- **Hair**: style plus colour, from the game's presets or any colour you like
- **Facial hair** and **Spectacles**
- **Voice**: voice one or two and the pitch, with a sample line
- **Finishing touches**: anything else the game offers

The finished look is sent with the new character and saved by `sb-core`. See [looks](/core/characters#looks) for how it's stored and how to change it later.

## The Sorting and the letter

<figure>
  <img src="/img/sorting.jpg" alt="The Sorting step" loading="lazy">
  <figcaption>The Sorting.</figcaption>
</figure>

What the Sorting step shows depends on `sorting` in [`school.json`](/reference/config#school-json): the Hat's decision, a choice of four houses, or a note that a professor will sort them in person. Then the letter arrives, and they're in.

<figure>
  <img src="/img/letter.jpg" alt="The Hogwarts letter" loading="lazy">
  <figcaption>We are pleased to inform you...</figcaption>
</figure>

## The scene

While someone picks or makes a character they're taken somewhere nice to stand: by default the first Floo Flame out in Hogwarts Valley that the game knows (Falbarton Castle, then a few others), at golden hour. Once they pick a character they go wherever they chose to [wake up](#waking-up).

Want your own spot? Walk there with any character and type `/creatorspot` (it needs the `admin.creator` permission, which admins have). It saves the exact place and the way you're facing to `config/creator.json`.

## Waking up

After picking a character, players choose where they wake up.

<figure>
  <img src="/img/wake-up.jpg" alt="Choosing where to wake up" loading="lazy">
  <figcaption>Where will you wake up?</figcaption>
</figure>

- **Where you left off.** Spell-Box remembers where each character was in the open world. It notes their spot every few seconds and writes it down every minute and when they leave. Dungeons and other maps aren't remembered, so someone who logs off inside one wakes up where they last were outside.
- **Your common room**, for students who have been Sorted.
- **Any spot you set up**: a Floo Flame by its name, or an exact place. Out of the box that's Hogsmeade for everyone and the Great Hall for students.

If there's only one choice the screen is skipped. Someone held in a cell or Azkaban by [sb-auror](/modules/sb-auror) skips it too, because they go back to their cell. A Floo spot only shows when the player's game can find that Floo Flame on its map.

From chat, `/play <slot>` wakes them where they left off, and `/play <slot> <where>` picks another spot by its id: `last`, `common_room`, or one of yours that isn't a Floo.

### Setting up spots

Walk to the spot and type `/spawnspot add <id> <name>`, for example `/spawnspot add leaky_cauldron The Leaky Cauldron`. It saves the place and the way you're facing to `config/spawns.json`. `/spawnspot list` shows them and `/spawnspot remove <id>` takes one away. It needs the `admin.spawns` permission, which admins have.

A spot can be kept for students or graduates, for certain jobs (an Auror Office spot for `auror`), or for accounts with a permission. Everything is in [`spawns.json`](/reference/config#spawns-json).

Last locations are kept in their own table, `sb_character_spawns`, one row per character.

## Lining up the camera

The mirror sits in the middle of the screen and the camera frames the character there. If there's a wall behind the camera it moves in and widens the lens on its own.

If your character looks off, open the creator in game and press `F7`. Drag the sliders until they stand nicely in the glass, for both *Full length* and *Close up*, then hit *Copy for creator.json* and paste the result into `config/creator.json`. It's read when the resource starts.

| Field | Means |
| --- | --- |
| `dist` | How far in front of the character the camera stands, in cm. |
| `height` | How high the camera sits, in cm above the player's origin. |
| `pitch` | Tilt, in degrees. Negative looks down. |
| `fov` | Horizontal field of view, in degrees. Lower is more zoomed in. |
| `shift` | Moves the character left (negative) or right on screen, in cm. |

The whole file is on the [config reference](/reference/config#creator-json).

## Commands

All of these except `/logout` and `/spawnspot` work before you've picked a character.

| Command | Does |
| --- | --- |
| `/characters` | List your characters (and open the screen). |
| `/newchar <first> <last> [male\|female] [mature] [house]` | Make a character from chat. |
| `/play <slot> [where]` | Play a character, optionally waking up somewhere else (`last`, `common_room` or a spot id). |
| `/deletechar <slot> confirm` | Delete one, for good. |
| `/logout` | Back to character select. |
| `/creatorspot` | Staff: use where you stand as the character screen scene. |
| `/spawnspot add <id> <name>`, `remove <id>`, `list` | Staff: set up the spots players can wake up at. |
| `/sbcheck` | Says in chat which screen (if any) has your mouse and keyboard. |

## Swapping it out

The rules (slots, name checks, the house, saving) all live in `sb-core` and `sb-school`. This resource just shows the screens and passes picks along, so it's a nice one to rewrite if you want a different look. There's a how-to in [Replacing a built-in module](/build/replacing-a-module).

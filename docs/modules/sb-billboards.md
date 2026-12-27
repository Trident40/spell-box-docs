# sb-billboards

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Put your own signs, posters, notices and live boards anywhere in the world. Staff only.

Placing one feels like building in a survival game: open the panel, pick what goes on the board, hit **Place in the world**, and a glowing gold outline follows your crosshair. It sits flat on walls, stands up on floors and hangs from ceilings. Turn it with the mouse wheel, resize it, nudge it up or down, click, and it's up for everyone. While you aim you also see the real mesh with the picture already on it (only you see that one).

Under the hood each board is a mesh the server spawns for everyone, and every player's game paints the picture onto it with ArcaneMP's `Billboards` API (1.18.2+). The material keeps the game's own lighting, so it looks like it belongs there.

<figure>
  <img src="/img/billboard-placing.jpg" alt="Placing a board: the controls strip" loading="lazy">
  <figcaption>Placing a board. The strip says what it's stuck to and how big it is.</figcaption>
</figure>

## What a board can show

| Kind | What it is | Formats |
| --- | --- | --- |
| **Design** | One of the built-in boards, filled in from the panel: Notice, Wanted poster, Shop sign, Daily Prophet front page, House Cup standings (live). They're animated (candlelight on parchment, gold leaf that catches the light, moving photos, sand pouring into the house glasses). Untick *Animated* for a still one. | - |
| **Picture link** | Your own picture from the web, by link. Imgur page links work too (for an album, open the picture and copy its own link). | PNG, JPEG, **GIF (animated)**, WebP, SVG, AVIF, BMP. Imgur `.gifv` and short `mp4`/`webm` clips play silently on a loop. |
| **Server image** | A file in `sb-billboards/images/` on your server. Restart the resource after adding one. | PNG, JPEG, BMP (that's what the game loads as a plain texture, so no animated GIFs here: use a picture link for those) |
| **Web page** | Any `https://` page, drawn live. Nobody can click it. | Whatever the page does |

<figure>
  <img src="/img/billboard-designs.jpg" alt="The five built-in board designs" loading="lazy">
  <figcaption>The built-in designs: Notice, Wanted poster, Daily Prophet, Shop sign and the live House Cup.</figcaption>
</figure>

Picture shape matters: a 2:1 picture on a 2:1 sign looks right, a square one gets cropped (or letterboxed if you pick *Whole picture*).

## Board models (read this first)

A board needs a mesh from the game that can carry a picture: a sign, a painting, a poster. Spell-Box doesn't ship any mesh paths, because I'd rather you pick ones that actually exist in your build than trust a guess. It takes ten seconds:

1. `/billboard` → **Models** → **Pick from the world**.
2. Aim at a sign or a painting that's part of the world (a blue box shows what you've got) and click.
3. Give it a name and **Save model**.

Spell-Box reads the mesh and its size from the game and guesses which way it faces. If a placed board comes out back to front, hit **Flip** on the model; if the picture doesn't show up, try the other texture names (`Diffuse Map` on signs, `Diffuse` on paintings) or slot 1. Fixing a model moves every board that uses it, so you never have to redo them.

<figure>
  <img src="/img/billboard-model.jpg" alt="Editing a board model" loading="lazy">
  <figcaption>A model picked from the world. Flip fixes one that comes out back to front.</figcaption>
</figure>

You can also put models in `config/billboards.json` if you want them in version control.

## Controls while placing

| Key | Does |
| --- | --- |
| Left mouse / Enter | Put it up |
| Shift + left mouse | Put it up and place another of the same |
| Mouse wheel, Q / E | Turn (hold Shift for 1°) |
| Z / X | Smaller / bigger |
| R / F | Raise / lower (Shift for 1 cm) |
| G | Snap to surfaces on/off (off holds it in the air in front of you) |
| T | Reset turn and height |
| Hold Alt | Walk about without leaving the tool |
| Right mouse / Backspace | Cancel |

Your character doesn't move or cast while you place (the camera still does), so clicks don't fire spells at the wall.

The outline is gold on a good spot, red when there's nothing to stick to, and violet when you've turned snapping off on purpose. Moving a board draws a faint line back to where it hangs now.

## The panel

`/billboard` opens it. **Boards** lists everything that's up, nearest first, with Edit, Move, Copy and Take down, and a search box (press `/`) that looks at the name, what it shows, the model, the id and the map. **New board** is where you fill one in and see it live before it goes up. **Models** is the list of meshes boards can use.

<figure>
  <img src="/img/billboard-panel.jpg" alt="The billboards panel" loading="lazy">
  <figcaption>/billboard: every board, nearest first.</figcaption>
</figure>

<figure>
  <img src="/img/billboard-edit.jpg" alt="Editing a board with a live preview" loading="lazy">
  <figcaption>Editing a board, with a live preview on the right.</figcaption>
</figure>

### Changing boards that are already up

- **Edit** (or look at a board and type `/billboard`) changes what it shows, its name and its size. **Adjust where it hangs** turns it 15° either way, turns it round, or raises and lowers it 10 cm, right where it is, without picking it up.
- **Move** picks it up with the placing tool. **Copy** places another board just like it. A move only sends where the board goes, so a board keeps what it shows even when that kind of content (picture links, say) has been switched off in the config since it went up.
- **Undo** (the button at the top, or Ctrl+Z in the panel) steps back through your own last changes: putting up, editing, moving, taking down. A board you took down comes back with the same id. Each staff member has their own list, `undoSteps` long, and it's forgotten when they leave or the server restarts.
- The form checks what you type as you go, and a half-filled board isn't lost when the panel redraws or you switch tabs.
- Picture links are checked as you paste them: the panel loads the picture, says whether it works and how big it is, picks the matching picture shape for you, and warns about links that won't last (Discord) or aren't the picture itself (Google search results, Pinterest pages, Drive pages).

## Commands

| Command | Who | What |
| --- | --- | --- |
| `/billboard` (also `/billboards`, `/bb`) | `admin.billboards` | Opens the panel. Look at a board first and it opens straight on that board. |
| `sbbillboards list` | server console | Every board with its id |
| `sbbillboards remove <id>` | server console | Takes one down |

The `admin` role already has `admin.*`, so admins have it.

## How boards reach players

Each player's game gets the list of boards once when they join, then only the boards that change. It paints them in by distance: nearest first, a few at a time so walking into a busy street doesn't hitch. Server images go out to `drawDistance`, live boards to `webRange`, and it never paints more than `clientBudget` boards or runs more than `maxLivePages` live ones at once. A board already painted keeps a little extra range before it's dropped, so it doesn't flicker at the edge.

Moving or resizing a board slides the mesh where it is, so players keep the picture they already have. Only a turn or a new map respawns it.

While a player stands still and no board changed, their game skips its distance pass altogether, so hundreds of boards on the server cost nothing between steps.

## Languages

The panel, the placing tool, every message, and the words printed on the designs ("Wanted", "By order of the Ministry of Magic", the Daily Prophet masthead, the House Cup heading) come in all 12 Spell-Box languages. Each player reads a board in their own language, so the same wanted poster says *Gesucht* for one player and *Recherché* for the next. Long words shrink to stay on the sheet.

What staff type into a design (a headline, a name, the text) is shown as typed, and House names on the House Cup board stay as they are.

The lines live in `resources/sb-billboards/locales/` under `billboards.*`. When the server refuses something, the answer carries a `key` and `vars` next to the English `reason`, so your own tools can translate it too.

## Config

`config/billboards.json` (written with the defaults on first start):

| Setting | Default | What it does |
| --- | --- | --- |
| `maxBoards` | `200` | Most boards on the server. Each player's game draws 256 custom textures at most, across every resource. |
| `allowImageLinks` | `true` | Staff can use pictures by link. |
| `allowUrls` | `true` | Staff can put outside web pages on boards. |
| `streamRange` | `30000` | Players this close (cm) get a board's mesh. |
| `drawDistance` | `20000` | Players stop drawing a board beyond this (cm). `0` never stops. |
| `webRange` | `3000` | Live boards (designs, picture links, web pages) only run for players this close (cm). Each live board is a small browser in the background, so keep it modest. Server images ignore this. |
| `collision` | `true` | Players bump into boards. |
| `ghostMesh` | `true` | Show the placer the real mesh while aiming, not just the outline. |
| `houseCupSeconds` | `60` | How often House Cup boards check the standings. `0` turns it off. |
| `clientBudget` | `200` | Most boards one player's game paints at once, nearest first. The game allows 256 custom textures per player across every resource, so leave some room. |
| `maxLivePages` | `24` | Most live boards (designs, picture links, web pages) one player's game runs at once, nearest first. |
| `undoSteps` | `20` | How many of their own changes each staff member can undo. `0` turns undo off. |
| `models` | `{}` | Board models by name: `{ "mesh", "slot", "parameter", "size": { "width", "height", "depth" }, "pivotUp", "faceYaw", "material"? }` |

Boards and models picked in game live in the database (`sb_billboards`, `sb_billboard_models`). The full config reference is on [the config page](/reference/config#billboards-json).

## For developers

Other resources can put boards up, change them and take them down too. See [the Billboards API](/api/billboards).

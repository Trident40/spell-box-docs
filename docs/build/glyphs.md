# Glyphs & badges

Every little picture in Spell-Box (the heart on the HUD, the tabs in the staff menu, the empty slots in the satchel, the options round the 3rd eye) comes from one set of glyphs, drawn in one hand. They're inked with a broad nib, so the lines swell and thin, and the bigger ones carry engraved shading on their shadow side. The badges follow the same idea: ribbons, rubber stamps and blobs of sealing wax instead of coloured pills.

Use them in your own screens and your resource will look like it belongs.

## Glyphs in a page

They live in `@spellbox/ui-kit`, next to `el`, `on` and the rest.

```ts
import { glyph, glyphMarkup, hasGlyph, ornament } from '@spellbox/ui-kit';

button.append(glyph('potion'));            // <svg class="sb-glyph">
header.append(glyph('tower', 'big', true)); // keep the shading
list.innerHTML = glyphMarkup('coins');     // as a string
hasGlyph(name);                            // is it a glyph?
title.after(ornament());                   // the rule under a title
```

A glyph is one colour: it takes the text colour, and it's `1em` square, so `color` and `font-size` are all the styling it needs.

```css
.my-tab .sb-glyph { color: var(--gold); font-size: 20px; }
```

Small glyphs (the default) leave the shading out, because hatching at 16px turns to mush. Pass `true` as the third argument when the glyph is big.

`glyphUrl(name)` gives a glyph as a CSS `url()`, for masks and backgrounds. A few are already set up as CSS variables on every page: `--sb-twinkle`, `--sb-lozenge`, `--sb-coin`, `--sb-bezel` and `--sb-search`.

## Every glyph

The names work anywhere Spell-Box takes an icon name: [3rd eye options](/api/thirdeye), [HUD tracker lines](/modules/sb-ui#putting-things-on-the-tracker) and your own pages.

<div class="glyph-grid">
  <div><img src="/glyphs/alert.svg" alt=""><code>alert</code></div>
  <div><img src="/glyphs/back.svg" alt=""><code>back</code></div>
  <div><img src="/glyphs/backspace.svg" alt=""><code>backspace</code></div>
  <div><img src="/glyphs/beard.svg" alt=""><code>beard</code></div>
  <div><img src="/glyphs/bell.svg" alt=""><code>bell</code></div>
  <div><img src="/glyphs/book.svg" alt=""><code>book</code></div>
  <div><img src="/glyphs/boot.svg" alt=""><code>boot</code></div>
  <div><img src="/glyphs/box.svg" alt=""><code>box</code></div>
  <div><img src="/glyphs/brand.svg" alt=""><code>brand</code></div>
  <div><img src="/glyphs/breath.svg" alt=""><code>breath</code></div>
  <div><img src="/glyphs/briefcase.svg" alt=""><code>briefcase</code></div>
  <div><img src="/glyphs/bring.svg" alt=""><code>bring</code></div>
  <div><img src="/glyphs/broom.svg" alt=""><code>broom</code></div>
  <div><img src="/glyphs/brow.svg" alt=""><code>brow</code></div>
  <div><img src="/glyphs/case.svg" alt=""><code>case</code></div>
  <div><img src="/glyphs/chat.svg" alt=""><code>chat</code></div>
  <div><img src="/glyphs/check.svg" alt=""><code>check</code></div>
  <div><img src="/glyphs/cloak.svg" alt=""><code>cloak</code></div>
  <div><img src="/glyphs/clock.svg" alt=""><code>clock</code></div>
  <div><img src="/glyphs/close.svg" alt=""><code>close</code></div>
  <div><img src="/glyphs/coin.svg" alt=""><code>coin</code></div>
  <div><img src="/glyphs/coins.svg" alt=""><code>coins</code></div>
  <div><img src="/glyphs/copy.svg" alt=""><code>copy</code></div>
  <div><img src="/glyphs/crown.svg" alt=""><code>crown</code></div>
  <div><img src="/glyphs/dice.svg" alt=""><code>dice</code></div>
  <div><img src="/glyphs/document.svg" alt=""><code>document</code></div>
  <div><img src="/glyphs/door.svg" alt=""><code>door</code></div>
  <div><img src="/glyphs/eye.svg" alt=""><code>eye</code></div>
  <div><img src="/glyphs/face.svg" alt=""><code>face</code></div>
  <div><img src="/glyphs/figure.svg" alt=""><code>figure</code></div>
  <div><img src="/glyphs/flag.svg" alt=""><code>flag</code></div>
  <div><img src="/glyphs/flame.svg" alt=""><code>flame</code></div>
  <div><img src="/glyphs/food.svg" alt=""><code>food</code></div>
  <div><img src="/glyphs/gauge.svg" alt=""><code>gauge</code></div>
  <div><img src="/glyphs/gavel.svg" alt=""><code>gavel</code></div>
  <div><img src="/glyphs/ghost.svg" alt=""><code>ghost</code></div>
  <div><img src="/glyphs/globe.svg" alt=""><code>globe</code></div>
  <div><img src="/glyphs/goblet.svg" alt=""><code>goblet</code></div>
  <div><img src="/glyphs/goto.svg" alt=""><code>goto</code></div>
  <div><img src="/glyphs/hair.svg" alt=""><code>hair</code></div>
  <div><img src="/glyphs/hand.svg" alt=""><code>hand</code></div>
  <div><img src="/glyphs/hands.svg" alt=""><code>hands</code></div>
  <div><img src="/glyphs/hash.svg" alt=""><code>hash</code></div>
  <div><img src="/glyphs/head.svg" alt=""><code>head</code></div>
  <div><img src="/glyphs/heart.svg" alt=""><code>heart</code></div>
  <div><img src="/glyphs/home.svg" alt=""><code>home</code></div>
  <div><img src="/glyphs/hourglass.svg" alt=""><code>hourglass</code></div>
  <div><img src="/glyphs/ingredient.svg" alt=""><code>ingredient</code></div>
  <div><img src="/glyphs/key.svg" alt=""><code>key</code></div>
  <div><img src="/glyphs/lantern.svg" alt=""><code>lantern</code></div>
  <div><img src="/glyphs/link.svg" alt=""><code>link</code></div>
  <div><img src="/glyphs/lock.svg" alt=""><code>lock</code></div>
  <div><img src="/glyphs/logout.svg" alt=""><code>logout</code></div>
  <div><img src="/glyphs/lozenge.svg" alt=""><code>lozenge</code></div>
  <div><img src="/glyphs/mail.svg" alt=""><code>mail</code></div>
  <div><img src="/glyphs/marks.svg" alt=""><code>marks</code></div>
  <div><img src="/glyphs/megaphone.svg" alt=""><code>megaphone</code></div>
  <div><img src="/glyphs/minus.svg" alt=""><code>minus</code></div>
  <div><img src="/glyphs/misc.svg" alt=""><code>misc</code></div>
  <div><img src="/glyphs/moon.svg" alt=""><code>moon</code></div>
  <div><img src="/glyphs/mortarboard.svg" alt=""><code>mortarboard</code></div>
  <div><img src="/glyphs/music.svg" alt=""><code>music</code></div>
  <div><img src="/glyphs/neck.svg" alt=""><code>neck</code></div>
  <div><img src="/glyphs/note.svg" alt=""><code>note</code></div>
  <div><img src="/glyphs/outfit.svg" alt=""><code>outfit</code></div>
  <div><img src="/glyphs/palette.svg" alt=""><code>palette</code></div>
  <div><img src="/glyphs/paw.svg" alt=""><code>paw</code></div>
  <div><img src="/glyphs/pin.svg" alt=""><code>pin</code></div>
  <div><img src="/glyphs/plus.svg" alt=""><code>plus</code></div>
  <div><img src="/glyphs/potion.svg" alt=""><code>potion</code></div>
  <div><img src="/glyphs/power.svg" alt=""><code>power</code></div>
  <div><img src="/glyphs/profile.svg" alt=""><code>profile</code></div>
  <div><img src="/glyphs/refresh.svg" alt=""><code>refresh</code></div>
  <div><img src="/glyphs/satchel.svg" alt=""><code>satchel</code></div>
  <div><img src="/glyphs/scroll.svg" alt=""><code>scroll</code></div>
  <div><img src="/glyphs/seal.svg" alt=""><code>seal</code></div>
  <div><img src="/glyphs/search.svg" alt=""><code>search</code></div>
  <div><img src="/glyphs/shield.svg" alt=""><code>shield</code></div>
  <div><img src="/glyphs/snow.svg" alt=""><code>snow</code></div>
  <div><img src="/glyphs/sorting.svg" alt=""><code>sorting</code></div>
  <div><img src="/glyphs/sparkle.svg" alt=""><code>sparkle</code></div>
  <div><img src="/glyphs/star.svg" alt=""><code>star</code></div>
  <div><img src="/glyphs/sun.svg" alt=""><code>sun</code></div>
  <div><img src="/glyphs/terminal.svg" alt=""><code>terminal</code></div>
  <div><img src="/glyphs/tool.svg" alt=""><code>tool</code></div>
  <div><img src="/glyphs/tower.svg" alt=""><code>tower</code></div>
  <div><img src="/glyphs/turn.svg" alt=""><code>turn</code></div>
  <div><img src="/glyphs/twinkle.svg" alt=""><code>twinkle</code></div>
  <div><img src="/glyphs/undo.svg" alt=""><code>undo</code></div>
  <div><img src="/glyphs/user.svg" alt=""><code>user</code></div>
  <div><img src="/glyphs/users.svg" alt=""><code>users</code></div>
  <div><img src="/glyphs/valuable.svg" alt=""><code>valuable</code></div>
  <div><img src="/glyphs/wand.svg" alt=""><code>wand</code></div>
  <div><img src="/glyphs/wave.svg" alt=""><code>wave</code></div>
  <div><img src="/glyphs/wing.svg" alt=""><code>wing</code></div>
</div>

Wide ones for dividers: `flourish` (96 by 16) and `rule` (48 by 12). `bezel` is the engraved rim drawn round round icons (add the `sb-bezel` class to the circle).

## Badges

All in `theme.css`, so every page has them. Add the class to any element.

| Class | Looks like | For |
|---|---|---|
| `sb-ribbon` | A swallow-tailed ribbon, ruled top and bottom | Roles and plain facts: Staff, Student, Session 3 |
| `sb-stamp` | An inked rubber stamp, double-ruled, a touch crooked | The state of a record: Banned, Open, Closed |
| `sb-seal` | A blob of red sealing wax with a number pressed in | Counts that want attention (open reports) |
| `sb-plaque` | A small name plate with cut-in corners | Little readouts: the place and the time on the HUD |
| `sb-lamp` | A candle flame that flickers (put it on `glyph('flame')`) | On duty, online, counting |

Ribbons and stamps come in `green`, `blue`, `red`, `amber` and `dim` (stamps also in `gold`). Ribbons take their colours from `--ribbon`, `--ribbon-bg` and `--ribbon-line` if you want your own.

```ts
el('span', { class: 'sb-ribbon' }, 'Prefect');
el('span', { class: 'sb-stamp red' }, 'Expelled');
el('i', { class: 'sb-seal' }, String(unread));
el('span', { class: 'sb-ribbon green' }, glyph('flame', 'sb-lamp green'), 'On duty');
```

## Adding a glyph

The glyphs are drawn by a small script in the Spell-Box repo, `scripts/glyphs`. Each one is a few pen strokes on a 32 by 32 grid:

```js
potion: (g) => g
  .stroke('M12.4 4.2h7.2', { w: 2.4, thin: 1.2, taper: [1, 1] })   // the stopper
  .stroke('M13.4 5v6.4L6.8 22.2c...', { w: 2, thin: 0.8 })          // the flask
  .fill('M9.6 18.6h12.8l2.6 4.2c...')                                 // the potion
  .holeDot(12.4, 22.6, 1.2),                                          // a bubble
```

`stroke` drags the nib along a path, `fill` and `fillS` (filled with shading) add solid shapes, `cut`, `hole` and `holeDot` carve back out. Run `pnpm glyphs` and open `scripts/glyphs/glyph-sheet.html` to see them all at every size. Pull requests with new ones are welcome, as long as they're drawn from scratch: no traced game art.

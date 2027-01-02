# sb-spells

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Keeps track of which spells each character knows. Students learn spells in [`sb-school`](/modules/sb-school#learning-spells): the theory in class, then practice with the game's own wand-tracing lesson. Pass the practice and the spell is theirs. Spells granted any other way (`/teachspell`, your own code) play the game's lesson when they're learned, for the spells ArcaneMP has one for.

Anything else can teach spells too: a book, a quest, a shady tutor in Hogsmeade.

```ts
import { getSpells } from '@spellbox/sdk';

getSpells()?.grant(player, 'Accio');
```

## The spellbook

Press **B** or type `/spells` to open the spellbook. While you’re riding a broom or getting on or off it, the spellbook shortcut stays inactive so **B** can dismount you. You can still type `/spells`. This check does not cover creature mounts.

- One chapter per subject that teaches spells, in the order the years teach them, plus **Learned elsewhere** for anything a book, a quest or a tutor taught.
- Spells you know are sealed in wax. The rest are still faint, with the lesson that teaches them and where you stand: *ready to learn in class*, *taught in year 4*, *not one of your subjects*, or, once you've left, *taught at Hogwarts*.
- ↑ ↓ change chapter, ← → switch between all, learned and to learn, any letter starts a search, Esc closes.

The key is a normal keybind, so players can move it in the game's Controls (it's listed under your server's name). `key` in `spells.json` sets the default. It isn't F8 because that's the staff noclip key.

The seals carry the spell's first letter and are drawn by the page. No game artwork is used.

`/spells` still prints the list in chat as well, for servers that run their own UI.

## Spell locking

By default, characters can only cast what they've actually learned. `sb-spells` uses the game's own spell locks for this, so a spell you don't know simply isn't there, the same as early in the single-player game.

Revoke a spell and it's locked again, taken off the character's spell sets, and the player is told "Accio has slipped from your memory." Switching to another character locks whatever the last one knew and the new one doesn't. If the game isn't ready for the locks yet (still loading in), they're put on as soon as it is.

When a spell is learned the game's own lesson plays. Lessons wait their turn: three spells from one book play one after another, and one learned during a cutscene or with a menu open plays once things are quiet.

This is what makes school *matter*. A first year really can't cast Stupefy until someone teaches them.

## Spell names

Spells are named the way the game names them: `Lumos`, `Accio`, `Levioso`, `WingardiumLeviosa`, `Reparo`, `Protego`, `Stupefy`, `Expelliarmus`, `PetrificusTotalus`, `Incendio`, `Evanesco`, and so on. Use the same names in `subjects.json`, in `starterSpells` and in code.

Staff commands don't care about capitals, so `/teachspell 3 accio` teaches the same Accio the Charms lesson does, and nobody ends up knowing a spell twice. `/teachspell 3 all` teaches every spell the lessons teach (and your starter spells) in one go, without playing the wand lessons.

## Config

`config/spells.json`:

| Setting | Default | What it does |
| --- | --- | --- |
| `lockSpells` | `true` | Turn it off to let everyone cast everything. Spells are still tracked. |
| `starterSpells` | `[]` | Spells every new character already knows, like `["Lumos"]`. |
| `key` | `"b"` | The default spellbook key. Players can move it in Controls. F9, F12 and Escape can't be used. |

## Commands

| Command | Who |
| --- | --- |
| `/spells` | Anyone: opens the spellbook, and lists the spells you know in chat. |
| `/teachspell <id> <spell\|all>` | `school.teach` |
| `/forgetspell <id> <spell>` | `school.teach` |

## For developers

```ts
const spells = getSpells();

spells?.list(player);               // ['Lumos', 'Levioso']
spells?.has(player, 'Accio');       // false
spells?.grant(player, 'Accio');     // true (false if they already knew it)
spells?.grant(player, 'Accio', { lesson: false });  // skip the game's lesson
spells?.revoke(player, 'Accio');
spells?.open(player);                // show them their spellbook
```

It fires `player:spellLearned` and `player:spellForgotten`:

```ts
sb.on('player:spellLearned', (player, spell) => {
  if (spell === 'Expelliarmus') player.notify('The duelling club would like a word.');
});
```

More on the [spells API page](/api/spells).

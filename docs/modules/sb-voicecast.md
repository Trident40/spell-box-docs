# sb-voicecast

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Say the incantation, cast the spell. 🪄 A player holds their talk key, says "Expelliarmus" and their wand does the rest, gesture and all.

It's optional, and it's opt-in twice over: you decide whether your server has it, and every player decides whether their own wand listens.

## How it works

The add-on brings its own ears. While a player is talking in voice chat (their push-to-talk key held down), a small speech model that ships with the resource listens to their microphone on their own PC, writes down what it heard and works out which incantation that was. When they aren't talking, the microphone is ignored. Nothing is recorded and no audio leaves their PC. All that's ever passed on is the name of a spell.

The model reads plain English, and "Protego" isn't English, so the matching is done by sound: "protigo", "pro tego" and "Protego" are all the same spell. A whole sentence never casts anything, even with an incantation in the middle of it.

That name goes to the server, which checks it before the wand moves:

- voice casting is on for the server, and the player has switched it on for themselves
- the character has learned the spell (when [`sb-spells`](/modules/sb-spells) locks spells)
- the spell isn't on your `blocked` list
- they aren't tied up, in a cell or without a wand ([`sb-auror`](/modules/sb-auror)), or gravely wounded ([`sb-stmungos`](/modules/sb-stmungos))
- enough time has passed since their last spoken cast
- any [rule of your own](#for-your-own-resources) says yes

If the answer is no, the wand sputters and nothing is cast. A spell that's still cooling down sputters too.

## Set it up

Start `sb-voicecast` after `sb-core`, `sb-ui` and `sb-spells`. Only `sb-core` is required: without `sb-ui` there's no HUD line, and without `sb-spells` every spell can be said. The first start writes `config/voicecast.json`. There's no database table, because a player's on/off choice is saved with their character.

## For players

- `/voicecast` switches it on or off, and so does the **F11** key. There's a line for it in the [quick menu](/modules/sb-menu) too. The key can be moved in Controls.
- It starts switched off, and each character remembers their own choice.
- While it's on, the HUD shows **Wand listening**.
- Hold your push-to-talk key, say the incantation and let go. The spell goes off a moment later. On voice activation you're heard whenever voice chat hears you.
- You need voice chat switched on and a microphone. If the microphone can't be opened you're told, and the HUD line reads **Wand can't hear you** until it's sorted.
- The first time you switch it on, the game asks whether this server's pages may use your microphone. Press **Allow**. It only asks once per server, and a short note tells you what the prompt is for.
- While the microphone is in use the game shows its own small **Recording...** notice at the top of the screen. Your wand only takes the microphone while you're talking and lets go straight after, so it shows just for the cast.
- The speech model takes a few seconds to wake up the first time.
- The speech model is English. Said with a strong accent, an incantation may take a second try.
- Nothing is heard while a Spell-Box screen is open (the satchel, a shop counter), so talking to a shopkeeper never sets your wand off.

### The words

Each word is a spell's incantation. A few follow the films:

| Say | Casts |
| --- | --- |
| "Bombarda" | Expulso |
| "Imperio" | Imperius |
| "Wingardium Leviosa" | Wingardium |

Every other spell is said by its name. Out of the box it knows 21: Accio, Arresto Momentum, Avada Kedavra, Confringo, Crucio, Depulso, Descendo, Diffindo, Expelliarmus, Expulso, Flipendo, Glacius, Imperius, Incendio, Levioso, Lumos, Oppugno, Protego, Reparo, Revelio and Wingardium.

### Teaching it more words

`words` in the config adds spells to listen for, or more ways to say one it already knows. The name is the one the wand casts by, and the list is how it's said or commonly misheard:

```json
"words": {
  "Stupefy": ["stupefy", "stupify"],
  "Lumos": ["loo moss"]
}
```

To find good spellings, switch `debug` on and say the word a few times. Each try shows what the model wrote down and the closest spell it knew. Add what it wrote to the list.

If players have to repeat themselves too often, lower `strictness` a little. If ordinary words set spells off, raise it.

### Toggle or hold

With `mode` set to `"toggle"` (the default), the key switches voice casting on and off and it stays that way. While it's on, the wand listens whenever you talk in voice chat.

With `"hold"`, the wand listens while the voice casting key itself is held down, like raising it to cast, whether or not you're talking in voice chat. That way a cast needn't be heard by everyone nearby. A player still has to switch voice casting on once with `/voicecast`.

## Configuration

```json
{
  "engine": "spellbox",
  "strictness": 0.7,
  "words": {},
  "microphone": "talking",
  "enabled": true,
  "mode": "toggle",
  "key": "f11",
  "onByDefault": false,
  "cooldownSeconds": 1.5,
  "blocked": [],
  "fizzle": true,
  "hud": true,
  "debug": false
}
```

| Setting | Default | What it does |
| --- | --- | --- |
| `engine` | `"spellbox"` | Who does the listening. `"spellbox"` is the recogniser described above. `"game"` hands the job to the game's own speech feature (its 21 words only; `strictness` and `words` don't apply). |
| `strictness` | `0.7` | How sure it has to be that a spell was said, from 0.4 to 0.95. Lower hears more and mishears more. |
| `words` | `{}` | More spells to listen for, or more ways to say one. See [Teaching it more words](#teaching-it-more-words). |
| `microphone` | `"talking"` | `"talking"`: the microphone is taken only while they talk (or hold the key, in hold mode) and let go straight after. `"open"`: it's kept for as long as voice casting is on, which never misses the start of a word but leaves the game's "Recording..." notice up the whole time. |
| `enabled` | `true` | The server's own switch. Off: every spoken cast is refused and `/voicecast` says so. |
| `mode` | `"toggle"` | `"toggle"` or `"hold"`. See [Toggle or hold](#toggle-or-hold). |
| `key` | `"f11"` | The default key. Players can move it in Controls. `""` for no key, which leaves `/voicecast`. |
| `onByDefault` | `false` | Whether a character who has never touched the setting starts with it on. |
| `cooldownSeconds` | `1.5` | The shortest gap between two spoken casts by one player, from 0.5 to 60. The game's own spell cooldowns apply on top. |
| `blocked` | `[]` | Spells nobody may cast by voice, by name: `["AvadaKedavra", "Crucio", "Imperius"]`. |
| `fizzle` | `true` | Play the game's failed cast (a spark and a sputter) when a spoken cast is refused. |
| `hud` | `true` | Show the HUD line while the wand is listening. |
| `debug` | `false` | For setting up: each player gets a toast for everything it hears, which spell it took that for and what came of it (cast, refused and why, cooling down). Leave it off on a live server. |

## Commands and keys

| Command | Does |
| --- | --- |
| `/voicecast` | Switch voice casting on or off for yourself. |
| `/voicecast on`, `/voicecast off` | Set it one way. |

| Key | Does |
| --- | --- |
| **F11** | Toggle mode: the same as `/voicecast`. Hold mode: the wand listens while it's held. |
| Your push-to-talk key | Toggle mode: the wand listens while you talk. |

There are no staff commands and no permissions.

## For your own resources

`getVoiceCast()` gives you the resource's API on the server, or `undefined` when the server doesn't run it.

```ts
import { getVoiceCast, waitForSpellBox } from '@spellbox/sdk';

const sb = await waitForSpellBox();

// A rule of your own, run before every spoken cast.
getVoiceCast()?.canCast((player, spell) => {
  if (spell === 'Incendio' && inTheLibrary(player)) return 'Madam Pince is watching.';
});
```

| Call | Does |
| --- | --- |
| `isOn(player)` | Whether this player's wand is listening: the server's switch and their own. |
| `setOn(player, on)` | Switches it on or off for them, without the toast `/voicecast` shows. |
| `canCast(check)` | Adds a rule every spoken cast has to pass. `check(player, spell)` returns `false` to refuse with the stock message, or a line of text to refuse and show that instead. Anything else lets it through. It can be `async`. A check that throws refuses the cast. |

`spell` is the name the character's spellbook uses, like `"Expelliarmus"`.

### Events

| Event | Arguments | When |
| --- | --- | --- |
| `player:voiceCast` | `player, spell` | They said an incantation and every check passed. |
| `player:voiceCastToggled` | `player, on` | They switched voice casting on or off for themselves. |

```ts
sb.on('player:voiceCast', (player, spell) => {
  if (spell === 'Lumos') player.notify('Nicely pronounced.', 'success');
});
```

## Standalone download

The full Spell-Box download already includes `sb-voicecast`. If you left it out, pick up `sb-voicecast-x.y.z.zip` from [GitHub Releases](https://github.com/Trident40/spell-box/releases). Choose the release that matches your server. The version in the file name is the oldest Spell-Box version it runs on.

Stop the server and back up your data and config. Copy the `sb-voicecast` folder into `resources`. Keep your existing config if you're updating. Add `sb-voicecast` once to your server's resource list after `sb-core`, `sb-ui` and `sb-spells`. Start the server and check the log. On first start you'll get `sb-voicecast/config/voicecast.json`.

## The game's microphone notices

The Allow prompt and the "Recording..." notice are drawn by the game, not by Spell-Box, and they can't be hidden or restyled from a resource. They're there so a player always knows when a server's page is using their microphone. What `sb-voicecast` does is keep them short: one prompt per server, and the notice only while a spell is being said.

## Size

The speech engine and model add about 44 MB to the resource. Players download them once, with the rest of the resource. Both are Apache-2.0 licensed work by other people (sherpa-onnx and an English model trained with icefall), credited in `dist/ui/speech/NOTICE.txt`.

## Without it

Nothing else uses it. Spells are cast from the spell diamond as usual.

# sb-voicecast

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Say the incantation, cast the spell. 🪄 A player says "Expelliarmus" into voice chat and their wand does the rest, gesture and all.

It's optional, and it's opt-in twice over: you decide whether your server has it, and every player decides whether their own wand listens.

## How it works

The hearing is done by the player's own game, on the voice chat microphone. Nothing is recorded and no audio leaves their PC. All their game ever passes on is the name of a spell.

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
- You need voice chat switched on, a microphone and the game's speech model. If one is missing you're told when you switch it on, and the HUD line reads **Wand can't hear you** until it's sorted.
- On push-to-talk you're only heard while you hold your talk key. On voice activation you're heard whenever your wand is listening.
- Nothing is heard while a Spell-Box screen is open (the satchel, a shop counter), so talking to a shopkeeper never sets your wand off.

### The words

The list of words is the game's own, and each one is a spell's incantation. A few follow the films:

| Say | Casts |
| --- | --- |
| "Bombarda" | Expulso |
| "Imperio" | Imperius |
| "Wingardium Leviosa" | Wingardium |

Every other spell is said by its name. The game knows 21 spells by voice: Accio, Arresto Momentum, Avada Kedavra, Confringo, Crucio, Depulso, Descendo, Diffindo, Expelliarmus, Expulso, Flipendo, Glacius, Imperius, Incendio, Levioso, Lumos, Oppugno, Protego, Reparo, Revelio and Wingardium.

Anything that isn't on that list can't be cast by voice. That includes Stupefy, and any spell you've added to your server yourself.

### Toggle or hold

With `mode` set to `"toggle"` (the default), the key switches listening on and off and it stays that way.

With `"hold"`, the wand only listens while the key is held down, like raising it to cast. This is the surest way to keep a spell named in conversation from going off, because the game gives no measure of how sure it is about a word. A player still has to switch voice casting on once with `/voicecast`.

## Configuration

```json
{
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
| `enabled` | `true` | The server's own switch. Off: every spoken cast is refused and `/voicecast` says so. |
| `mode` | `"toggle"` | `"toggle"` or `"hold"`. See [Toggle or hold](#toggle-or-hold). |
| `key` | `"f11"` | The default key. Players can move it in Controls. `""` for no key, which leaves `/voicecast`. |
| `onByDefault` | `false` | Whether a character who has never touched the setting starts with it on. |
| `cooldownSeconds` | `1.5` | The shortest gap between two spoken casts by one player, from 0.5 to 60. The game's own spell cooldowns apply on top. |
| `blocked` | `[]` | Spells nobody may cast by voice, by name: `["AvadaKedavra", "Crucio", "Imperius"]`. |
| `fizzle` | `true` | Play the game's failed cast (a spark and a sputter) when a spoken cast is refused. |
| `hud` | `true` | Show the HUD line while the wand is listening. |
| `debug` | `false` | For setting up: each player gets a toast for every word their game hears and what came of it (cast, refused and why, cooling down). Leave it off on a live server. |

## Commands and keys

| Command | Does |
| --- | --- |
| `/voicecast` | Switch voice casting on or off for yourself. |
| `/voicecast on`, `/voicecast off` | Set it one way. |

| Key | Does |
| --- | --- |
| **F11** | Toggle mode: the same as `/voicecast`. Hold mode: the wand listens while it's held. |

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

## Without it

Nothing else uses it. Spells are cast from the spell diamond as usual.

# Characters

A character is the thing a player actually plays. An account can have several (three by default, up to ten if you raise `characters.maxCharacters`).

## The citizen id

Every character has a permanent **citizen id**, eight characters like `AB12CD34`. It never changes and it's never reused.

This is the id to put in your own tables. Not the session number and not `source`: both of those belong to a connection and mean someone else later.

```ts
const player = sb.getPlayer(source);            // by connection
const same = sb.getPlayerByCitizenId('AB12CD34'); // by character, if they're in play

// Works whether they're online or not
const who = await sb.characters.lookup('AB12CD34');
// -> { citizenId: 'AB12CD34', name: 'Hermione Granger', stage: 'graduate' }
```

## What a character is made of

`player.data` is everything about them. It's read-only; to change anything you use the methods on the player.

| Field | What's in it |
| --- | --- |
| `citizenId` | The permanent character id. |
| `accountId` | The Spell-Box id of the account that owns them. |
| `source` | Their connection right now. |
| `charinfo` | First and last name, birthdate, gender, nationality. |
| `stage` | `'student'` or `'graduate'`. See below, it matters a lot. |
| `school` | House, year, classes, lessons passed, O.W.L. and N.E.W.T. results, house points, school roles. Kept for life. |
| `job` / `gang` | Name, label, grade, pay, on duty, boss. |
| `money` | `purse` and `gringotts`, in Knuts. |
| `items` | Their satchel, slot by slot. |
| `metadata` | A bag for anything your resources want to remember. |
| `appearance` | Their look: face, hair, skin, voice. |

The exact shape of each is on the [types page](/api/types#playerdata).

## Student or graduate

This is the idea the whole framework hangs on. Every character is in one of two stages:

- **`student`**: at Hogwarts. They've got a house, a year and classes. They carry a purse but don't have a vault yet.
- **`graduate`**: they've left. Jobs, wages, the bank and the job board all open up.

Plenty of things check the stage for you. Commands can be `studentsOnly` or `graduatesOnly`. Jobs can require `stage: 'graduate'`. Money paid into a student's vault lands in their purse instead.

```ts
if (player.data.stage === 'student') {
  player.notify(`Shouldn't you be in ${player.data.school.house} tower by now?`);
}
```

The change from one to the other is graduation, which [`sb-school`](/modules/sb-school) handles. Their school record stays on the character afterwards, which is how a job can ask for N.E.W.T.s years later.

## Changing a character

Every change goes through a method. Each one validates what you asked for, updates the character, syncs their client and fires an event.

```ts
player.money.add('purse', coins(5), 'found it down the back of a sofa');
player.items.add('chocolate_frog', 3);
player.setJob('auror', 0);     // { ok: false, reason: 'You need at least E in your Defence...' }
player.setDuty(true);
player.metadata.set('quidditch:position', 'seeker');
player.notify('Welcome to the team!', 'success');
```

Methods that can be refused for a real reason hand back a `Result`: either `{ ok: true }` or `{ ok: false, reason }`, where `reason` is already written for the player to read. So you can do this:

```ts
const result = player.setJob('healer', 0);
if (!result.ok) player.notify(result.reason, 'error');
```

Everything you can call is on the [player API page](/api/player).

## Metadata: your own notes on a character

`metadata` is where your resource remembers things about a character without needing its own table. It saves with the character.

```ts
player.metadata.set('ollivanders:wand', 'wand_holly');
const wand = player.metadata.get<string>('ollivanders:wand');
```

Prefix your keys with your resource name so two resources never fight over the same one. For anything big, or anything you need to query across lots of characters, make [your own table](/build/database) instead.

## Looks

Each character keeps their own face, hair, skin and voice, made in the [looking glass](/modules/sb-characters#the-looking-glass). `sb-core` puts the look back on every time the character is played.

Clothes aren't part of a look. Those come from the character's gear, so a look can never hand anyone free robes.

Looks change through code, which is what you want for a barber, a mirror, or a Polyjuice Potion wearing off:

```ts
const look = player.appearance.get();
if (look) {
  player.appearance.set({ ...look, presets: { ...look.presets, hairStyle: 'HairFemale040' } });
}
```

`sb-core` cleans every look before saving it, so junk from a client never reaches your database.

::: info Keeping changes the game reports
By default a look only changes through `appearance.set`. If you'd rather keep changes the game itself reports, set `characters.keepGameLookChanges` to `true` in `core.json`. It's off because a tampered client could otherwise rewrite its own face for good.
:::

::: tip NPC looks: playing as one of the game's own characters
A character can be played in the body of a game character (a goblin, a ghost, Professor Fig) instead of the one made in the creator. It's off by default. Turn it on with `characters.npcLooks.enabled` in `core.json`, and list the game character ids you want under `allowed`:

```json
"characters": {
  "npcLooks": { "enabled": true, "allowed": ["EleazarFig", "GerboldOllivander"], "creator": [] }
}
```

Staff give one from the player card in the staff menu (the **NPC look** dropdown) or with `/npclook <id> <game character>`, and `/npclook <id> none` gives the player their own body back. Ids under `creator` are different: every player can pick those for themselves in the creator, under **Play as**. Leave it empty and nobody sees that choice. `"*"` in `allowed` lets staff give any id the game knows.

The choice is saved with the character and goes back on every time they play. While it's on, the game draws that character whole, in its own clothes, so worn gear and cosmetics don't show on them. Stick to characters with a human build (people, ghosts, goblins, house-elves): they move and cast like a player does.
:::

## The lifecycle, and where you can hook in

| Moment | Event | Good for |
| --- | --- | --- |
| Signed in, no character yet | `account:connected` | Showing your own character screen |
| A character was just made | `character:created` | Welcome owls, one-off setup |
| A character came into play | `player:loaded` | Almost everything: restoring state, greeting them |
| A character left play | `player:unloaded` | Tidying up anything you were tracking |

To change what a brand new character starts with, or to refuse one, use a creation hook. It runs before the character is saved:

```ts
sb.characters.onCreate((draft, input) => {
  if (input.lastName.toLowerCase() === 'voldemort') return 'We do not say that name here.';
  draft.items.push({ slot: 1, name: 'chocolate_frog', count: 3, metadata: {} });
  return draft;
});
```

Return a string to refuse the character with that message. Otherwise return the draft. That `return draft` matters, because your resource is handed a copy.

The screens for all this are [`sb-characters`](/modules/sb-characters). The logic underneath (`sb.characters.list / create / select / remove / logout`) is in the core, which is why you can [replace the screens](/build/replacing-a-module) without rewriting the rules.

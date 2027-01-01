# sb-sorting

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

The Sorting Hat. It decides which house a new student belongs to: at random, from a few questions, or by letting them choose. It can do that in the character creator or in game, and it can hold off until they've bought their school supplies.

It's optional. [`sb-school`](/modules/sb-school) keeps each student's house and everything that follows from it, but it doesn't choose the house. Leave `sb-sorting` out and new students arrive unsorted, for staff to sort in person or for [a ceremony of your own](#your-own-sorting-ceremony).

`sb-sorting` needs `sb-core`, `sb-ui` and `sb-school`. List it after `sb-school`.

## How students are sorted

`mode` in `config/sorting.json` is how the Hat decides:

| `mode` | What happens |
| --- | --- |
| `"random"` | The Hat picks. The default. |
| `"quiz"` | The Hat asks [its questions](#the-sorting-hat-s-questions) and sorts them by their answers. Nobody knows their house until the Hat calls it. |
| `"choice"` | They pick their own house. |
| `"off"` | This resource sorts nobody. The same as leaving it out, without taking the folder away. |

`when` is where it happens:

| `when` | What happens |
| --- | --- |
| `"creation"` | In the [character creator](/modules/sb-characters#the-sorting-and-the-letter), so they arrive already in a house. The default. |
| `"arrival"` | They arrive unsorted, are told the Hat is waiting, and sit under it in game with `/sort`. |

A few things worth knowing:

- A character made without the creator (`/newchar` in chat) skips the questions and the Hat decides on its own.
- Graduates made with `allowMatureStudents` are sorted too. It's how the Hat remembers which house they were in.
- The sorting itself always goes through `sb-school`, so `player:sorted` fires the same way whoever did it, and staff can still re-sort with `/sortplayer`.

## Sorting in game

With `"when": "arrival"` (or a [supplies list](#school-supplies-first)), a new student steps into the world unsorted and gets a note that the Sorting Hat is waiting. When they're ready they type `/sort` and the Hat's screen opens:

- `random`: they put the Hat on, it thinks, and calls the house.
- `choice`: the four houses to pick from.
- `quiz`: the questions one at a time, then the verdict.

The server does the sorting; the screen only shows it. Where students choose, `/sort ravenclaw` in chat works too.

`/sort` also works for anyone who is still unsorted for another reason, like a student who was made while the Hat was off.

### The sitting screen

A tick means you have enough of that item. If anything is missing, close the list and return with `/sort` after shopping.

<figure>
  <img src="/img/sitting-supplies.webp" alt="The supplies list shows one quill and two missing items." loading="lazy">
  <figcaption>The supplies list shows one quill and two missing items.</figcaption>
</figure>

In choice mode, select a banner to read the house traits, then confirm. In a quiz, click an answer or press **1–6**. Use **Back** to change an earlier answer before you submit the last one.

<figure>
  <img src="/img/sitting-choice.webp" alt="A selected house banner and its traits." loading="lazy">
  <figcaption>A selected house banner and its traits.</figcaption>
</figure>

<figure>
  <img src="/img/sitting-question.webp" alt="A question with four numbered answers." loading="lazy">
  <figcaption>A question with four numbered answers.</figcaption>
</figure>

Use **Tab** and **Enter** to operate the buttons. **Esc** or **Close** leaves the screen. Closing after the verdict keeps the house the server assigned.

## The Sorting Hat's questions

The questions live in `config/questions.json`, written on first start with eight to get you going. Each one looks like this:

```json
{
  "id": "table",
  "question": "Four things sit on a table. Which do you reach for?",
  "answers": [
    { "text": "A sword with a nicked blade", "houses": { "Gryffindor": 1 } },
    { "text": "A warm loaf, enough to share", "houses": { "Hufflepuff": 1 } },
    { "text": "A book with no title", "houses": { "Ravenclaw": 1 } },
    { "text": "A silver ring that fits perfectly", "houses": { "Slytherin": 1 } }
  ]
}
```

- `id` is a short name of your own (lower case letters, numbers and `_`). It has to be unique.
- `answers` takes 2 to 6. `houses` is how many points an answer is worth to each house, so one answer can lean two ways: `{ "Gryffindor": 2, "Slytherin": 1 }`.
- Most points at the end wins. If two houses are level at the top, the Hat picks between those two.

`quiz.questions` in `sorting.json` is how many each sitting asks (6 by default), drawn at random from the file, so two players rarely get the same sitting. Write as many as you like.

- The scoring stays on the server. The page only ever gets the questions and the answers, never which house an answer leans towards, and the house a character gets is the one the Hat called.
- If your file gives a house no answers at all, `sb-sorting` refuses to start and tells you which house, rather than quietly never sorting anyone there.
- The shipped questions come in all twelve languages. A question you rewrite shows as you wrote it.

## School supplies first

Want new students to visit the shops before the Sorting? Set `supplies.required` to `true` and list what they need:

```json
"supplies": {
  "required": true,
  "items": [
    { "item": "quill", "count": 1 },
    { "item": "parchment", "count": 3 },
    { "item": "ink_bottle", "count": 1 }
  ]
}
```

Nobody is sorted until they're carrying everything on the list.

- Sorting then always happens in game with `/sort`, whatever `when` says: nobody has a satchel in the character creator. The log says so at start.
- New students are told what they're still missing when they arrive, and again each time they come back unsorted.
- `/supplies` shows the list with what they're carrying. `/sort` with something missing shows the same list instead of the Hat.
- The Hat only looks. Nothing is taken from their satchel.
- List each item once, with the total `count`. The same item on two lines is refused at start.
- Every `item` has to be an item on your server ([`items.json`](/reference/config#items-json)) and be on sale somewhere they can reach. Quills, parchment and ink are in the shipped stationery catalogue of [`sb-shops`](/modules/sb-shops). The log warns at start about any name it doesn't know.

::: tip Where do they shop?
Unsorted students have no common room to wake up in, so make sure one of your [spawn points](/modules/sb-characters#waking-up) is near the shop that sells the list, and that the shop is [placed](/guide/setting-up-locations).
:::

## Config

`config/sorting.json`:

| Setting | Default | What it does |
| --- | --- | --- |
| `mode` | `"random"` | `random`, `quiz`, `choice` or `off`. See [How students are sorted](#how-students-are-sorted). |
| `when` | `"creation"` | `creation`: in the character creator. `arrival`: in game with `/sort`. |
| `quiz.questions` | `6` | With `quiz`: how many questions each sitting gets, drawn at random from `questions.json`. `0` asks all of them. |
| `quiz.shuffle` | `true` | With `quiz`: a different order every time, answers too. |
| `supplies.required` | `false` | Hold the Sorting until they carry everything in `supplies.items`. Turns `when` into `arrival`. |
| `supplies.items` | quill, parchment, ink bottle | The list: `{ "item": "<name>", "count": 1 }` each. Ignored while `required` is `false`. |

`config/questions.json` is the list of questions, described [above](#the-sorting-hat-s-questions).

## Commands

| Command | Who | What |
| --- | --- | --- |
| `/sort` | Unsorted characters | Opens the Sorting Hat's screen. Where students choose, `/sort <house>` works too. |
| `/supplies` | Everyone | The school supplies list and what you're carrying. |

Staff sort and re-sort with `sb-school`'s `/sortplayer <id> <house>`.

## Updating from 0.2.38 or older

The Hat used to be part of `sb-school`. When you update:

1. Copy the new `sb-sorting` folder into your `resources` folder and list it in your server config after `sb-school`.
2. Start the server. On its first start `sb-sorting` reads the old `sorting` and `sortingQuiz` settings from `sb-school/config/school.json` and your questions from `sb-school/config/sorting.json`, and writes its own `sorting.json` and `questions.json` from them. The Hat carries on exactly as you had it, and the log says what was taken over. (`"sorting": "staff"` becomes `"mode": "off"`.)
3. If one of the old files is there but can't be read (broken JSON, say), `sb-sorting` stops and names it instead of starting from the defaults. Fix the file and start again.
4. After that only `sb-sorting`'s own two files count. The old lines in `school.json` and the old `sorting.json` can be deleted.

If you update without adding `sb-sorting`, nothing breaks, but new students arrive unsorted and `sb-school` says so in the log at every start:

```
[sb-school] school.json still has "sorting": "random", but the Sorting Hat is its own resource now: sb-sorting. It isn't running, so new students arrive unsorted and staff sort them with /sortplayer <id> <house>. ...
```

Add the folder, or delete the `sorting` and `sortingQuiz` lines from `school.json` if sorting by hand is what you want.

## Your own Sorting ceremony

Leave `sb-sorting` out (or set `"mode": "off"`) and the Sorting is yours. Everything you need is in `sb-school`:

- `player:needsSorting` fires on the shared bus each time an unsorted student's character loads.
- `getSchool().sort(player, house)` puts them in a house, sets the game's own house, and fires `player:sorted`.

```ts
import { getSchool, waitForSpellBox } from '@spellbox/sdk';

waitForSpellBox().then((sb) => {
  // An unsorted student is in the world: tell them where the ceremony is.
  sb.on('player:needsSorting', (player) => {
    player.notify('First years, gather in the Great Hall at eight for the Sorting.', 'info');
  });

  // A professor calls them up. Here a command; yours could be a prop, a cutscene, a 3rd eye option...
  sb.commands.register('sorthat', { help: '/sorthat <id> <house>', permission: 'school.teach' }, (_staff, args, source) => {
    const student = sb.getPlayer(Number(args[0]));
    const house = ['Gryffindor', 'Hufflepuff', 'Ravenclaw', 'Slytherin'].find((h) => h.toLowerCase() === args[1]?.toLowerCase());
    if (!student || !house) return sb.sendChat(source, '/sorthat <id> <house>');
    const result = getSchool()?.sort(student, house as 'Gryffindor');
    if (result && !result.ok) sb.sendChat(source, result.reason);
  });
});
```

The character creator shows "A professor will sort you once you arrive at the castle." on its Sorting step when nothing else has claimed it. Change that with `sb.characters.setOption('sorting', 'arrival')` for "The Sorting Hat is waiting for you at the castle."

## For developers

`getSorting()` from `@spellbox/sdk` returns the `sorting` export, or `undefined` when the server leaves `sb-sorting` out.

```ts
import { getSorting } from '@spellbox/sdk';

const sorting = getSorting();
sorting?.mode();                // 'random' | 'quiz' | 'choice' | 'off'
sorting?.when();                // 'creation' | 'arrival' (always 'arrival' with a required supplies list)
sorting?.supplies(player);      // [{ item, label, need, have }], empty without a required list
sorting?.hasSupplies(player);   // true when nothing is missing
sorting?.open(player);          // the same as them typing /sort; returns a Result
```

A shop, a letter or an NPC can use `hasSupplies` to send new students the right way, and `open` to put the Hat somewhere in your world, for example behind a [3rd eye](/modules/sb-3rdeye) option on a stool in the Great Hall.

`sb-sorting` fires no events of its own: listen for `sb-school`'s [`player:sorted`](/reference/events#school).

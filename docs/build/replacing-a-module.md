# Replacing a built-in module

This is the whole point of the split. Every module except the core can be taken out and replaced with your own, and the rules keep working because the rules live in `sb-core`.

## The idea

A module is two things: a **screen or a set of commands**, and the **public shape** other resources rely on. To replace one, you provide the same shape and draw whatever you like.

| Replacing | Keep this working | The logic you call |
| --- | --- | --- |
| `sb-ui` | The `ui` export, and answer the `notify` / `ui` pushes | `getSpellBoxClient().respond(id, value)` |
| `sb-login` | Send `spellbox:auth`, handle the `login` push | All in `sb-core` |
| `sb-characters` | Show a screen on `account:connected` | `sb.characters.*` |
| `sb-inventory` | Nothing required | `player.items.*`, `sb.items.use` |
| `sb-gringotts` | The `gringotts` export, if others use it | `player.money.*`, `sb.money.addOffline` |
| `sb-jobs` | The `jobs` export, if others use it | `player.setJob`, `sb.jobs.*` |
| `sb-school` | The `school` export, the school events | `player.updateSchool`, `player.setStage`, `player.setHouse` |

## Worked example: your own character select

**1. Take `sb-characters` out** of your server's resources.

**2. Show your screen at the right moments.** When someone signs in, and for anyone already connected without a character when your resource starts:

```ts
waitForSpellBox().then((sb) => {
  const show = (source: number) => sb.push(source, 'mychars:open');

  sb.on('account:connected', (source) => show(source));
  for (const source of sb.getConnected()) {
    if (!sb.getPlayer(source)) show(source);
  }
```

**3. Wire up pre-login callbacks.** These screens exist before a character is in play, so they use `registerPreLogin`, which hands you the `source`:

```ts
  sb.callbacks.registerPreLogin('mychars:list', (source) => sb.characters.list(source));

  sb.callbacks.registerPreLogin('mychars:create', (source, input) =>
    sb.characters.create(source, input as NewCharacterInput));

  sb.callbacks.registerPreLogin('mychars:play', (source, citizenId) =>
    sb.characters.select(source, String(citizenId)));

  sb.callbacks.registerPreLogin('mychars:delete', (source, citizenId) =>
    sb.characters.remove(source, String(citizenId)));
});
```

**4. Add a way back.** `/logout` came from the module you removed:

```ts
sb.commands.register('logout', { help: 'Back to character select' }, async (_player, _args, source) => {
  await sb.characters.logout(source);
  sb.push(source, 'mychars:open');
});
```

**5. Make your view a gate.** On the client, claim input as a `'gate'` so it's taken back the moment a character loads:

```ts
view.take('gate', 'character select');
```

That's it. Slot limits, name checks, the Sorting, starting money and saving all still apply, because `sb.characters.create` is where they live.

### What the creator should know

`sb.characters.options()` returns settings other modules have published for the creator. `sb-school` and `sb-sorting` set two between them:

```ts
const { sorting, allowMatureStudents } = sb.characters.options();
// sorting: 'random' | 'quiz' | 'choice' (sb-sorting sorts in the creator)
//        | 'arrival' (the Hat is waiting in game) | 'staff' (no sb-sorting: a professor sorts them)
```

So your creator can show a house picker only when the server's set to `choice`.

With `quiz` there's a third setting, `sortingQuiz`, holding the names of two callbacks your creator calls before the character is made (they work before a character is in play):

```ts
const { sortingQuiz } = sb.characters.options();
// { ask: 'sb-sorting:quiz', answer: 'sb-sorting:answer' }

// from your client script
const paper = await core.callbacks.trigger(sortingQuiz.ask);
// { questions: [{ id, text, answers: [{ id, text }] }] }, already in the player's language
const verdict = await core.callbacks.trigger(sortingQuiz.answer, { door: 2, table: 0 /* question id: answer id */ });
// { ok: true, house: 'Ravenclaw' }  or  { ok: false, reason }
```

Every question on the paper needs an answer. The server remembers the verdict for that connection and the next character they create takes it, so there's nothing to send along with `create`. If they never sit the questions, the Hat decides on its own. Your own modules can publish settings the same way with `sb.characters.setOption('mykey', value)`.

And `sb.characters.max` is how many characters an account may have.

## Changing the rules without replacing anything

Often you don't need to replace a module at all. Creation hooks let you change what a new character starts with, or refuse one:

```ts
sb.characters.onCreate((draft, input) => {
  if (input.lastName.toLowerCase() === 'voldemort') return 'We do not say that name here.';
  draft.items.push({ slot: 1, name: 'chocolate_frog', count: 3, metadata: {} });
  return draft;
});
```

Hooks run in order, before the character is saved. Return a string to refuse with that message, or return the draft. They can be `async`.

This is exactly how `sb-sorting` sorts new characters and `sb-school` enrols them in first-year classes. It doesn't have special access. It's a hook.

## Exporting an API of your own

If your replacement (or any resource) wants other resources to call it, export an object:

```json
"mafiahub": { "exports": ["honeydukes"] }
```

```ts
declare const Exports: { register(name: string, value: unknown): void };

Exports.register('honeydukes', {
  stock: () => getStock(),
  restock: (item: string, count: number) => restock(item, count),
});
```

Others fetch it with `getExport('honeydukes', 'honeydukes')` from the SDK, which is `Imports.get('honeydukes')?.honeydukes` with the answer [remembered](/api/#getexport) so the console stays quiet.

::: warning Build it from plain objects and arrow functions
ArcaneMP *copies* values between resources. Only an object's own properties go across, so class methods and getters are lost, promises nested inside objects can't be copied at all, and changing a copy doesn't change the original.

So: an object literal with arrow functions, not a class instance. Return plain data. And if a caller needs to change something, have them hand it back to you, which is why `updateSchool` and `onCreate` ask for a `return`.
:::

## Keep the shape, keep the ecosystem

If you replace `sb-ui`, `sb-school`, `sb-jobs` or `sb-gringotts`, export the same name with the same functions as the original. Then every resource written against Spell-Box keeps working on your server without knowing anything changed. The shapes are the `SpellBox*Api` interfaces in the SDK, all listed in the [API section](/api/).

# Recipes

Short answers to "how do I...". All of these assume you're inside `waitForSpellBox().then((sb) => { ... })`.

## Players

### Find a player from what staff typed

```ts
const source = sb.accounts.resolve(args[0]);    // session number or Spell-Box id
const target = source === undefined ? undefined : sb.getPlayer(source);
if (!target) return sb.sendChat(mySource, 'Nobody in play matches that.');
```

### Do something to everyone in play

```ts
for (const player of sb.getPlayers()) {
  player.notify('The Hogwarts Express leaves in five minutes!');
}
```

### Only students, or only one house

```ts
const ravenclaws = sb.getPlayers().filter((p) => p.data.stage === 'student' && p.data.school.house === 'Ravenclaw');
```

### Everyone on duty in a job

```ts
const aurors = sb.getPlayers().filter((p) => p.data.job.name === 'auror' && p.data.job.onDuty);
```

### Greet a brand new character once

```ts
sb.on('player:loaded', (player) => {
  if (player.metadata.get('welcome:done')) return;
  player.metadata.set('welcome:done', true);
  player.items.add('hogsmeade_permit', 1);
  player.notify('An owl drops a letter in your lap.');
});
```

## Money

### Charge for something

```ts
const price = coins(1, 4);
if (!player.money.remove('purse', price, 'Knight Bus fare')) {
  return player.notify(`The fare is ${formatCoins(price)}.`, 'error');
}
```

### Take it from the purse, then the vault

```ts
function charge(player: SpellBoxPlayer, price: number, reason: string) {
  return player.money.remove('purse', price, reason) || player.money.remove('gringotts', price, reason);
}
```

### Pay a shop owner who's offline

```ts
await sb.money.addOffline(ownerCitizenId, 'gringotts', price, `Flourish and Blotts sale: ${title}`);
```

### Read an amount a player typed

```ts
const amount = parseCoins(args.join(' '));    // "5g 3s", "12s", "40k"
if (amount === null || amount <= 0) return player.notify('Amounts look like 5g, 12s or 5g 3s 2k.', 'error');
```

### A fine that goes to the Ministry

```ts
sb.commands.register('fine', { help: '/fine <id> <amount> <reason>', graduatesOnly: true }, (officer, args) => {
  if (officer!.data.job.name !== 'mlep' || !officer!.data.job.onDuty) return officer!.notify('Patrol only.', 'error');
  const source = sb.accounts.resolve(args[0] ?? '');
  const target = source === undefined ? undefined : sb.getPlayer(source);
  const amount = parseCoins(args[1] ?? '');
  if (!target || !amount || amount <= 0) return officer!.notify('/fine <id> <amount> <reason>', 'error');

  const reason = args.slice(2).join(' ') || 'no reason given';
  if (!target.money.remove('gringotts', amount, `Ministry fine: ${reason}`)) {
    return officer!.notify("They can't cover that.", 'error');
  }
  target.notify(`You've been fined ${formatCoins(amount)}: ${reason}`, 'error');
});
```

## Items

### A consumable with an effect

```ts
sb.items.define('pepperup_potion', { label: 'Pepperup Potion', weight: 150, stack: true, usable: true, consume: true });

sb.items.useable('pepperup_potion', async (player) => {
  const drank = await player.ui.progress('Drinking...', 2000);
  if (!drank) return false;                       // cancelled: keep the potion
  player.metadata.set('pepperup:until', Date.now() + 10 * 60_000);
  player.notify('Steam pours out of your ears. You feel wonderful.', 'success');
});
```

### An item that's really a key

```ts
if (player.items.count('hogsmeade_permit') < 1) {
  return player.notify("Filch blocks the door. No permission slip, no Hogsmeade.", 'error');
}
```

### Swap one thing for another

```ts
if (player.items.remove('empty_vial', 1)) player.items.add('wiggenweld_potion', 1);
```

## School

### Give points for doing something

```ts
getSchool()?.awardPoints(player, 5, 'returned a lost Remembrall');
```

### Reward passing a lesson

```ts
sb.on('player:lessonPassed', (player, subject, lessonId) => {
  if (subject === 'potions') player.items.add('empty_vial', 1);
});
```

### Check an exam result

```ts
import { PASSING_GRADES } from '@spellbox/sdk';

const grade = player.data.school.newts['potions'];
const passed = grade !== undefined && PASSING_GRADES.includes(grade);
```

### Something only prefects can do

```ts
if (!getSchool()?.isPrefect(player)) return player.notify('Prefects only.', 'error');
```

### A door only fifth years and up can open

```ts
const { stage, school } = player.data;
if (stage === 'student' && school.year < 5) return player.notify('The Restricted Section is for older students.', 'error');
```

### Announce the House Cup winner your own way

```ts
sb.on('school:houseCupWon', (winners, standings) => {
  const text = winners.length > 1 ? `A tie between ${winners.join(' and ')}!` : `${winners[0]} wins the House Cup!`;
  for (const p of sb.getPlayers()) p.notify(text, 'success');
});
```

## Spells

### Teach a spell from a book

```ts
sb.items.useable('book_alohomora', (player) => {
  const learned = getSpells()?.grant(player, 'Alohomora');
  if (!learned) { player.notify("You've read this one."); return false; }
});
```

### Gate something behind knowing a spell

```ts
if (!getSpells()?.has(player, 'Alohomora')) return player.notify("The lock doesn't budge.", 'error');
```

## Jobs

### A job-only command

```ts
sb.commands.register('heal', { help: '/heal <id>', graduatesOnly: true }, (player, args) => {
  const { job } = player!.data;
  if (job.name !== 'healer' || !job.onDuty) return player!.notify("You're not on shift at St Mungo's.", 'error');
  // ...
});
```

### Boss-only

```ts
if (!player.data.job.isBoss) return player.notify('Speak to whoever runs the place.', 'error');
```

### Give out kit when someone's hired

```ts
sb.on('player:jobChanged', (player, job, previous) => {
  if (job.name === 'healer' && previous.name !== 'healer') player.items.add('wiggenweld_potion', 3);
});
```

## Asking things

### Confirm before something drastic

```ts
const sure = await player.ui.menu('Snap your wand?', [
  { label: 'Yes, snap it', value: 'yes' },
  { label: "No, I've changed my mind", value: 'no' },
], "This can't be undone");
if (sure !== 'yes') return;
```

### Ask for text, and check it

```ts
const name = (await player.ui.input('Name your owl', 'Name'))?.trim();
if (!name || name.length > 24) return player.notify("That won't fit on the tag.", 'error');
```

### A chain of questions

```ts
const what = await player.ui.menu('Owl Post', [{ label: 'Letter', value: 'letter' }, { label: 'Parcel', value: 'parcel' }]);
if (!what) return;
const to = await player.ui.input('Who to?', 'Citizen id');
if (!to) return;
const who = await sb.characters.lookup(to.trim().toUpperCase());
if (!who) return player.notify("The owl doesn't know anyone by that id.", 'error');
```

## Housekeeping

### A repeating timer

```ts
const stop = sb.every(5 * 60_000, () => restockShelves());
// stop() to cancel. It also stops by itself when sb-core stops.
```

### Log like the built-in modules

```ts
const log = sb.logger('honeydukes');
log.info('open for business');
log.warn('running low on Sugar Quills');
log.error('restock failed', err);
```

It prints `[honeydukes]` and respects the server's `logLevel`.

### A console command

```ts
sb.console.register('honeydukes', (args) => {
  if (args[0] === 'restock') { restockShelves(); log.info('restocked'); }
  else log.info('usage: honeydukes restock');
});
```

### Tidy up when a character leaves

```ts
const browsing = new Set<string>();

sb.on('player:unloaded', (citizenId) => browsing.delete(citizenId));
```

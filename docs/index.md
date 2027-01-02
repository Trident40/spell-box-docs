---
layout: home
title: Spell-Box
titleTemplate: The roleplay framework for ArcaneMP

hero:
  name: Spell-Box
  text: The roleplay framework for ArcaneMP
  tagline: Every character starts as a Hogwarts student. Get sorted, go to class, learn your spells, sit your N.E.W.T.s, then graduate into the wizarding world.
  image:
    src: /spell-box-approved.webp
    alt: Spell-Box ornate gold wordmark and enchanted chest with violet arcane light
  actions:
    - theme: brand
      text: Get started
      link: /guide/what-is-spell-box
    - theme: alt
      text: Install it
      link: /guide/installation
    - theme: alt
      text: Browse the API
      link: /api/
    - theme: alt
      text: Join the Discord
      link: https://discord.gg/tkCjNeGZY6

features:
  - icon:
      src: /glyphs/tower.svg
      width: 48
      height: 48
    title: School comes first
    details: The Sorting, a school day that runs itself (bells, lunch, curfew), real classrooms with a gold route to your next class, house points, O.W.L.s and N.E.W.T.s.
    link: /modules/sb-school
    linkText: sb-school
  - icon:
      src: /glyphs/case.svg
      width: 48
      height: 48
    title: Then grown-up life
    details: Jobs with grades and wages, a Gringotts vault, a satchel of items, and levels earned by actually playing. Your exam results decide which doors open.
    link: /modules/sb-jobs
    linkText: sb-jobs
  - icon:
      src: /glyphs/coins.svg
      width: 48
      height: 48
    title: Proper wizarding money
    details: Galleons, Sickles and Knuts. Stored as whole Knuts so nothing ever rounds, and every coin that moves is logged.
    link: /core/money
    linkText: How money works
  - icon:
      src: /glyphs/key.svg
      width: 48
      height: 48
    title: Accounts of its own
    details: A permanent Spell-Box id for every player, plus a full-screen login with a password and PIN before character select.
    link: /core/accounts
    linkText: Accounts and ids
  - icon:
      src: /glyphs/box.svg
      width: 48
      height: 48
    title: Twenty-eight resources, not one blob
    details: A core and twenty-seven modules that only talk through the public API. Swap any of them for your own.
    link: /modules/
    linkText: The modules
  - icon:
      src: /glyphs/wand.svg
      width: 48
      height: 48
    title: An API you'll enjoy
    details: Grab a player, pay them, set their job, open a menu and await the answer. Fully typed, same API the built-in modules use.
    link: /api/
    linkText: The API
---

<div class="home-count">
  <a href="./core/server-count" title="How the server count works"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fspellbox-stats.spellbox.workers.dev%2Fbadge&style=for-the-badge" alt="Servers running Spell-Box"></a>
</div>

<div class="home-section">
<div class="eyebrow">A character's life</div>

## From the Sorting to a vault of your own

<p class="lede">Spell-Box isn't a city framework wearing a pointy hat. The whole thing is built around growing up in the wizarding world.</p>

<div class="journey">
  <div><span class="n">I</span><b>Arrive</b><p>Sign in at the castle gate, make a character in the looking glass, open your Hogwarts letter.</p></div>
  <div><span class="n">II</span><b>Get sorted</b><p>The Hat decides, the player picks, or a professor does it in person. Your call as the server owner.</p></div>
  <div><span class="n">III</span><b>Learn</b><p>Follow the gold route to class, learn the theory, trace the wand movement, and the spell is yours. Win points for your house.</p></div>
  <div><span class="n">IV</span><b>Sit your exams</b><p>O.W.L.s in fifth year and N.E.W.T.s in seventh. The grades stay on your record for good.</p></div>
  <div><span class="n">V</span><b>Graduate</b><p>A Gringotts vault opens, the job board opens, and the Auror Office checks those N.E.W.T.s.</p></div>
</div>
</div>

<div class="home-section">
<div class="eyebrow">For developers</div>

## Ten lines to something real

<div class="split">
<div>

### Write gameplay, not plumbing

Saving, syncing to the client, validating, rate limiting and logging all happen for you. You call a method and get on with the fun part.

The built-in modules don't have a secret back door. If you can see `sb-school` or `sb-gringotts` do something, your resource can do it too.

[Build your first resource →](/build/your-first-resource)

</div>
<div>

```ts
import { coins, waitForSpellBox } from '@spellbox/sdk';

waitForSpellBox().then((sb) => {
  sb.on('player:graduated', (player) => {
    player.money.add('gringotts', coins(100), 'a gift from the Ministry');
    player.notify('Congratulations, graduate! 🎓', 'success');
  });

  sb.commands.register('butterbeer', { help: 'Buy a round' }, async (player) => {
    const ok = await player!.ui.progress('Pouring...', 3000);
    if (ok && player!.money.remove('purse', coins(0, 2), 'Three Broomsticks')) {
      player!.items.add('butterbeer', 1);
    }
  });
});
```

</div>
</div>
</div>

<div class="home-section">
<div class="eyebrow">In game</div>

## Midnight and gold, everywhere

<p class="lede">Every screen shares one look, so your server feels like one game and not twenty-eight plugins.</p>

<div class="shots">
  <figure><img src="/img/login-pin.jpg" alt="The Spell-Box PIN screen" loading="lazy"></figure>
  <figure><img src="/img/character-select.jpg" alt="Character select" loading="lazy"></figure>
  <figure><img src="/img/looking-glass.jpg" alt="The looking glass character creator" loading="lazy"></figure>
  <figure><img src="/img/satchel.jpg" alt="The satchel" loading="lazy"></figure>
</div>
</div>

<div class="home-section">
<div class="eyebrow">Where to next</div>

## Pick your door

<div class="cards">
  <a class="card" href="./guide/installation"><b>I run a server</b><span>Install it, set up MySQL, make yourself owner.</span></a>
  <a class="card" href="./core/overview"><b>I want to understand it</b><span>How the core, the modules and the API fit together.</span></a>
  <a class="card" href="./build/your-first-resource"><b>I want to build on it</b><span>Your first resource, step by step, with a wand shop to copy.</span></a>
  <a class="card" href="./reference/config"><b>I just need a setting</b><span>Every config file and every field, in one place.</span></a>
</div>
</div>

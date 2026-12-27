---
source: 1fcf261246
layout: home
title: Spell-Box
titleTemplate: Rollespill-rammeverket for ArcaneMP

hero:
  name: Spell-Box
  text: Rollespill-rammeverket for ArcaneMP
  tagline: Hver karakter starter som elev på Galtvort. Bli sortert, gå på timene, lær deg formlene, ta N.E.W.T.-ene dine og gå så ut i trollmannsverdenen.
  image:
    src: /spell-box-approved.webp
    alt: "Ornamentert Spell-Box-logo i gull og en forhekset kiste med fiolett magisk lys"
  actions:
    - theme: brand
      text: Kom i gang
      link: /guide/what-is-spell-box
    - theme: alt
      text: Installer
      link: /guide/installation
    - theme: alt
      text: Se API-et
      link: /api/
    - theme: alt
      text: Bli med på Discord
      link: https://discord.gg/tkCjNeGZY6

features:
  - icon:
      src: /glyphs/tower.svg
      width: 48
      height: 48
    title: Skolen først
    details: Sorteringen, en skoledag som går av seg selv (klokker, lunsj, portforbud), ekte klasserom med en gullsti til neste time, huspoeng, O.W.L. og N.E.W.T.
    link: /modules/sb-school
    linkText: sb-school
  - icon:
      src: /glyphs/case.svg
      width: 48
      height: 48
    title: Så voksenlivet
    details: Jobber med grader og lønn, et hvelv i Flirgots, en veske full av gjenstander og nivåer du tjener ved å faktisk spille. Eksamensresultatene dine bestemmer hvilke dører som åpner seg.
    link: /modules/sb-jobs
    linkText: sb-jobs
  - icon:
      src: /glyphs/coins.svg
      width: 48
      height: 48
    title: Ekte trollmannspenger
    details: Galleoner, sigder og knuter. Alt lagres som hele knuter så ingenting rundes av, og hver mynt som flyttes blir logget.
    link: /core/money
    linkText: Slik virker penger
  - icon:
      src: /glyphs/key.svg
      width: 48
      height: 48
    title: Egne kontoer
    details: En fast Spell-Box-ID for hver spiller, pluss en innlogging i fullskjerm med passord og PIN før karaktervalget.
    link: /core/accounts
    linkText: Kontoer og ID-er
  - icon:
      src: /glyphs/box.svg
      width: 48
      height: 48
    title: Femten ressurser, ikke én klump
    details: En kjerne og fjorten moduler som bare snakker sammen gjennom det offentlige API-et. Bytt ut hvilken som helst med din egen.
    link: /modules/
    linkText: Modulene
  - icon:
      src: /glyphs/wand.svg
      width: 48
      height: 48
    title: Et API du faktisk liker
    details: Hent en spiller, betal dem, gi dem en jobb, åpne en meny og vent på svaret. Fullt typet, det samme API-et som de innebygde modulene bruker.
    link: /api/
    linkText: API-et
---

<div class="home-count">
  <a href="./core/server-count" title="Slik virker servertelleren"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fspellbox-stats.spellbox.workers.dev%2Fbadge&style=for-the-badge" alt="Servere som kjører Spell-Box"></a>
</div>

<div class="home-section">
<div class="eyebrow">Et karakterliv</div>

## Fra Sorteringen til ditt eget hvelv

<p class="lede">Spell-Box er ikke et byrammeverk med spiss hatt på. Hele greia er bygget rundt det å vokse opp i trollmannsverdenen.</p>

<div class="journey">
  <div><span class="n">I</span><b>Ankomst</b><p>Logg inn ved slottsporten, lag en karakter i speilet, åpne brevet fra Galtvort.</p></div>
  <div><span class="n">II</span><b>Bli sortert</b><p>Hatten bestemmer, spilleren velger, eller en professor gjør det personlig. Det er ditt valg som servereier.</p></div>
  <div><span class="n">III</span><b>Lær</b><p>Følg gullstien til timen, lær teorien, tegn tryllestavbevegelsen, og formelen er din. Vinn poeng til huset ditt.</p></div>
  <div><span class="n">IV</span><b>Ta eksamenene</b><p>O.W.L. i femte klasse og N.E.W.T. i sjuende. Karakterene blir stående i mappen din for godt.</p></div>
  <div><span class="n">V</span><b>Uteksaminert</b><p>Et hvelv i Flirgots åpner seg, jobbtavla åpner seg, og Aurorkontoret sjekker de N.E.W.T.-ene.</p></div>
</div>
</div>

<div class="home-section">
<div class="eyebrow">For utviklere</div>

## Ti linjer til noe ekte

<div class="split">
<div>

### Skriv spill, ikke rørleggerarbeid

Lagring, synkronisering til klienten, validering, rate limiting og logging skjer for deg. Du kaller en metode og fortsetter med den morsomme delen.

De innebygde modulene har ingen hemmelig bakdør. Hvis du ser `sb-school` eller `sb-gringotts` gjøre noe, kan ressursen din gjøre det også.

[Lag din første ressurs →](/build/your-first-resource)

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
<div class="eyebrow">I spillet</div>

## Midnatt og gull, overalt

<p class="lede">Hver skjerm har samme stil, så serveren din føles som ett spill og ikke femten utvidelser.</p>

<div class="shots">
  <figure><img src="/img/login-pin.jpg" alt="PIN-skjermen i Spell-Box" loading="lazy"></figure>
  <figure><img src="/img/character-select.jpg" alt="Karaktervalg" loading="lazy"></figure>
  <figure><img src="/img/looking-glass.jpg" alt="Speilet, karakterskaperen" loading="lazy"></figure>
  <figure><img src="/img/satchel.jpg" alt="Vesken" loading="lazy"></figure>
</div>
</div>

<div class="home-section">
<div class="eyebrow">Hvor nå</div>

## Velg din dør

<div class="cards">
  <a class="card" href="./guide/installation"><b>Jeg driver en server</b><span>Installer, sett opp MySQL, gjør deg selv til eier.</span></a>
  <a class="card" href="./core/overview"><b>Jeg vil forstå det</b><span>Hvordan kjernen, modulene og API-et henger sammen.</span></a>
  <a class="card" href="./build/your-first-resource"><b>Jeg vil bygge videre på det</b><span>Din første ressurs, steg for steg, med en tryllestavbutikk å kopiere.</span></a>
  <a class="card" href="./reference/config"><b>Jeg trenger bare én innstilling</b><span>Hver config-fil og hvert felt, på ett sted.</span></a>
</div>
</div>

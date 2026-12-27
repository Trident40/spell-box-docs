---
source: 1fcf261246
layout: home
title: Spell-Box
titleTemplate: Het roleplay-framework voor ArcaneMP

hero:
  name: Spell-Box
  text: Het roleplay-framework voor ArcaneMP
  tagline: Elk personage begint als leerling op Zweinstein. Word ingedeeld, ga naar de les, leer je spreuken, haal je PUISTen en stap daarna de toverwereld in.
  image:
    src: /spell-box-approved.webp
    alt: "Sierlijk gouden Spell-Box-woordmerk en betoverde kist met paars toverlicht"
  actions:
    - theme: brand
      text: Aan de slag
      link: /guide/what-is-spell-box
    - theme: alt
      text: Installeren
      link: /guide/installation
    - theme: alt
      text: Bekijk de API
      link: /api/
    - theme: alt
      text: Kom op de Discord
      link: https://discord.gg/tkCjNeGZY6

features:
  - icon:
      src: /glyphs/tower.svg
      width: 48
      height: 48
    title: Eerst naar school
    details: De Indeling, een schooldag die vanzelf loopt (bellen, lunch, avondklok), echte lokalen met een gouden route naar je volgende les, afdelingspunten, SLIJMBALlen en PUISTen.
    link: /modules/sb-school
    linkText: sb-school
  - icon:
      src: /glyphs/case.svg
      width: 48
      height: 48
    title: Dan het volwassen leven
    details: Banen met rangen en loon, een kluis bij Goudgrijp, een tas vol voorwerpen en levels die je verdient door echt te spelen. Je examencijfers bepalen welke deuren opengaan.
    link: /modules/sb-jobs
    linkText: sb-jobs
  - icon:
      src: /glyphs/coins.svg
      width: 48
      height: 48
    title: Echt tovenaarsgeld
    details: Galjoenen, Sikkels en Knoeten. Opgeslagen als hele Knoeten zodat er nooit iets wordt afgerond, en elke munt die verschuift wordt gelogd.
    link: /core/money
    linkText: Hoe geld werkt
  - icon:
      src: /glyphs/key.svg
      width: 48
      height: 48
    title: Eigen accounts
    details: Een vast Spell-Box-id voor elke speler, plus een volledig inlogscherm met wachtwoord en pincode vóór de personagekeuze.
    link: /core/accounts
    linkText: Accounts en id’s
  - icon:
      src: /glyphs/box.svg
      width: 48
      height: 48
    title: Vijftien resources, geen klont
    details: Een kern en veertien modules die alleen via de publieke API met elkaar praten. Vervang er gerust een door je eigen versie.
    link: /modules/
    linkText: De modules
  - icon:
      src: /glyphs/wand.svg
      width: 48
      height: 48
    title: Een API waar je blij van wordt
    details: Pak een speler, betaal hem, geef hem een baan, open een menu en wacht op het antwoord. Volledig getypeerd, dezelfde API die de ingebouwde modules gebruiken.
    link: /api/
    linkText: De API
---

<div class="home-count">
  <a href="./core/server-count" title="Hoe de serverteller werkt"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fspellbox-stats.spellbox.workers.dev%2Fbadge&style=for-the-badge" alt="Servers die Spell-Box draaien"></a>
</div>

<div class="home-section">
<div class="eyebrow">Het leven van een personage</div>

## Van de Indeling tot een eigen kluis

<p class="lede">Spell-Box is geen stadsframework met een puntmuts op. Het draait er helemaal om dat je opgroeit in de toverwereld.</p>

<div class="journey">
  <div><span class="n">I</span><b>Aankomen</b><p>Log in bij de kasteelpoort, maak een personage in de spiegel, open je brief van Zweinstein.</p></div>
  <div><span class="n">II</span><b>Ingedeeld worden</b><p>De Hoed beslist, de speler kiest, of een professor doet het persoonlijk. Jij bepaalt het als servereigenaar.</p></div>
  <div><span class="n">III</span><b>Leren</b><p>Volg de gouden route naar de les, leer de theorie, teken de toverstokbeweging na en de spreuk is van jou. Win punten voor je afdeling.</p></div>
  <div><span class="n">IV</span><b>Examens doen</b><p>SLIJMBALlen in het vijfde jaar en PUISTen in het zevende. De cijfers blijven voor altijd op je dossier.</p></div>
  <div><span class="n">V</span><b>Afstuderen</b><p>Er gaat een kluis bij Goudgrijp open, het banenbord gaat open en het Schouwersbureau kijkt naar die PUISTen.</p></div>
</div>
</div>

<div class="home-section">
<div class="eyebrow">Voor ontwikkelaars</div>

## Tien regels tot iets echts

<div class="split">
<div>

### Schrijf gameplay, geen loodgieterswerk

Opslaan, synchroniseren met de client, valideren, rate limiting en loggen gebeuren allemaal voor je. Je roept een methode aan en gaat door met het leuke deel.

De ingebouwde modules hebben geen geheime achterdeur. Als je `sb-school` of `sb-gringotts` iets ziet doen, kan jouw resource dat ook.

[Bouw je eerste resource →](/build/your-first-resource)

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
<div class="eyebrow">In het spel</div>

## Middernacht en goud, overal

<p class="lede">Elk scherm heeft dezelfde stijl, zodat je server voelt als één spel en niet als vijftien plug-ins.</p>

<div class="shots">
  <figure><img src="/img/login-pin.jpg" alt="Het pincodescherm van Spell-Box" loading="lazy"></figure>
  <figure><img src="/img/character-select.jpg" alt="Personagekeuze" loading="lazy"></figure>
  <figure><img src="/img/looking-glass.jpg" alt="De spiegel, de personage-editor" loading="lazy"></figure>
  <figure><img src="/img/satchel.jpg" alt="De tas" loading="lazy"></figure>
</div>
</div>

<div class="home-section">
<div class="eyebrow">Waar nu heen</div>

## Kies je deur

<div class="cards">
  <a class="card" href="./guide/installation"><b>Ik run een server</b><span>Installeer het, zet MySQL op, maak jezelf eigenaar.</span></a>
  <a class="card" href="./core/overview"><b>Ik wil het snappen</b><span>Hoe de kern, de modules en de API in elkaar passen.</span></a>
  <a class="card" href="./build/your-first-resource"><b>Ik wil erop bouwen</b><span>Je eerste resource, stap voor stap, met een toverstokwinkel om na te maken.</span></a>
  <a class="card" href="./reference/config"><b>Ik zoek één instelling</b><span>Elk configbestand en elk veld, op één plek.</span></a>
</div>
</div>

---
source: 1fcf261246
layout: home
title: Spell-Box
titleTemplate: Szerepjáték-keretrendszer az ArcaneMP-hez

hero:
  name: Spell-Box
  text: Szerepjáték-keretrendszer az ArcaneMP-hez
  tagline: Minden karakter roxforti diákként kezd. Átesel a beosztáson, órákra jársz, megtanulod a varázslataidat, leteszed a RAVASZ-t, aztán kilépsz a varázsvilágba.
  image:
    src: /spell-box-approved.webp
    alt: "Díszes arany Spell-Box felirat és ibolyaszínű varázsfényben ragyogó elbűvölt láda"
  actions:
    - theme: brand
      text: Kezdjük
      link: /guide/what-is-spell-box
    - theme: alt
      text: Telepítés
      link: /guide/installation
    - theme: alt
      text: Az API
      link: /api/
    - theme: alt
      text: Gyere a Discordra
      link: https://discord.gg/tkCjNeGZY6

features:
  - icon:
      src: /glyphs/tower.svg
      width: 48
      height: 48
    title: Előbb az iskola
    details: A beosztás, egy magától futó iskolai nap (csengő, ebéd, takarodó), igazi tantermek arany útvonallal a következő órádhoz, házpontok, RBF és RAVASZ.
    link: /modules/sb-school
    linkText: sb-school
  - icon:
      src: /glyphs/case.svg
      width: 48
      height: 48
    title: Aztán a felnőtt élet
    details: Munkák rangokkal és fizetéssel, egy széf a Gringottsban, egy táska tele tárgyakkal, és szintek, amiket valódi játékkal szerzel. A vizsgajegyeid döntik el, mely ajtók nyílnak ki.
    link: /modules/sb-jobs
    linkText: sb-jobs
  - icon:
      src: /glyphs/coins.svg
      width: 48
      height: 48
    title: Igazi varázslópénz
    details: Galleon, sarló és knút. Minden egész knútban tárolódik, így semmi sem kerekedik, és minden mozgó érme naplózva van.
    link: /core/money
    linkText: Hogyan működik a pénz
  - icon:
      src: /glyphs/key.svg
      width: 48
      height: 48
    title: Saját fiókok
    details: Állandó Spell-Box azonosító minden játékosnak, és teljes képernyős belépés jelszóval és PIN-kóddal a karakterválasztás előtt.
    link: /core/accounts
    linkText: Fiókok és azonosítók
  - icon:
      src: /glyphs/box.svg
      width: 48
      height: 48
    title: Tizenöt erőforrás, nem egy nagy massza
    details: Egy mag és tizennégy modul, amelyek csak a nyilvános API-n keresztül beszélnek egymással. Bármelyiket lecserélheted a sajátodra.
    link: /modules/
    linkText: A modulok
  - icon:
      src: /glyphs/wand.svg
      width: 48
      height: 48
    title: API, amit élvezet használni
    details: Fogj egy játékost, fizesd ki, adj neki munkát, nyiss egy menüt és várd meg a választ. Teljesen típusos, ugyanaz az API, amit a beépített modulok is használnak.
    link: /api/
    linkText: Az API
---

<div class="home-count">
  <a href="./core/server-count" title="Hogyan működik a szerverszámláló"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fspellbox-stats.spellbox.workers.dev%2Fbadge&style=for-the-badge" alt="Spell-Boxot futtató szerverek"></a>
</div>

<div class="home-section">
<div class="eyebrow">Egy karakter élete</div>

## A beosztástól a saját széfig

<p class="lede">A Spell-Box nem egy hegyes süveget viselő városi keretrendszer. Az egész arról szól, hogyan nősz fel a varázsvilágban.</p>

<div class="journey">
  <div><span class="n">I</span><b>Megérkezés</b><p>Jelentkezz be a kastélykapunál, készíts karaktert a tükörben, nyisd ki a roxforti leveledet.</p></div>
  <div><span class="n">II</span><b>Beosztás</b><p>A Süveg dönt, a játékos választ, vagy egy professzor intézi személyesen. Szervertulajdonosként te döntöd el.</p></div>
  <div><span class="n">III</span><b>Tanulás</b><p>Kövesd az arany útvonalat az órára, tanuld meg az elméletet, rajzold le a pálcamozdulatot, és a varázslat a tiéd. Szerezz pontokat a házadnak.</p></div>
  <div><span class="n">IV</span><b>Vizsgák</b><p>RBF ötödévben és RAVASZ hetedévben. A jegyek örökre a nyilvántartásodban maradnak.</p></div>
  <div><span class="n">V</span><b>Végzés</b><p>Kinyílik egy széf a Gringottsban, kinyílik az állásbörze, és az Auror Parancsnokság megnézi a RAVASZ-jegyeidet.</p></div>
</div>
</div>

<div class="home-section">
<div class="eyebrow">Fejlesztőknek</div>

## Tíz sor valami igaziig

<div class="split">
<div>

### Játékmenetet írj, ne vízvezetéket

A mentés, a kliensre szinkronizálás, az ellenőrzés, a rate limiting és a naplózás magától megtörténik. Meghívsz egy metódust, és mehetsz tovább a szórakoztató részre.

A beépített moduloknak nincs titkos hátsó ajtajuk. Ha látod, hogy a `sb-school` vagy a `sb-gringotts` csinál valamit, a te erőforrásod is meg tudja csinálni.

[Építsd meg az első erőforrásodat →](/build/your-first-resource)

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
<div class="eyebrow">Játékban</div>

## Éjfél és arany, mindenhol

<p class="lede">Minden képernyő ugyanazt a stílust viseli, így a szervered egyetlen játéknak érződik, nem tizenöt pluginnak.</p>

<div class="shots">
  <figure><img src="/img/login-pin.jpg" alt="A Spell-Box PIN-képernyője" loading="lazy"></figure>
  <figure><img src="/img/character-select.jpg" alt="Karakterválasztás" loading="lazy"></figure>
  <figure><img src="/img/looking-glass.jpg" alt="A tükör, a karakterszerkesztő" loading="lazy"></figure>
  <figure><img src="/img/satchel.jpg" alt="A táska" loading="lazy"></figure>
</div>
</div>

<div class="home-section">
<div class="eyebrow">Merre tovább</div>

## Válaszd ki az ajtódat

<div class="cards">
  <a class="card" href="./guide/installation"><b>Szervert üzemeltetek</b><span>Telepítsd, állítsd be a MySQL-t, tedd magad tulajdonossá.</span></a>
  <a class="card" href="./core/overview"><b>Meg akarom érteni</b><span>Hogyan illeszkedik össze a mag, a modulok és az API.</span></a>
  <a class="card" href="./build/your-first-resource"><b>Építeni akarok rá</b><span>Az első erőforrásod lépésről lépésre, egy lemásolható pálcaüzlettel.</span></a>
  <a class="card" href="./reference/config"><b>Csak egy beállítás kell</b><span>Minden config fájl és minden mező, egy helyen.</span></a>
</div>
</div>

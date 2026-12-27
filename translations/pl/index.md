---
source: 1fcf261246
layout: home
title: Spell-Box
titleTemplate: Framework do roleplayu dla ArcaneMP

hero:
  name: Spell-Box
  text: Framework do roleplayu dla ArcaneMP
  tagline: Każda postać zaczyna jako uczeń Hogwartu. Przejdź Ceremonię Przydziału, chodź na lekcje, ucz się zaklęć, zdaj OWUTEM-y, a potem wejdź w czarodziejski świat.
  image:
    src: /spell-box-approved.webp
    alt: "Ozdobny złoty napis Spell-Box i zaczarowana skrzynia w fioletowym magicznym świetle"
  actions:
    - theme: brand
      text: Zaczynamy
      link: /guide/what-is-spell-box
    - theme: alt
      text: Instalacja
      link: /guide/installation
    - theme: alt
      text: Przeglądaj API
      link: /api/
    - theme: alt
      text: Wpadnij na Discorda
      link: https://discord.gg/tkCjNeGZY6

features:
  - icon:
      src: /glyphs/tower.svg
      width: 48
      height: 48
    title: Najpierw szkoła
    details: Ceremonia Przydziału, dzień w szkole, który toczy się sam (dzwonki, obiad, cisza nocna), prawdziwe sale ze złotą ścieżką na następną lekcję, punkty domów, SUM-y i OWUTEM-y.
    link: /modules/sb-school
    linkText: sb-school
  - icon:
      src: /glyphs/case.svg
      width: 48
      height: 48
    title: Potem dorosłe życie
    details: Prace ze stopniami i pensją, skrytka w Banku Gringotta, torba pełna przedmiotów i poziomy zdobywane prawdziwą grą. Wyniki egzaminów decydują, które drzwi się otworzą.
    link: /modules/sb-jobs
    linkText: sb-jobs
  - icon:
      src: /glyphs/coins.svg
      width: 48
      height: 48
    title: Prawdziwe czarodziejskie pieniądze
    details: Galeony, sykle i knuty. Wszystko zapisane w całych knutach, więc nic się nie zaokrągla, a każda przesunięta moneta trafia do logów.
    link: /core/money
    linkText: Jak działają pieniądze
  - icon:
      src: /glyphs/key.svg
      width: 48
      height: 48
    title: Własne konta
    details: Stały identyfikator Spell-Box dla każdego gracza i pełnoekranowe logowanie z hasłem i PIN-em przed wyborem postaci.
    link: /core/accounts
    linkText: Konta i identyfikatory
  - icon:
      src: /glyphs/box.svg
      width: 48
      height: 48
    title: Piętnaście zasobów, a nie jedna bryła
    details: Rdzeń i czternaście modułów, które rozmawiają ze sobą tylko przez publiczne API. Podmień dowolny na swój.
    link: /modules/
    linkText: Moduły
  - icon:
      src: /glyphs/wand.svg
      width: 48
      height: 48
    title: API, z którego miło się korzysta
    details: Weź gracza, zapłać mu, ustaw mu pracę, otwórz menu i poczekaj na odpowiedź. W pełni otypowane, to samo API, którego używają wbudowane moduły.
    link: /api/
    linkText: API
---

<div class="home-count">
  <a href="./core/server-count" title="Jak działa licznik serwerów"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fspellbox-stats.spellbox.workers.dev%2Fbadge&style=for-the-badge" alt="Serwery z Spell-Box"></a>
</div>

<div class="home-section">
<div class="eyebrow">Życie postaci</div>

## Od Przydziału do własnej skrytki

<p class="lede">Spell-Box to nie miejski framework w spiczastym kapeluszu. Całość kręci się wokół dorastania w czarodziejskim świecie.</p>

<div class="journey">
  <div><span class="n">I</span><b>Przybycie</b><p>Zaloguj się przy bramie zamku, stwórz postać w lustrze, otwórz list z Hogwartu.</p></div>
  <div><span class="n">II</span><b>Przydział</b><p>Decyduje Tiara, wybiera gracz albo robi to osobiście profesor. Ty o tym decydujesz jako właściciel serwera.</p></div>
  <div><span class="n">III</span><b>Nauka</b><p>Idź złotą ścieżką na lekcję, poznaj teorię, odtwórz ruch różdżki i zaklęcie jest twoje. Zdobywaj punkty dla swojego domu.</p></div>
  <div><span class="n">IV</span><b>Egzaminy</b><p>SUM-y na piątym roku i OWUTEM-y na siódmym. Oceny zostają w twoich aktach na zawsze.</p></div>
  <div><span class="n">V</span><b>Absolutorium</b><p>Otwiera się skrytka u Gringotta, otwiera się tablica z ofertami pracy, a Biuro Aurorów sprawdza twoje OWUTEM-y.</p></div>
</div>
</div>

<div class="home-section">
<div class="eyebrow">Dla twórców</div>

## Dziesięć linijek do czegoś prawdziwego

<div class="split">
<div>

### Pisz rozgrywkę, nie hydraulikę

Zapisywanie, synchronizacja z klientem, walidacja, limity zapytań i logi dzieją się same. Wywołujesz metodę i zajmujesz się fajną częścią.

Wbudowane moduły nie mają żadnych tajnych tylnych drzwi. Jeśli widzisz, że `sb-school` albo `sb-gringotts` coś robi, twój zasób też to potrafi.

[Zbuduj swój pierwszy zasób →](/build/your-first-resource)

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
<div class="eyebrow">W grze</div>

## Północ i złoto, wszędzie

<p class="lede">Każdy ekran ma ten sam styl, więc twój serwer wygląda jak jedna gra, a nie piętnaście pluginów.</p>

<div class="shots">
  <figure><img src="/img/login-pin.jpg" alt="Ekran PIN-u w Spell-Box" loading="lazy"></figure>
  <figure><img src="/img/character-select.jpg" alt="Wybór postaci" loading="lazy"></figure>
  <figure><img src="/img/looking-glass.jpg" alt="Lustro, kreator postaci" loading="lazy"></figure>
  <figure><img src="/img/satchel.jpg" alt="Torba" loading="lazy"></figure>
</div>
</div>

<div class="home-section">
<div class="eyebrow">Co dalej</div>

## Wybierz swoje drzwi

<div class="cards">
  <a class="card" href="./guide/installation"><b>Prowadzę serwer</b><span>Zainstaluj, skonfiguruj MySQL, zostań właścicielem.</span></a>
  <a class="card" href="./core/overview"><b>Chcę to zrozumieć</b><span>Jak rdzeń, moduły i API do siebie pasują.</span></a>
  <a class="card" href="./build/your-first-resource"><b>Chcę na tym budować</b><span>Twój pierwszy zasób krok po kroku, ze sklepem z różdżkami do skopiowania.</span></a>
  <a class="card" href="./reference/config"><b>Potrzebuję tylko jednego ustawienia</b><span>Każdy plik configu i każde pole w jednym miejscu.</span></a>
</div>
</div>

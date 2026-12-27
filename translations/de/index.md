---
source: 1fcf261246
layout: home
title: Spell-Box
titleTemplate: Das Roleplay-Framework für ArcaneMP

hero:
  name: Spell-Box
  text: Das Roleplay-Framework für ArcaneMP
  tagline: Jeder Charakter fängt als Hogwarts-Schüler an. Lass dich einteilen, geh zum Unterricht, lerne deine Zauber, leg deine UTZ ab und starte danach ins Leben in der Zaubererwelt.
  image:
    src: /spell-box-approved.webp
    alt: "Verzierter goldener Spell-Box-Schriftzug und verzauberte Truhe mit violettem Zauberlicht"
  actions:
    - theme: brand
      text: Los geht's
      link: /guide/what-is-spell-box
    - theme: alt
      text: Installieren
      link: /guide/installation
    - theme: alt
      text: Zur API
      link: /api/
    - theme: alt
      text: Komm auf den Discord
      link: https://discord.gg/tkCjNeGZY6

features:
  - icon:
      src: /glyphs/tower.svg
      width: 48
      height: 48
    title: Zuerst die Schule
    details: Die Einteilung, ein Schultag, der von selbst läuft (Glocken, Mittagessen, Sperrstunde), echte Klassenzimmer mit goldenem Weg zur nächsten Stunde, Hauspunkte, ZAG und UTZ.
    link: /modules/sb-school
    linkText: sb-school
  - icon:
      src: /glyphs/case.svg
      width: 48
      height: 48
    title: Dann das Erwachsenenleben
    details: Jobs mit Rängen und Lohn, ein Verlies bei Gringotts, ein Ranzen voller Gegenstände und Level, die man sich durch echtes Spielen verdient. Deine Prüfungsnoten entscheiden, welche Türen aufgehen.
    link: /modules/sb-jobs
    linkText: sb-jobs
  - icon:
      src: /glyphs/coins.svg
      width: 48
      height: 48
    title: Richtiges Zauberergeld
    details: Galleonen, Sickel und Knuts. Gespeichert als ganze Knuts, damit nie etwas gerundet wird, und jede bewegte Münze wird protokolliert.
    link: /core/money
    linkText: So funktioniert Geld
  - icon:
      src: /glyphs/key.svg
      width: 48
      height: 48
    title: Eigene Konten
    details: Eine feste Spell-Box-ID für jeden Spieler und ein Vollbild-Login mit Passwort und PIN vor der Charakterauswahl.
    link: /core/accounts
    linkText: Konten und IDs
  - icon:
      src: /glyphs/box.svg
      width: 48
      height: 48
    title: Fünfzehn Ressourcen, kein Klumpen
    details: Ein Kern und vierzehn Module, die nur über die öffentliche API miteinander reden. Tausch jedes davon gegen dein eigenes aus.
    link: /modules/
    linkText: Die Module
  - icon:
      src: /glyphs/wand.svg
      width: 48
      height: 48
    title: Eine API, die Spaß macht
    details: Spieler holen, bezahlen, Job setzen, Menü öffnen und auf die Antwort warten. Komplett typisiert, dieselbe API, die die eingebauten Module nutzen.
    link: /api/
    linkText: Die API
---

<div class="home-count">
  <a href="./core/server-count" title="So funktioniert der Serverzähler"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fspellbox-stats.spellbox.workers.dev%2Fbadge&style=for-the-badge" alt="Server, auf denen Spell-Box läuft"></a>
</div>

<div class="home-section">
<div class="eyebrow">Ein Charakterleben</div>

## Von der Einteilung bis zum eigenen Verlies

<p class="lede">Spell-Box ist kein Stadt-Framework mit Spitzhut. Das ganze Ding dreht sich darum, in der Zaubererwelt erwachsen zu werden.</p>

<div class="journey">
  <div><span class="n">I</span><b>Ankommen</b><p>Am Schlosstor anmelden, im Spiegel einen Charakter erstellen, den Hogwarts-Brief öffnen.</p></div>
  <div><span class="n">II</span><b>Eingeteilt werden</b><p>Der Hut entscheidet, der Spieler wählt, oder ein Professor macht es persönlich. Das bestimmst du als Serverbesitzer.</p></div>
  <div><span class="n">III</span><b>Lernen</b><p>Folge dem goldenen Weg zum Unterricht, lerne die Theorie, zeichne die Zauberstabbewegung nach, und der Zauber gehört dir. Hol Punkte für dein Haus.</p></div>
  <div><span class="n">IV</span><b>Prüfungen ablegen</b><p>ZAG im fünften Jahr und UTZ im siebten. Die Noten bleiben für immer in deiner Akte.</p></div>
  <div><span class="n">V</span><b>Abschluss</b><p>Ein Gringotts-Verlies öffnet sich, die Jobbörse öffnet sich, und das Aurorenbüro schaut sich deine UTZ an.</p></div>
</div>
</div>

<div class="home-section">
<div class="eyebrow">Für Entwickler</div>

## Zehn Zeilen bis zu etwas Echtem

<div class="split">
<div>

### Schreib Gameplay, keine Rohrleitungen

Speichern, Synchronisieren mit dem Client, Prüfen, Rate-Limiting und Logging passieren für dich. Du rufst eine Methode auf und kümmerst dich um den spaßigen Teil.

Die eingebauten Module haben keine geheime Hintertür. Wenn du siehst, dass `sb-school` oder `sb-gringotts` etwas kann, kann deine Ressource das auch.

[Bau deine erste Ressource →](/build/your-first-resource)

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
<div class="eyebrow">Im Spiel</div>

## Mitternachtsblau und Gold, überall

<p class="lede">Jeder Bildschirm hat denselben Look, damit sich dein Server wie ein Spiel anfühlt und nicht wie fünfzehn Plugins.</p>

<div class="shots">
  <figure><img src="/img/login-pin.jpg" alt="Der PIN-Bildschirm von Spell-Box" loading="lazy"></figure>
  <figure><img src="/img/character-select.jpg" alt="Charakterauswahl" loading="lazy"></figure>
  <figure><img src="/img/looking-glass.jpg" alt="Der Spiegel, der Charakter-Editor" loading="lazy"></figure>
  <figure><img src="/img/satchel.jpg" alt="Der Ranzen" loading="lazy"></figure>
</div>
</div>

<div class="home-section">
<div class="eyebrow">Wie geht's weiter</div>

## Such dir deine Tür aus

<div class="cards">
  <a class="card" href="./guide/installation"><b>Ich betreibe einen Server</b><span>Installieren, MySQL einrichten, dich selbst zum Besitzer machen.</span></a>
  <a class="card" href="./core/overview"><b>Ich will es verstehen</b><span>Wie Kern, Module und API zusammenpassen.</span></a>
  <a class="card" href="./build/your-first-resource"><b>Ich will darauf aufbauen</b><span>Deine erste Ressource, Schritt für Schritt, mit einem Zauberstabladen zum Abschauen.</span></a>
  <a class="card" href="./reference/config"><b>Ich brauche nur eine Einstellung</b><span>Jede Config-Datei und jedes Feld an einem Ort.</span></a>
</div>
</div>

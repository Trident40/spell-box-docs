---
source: 1fcf261246
layout: home
title: Spell-Box
titleTemplate: Il framework di roleplay per ArcaneMP

hero:
  name: Spell-Box
  text: Il framework di roleplay per ArcaneMP
  tagline: Ogni personaggio inizia come studente di Hogwarts. Fatti smistare, vai a lezione, impara i tuoi incantesimi, supera i M.A.G.O. e poi entra nel mondo dei maghi.
  image:
    src: /spell-box-approved.webp
    alt: "Scritta dorata e ornata di Spell-Box e scrigno incantato illuminato da una luce magica viola"
  actions:
    - theme: brand
      text: Inizia
      link: /guide/what-is-spell-box
    - theme: alt
      text: Installalo
      link: /guide/installation
    - theme: alt
      text: Sfoglia l’API
      link: /api/
    - theme: alt
      text: Entra nel Discord
      link: https://discord.gg/tkCjNeGZY6

features:
  - icon:
      src: /glyphs/tower.svg
      width: 48
      height: 48
    title: Prima la scuola
    details: Lo Smistamento, una giornata scolastica che va avanti da sola (campanelle, pranzo, coprifuoco), aule vere con un percorso dorato fino alla prossima lezione, punti della casa, G.U.F.O. e M.A.G.O.
    link: /modules/sb-school
    linkText: sb-school
  - icon:
      src: /glyphs/case.svg
      width: 48
      height: 48
    title: Poi la vita da adulti
    details: Lavori con gradi e stipendio, una camera blindata alla Gringott, una bisaccia piena di oggetti e livelli guadagnati giocando davvero. I voti degli esami decidono quali porte si aprono.
    link: /modules/sb-jobs
    linkText: sb-jobs
  - icon:
      src: /glyphs/coins.svg
      width: 48
      height: 48
    title: Vero denaro magico
    details: Galeoni, Falci e Zellini. Tutto viene salvato in Zellini interi così niente si arrotonda, e ogni moneta che si sposta viene registrata.
    link: /core/money
    linkText: Come funziona il denaro
  - icon:
      src: /glyphs/key.svg
      width: 48
      height: 48
    title: Account tutti suoi
    details: Un id Spell-Box permanente per ogni giocatore, più un accesso a schermo intero con password e PIN prima della scelta del personaggio.
    link: /core/accounts
    linkText: Account e id
  - icon:
      src: /glyphs/box.svg
      width: 48
      height: 48
    title: Quindici risorse, non un blocco unico
    details: Un nucleo e quattordici moduli che si parlano solo tramite l’API pubblica. Sostituisci quello che vuoi con il tuo.
    link: /modules/
    linkText: I moduli
  - icon:
      src: /glyphs/wand.svg
      width: 48
      height: 48
    title: Un’API che è un piacere usare
    details: Prendi un giocatore, pagalo, assegnagli un lavoro, apri un menu e aspetta la risposta. Completamente tipizzata, la stessa API usata dai moduli inclusi.
    link: /api/
    linkText: L’API
---

<div class="home-count">
  <a href="./core/server-count" title="Come funziona il contatore dei server"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fspellbox-stats.spellbox.workers.dev%2Fbadge&style=for-the-badge" alt="Server che usano Spell-Box"></a>
</div>

<div class="home-section">
<div class="eyebrow">La vita di un personaggio</div>

## Dallo Smistamento a una camera blindata tutta tua

<p class="lede">Spell-Box non è un framework cittadino con un cappello a punta in testa. Tutto è costruito attorno al crescere nel mondo dei maghi.</p>

<div class="journey">
  <div><span class="n">I</span><b>Arrivare</b><p>Accedi al cancello del castello, crea un personaggio allo specchio, apri la tua lettera da Hogwarts.</p></div>
  <div><span class="n">II</span><b>Essere smistati</b><p>Decide il Cappello, sceglie il giocatore, oppure lo fa un professore di persona. Lo decidi tu come proprietario del server.</p></div>
  <div><span class="n">III</span><b>Imparare</b><p>Segui il percorso dorato fino a lezione, impara la teoria, traccia il movimento della bacchetta e l’incantesimo è tuo. Vinci punti per la tua casa.</p></div>
  <div><span class="n">IV</span><b>Sostenere gli esami</b><p>I G.U.F.O. al quinto anno e i M.A.G.O. al settimo. I voti restano nel tuo fascicolo per sempre.</p></div>
  <div><span class="n">V</span><b>Diplomarsi</b><p>Si apre una camera blindata alla Gringott, si apre la bacheca dei lavori e l’Ufficio Auror controlla quei M.A.G.O.</p></div>
</div>
</div>

<div class="home-section">
<div class="eyebrow">Per gli sviluppatori</div>

## Dieci righe per qualcosa di vero

<div class="split">
<div>

### Scrivi gameplay, non tubature

Salvataggio, sincronizzazione col client, validazione, rate limiting e log li fa lui per te. Chiami un metodo e passi alla parte divertente.

I moduli inclusi non hanno una porta sul retro segreta. Se vedi `sb-school` o `sb-gringotts` fare qualcosa, può farlo anche la tua risorsa.

[Crea la tua prima risorsa →](/build/your-first-resource)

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
<div class="eyebrow">In gioco</div>

## Mezzanotte e oro, ovunque

<p class="lede">Ogni schermata ha lo stesso stile, così il tuo server sembra un unico gioco e non quindici plugin.</p>

<div class="shots">
  <figure><img src="/img/login-pin.jpg" alt="La schermata del PIN di Spell-Box" loading="lazy"></figure>
  <figure><img src="/img/character-select.jpg" alt="Scelta del personaggio" loading="lazy"></figure>
  <figure><img src="/img/looking-glass.jpg" alt="Lo specchio, l’editor del personaggio" loading="lazy"></figure>
  <figure><img src="/img/satchel.jpg" alt="La bisaccia" loading="lazy"></figure>
</div>
</div>

<div class="home-section">
<div class="eyebrow">E adesso</div>

## Scegli la tua porta

<div class="cards">
  <a class="card" href="./guide/installation"><b>Gestisco un server</b><span>Installalo, configura MySQL, diventa proprietario.</span></a>
  <a class="card" href="./core/overview"><b>Voglio capirlo</b><span>Come si incastrano il nucleo, i moduli e l’API.</span></a>
  <a class="card" href="./build/your-first-resource"><b>Voglio costruirci sopra</b><span>La tua prima risorsa, passo passo, con un negozio di bacchette da copiare.</span></a>
  <a class="card" href="./reference/config"><b>Mi serve solo un’impostazione</b><span>Ogni file di config e ogni campo, in un unico posto.</span></a>
</div>
</div>

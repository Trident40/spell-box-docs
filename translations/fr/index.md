---
source: 1fcf261246
layout: home
title: Spell-Box
titleTemplate: Le framework de roleplay pour ArcaneMP

hero:
  name: Spell-Box
  text: Le framework de roleplay pour ArcaneMP
  tagline: Chaque personnage commence comme élève de Poudlard. Passe la Répartition, va en cours, apprends tes sorts, décroche tes ASPIC, puis lance-toi dans le monde des sorciers.
  image:
    src: /spell-box-approved.webp
    alt: "Lettrage doré ornementé de Spell-Box et coffre enchanté baigné de lumière magique violette"
  actions:
    - theme: brand
      text: Commencer
      link: /guide/what-is-spell-box
    - theme: alt
      text: L’installer
      link: /guide/installation
    - theme: alt
      text: Voir l’API
      link: /api/
    - theme: alt
      text: Rejoindre le Discord
      link: https://discord.gg/tkCjNeGZY6

features:
  - icon:
      src: /glyphs/tower.svg
      width: 48
      height: 48
    title: L’école d’abord
    details: La Répartition, une journée de cours qui tourne toute seule (cloches, déjeuner, couvre-feu), de vraies salles de classe avec un chemin doré vers ton prochain cours, des points de maison, les BUSE et les ASPIC.
    link: /modules/sb-school
    linkText: sb-school
  - icon:
      src: /glyphs/case.svg
      width: 48
      height: 48
    title: Puis la vie d’adulte
    details: Des métiers avec grades et salaires, un coffre à Gringotts, une besace pleine d’objets et des niveaux gagnés en jouant pour de vrai. Tes résultats d’examen décident des portes qui s’ouvrent.
    link: /modules/sb-jobs
    linkText: sb-jobs
  - icon:
      src: /glyphs/coins.svg
      width: 48
      height: 48
    title: Une vraie monnaie de sorcier
    details: Gallions, Mornilles et Noises. Tout est stocké en Noises entières pour que rien ne s’arrondisse, et chaque pièce qui bouge est enregistrée.
    link: /core/money
    linkText: Comment marche l’argent
  - icon:
      src: /glyphs/key.svg
      width: 48
      height: 48
    title: Des comptes à part entière
    details: Un identifiant Spell-Box permanent pour chaque joueur, et une connexion plein écran avec mot de passe et code PIN avant le choix du personnage.
    link: /core/accounts
    linkText: Comptes et identifiants
  - icon:
      src: /glyphs/box.svg
      width: 48
      height: 48
    title: Quinze ressources, pas un gros bloc
    details: Un cœur et quatorze modules qui ne se parlent qu’à travers l’API publique. Remplace n’importe lequel par le tien.
    link: /modules/
    linkText: Les modules
  - icon:
      src: /glyphs/wand.svg
      width: 48
      height: 48
    title: Une API agréable à utiliser
    details: Récupère un joueur, paie-le, donne-lui un métier, ouvre un menu et attends la réponse. Entièrement typée, la même API que celle des modules intégrés.
    link: /api/
    linkText: L’API
---

<div class="home-count">
  <a href="./core/server-count" title="Comment marche le compteur de serveurs"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fspellbox-stats.spellbox.workers.dev%2Fbadge&style=for-the-badge" alt="Serveurs qui utilisent Spell-Box"></a>
</div>

<div class="home-section">
<div class="eyebrow">La vie d’un personnage</div>

## De la Répartition à ton propre coffre

<p class="lede">Spell-Box n’est pas un framework de ville coiffé d’un chapeau pointu. Tout tourne autour du fait de grandir dans le monde des sorciers.</p>

<div class="journey">
  <div><span class="n">I</span><b>Arriver</b><p>Connecte-toi à la grille du château, crée un personnage dans le miroir, ouvre ta lettre de Poudlard.</p></div>
  <div><span class="n">II</span><b>La Répartition</b><p>Le Choixpeau décide, le joueur choisit, ou un professeur s’en charge en personne. C’est toi qui décides en tant que propriétaire du serveur.</p></div>
  <div><span class="n">III</span><b>Apprendre</b><p>Suis le chemin doré jusqu’en cours, apprends la théorie, trace le mouvement de baguette et le sort est à toi. Gagne des points pour ta maison.</p></div>
  <div><span class="n">IV</span><b>Passer les examens</b><p>Les BUSE en cinquième année et les ASPIC en septième. Les notes restent dans ton dossier pour de bon.</p></div>
  <div><span class="n">V</span><b>Être diplômé</b><p>Un coffre s’ouvre à Gringotts, le tableau des offres d’emploi s’ouvre, et le Bureau des Aurors regarde tes ASPIC.</p></div>
</div>
</div>

<div class="home-section">
<div class="eyebrow">Pour les développeurs</div>

## Dix lignes pour quelque chose de concret

<div class="split">
<div>

### Écris du gameplay, pas de la plomberie

La sauvegarde, la synchro avec le client, la validation, la limitation de débit et les logs sont gérés pour toi. Tu appelles une méthode et tu passes à la partie amusante.

Les modules intégrés n’ont pas de porte dérobée secrète. Si tu vois `sb-school` ou `sb-gringotts` faire quelque chose, ta ressource peut le faire aussi.

[Crée ta première ressource →](/build/your-first-resource)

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
<div class="eyebrow">En jeu</div>

## Minuit et or, partout

<p class="lede">Tous les écrans partagent le même style, pour que ton serveur ressemble à un seul jeu et pas à quinze plugins.</p>

<div class="shots">
  <figure><img src="/img/login-pin.jpg" alt="L’écran de code PIN de Spell-Box" loading="lazy"></figure>
  <figure><img src="/img/character-select.jpg" alt="Le choix du personnage" loading="lazy"></figure>
  <figure><img src="/img/looking-glass.jpg" alt="Le miroir, l’éditeur de personnage" loading="lazy"></figure>
  <figure><img src="/img/satchel.jpg" alt="La besace" loading="lazy"></figure>
</div>
</div>

<div class="home-section">
<div class="eyebrow">Et maintenant</div>

## Choisis ta porte

<div class="cards">
  <a class="card" href="./guide/installation"><b>J’ai un serveur</b><span>Installe-le, configure MySQL, deviens propriétaire.</span></a>
  <a class="card" href="./core/overview"><b>Je veux comprendre</b><span>Comment le cœur, les modules et l’API s’emboîtent.</span></a>
  <a class="card" href="./build/your-first-resource"><b>Je veux construire dessus</b><span>Ta première ressource, pas à pas, avec une boutique de baguettes à copier.</span></a>
  <a class="card" href="./reference/config"><b>Je cherche juste un réglage</b><span>Chaque fichier de config et chaque champ, au même endroit.</span></a>
</div>
</div>

---
source: 71355b862c
---

# C’est quoi, Spell-Box ?

Spell-Box est un framework de roleplay pour [ArcaneMP](https://github.com/arcane-mp), le mod multijoueur de Hogwarts Legacy. Tu le déposes dans le dossier `resources` de ton serveur et tu as la base d’un vrai serveur RP : comptes, personnages, argent, objets, métiers, une école, une banque, et une API pour construire tout le reste de ton serveur.

Je voulais quelque chose qui *ressemble* vraiment à Poudlard. Donc dans Spell-Box, chaque personnage commence comme élève. Tu passes la Répartition, tu vas en cours, tu apprends des sorts en réussissant tes leçons, tu gagnes (ou perds...) des points pour ta maison, et tu passes tes BUSE et tes ASPIC. Une fois diplômé, tu laisses Poudlard derrière toi et la vie d’adulte commence : un métier, un salaire, un coffre à Gringotts.

Et tes résultats d’examen te suivent. Tu veux devenir Auror ? Mieux vaut avoir de bons ASPIC en Défense, Sortilèges, Potions et Métamorphose.

## Ce qu’il y a dans la boîte

- **Des comptes à part entière.** Chaque joueur reçoit un identifiant Spell-Box permanent (comme `SB-7KQ2MX`) et, si tu le veux, une connexion plein écran avec mot de passe et code PIN avant le choix du personnage. Même si ton PC lâche, tes personnages sont toujours là.
- **Des personnages.** Plusieurs par compte, chacun avec son apparence, créés dans un éditeur de personnage en direct.
- **La vie à l’école.** Répartition, une journée de cours qui tourne toute seule, un chemin doré vers chaque cours, des leçons qui apprennent des sorts, des points de maison, la Coupe des Quatre Maisons, des examens et la remise des diplômes. Les sept années tiennent en un ou deux jours de jeu.
- **La vie d’adulte.** Des métiers avec grades, salaire et service, un tableau d’offres d’emploi, des patrons qui gèrent leur lieu de travail, des gangs, un coffre à Gringotts et des objets dans une besace.
- **Des niveaux.** Chaque personnage grimpe de 1 à 100 en jouant pour de vrai (le temps AFK ne compte pas), avec un moment de passage de niveau qui vaut l’attente.
- **Une vraie monnaie de sorcier.** Gallions, Mornilles et Noises (17 Mornilles font un Gallion, 29 Noises une Mornille). Tout est stocké en Noises pour que rien ne s’arrondisse bizarrement, et chaque mouvement d’argent est enregistré.
- **Parle la langue de tes joueurs.** Anglais, allemand, néerlandais, espagnol, français, italien, hongrois, polonais, portugais, thaï, turc et norvégien, au choix de chaque joueur. Voir [Langues](/core/languages).
- **Une API pour les devs vraiment agréable.** Récupère un joueur, donne-lui de l’argent, change son métier, écoute des événements. Tout est typé.
- **Pensé pour les gros serveurs.** MySQL / MariaDB avec un pool de connexions, des sauvegardes groupées et de vraies migrations. 300 personnages se sauvegardent en bien moins d’un dixième de seconde sur une MariaDB standard.

## Un ensemble de ressources, pas un gros bloc

Il y a un cœur qui contient l’essentiel, et tout le reste est une ressource à part posée dessus. L’écran des personnages ne te plaît pas ? Remplace `sb-characters`. Ton serveur est réservé aux adultes ? Laisse simplement `sb-school` de côté. Tu veux ton propre système de métiers ? Jette `sb-jobs` et écris le tien avec la même API.

| Ressource | Ce qu’elle fait |
| --- | --- |
| [`sb-core`](/modules/sb-core) | Le cœur : comptes, personnages, argent, objets, données des métiers, permissions, la base de données et l’API. Tout le reste en a besoin. |
| [`sb-ui`](/modules/sb-ui) | Le HUD (santé, souffle, bourse, lieu, horloge et le cours en cours), les notifications, les menus, la saisie de texte et la barre de progression. |
| [`sb-login`](/modules/sb-login) | L’écran plein écran de connexion, d’inscription et de code PIN. |
| [`sb-characters`](/modules/sb-characters) | Le choix du personnage et l’éditeur du miroir. |
| [`sb-school`](/modules/sb-school) | Poudlard : la Répartition, les cours, les examens, les points de maison et le diplôme. |
| [`sb-spells`](/modules/sb-spells) | Quels sorts connaît chaque personnage, et le verrouillage des autres. |
| [`sb-jobs`](/modules/sb-jobs) | Le service et le salaire, le tableau des offres du Ministère, et les patrons qui gèrent leur lieu de travail. |
| [`sb-gringotts`](/modules/sb-gringotts) | La banque : dépôts, retraits, virements entre coffres, relevés. |
| [`sb-inventory`](/modules/sb-inventory) | La besace (**I**) : objets, vêtements portés, une barre rapide, des malles, des coffres et le sol. |
| [`sb-leveling`](/modules/sb-leveling) | Les niveaux 1 à 100, gagnés avec le temps réellement passé à jouer. |
| [`sb-billboards`](/modules/sb-billboards) | Panneaux, affiches, avis et tableaux en direct n’importe où dans le monde, installés par le staff. |
| [`sb-shops`](/modules/sb-shops) | Des comptoirs de boutique : boutiques du Ministère, boutiques tenues par un métier, et locaux que les joueurs achètent avec un acte et gèrent eux-mêmes, avec caisse, employés et liste de rachat. |
| [`sb-3rdeye`](/modules/sb-3rdeye) | Maintiens Alt gauche et regarde quelqu’un ou quelque chose pour voir ce que tu peux en faire : te présenter, montrer tes papiers, donner de l’argent ou des objets, proposer un emploi, donner des points de maison. |
| [`sb-auror`](/modules/sb-auror) | Les Aurors et la Brigade de police magique : Incarcerous, escorte, fouilles, baguettes, cellules, Azkaban, amendes, mandats, casiers judiciaires et avis de recherche, le tout depuis le Bureau des Aurors. |
| [`sb-admin`](/modules/sb-admin) | Le menu du staff (F7) et un panneau web : bans, avertissements, signalements, spectateur, noclip, une console en direct et des rôles de staff. |

Aucune ne touche au code d’une autre. Elles ne parlent à `sb-core` qu’à travers son API publique et ses événements, et c’est exactement la même API que reçoivent tes propres ressources.

## Comment lire cette doc

Ça dépend de qui tu es :

- **Tu as un serveur.** Commence par [Installation](/guide/installation), puis [Ta première heure sur ton serveur](/guide/first-hour). La [référence de config](/reference/config) et les [commandes](/reference/commands) sont les deux pages où tu reviendras sans arrêt.
- **Tu veux savoir comment ça marche.** [Vue d’ensemble](/core/overview) et le reste de cette section passent le cœur en revue, pièce par pièce.
- **Tu crées une ressource.** Va directement à [Ta première ressource](/build/your-first-resource). La [section API](/api/) liste tout ce que tu peux appeler.

::: tip Ce qu’il te faut
Un serveur ArcaneMP en version 1.18.2 ou plus récente, Node 22.5 ou plus récent pour les scripts du serveur, et MySQL 8+ ou MariaDB 10.6+. C’est tout.
:::

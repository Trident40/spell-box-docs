---
source: 8d9cef3dd0
---

# sb-leveling

<div class="api-meta"><span class="tag server">Serveur</span><span class="tag client">Client</span></div>

Chaque personnage a un niveau, de 1 à 100, et la seule façon de monter, c’est de jouer pour de vrai. Pas de rester planté là. De jouer.

Une fois par minute, Spell-Box vérifie si tu étais vraiment là, et si c’est le cas, cette minute rapporte de l’XP. Avec la config par défaut, il faut environ 4 heures de jeu pour le niveau 10, un peu plus d’une journée pour le 25, environ 120 heures pour le 50 et 500 heures pour atteindre le sommet. Les premiers niveaux arrivent vite, pour que les nouveaux joueurs le sentent tout de suite. Les derniers sont pour ceux qui vivent quasiment sur ton serveur.

## Le passage de niveau

Un passage de niveau, ça se fête. Un sceau doré se dessine en travers de l’écran, le chiffre tombe dans une gerbe d’étincelles avec un petit tintement de clochette de verre, l’image brille en or pendant une seconde, et tous ceux qui sont près de toi voient une gerbe de magie éclater autour de toi. Un nouveau titre a droit à son propre tampon, et les éventuelles récompenses sont listées en dessous.

<figure>
  <img src="/img/level-up.jpg" alt="L’écran de passage de niveau" loading="lazy">
  <figcaption>Niveau 24. Les étincelles prennent les couleurs de ta maison.</figcaption>
</figure>

Tous les dix niveaux, c’est une étape, et ça voit plus grand : un anneau de plus, plus de lumière, les couleurs de ta maison dans la lueur et un tintement plus grave et plus ample. Les passages de niveau ont lieu où que tu sois et ne prennent jamais la souris ni le clavier, donc personne ne se retrouve coincé dans un menu en plein duel.

<figure>
  <img src="/img/level-up-milestone.jpg" alt="Un passage de niveau d’étape avec un nouveau titre" loading="lazy">
  <figcaption>Niveau 30, une étape et un nouveau titre.</figcaption>
</figure>

Le long du bord inférieur de l’écran, il y a une fine barre d’XP dorée avec ton niveau à gauche. Elle s’efface quand la besace ou un autre écran de Spell-Box est ouvert, et devient grise avec la mention **Absent** quand ton temps ne compte pas.

## /level

`/level` ouvre ta page : ton niveau et ton titre, le prochain titre et quand il arrive, le temps avant le prochain niveau, l’XP totale, le temps de jeu, ce que tu as gagné pendant cette visite, l’échelle des titres et un Panthéon des dix meilleurs du serveur.

<figure>
  <img src="/img/level-page.jpg" alt="La page /level" loading="lazy">
  <figcaption>La page /level.</figcaption>
</figure>

<figure>
  <img src="/img/level-titles.jpg" alt="L’échelle des titres" loading="lazy">
  <figcaption>Les titres, d’Oisillon à Légendaire.</figcaption>
</figure>

## Pourquoi le farm AFK ne marche pas

Chaque minute est jugée sur deux types de signaux :

- **Les vrais.** Parler en vocal, une ligne de chat, une commande, lancer un sort, un raccourci de Spell-Box, utiliser un objet, ouvrir une porte, ramasser du butin, un cours, un combat. Un jiggler de souris ne peut pas les imiter.
- **Les légers.** Se déplacer (le serveur vérifie lui-même ta position) et regarder autour de soi (la caméra qui tourne).

Une minute avec un vrai signal compte toujours. Une minute avec seulement des signaux légers compte tant que tu as fait quelque chose de vrai dans les 15 dernières minutes (`afk.proofMinutes`). Quelqu’un qui vole partout pour explorer continue de gagner. Marcher automatiquement contre un mur, tourner en rond, une touche bloquée par un poids ou un jiggler, ça ne rapporte plus rien au bout de quelques minutes.

Trois minutes calmes (`afk.awayAfterMinutes`) et tu es marqué **absent**. Fais quoi que ce soit de vrai et tu es de retour sur-le-champ.

::: details Qu’est-ce qui empêche de tricher depuis son client ?
Le client envoie un petit rapport par minute (combien de temps la caméra a tourné, combien de temps tu as bougé, le vocal, les actions). Le mouvement ne compte que si le serveur t’a vu bouger aussi, chaque nombre est plafonné, les rapports sont limités en débit et seul le plus récent est utilisé. Les commandes, l’utilisation d’objets, les cours et les événements du jeu lui-même (portes, butin, sorts, combats) sont vus directement par le serveur, donc impossible de les inventer.
:::

## Le niveau du jeu lui-même

Le jeu a son propre niveau et sa propre barre d’XP, qu’on voit dans le menu pause et qui décident de ta santé maximale. Avec `native.mirror` activé (par défaut), Spell-Box y affiche aussi ton niveau, réparti sur l’échelle plus courte du jeu. Un personnage de niveau 100 est au niveau maximum du jeu, et la santé augmente à mesure que tu grimpes. La bannière de passage de niveau du jeu reste discrète pour que ce soit la nôtre que tu voies.

## Récompenses

Donne quelque chose à certains niveaux depuis la config :

```json
"rewards": {
  "10": { "purse": "5g", "message": "The Ministry has heard of you." },
  "25": { "items": { "chocolate_frog": 3 } },
  "50": { "gringotts": "100g" }
}
```

Chaque récompense est donnée une seule fois, quand le niveau est atteint, et listée sur l’écran de passage de niveau. Les élèves reçoivent les récompenses `gringotts` dans leur bourse, puisqu’ils n’ont pas encore de coffre. D’autres ressources peuvent ajouter les leurs avec [`onLevelUp`](/api/leveling#onlevelup).

## Les métiers qui demandent un niveau

N’importe quel métier ou gang peut exiger un niveau avec `requires.level`. Voir [Métiers et gangs](/core/jobs-and-gangs#requirements).

```json
"curse_breaker": {
  "label": "Curse-Breaker",
  "open": true,
  "requires": { "stage": "graduate", "level": 20 },
  "grades": { "0": { "label": "Trainee", "pay": "30g" } }
}
```

## Config

`config/leveling.json`. Tous les champs sont dans la [référence de config](/reference/config#leveling-json).

| Réglage | Par défaut | Ce qu’il fait |
| --- | --- | --- |
| `maxLevel` | `100` | Le niveau maximum. |
| `hoursToMax` | `500` | Les heures de jeu actif du niveau 1 au sommet. |
| `curve` | `2` | La raideur de la progression. `1` fait que chaque niveau prend autant de temps. Plus haut, les premiers niveaux vont plus vite et les derniers prennent plus longtemps. |
| `xpPerMinute` | `10` | L’XP pour chaque minute active. |
| `titles` | Oisillon ... Légendaire | Les titres, selon le niveau où ils commencent. |
| `afk` | | Ce qui compte comme être devant son clavier. |
| `native.mirror` | `true` | Affiche le niveau sur la barre de niveau du jeu lui-même. |
| `celebration` | | La gerbe, le son, le tintement, la lueur et les annonces à tout le serveur. |
| `bar` | `true` | La fine barre d’XP en bas de l’écran. |
| `rewards` | `{}` | Les récompenses par niveau. |

## Commandes

| Commande | Qui | Ce qu’elle fait |
| --- | --- | --- |
| `/level` | Tout le monde | Ta page de niveau. |
| `/leveltop` | Tout le monde | Les dix meilleurs dans le chat. |
| `/givexp <id> <amount> [reason]` | `admin.leveling` | Donne de l’XP. Un montant négatif en retire. |
| `/setlevel <id> <level>` | `admin.leveling` | Met quelqu’un au début d’un niveau. |
| `/levelfx [list \| <number> \| <path>]` | `admin.leveling` | Joue le passage de niveau sur toi, avec n’importe quel effet du catalogue du jeu. |

::: tip Choisir la gerbe
`celebration.effect` vaut `"auto"` d’origine, ce qui choisit un effet magique dans le catalogue du jeu lui-même. Tape `/levelfx list` pour voir les autres, `/levelfx 4` pour en essayer un sur toi, et mets le chemin qui te plaît dans la config.
:::

## Pour les développeurs

L’[API de leveling](/api/leveling) donne de l’XP, modifie l’XP au passage, s’accroche aux passages de niveau et lit le niveau de n’importe qui, en ligne ou non. Événements : `player:xpGained`, `player:levelChanged` et `player:awayChanged`.

Le niveau est stocké sur le personnage dans les métadonnées (`leveling` : `{ level, xp, minutes }`), et la table `sb_leveling` en garde une copie pour les recherches et le Panthéon.

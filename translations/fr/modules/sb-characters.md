---
source: 6717b21bf6
---

# sb-characters

<div class="api-meta"><span class="tag server">Serveur</span><span class="tag client">Client</span></div>

Le choix et la création des personnages. Quand quelqu’un se connecte (ou tape `/logout`), il arrive sur une page plein écran avec ses personnages présentés en cartes. Il peut en choisir un, en supprimer un (ça demande deux fois), ou en créer un nouveau en quatre étapes : qui il est, son apparence, la Répartition et sa lettre de Poudlard. Ou une lettre du Ministère, si ton serveur permet aux élèves adultes de sauter l’école.

<figure>
  <img src="/img/character-select.jpg" alt="Le choix du personnage" loading="lazy">
  <figcaption>Le choix du personnage.</figcaption>
</figure>

## Le miroir

L’étape de l’apparence transforme le milieu de l’écran en psyché et pointe la caméra du jeu sur le personnage du joueur, donc chaque choix s’affiche sur lui en direct. Fais glisser (ou maintiens `Q` / `E`) pour le faire tourner, utilise la molette pour passer de la silhouette en pied à un gros plan du visage, ou clique sur *Surprends-moi*.

<figure>
  <img src="/img/looking-glass.jpg" alt="Le miroir, pendant le choix d’une coiffure" loading="lazy">
  <figcaption>Le choix des cheveux dans le miroir.</figcaption>
</figure>

Ce que tu peux changer vient de l’éditeur du jeu lui-même, donc les nouvelles options apparaissent toutes seules quand ArcaneMP les ajoute :

- **Silhouette** : le corps et le preset de départ
- **Visage**, **Teint**, **Yeux**, **Sourcils**, **Marques**
- **Cheveux** : coiffure et couleur, parmi les presets du jeu ou n’importe quelle couleur
- **Pilosité faciale** et **Lunettes**
- **Voix** : voix une ou deux et la hauteur, avec une réplique d’exemple
- **Touches finales** : tout le reste de ce que propose le jeu

L’apparence finale est envoyée avec le nouveau personnage et sauvegardée par `sb-core`. Voir [l’apparence](/core/characters#looks) pour savoir comment elle est stockée et comment la changer plus tard.

## La Répartition et la lettre

<figure>
  <img src="/img/sorting.jpg" alt="L’étape de la Répartition" loading="lazy">
  <figcaption>La Répartition.</figcaption>
</figure>

Ce que montre l’étape de la Répartition dépend de `sorting` dans [`school.json`](/reference/config#school-json) : la décision du Choixpeau, le choix entre les quatre maisons, ou un mot indiquant qu’un professeur les répartira en personne. Puis la lettre arrive, et c’est parti.

<figure>
  <img src="/img/letter.jpg" alt="La lettre de Poudlard" loading="lazy">
  <figcaption>Nous avons le plaisir de vous informer...</figcaption>
</figure>

## Le décor

Pendant que quelqu’un choisit ou crée un personnage, il est emmené dans un joli coin : par défaut, la première Flamme de Cheminette de la vallée de Poudlard que le jeu connaît (le château de Falbarton, puis quelques autres), à l’heure dorée. Une fois son personnage choisi, il va là où il a choisi de [se réveiller](#waking-up).

Tu veux ton propre endroit ? Va là-bas avec n’importe quel personnage et tape `/creatorspot` (il faut la permission `admin.creator`, que les admins ont). Ça enregistre l’endroit exact et la direction dans laquelle tu regardes dans `config/creator.json`.

## Le réveil

Après avoir choisi un personnage, les joueurs choisissent où ils se réveillent.

<figure>
  <img src="/img/wake-up.jpg" alt="Le choix de l’endroit où se réveiller" loading="lazy">
  <figcaption>Où veux-tu te réveiller ?</figcaption>
</figure>

- **Là où tu t’étais arrêté.** Spell-Box retient où était chaque personnage dans le monde ouvert. Il note sa position toutes les quelques secondes et l’enregistre toutes les minutes ainsi qu’à son départ. Les donjons et les autres cartes ne sont pas retenus, donc quelqu’un qui se déconnecte à l’intérieur se réveille là où il était dehors pour la dernière fois.
- **Ta salle commune**, pour les élèves qui ont été répartis.
- **N’importe quel endroit que tu as configuré** : une Flamme de Cheminette par son nom, ou un endroit précis. D’origine, c’est Pré-au-Lard pour tout le monde et la Grande Salle pour les élèves.

S’il n’y a qu’un seul choix, l’écran est sauté. Quelqu’un retenu dans une cellule ou à Azkaban par [sb-auror](/modules/sb-auror) le saute aussi, parce qu’il retourne dans sa cellule. Un endroit de Cheminette ne s’affiche que si le jeu du joueur trouve cette Flamme de Cheminette sur sa carte.

Depuis le chat, `/play <slot>` le réveille là où il s’était arrêté, et `/play <slot> <where>` choisit un autre endroit par son identifiant : `last`, `common_room`, ou l’un des tiens qui n’est pas une Cheminette.

### Configurer les endroits

Va à l’endroit voulu et tape `/spawnspot add <id> <name>`, par exemple `/spawnspot add leaky_cauldron The Leaky Cauldron`. Ça enregistre l’endroit et la direction dans laquelle tu regardes dans `config/spawns.json`. `/spawnspot list` les affiche et `/spawnspot remove <id>` en retire un. Il faut la permission `admin.spawns`, que les admins ont.

Un endroit peut être réservé aux élèves ou aux diplômés, à certains métiers (un endroit du Bureau des Aurors pour `auror`), ou aux comptes qui ont une permission. Tout est dans [`spawns.json`](/reference/config#spawns-json).

Les dernières positions sont gardées dans leur propre table, `sb_character_spawns`, une ligne par personnage.

## Cadrer la caméra

Le miroir est au milieu de l’écran et la caméra y cadre le personnage. S’il y a un mur derrière la caméra, elle se rapproche et élargit l’objectif toute seule.

Si ton personnage est mal cadré, ouvre l’éditeur en jeu et appuie sur `F7`. Fais glisser les curseurs jusqu’à ce qu’il se tienne bien dans le miroir, pour *En pied* comme pour *Gros plan*, puis clique sur *Copier pour creator.json* et colle le résultat dans `config/creator.json`. Il est lu au démarrage de la ressource.

| Champ | Ce que ça veut dire |
| --- | --- |
| `dist` | À quelle distance devant le personnage se tient la caméra, en cm. |
| `height` | La hauteur de la caméra, en cm au-dessus de l’origine du joueur. |
| `pitch` | L’inclinaison, en degrés. Négatif regarde vers le bas. |
| `fov` | Le champ de vision horizontal, en degrés. Plus c’est bas, plus c’est zoomé. |
| `shift` | Décale le personnage vers la gauche (négatif) ou la droite à l’écran, en cm. |

Le fichier complet est dans la [référence de config](/reference/config#creator-json).

## Commandes

Toutes sauf `/logout` et `/spawnspot` marchent avant d’avoir choisi un personnage.

| Commande | Ce qu’elle fait |
| --- | --- |
| `/characters` | Liste tes personnages (et ouvre l’écran). |
| `/newchar <first> <last> [male\|female] [mature] [house]` | Crée un personnage depuis le chat. |
| `/play <slot> [where]` | Joue un personnage, en le réveillant éventuellement ailleurs (`last`, `common_room` ou l’identifiant d’un endroit). |
| `/deletechar <slot> confirm` | En supprime un, pour de bon. |
| `/logout` | Retour au choix du personnage. |
| `/creatorspot` | Staff : utilise l’endroit où tu te tiens comme décor de l’écran des personnages. |
| `/spawnspot add <id> <name>`, `remove <id>`, `list` | Staff : configure les endroits où les joueurs peuvent se réveiller. |
| `/sbcheck` | Dit dans le chat quel écran (s’il y en a un) a ta souris et ton clavier. |

## Le remplacer

Les règles (emplacements, vérification des noms, la maison, la sauvegarde) vivent toutes dans `sb-core` et `sb-school`. Cette ressource ne fait qu’afficher les écrans et transmettre les choix, donc c’est une bonne candidate à réécrire si tu veux un autre style. Il y a un guide pratique dans [Remplacer un module intégré](/build/replacing-a-module).

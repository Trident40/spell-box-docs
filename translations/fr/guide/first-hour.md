---
source: 2a79e5fe18
---

# Ta première heure sur ton serveur

C’est installé et tu es propriétaire. Voilà ce que je ferais ensuite, à peu près dans cet ordre.

## Choisis comment se passe la Répartition

Ouvre `sb-school/config/school.json`. Le réglage `sorting` est le plus important :

| Valeur | Ce qui se passe |
| --- | --- |
| `"random"` | Le Choixpeau décide quand le personnage est créé. C’est la valeur par défaut. |
| `"quiz"` | Le Choixpeau pose quelques questions dans l’éditeur de personnage et choisit la maison en fonction des réponses. Personne ne connaît sa maison avant que le Choixpeau ne l’annonce. |
| `"choice"` | Les joueurs choisissent leur maison dans l’éditeur. |
| `"staff"` | Les nouveaux élèves arrivent sans maison et un professeur les répartit en personne avec `/sortplayer`. Idéal pour une vraie cérémonie. |

Avec `"quiz"`, tu peux réécrire les questions dans `sb-school/config/sorting.json`. Consulte [les questions du Choixpeau](/modules/sb-school#the-sorting-hat-s-questions).

Tant que tu y es, `allowMatureStudents` permet aux nouveaux personnages de sauter l’école et de commencer diplômés. C’est désactivé par défaut.

Ton serveur n’a pas d’école du tout ? Laisse `sb-school` de côté et mets `characters.startingStage` à `"graduate"` dans `sb-core/config/core.json`. Tout le monde commence adulte.

## Donne leurs rôles à ton staff

Les rôles sont dans `core.json`. Tu as ceux-là d’origine :

| Rôle | Peut |
| --- | --- |
| `owner` | Tout. |
| `admin` | Toutes les commandes `admin.*` et `school.*`. |
| `headmaster` | Tout ce qui touche à l’école, y compris clôturer la Coupe des Quatre Maisons. |
| `professor` | Donner des cours, donner et retirer des points, noter les examens. |
| `prefect` | Donner et retirer des points. |
| `moderator` | Le staff du quotidien : le menu du staff, kicks, avertissements, notes, signalements, mode spectateur, gel, téléportation, soin et noclip. Pas de bans, ni d’argent, ni d’objets. |

Distribue-les depuis la console du serveur. `<who>` peut être un identifiant Spell-Box, un nom de compte ou le numéro de session de quelqu’un en ligne :

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

Tu peux changer ce que chaque rôle a le droit de faire, ou inventer tes propres rôles. Tout est sur la [page des permissions](/core/permissions).

## Choisis un endroit pour l’écran des personnages

Pendant qu’on choisit ou crée un personnage, il se tient dans un joli coin (par défaut, dans la vallée de Poudlard à l’heure dorée). Pour utiliser ton propre endroit, va là-bas en jeu, tourne-toi dans la direction où ils doivent regarder et tape :

```
/creatorspot
```

C’est fait. C’est enregistré dans `sb-characters/config/creator.json`.

## Marque la Grande Salle et la Bibliothèque

Poudlard tourne tout seul : une journée de cloches, de cours, de déjeuner et de couvre-feu se répète toutes les 4 heures, et les élèves voient le chemin de chaque cours grâce au chemin doré du jeu. Chaque salle de classe et chaque salle commune sait déjà où elle se trouve, grâce aux données des pièces du jeu lui-même, donc il y a très peu à faire ici.

Deux pièces ne sont pas dans ces données : la Grande Salle (déjeuner) et la Bibliothèque (`/study`). Va dans chacune (le noclip aide), mets-toi au milieu et tape :

```
/place set great_hall 30
/place set library 25
```

Le nombre est le rayon en mètres. `/place list` montre ce qui manque encore, et la console du serveur les liste aussi au démarrage. Tu veux un cours dans une autre salle ? `/place use` et la liste complète sont sur la [page de sb-school](/modules/sb-school#setting-up-the-classrooms).

Tant que la Grande Salle et la Bibliothèque ne sont pas réglées, le déjeuner et l’étude ont quand même lieu. Les élèves ne sont juste pas guidés jusque-là.

## Jette un œil à l’économie

Quelques chiffres à connaître avant que les joueurs commencent à gagner de l’argent :

| Réglage | Où | Par défaut |
| --- | --- | --- |
| Argent de départ | `core.json` → `characters.startingMoney` | 20 Gallions dans la bourse |
| Argent de poche des élèves | `school.json` → `studentAllowance` | 5 Mornilles toutes les 15 minutes |
| Salaires | `sb-core/config/jobs.json`, par grade | 10 à 100 Gallions par paie |
| Fréquence des paies | `sb-jobs/config/jobs.json` → `paycheckMinutes` | 15 |
| Frais de virement Gringotts | `gringotts.json` → `transferFee` | 1 % |

Partout où la config attend de l’argent, tu peux écrire un simple nombre (ce sont des Gallions) ou l’écrire en toutes lettres : `"25g"`, `"5s"`, `"2g 8s 14k"`.

## Décide pour le verrouillage des sorts

Par défaut, un personnage ne peut lancer que ce qu’il a vraiment appris, comme quand les sorts se débloquent dans le jeu solo. Si tu préfères que tout le monde puisse tout lancer dès le premier jour, mets `lockSpells` à `false` dans `sb-spells/config/spells.json`. Ou coupe la poire en deux et donne-en quelques-uns à chaque nouveau personnage avec `starterSpells`.

## Essaie en tant que joueur

Franchement, le mieux que tu puisses faire maintenant, c’est d’y jouer une fois de bout en bout :

1. Crée un personnage et passe la Répartition.
2. `/timetable` pour voir ton groupe et la suite, puis `/nextclass` et suis le chemin doré.
3. Entre et tu es assis. Reste pour la leçon, puis trace le mouvement de baguette quand l’exercice apparaît.
4. Donne-toi le rôle de professeur et prends un cours en main avec `/class start charms lumos`, puis `/class end charms pass`.
5. `/graduate <id>` sur toi-même, puis essaie `/jobs`, `/gringotts` et la besace sur **I**.

Toutes les commandes sont sur la [page des commandes](/reference/commands).

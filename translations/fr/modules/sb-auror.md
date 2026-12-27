---
source: dbdda2ab43
---

# sb-auror

L’ordre et la loi pour ta ville. Les Aurors et la Brigade de police magique peuvent ligoter les gens avec Incarcerous, les emmener par le bras, les fouiller, leur prendre leur baguette, puis décider de la suite au **Bureau des Aurors** : un avertissement, une amende, une cellule ou un séjour à Azkaban. Tout va dans un casier judiciaire qui reste dans la base de données, et les avis de recherche s’affichent tout seuls sur tes tableaux sb-billboards.

Il a besoin de [sb-core](/modules/sb-core). Il devient bien meilleur avec [sb-3rdeye](/modules/sb-3rdeye) (tout ce qui se fait à la main passe par là), [sb-inventory](/modules/sb-inventory) (fouilles et saisies), [sb-gringotts](/modules/sb-gringotts) (des amendes qui puisent dans le coffre) et [sb-billboards](/modules/sb-billboards) (les avis de recherche).

## Qui peut faire quoi

Par défaut, deux métiers de `jobs.json` font respecter la loi. Chaque pouvoir se débloque à un grade, et tu peux tous les déplacer dans `config/auror.json` :

| Pouvoir | Bureau des Aurors | Brigade de police magique |
| --- | --- | --- |
| Ligoter, escorter, fouiller, cellules, amendes, casiers | Auror stagiaire (0) | Sorcier de patrouille (0) |
| Prendre une baguette | Auror stagiaire (0) | Sorcier de patrouille confirmé (1) |
| Envoyer à Azkaban | Auror (1) | jamais |
| Délivrer des mandats | Auror confirmé (2) | Capitaine de patrouille (2) |
| Gracier un dossier | Chef du Bureau des Aurors (3) | jamais |

Les agents doivent être en service (`/duty`) sauf si tu désactives `dutyRequired`. Le plus haut gradé de chaque corps peut recruter, renvoyer et promouvoir depuis la [page de direction](/modules/sb-jobs#running-a-workplace) (`/boss`) ou l’onglet **Personnel** du Bureau des Aurors.

## Dans la rue

Maintiens le troisième œil sur quelqu’un à portée :

- **Incarcerous (ligoter)** : une courte incantation, puis des cordes. La personne ne peut plus marcher, lancer de sorts ni toucher à sa besace. Si elle se déconnecte ligotée, elle revient ligotée là où elle était.
- **Relashio (libérer)** : les cordes tombent.
- **L’emmener par le bras** : elle marche derrière toi jusqu’à ce que tu la lâches.
- **Le fouiller** : tu vois sa bourse et sa besace. La contrebande (un Objet maudit par défaut) peut être saisie comme preuve. Les agents plus gradés peuvent tout saisir.
- **Confisquer sa baguette / Lui rendre sa baguette** : pas de baguette, pas de sorts.
- **Ouvrir un dossier / Consulter son casier** : t’envoie directement au Bureau avec cette personne déjà sélectionnée.

Quelqu’un de ligoté peut appuyer sur **Espace** pour se débattre. Ça prend quelques secondes et ça marche une fois sur cinq, avec une pause entre deux essais. Personne ne peut se débattre pendant qu’on l’emmène. Les agents en service à proximité (dans un rayon de 50 m) sont prévenus quand quelqu’un se libère. Ça ne te plaît pas ? Mets `restrain.struggle` à `false`.

Il y a aussi des commandes, pour quand l’œil n’est pas pratique : `/incarcerous <id>`, `/relashio <id>`, `/escort <id>`, `/search <id>`, et `/backup`, qui envoie un Patronus à tous les agents en service et place un marqueur sur leur carte.

## Le Bureau des Aurors

**F5** (ou `/auror`) ouvre le Bureau aux agents. Tu peux changer la touche dans les commandes du jeu. **1** à **5** changent de page, **/** mène à la recherche, **Entrée** valide une fenêtre de dialogue et **Échap** la ferme.

- **Dossier**. Choisis un suspect en ville ou saisis l’identifiant citoyen ou le numéro d’affaire d’un absent. Coche les chefs d’accusation, ajoute tes notes et choisis entre avertissement, amende, cellule et Azkaban. L’amende et les deux durées de détention se cumulent à chaque case cochée. Vérifie la **fiche de condamnation** avant tout enregistrement. Même en cas d’absence, l’amende est prélevée sur la bourse puis le coffre, en combinant les deux au besoin. Le solde dû figure au dossier. Pour un absent, tu peux donner un avertissement ou une amende. Au lieu de l’enfermer, le Bureau propose **Émettre un mandat à la place**.
- **Recherchés** : les mandats en cours, sous forme d’affiches sur parchemin. Délivres-en un nouveau avec un motif et une récompense facultative, ou retires-en un. Ouvrir un dossier contre quelqu’un exécute ses mandats.
- **Casiers**. Recherche même les absents par nom, identifiant citoyen, référence d’affaire ou de mandat. Chaque casier réunit les affaires et mandats avec les totaux des amendes, des impayés et des condamnations à Azkaban. La direction peut accorder une grâce. L’affaire reste inscrite avec cette mention et le détenu est libéré s’il est encore enfermé.
- **Détention** : tous ceux qui sont en cellule ou à Azkaban, le temps qu’il leur reste, et un bouton pour les libérer plus tôt.
- **Personnel** (direction uniquement). Consulte les agents présents en ville, leur grade et leur service. Change le grade d’un subordonné, renvoie-le ou propose le premier grade à quelqu’un en ville. La personne répond sur son écran et doit remplir les conditions habituelles. Il faut que [sb-jobs](/modules/sb-jobs) tourne.

## Les cellules et Azkaban

La peine ne s’écoule qu’en ville, donc se déconnecter ne sert à rien. Quiconque s’éloigne trop est ramené et prévenu. La peine terminée, le détenu rejoint le point de sortie. En cas de libération anticipée en son absence (grâce, **Détention**, `/release`), il y arrive avec sa baguette dès son retour.

Le staff installe ces endroits en jeu. Place-toi là où tu le veux et tape :

```
/aurorplace azkaban                 where Azkaban prisoners are kept
/aurorplace release                 where people are let out
/aurorplace cell <name> [label]     a holding cell (add as many as you like)
/aurorplace remove <name>
/aurorplace list
```

Tant qu’Azkaban et un point de libération n’existent pas, le Bureau n’y enverra personne et le dira. Une mise en cellule va dans la cellule la plus vide.

Le staff avec `admin.auror` a aussi `/release <id>` (sortie de détention, cordes retirées, baguette rendue) et `/clearrecord <id or citizen id>` (gracie tous les dossiers du casier et clôt les mandats).

## Les avis de recherche

Si sb-billboards tourne, chaque tableau dont le nom contient `wanted` affiche les mandats en cours sous forme d’affiches, et un avis « Personne n’est recherché » quand il n’y en a aucun. Change le mot avec `billboards.match`.

## Config

`config/auror.json` est écrit au premier démarrage du serveur. Les réglages que tu toucheras le plus sont ci-dessous, et tous les champs sont dans la [référence de config](/reference/config#auror-json).

| Réglage | Par défaut | Ce qu’il fait |
| --- | --- | --- |
| `key` | `"f5"` | Ouvre le Bureau. F9 et F12 ne peuvent pas être utilisées. |
| `dutyRequired` | `true` | Ne fonctionne qu’en service. |
| `forces` | auror, mlep | Quels métiers font respecter la loi et à quel grade chaque pouvoir se débloque. |
| `reach` | `250` | À quelle distance tu dois être pour agir à la main, en cm. |
| `restrain.castMs` | `1500` | La durée de l’incantation d’Incarcerous. |
| `restrain.struggle` / `breakChance` / `struggleCooldown` | `true` / `0.2` / `30` | Se débattre pour se libérer. |
| `restrain.keepOnLogout` | `true` | Se déconnecter ne te détache pas. |
| `search.contraband` | `["dark_artefact"]` | Les objets que n’importe quel agent peut saisir. |
| `search.seizeAnythingFrom` | `2` | Le grade qui peut tout saisir. `-1` pour personne. |
| `cells.maxMinutes` / `defaultMinutes` | `15` / `5` | Les limites des cellules. |
| `azkaban.maxMinutes` | `60` | La plus longue peine à Azkaban. |
| `fines.max` | `"1000g"` | La plus grosse amende sur un dossier. |
| `fines.mode` | `"vanish"` | `"vanish"` retire les amendes du jeu, `"treasury"` les garde dans un Trésor du Ministère que le Bureau peut voir. |
| `fines.fromVault` | `true` | Prend le reste à Gringotts quand la bourse est vide. |
| `charges` | 12 chefs d’accusation | Chaque chef d’accusation avec son amende et ses minutes à Azkaban. Ajoute les tiens. |
| `warrants.maxReward` | `"500g"` | La plus grosse récompense sur un mandat. |
| `billboards.enabled` / `match` | `true` / `"wanted"` | Les affiches sur les tableaux sb-billboards. |
| `backup.seconds` | `180` | Combien de temps un marqueur de renforts reste sur la carte. |

## Pour les développeurs

Les autres ressources accèdent à tout ça via [`getAuror()`](/api/auror) : vérifier si quelqu’un est ligoté, ouvrir un dossier, délivrer un mandat, lire un casier. Les [événements](/reference/events#auror) te disent quand quelqu’un est ligoté, inculpé, enfermé ou libéré.

Le Bureau utilise des callbacks serveur. La version 0.2.35 ajoute `sb-auror:search`, `sb-auror:promote`, `sb-auror:dismiss` et `sb-auror:recruit`, ainsi que `online` et `totals` au casier. Deux migrations automatiques l’accompagnent. `006_lookups` indexe les recherches et la liste des personnes recherchées, `007_pending` retient les libérations en l’absence du détenu.

Chaque action d’un agent arrive aussi dans le journal d’activité de [sb-admin](/modules/sb-admin), via [`getAdmin().log()`](/api/admin#log).

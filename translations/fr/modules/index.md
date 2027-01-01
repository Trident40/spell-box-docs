---
source: 4abad7a456
---

# Les modules

Spell-Box compte seize ressources. L’une forme le cœur et les quinze autres s’appuient dessus. Fais-les toutes tourner pour l’expérience complète, ou choisis celles qui t’intéressent.

<div class="cards">
  <a class="card" href="./sb-core"><b>sb-core</b><span>Le cœur de tout. Comptes, personnages, argent, base de données et API. Obligatoire.</span></a>
  <a class="card" href="./sb-ui"><b>sb-ui</b><span>Le HUD (santé, souffle, bourse, horloge, le cours en ce moment), les notifications, les menus, la saisie de texte et la barre de progression.</span></a>
  <a class="card" href="./sb-login"><b>sb-login</b><span>La grille du château : connexion, inscription et pavé du code PIN.</span></a>
  <a class="card" href="./sb-characters"><b>sb-characters</b><span>Le choix du personnage et le miroir pour le créer.</span></a>
  <a class="card" href="./sb-school"><b>sb-school</b><span>La Répartition, les cours, les points de maison, les examens et la remise des diplômes.</span></a>
  <a class="card" href="./sb-sorting"><b>sb-sorting</b><span>Le Choixpeau répartit les élèves au hasard, par questionnaire ou selon leur choix. Tu peux exiger des fournitures.</span></a>
  <a class="card" href="./sb-spells"><b>sb-spells</b><span>Les sorts que connaît chaque personnage, et le verrouillage des autres.</span></a>
  <a class="card" href="./sb-jobs"><b>sb-jobs</b><span>Le service, les salaires, le tableau des emplois du Ministère et les patrons.</span></a>
  <a class="card" href="./sb-gringotts"><b>sb-gringotts</b><span>La banque : dépôts, retraits, virements, relevés.</span></a>
  <a class="card" href="./sb-inventory"><b>sb-inventory</b><span>La besace : objets, vêtements, barre de raccourcis, malles et coffres.</span></a>
  <a class="card" href="./sb-leveling"><b>sb-leveling</b><span>Des niveaux de 1 à 100 gagnés avec le temps vraiment passé à jouer, avec un vrai moment de passage de niveau.</span></a>
  <a class="card" href="./sb-billboards"><b>sb-billboards</b><span>Panneaux, affiches et tableaux en direct n’importe où dans le monde, placés par le staff avec un contour fantôme.</span></a>
  <a class="card" href="./sb-owlpost"><b>sb-owlpost</b><span>Écris des lettres où tu veux et envoie des colis depuis un bureau de poste par hibou.</span></a>
  <a class="card" href="./sb-mirrors"><b>sb-mirrors</b><span>Échangez vos noms, laissez un mot et répondez par écrit.</span></a>
  <a class="card" href="./sb-ministry"><b>sb-ministry</b><span>Délivrez et vérifiez les permis de transplanage, de balai et de commerce.</span></a>
  <a class="card" href="./sb-shops"><b>sb-shops</b><span>Des comptoirs pour acheter et vendre : boutiques du Ministère, boutiques tenues par un métier, et locaux que les joueurs achètent avec un acte de propriété.</span></a>
  <a class="card" href="./sb-3rdeye"><b>sb-3rdeye</b><span>Maintiens Alt gauche, regarde quelqu’un ou quelque chose, choisis quoi faire. Interactions entre joueurs incluses.</span></a>
  <a class="card" href="./sb-auror"><b>sb-auror</b><span>Les Aurors et la Brigade de police magique : Incarcerous, fouilles, cellules, Azkaban, amendes, mandats et casiers judiciaires.</span></a>
  <a class="card" href="./sb-admin"><b>sb-admin</b><span>Le menu du staff (F7) et un panneau web : bans, avertissements, signalements, mode spectateur, noclip, console en direct et rôles du staff.</span></a>
</div>

## Et si j’en laisse un de côté ?

Tout sauf `sb-core` est facultatif, et les autres sont écrits pour s’en sortir quand un voisin n’est pas là.

| Sans | Tu perds | Bon à savoir |
| --- | --- | --- |
| `sb-ui` | Le HUD (santé, souffle, bourse, horloge, suivi), les notifications, menus, champs de saisie et barres de progression. | Tout appel ouvrant un menu reçoit `null` au bout de deux minutes. `sb-jobs`, `sb-gringotts` et `sb-shops` dépendent d'une ressource appelée `sb-ui` et ne démarrent pas sans elle. Pour ta propre interface, conserve le nom et l'export. |
| `sb-login` | La page de connexion. | Mets aussi `accounts.login` à `false` dans `core.json`, sinon les joueurs n’auront rien pour se connecter. |
| `sb-characters` | Le choix du personnage et l’éditeur. | Il te faut *quelque chose* pour choisir un personnage. Écris le tien avec `sb.characters`. |
| `sb-school` | Tout ce qui touche à Poudlard. | Mets `characters.startingStage` à `"graduate"` pour un serveur réservé aux adultes. |
| `sb-sorting` | Le Choixpeau, `/sort`, `/supplies` | Les élèves arrivent sans maison. Utilise `/sortplayer` ou ta propre cérémonie. |
| `sb-spells` | Le suivi et le verrouillage des sorts. | Tout le monde peut tout lancer, et les cours n’apprennent plus de sorts. |
| `sb-jobs` | Le service, les salaires, le tableau des emplois, les outils des patrons. | Les métiers existent toujours en tant que données dans le cœur, donc `player.setJob` marche toujours. |
| `sb-gringotts` | Commandes bancaires et page du guichet. | Les soldes des coffres subsistent, seul le guichet disparaît. |
| `sb-inventory` | L’écran de la besace, les vêtements, les rangements et `/give`. | Les objets existent toujours et peuvent être utilisés via l’API. |
| `sb-leveling` | Les niveaux, la barre d’XP, `/level` et le moment du passage de niveau. | Tout le monde compte comme niveau 1, donc les métiers qui demandent un `requires.level` plus élevé sont hors de portée. |
| `sb-billboards` | Les panneaux dans le monde et `/billboard`. | Rien d’autre ne l’utilise. Les panneaux déjà en place restent enregistrés pour son retour. |
| `sb-owlpost` | Lettres et retrait des colis. | Les lettres et les colis enregistrés attendent le redémarrage du module. |
| `sb-mirrors` | Échangez vos noms, laissez un mot et répondez par écrit. | Les appels prennent fin. Les contacts et les mots restent enregistrés. |
| `sb-ministry` | Délivrez et vérifiez les permis de transplanage, de balai et de commerce. | Les dossiers restent enregistrés, le registre devient indisponible. |
| `sb-shops` | Les comptoirs, les caisses, les actes de propriété et `/shop`. | Rien d’autre n’en a besoin. Les boutiques, les stocks et les caisses restent enregistrés pour son retour. |
| `sb-3rdeye` | L’œil, et les options intégrées entre joueurs (se présenter, papiers, pièces, objets, offres d’emploi, points de maison). | `/give`, `/hire`, `/prefect` et les autres commandes font toujours le même travail. Les ressources qui ajoutent des options à l’œil les ignorent quand `getThirdEye()` vaut `undefined`. |
| `sb-auror` | Le maintien de l’ordre : immobilisation, Bureau des Aurors, cellules, Azkaban, amendes, mandats et casiers. | Les métiers d’Auror et de la Patrouille existent toujours et sont payés, ils ne peuvent juste arrêter personne. Les autres ressources vérifient d’abord `getAuror()`. |
| `sb-admin` | Le menu du staff, le panneau web, les bans, avertissements, signalements et les commandes du staff de cette page. | Tu devras mettre ton identifiant Spell-Box dans `permissions.owners` à la main, et les rôles ne pourront être attribués qu’en modifiant la base de données. |

## Qui a besoin de qui

Chaque module dépend de `sb-core`. Au-delà :

- Tout ce qui ouvre un menu ou une barre de progression a besoin de `sb-ui` pour le dessiner.
- `sb-jobs`, `sb-gringotts` et `sb-shops` ont leurs propres pages aux couleurs de Spell-Box. Ils ont besoin de `sb-ui` et démarrent automatiquement après lui.
- `sb-school` apprend les sorts via `sb-spells` quand il est là.
- Les options entre joueurs de `sb-3rdeye` s’appuient sur `sb-inventory`, `sb-jobs` et `sb-school`, et chacune n’apparaît que si le module dont elle a besoin tourne.
- `sb-jobs` verse les salaires sur le coffre, que `sb-gringotts` tourne ou non.
- `sb-shops` remplit ses rayons depuis la besace de `sb-inventory`, encaisse depuis le coffre via les comptes de `sb-gringotts`, fait tourner des boutiques de métier avec les métiers de `sb-jobs`, et place ses comptoirs sur l’œil de `sb-3rdeye` (`/shop` marche sans lui).
- `sb-billboards` remplit les tableaux de la Coupe des Quatre Maisons depuis `sb-school` quand il est là.
- `sb-auror` place ses options sur `sb-3rdeye`, fouille via `sb-inventory`, prélève les amendes sur le coffre via `sb-gringotts`, affiche des avis de recherche sur les panneaux de `sb-billboards` et écrit dans le journal de `sb-admin`, à chaque fois seulement si ce module tourne.

Aucun n’importe le code d’un autre. Quand l’un en utilise un autre, il passe par l’API publique et vérifie d’abord qu’il est là, exactement comme [tes ressources devraient le faire](/build/your-first-resource#using-the-other-modules).

## Chaque module a sa propre config

Les modules qui ont des réglages créent un dossier `config/` dans leur propre dossier de ressource au premier lancement. Chaque fichier et chaque champ sont dans la [référence de config](/reference/config).

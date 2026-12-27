---
source: a422737257
---

# sb-core

<div class="api-meta"><span class="tag">Obligatoire</span><span class="tag server">Serveur</span><span class="tag client">Client</span></div>

Le cœur de Spell-Box. Il contient les comptes, les personnages, l’argent, les objets, les listes des métiers et des gangs, les permissions et la base de données, et il fournit l’API sur laquelle est construite chaque autre ressource `sb-*` (et les tiennes).

Tout seul, il ne dessine qu’une chose, la [boîte d’erreurs](/core/error-box), et ajoute peu de gameplay. C’est voulu : les écrans, l’école, les salaires et les outils du staff vivent chacun dans leur propre ressource, pour que tu puisses remplacer n’importe lequel.

Chaque partie a sa propre page dans [Comment marche le cœur](/core/overview). Cette page-ci sert d’aide-mémoire.

## Ce qu’il fait

- Donne à chaque joueur un [compte Spell-Box](/core/accounts) et un numéro de session, et vérifie sa connexion.
- Charge, sauvegarde et crée les [personnages](/core/characters), et fait respecter leurs règles.
- Fait bouger l’[argent](/core/money) et enregistre chaque pièce.
- Possède la [liste des objets](/core/items) et les emplacements de chaque personnage.
- Possède les listes des [métiers et gangs](/core/jobs-and-gangs) et vérifie les conditions.
- Vérifie les [permissions](/core/permissions).
- Fait tourner le [bus d’événements, les callbacks et les commandes](/core/events-and-callbacks).
- Décide [qui a la souris et le clavier](/core/focus-manager).
- Affiche les erreurs de script de chaque ressource dans une [boîte rouge avec un rapport à copier](/core/error-box).
- Se connecte à [la base de données](/core/database) et lance les migrations.

## Config

Quatre fichiers dans `sb-core/config/`. Tous les détails sont dans la [référence de config](/reference/config#sb-core).

| Fichier | Ce qu’il contient |
| --- | --- |
| `core.json` | La base de données, l’écran de connexion, les langues, la boîte d’erreurs, le compteur de serveurs, les limites de personnages, l’argent et l’étape de départ, les comptes d’argent, le métier par défaut, les rôles et les propriétaires. |
| `items.json` | Chaque objet : libellé, poids, s’il s’empile ou peut être utilisé. |
| `jobs.json` | Les métiers, leurs grades et salaires, et ce qu’il faut pour les obtenir. |
| `gangs.json` | Même principe que les métiers, pour les gangs. |

`sb-core` n’écrase jamais ces fichiers une fois qu’ils existent. Si tu en casses un, il te dit exactement quel champ ne va pas au démarrage du serveur.

## Commandes

| Commande | Qui | Ce qu’elle fait |
| --- | --- | --- |
| `/help` | Tout le monde | Toutes les commandes que tu as le droit d’utiliser, toutes ressources confondues. |
| `/id` | Tout le monde | Ton numéro de session et ton identifiant Spell-Box. |
| `/me` | Tous ceux qui ont un personnage | Ton personnage en un coup d’œil. |
| `/language [code]` | Tout le monde | Choisis la [langue](/core/languages) dans laquelle Spell-Box te parle. Marche aussi sur l’écran de connexion. |
| `/sbaccount info\|unlock\|reset\|unlink <who>` | `admin.accounts` | [Outils de compte](/core/accounts#staff-tools). |
| `/errors` | Tout le monde | Ouvre le [journal des erreurs](/core/error-box). **F10** fait pareil. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | Une erreur de test inoffensive, pour voir la [boîte d’erreurs](/core/error-box) en action. |

### Console du serveur

| Commande | Ce qu’elle fait |
| --- | --- |
| `spellbox save` | Sauvegarde immédiatement les personnages en jeu avec des modifications en attente et indique leur nombre et la durée. |
| `spellbox stats` | Joueurs en ligne, files de sauvegarde et de journalisation des fonds, compteurs de limitation de débit et mémoire utilisée. |
| `spellbox players` | Liste qui est en jeu, avec les numéros de session. |
| `sbaccount info\|unlock\|reset\|unlink <who>` | Les mêmes outils de compte qu’en jeu. |
| `sbcheck [session]` | Demande au jeu des joueurs [ce qui tient leur souris et leur clavier](/core/focus-manager#when-a-cursor-does-get-stuck-sbcheck). |
| `sberrors [ref]` | Les dernières [erreurs](/core/error-box), ou une seule en entier. |

## Ce que tu vois dans la console

En plus des erreurs, sb-core résume l’activité du serveur.

- Quel personnage est chargé pour qui, l’heure de départ et le temps de jeu.
- Un avertissement si la sauvegarde à la minute ralentit et pour [chaque requête lente](/core/database#slow-queries).
- Le nombre de personnages sauvegardés à l’arrêt.
- La cause précise si [MySQL est inaccessible](/guide/troubleshooting#sb-core-says-it-can-t-log-in-to-mysql) ou si une migration échoue.

Un callback refuse les données invalides avec un bref avertissement dans la console, sans boîte d’erreur rouge.

## Ce qu’il exporte

Deux choses, et c’est ce que les fonctions du SDK vont chercher pour toi :

| Export | Où | Pour l’obtenir |
| --- | --- | --- |
| `core` | Serveur | [`waitForSpellBox()` / `getSpellBox()`](/api/server) |
| `client` | Client | [`getSpellBoxClient()`](/api/client) |

## Les événements qu’il déclenche

`account:connected`, `account:disconnected`, `character:created`, `player:loaded`, `player:unloaded`, `player:moneyChanged`, `player:jobChanged`, `player:gangChanged`, `player:dutyChanged`, `player:stageChanged`, `player:itemUsed`, `player:appearanceChanged` et `player:languageChanged`. Les arguments de chacun sont dans la [référence des événements](/reference/events).

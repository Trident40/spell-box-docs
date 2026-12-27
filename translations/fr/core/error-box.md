---
source: 74ae856ccf
---

# La boîte d’erreurs

Quand un script plante, personne ne devrait avoir à deviner. Spell-Box montre l’erreur au joueur tout de suite, dans une boîte rouge en haut à gauche, et lui donne un moyen de tout copier en un clic pour te l’envoyer.

<img src="/img/error-boxes.jpg" alt="Des boîtes d’erreur rouges en haut à gauche de l’écran" loading="lazy">

Chaque boîte indique quelle ressource a planté, où (un script client, un script serveur ou une page d’UI), l’erreur, et une courte référence comme `C-7K2M9Q`. La console de ton serveur affiche la même erreur sous la même référence, donc un joueur peut coller « C-7K2M9Q » et tu peux la retrouver.

## Copier une erreur

Les boîtes ne prennent jamais la souris, donc elles ne peuvent pas gêner le jeu. Pour en cliquer une, le joueur appuie sur **F10** (ou tape `/errors`) et le journal des erreurs s’ouvre :

<img src="/img/error-log.jpg" alt="Le journal des erreurs, avec une erreur copiée et une autre qui affiche sa pile d’appels" loading="lazy">

Cliquer sur une erreur copie un rapport comme celui-ci dans son presse-papiers :

````
```
Spell-Box error report (C-7K2M9Q)
Where:   sb-inventory, client script (satchel)
Error:   TypeError: Cannot read properties of undefined (reading 'slot')
Seen:    4 times, first 2026-12-17 00:58:12, last 2026-12-17 00:59:40
Player:  session 4, SB-7KQ2MX, character CIT10293
Version: Spell-Box 0.2.28, ArcaneMP 1.18.2
Stack:
  at useItem (sb-inventory/dist/client.js:212:18)
  at Object.use (sb-inventory/dist/client.js:240:5)
```
````

Le bloc de code se colle proprement dans Discord. **Tout copier** copie toutes les erreurs du journal, **Détails** affiche la pile d'appels et **Échap** ou un nouvel appui sur F10 ferme le journal.

**↑** et **↓** passent d'une erreur à l'autre, **Début** et **Fin** vont à la première et à la dernière. **Entrée** copie l'erreur sélectionnée, **→** et **←** affichent ou masquent les détails. Les joueurs peuvent réaffecter la touche dans Commandes, sous le nom de ton serveur. Le menu de pause reste bloqué tant que le journal est ouvert. Échap ferme donc seulement le journal.

## Ce qui est attrapé

Tout, dans chaque ressource `sb-*`, sans que tu aies rien à faire :

| Où | Quoi |
| --- | --- |
| Scripts client | Tout ce qui est loggé avec `console.error`, les handlers `Events.on` qui lèvent une erreur ou rejettent, les timers qui lèvent une erreur. |
| Pages d’UI | Les erreurs de script et les promesses rejetées non gérées dans toute page construite avec `@spellbox/ui-kit`. |
| Scripts serveur | Les commandes, les callbacks, les écouteurs `sb.on`, les timers `sb.every`, tout ce qui est loggé avec `sb.logger(...).error`, et les erreurs que rien n’a attrapées. |

Une erreur serveur qui concerne un joueur (sa commande a planté, son callback a échoué) va à ce joueur. Une erreur qui ne concerne personne, comme un timer, va au staff en ligne.

Tes propres ressources peuvent s’y mettre en une ligne. Voir [attraper tes propres erreurs](#your-own-resources) plus bas.

## Limiter le bruit

- La même erreur une nouvelle fois, c’est la même boîte avec un compteur dessus (`×20`), pas vingt boîtes.
- Les boîtes disparaissent au bout de `fadeSeconds` (12 par défaut). Une fine ligne en bas montre le temps restant.
- Seulement `maxOnScreen` boîtes (3) s’affichent en même temps, la plus récente en haut. Les plus anciennes restent dans le journal.
- La console affiche une erreur au plus une fois par minute, puis indique combien de fois elle s’est encore produite.
- Un client ne peut envoyer qu’un nombre limité d’erreurs par seconde, et jamais la même plus de deux fois par minute.

## Ce que les joueurs ne voient jamais

Les erreurs peuvent contenir des choses que personne en dehors de ton serveur ne devrait lire, donc il y a deux niveaux de protection.

**Les erreurs serveur sont résumées pour les joueurs.** Par défaut, un joueur qui ne fait pas partie du staff voit « Quelque chose s’est mal passé sur le serveur » avec la référence et la commande qui a planté, jamais le texte de l’erreur ni la pile d’appels. Le staff, et toi, voyez la vraie erreur.

**Tout ce qu’un joueur voit est nettoyé.** Les chemins des dossiers du serveur sont raccourcis à la ressource (`sb-core/dist/server.js:120`), et les mots de passe, tokens, chaînes de connexion (`mysql://user:pass@...`), hachages stockés et adresses IP sont masqués. Ça vaut aussi pour le staff.

L’erreur complète et non nettoyée n’existe que dans la console de ton serveur.

## Réglages

Sous `errors` dans `sb-core/config/core.json` :

```json
"errors": {
  "enabled": true,
  "show": "everyone",
  "serverDetail": "staff",
  "serverErrorsToStaff": true,
  "logClientErrors": true,
  "fadeSeconds": 12,
  "maxOnScreen": 3
}
```

| Réglage | Par défaut | Ce qu’il fait |
| --- | --- | --- |
| `enabled` | `true` | Active ou désactive tout le système. |
| `show` | `"everyone"` | Qui voit les boîtes et le journal : `everyone`, `staff` (les joueurs avec `admin.errors`) ou `off`. Ta console reçoit quand même toutes les erreurs. |
| `serverDetail` | `"staff"` | Qui voit le vrai texte des erreurs serveur. `everyone` le montre aussi aux joueurs, nettoyé. |
| `serverErrorsToStaff` | `true` | Les erreurs serveur qui ne concernent pas un joueur précis vont au staff en ligne. |
| `logClientErrors` | `true` | Affiche dans ta console les erreurs client et de page des joueurs, avec qui les a eues. |
| `fadeSeconds` | `12` | Combien de temps une boîte reste, jusqu’à 600. `0` la garde jusqu’à ce que le journal soit ouvert. |
| `maxOnScreen` | `3` | Le nombre de boîtes à l’écran en même temps, de 1 à 8. |

« Staff » veut dire la permission `admin.errors`. Les propriétaires et le rôle `admin` par défaut l’ont.

## Commandes

| Commande | Qui | Ce qu’elle fait |
| --- | --- | --- |
| `/errors` | Tout le monde | Ouvre ton journal des erreurs. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | Crée une erreur de test inoffensive pour que tu voies tout fonctionner. Sans argument, fait les trois. |
| `sberrors` | Console du serveur | Les 15 dernières erreurs avec leurs références. |
| `sberrors <ref>` | Console du serveur | Une erreur en entier, pile d’appels comprise. |

## Tes propres ressources

**Scripts client :** une ligne tout en haut.

```ts
import { catchErrors } from '@spellbox/sdk';
catchErrors('honeydukes');
```

Tes erreurs apparaissent maintenant avec l’étiquette `honeydukes`. Ça ne change rien à la façon dont ton code s’exécute : les erreurs sont toujours propagées exactement comme avant. Ça renvoie une fonction pour les erreurs que tu attrapes et que tu veux quand même afficher :

```ts
const report = catchErrors('honeydukes');
report({ message: 'The shop had no stock list', context: 'shop' });
```

**Pages :** si ta page utilise `@spellbox/ui-kit` et que tu l’ouvres avec [`createManagedView`](/api/views-and-focus), ses erreurs sont déjà attrapées.

**Scripts serveur :** les erreurs dans tes commandes, tes callbacks et tes écouteurs `sb.on` sont signalées pour toi, tout comme ce que tu logges avec `sb.logger('honeydukes').error('restock failed', err)`. Pour tout le reste :

```ts
sb.errors.report(err, { source: player.source, context: 'restock' });
```

Avec `source`, c’est ce joueur qui la voit. Sans, c’est le staff. Ça renvoie la référence.

Tu n’utilises pas l’API de Spell-Box dans ce fichier ? `reportServerError('honeydukes', err)` du SDK fait la même chose, et ne fait rien si `sb-core` ne tourne pas.

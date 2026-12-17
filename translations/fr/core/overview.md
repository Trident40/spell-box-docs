---
source: 5dc1f0ab66
---

# Vue d’ensemble

Avant les détails, voici le tout sur une seule page. Si tu ne lis qu’une page de cette section, lis celle-ci.

## Un cœur et un anneau de modules

```
                    ┌───────────────────────────────────────────────┐
                    │                    sb-core                    │
                    │  accounts · characters · money · items        │
                    │  jobs & gangs data · permissions · database   │
                    │  events · callbacks · commands · focus        │
                    └───────────────────────┬───────────────────────┘
                                            │  the public API
      ┌──────────┬───────────┬──────────┬───┴──────┬───────────┬──────────┬──────────┐
   sb-ui    sb-login   sb-characters  sb-school  sb-spells   sb-jobs  sb-gringotts  ...
                                                                              your resources
```

`sb-core` possède les données et les règles. À part la [boîte d’erreurs](/core/error-box), il ne dessine rien, et il n’ajoute presque pas de gameplay tout seul. Les écrans, l’école, les salaires, la banque et les outils du staff vivent chacun dans leur propre ressource, et chacune est construite sur la même API que celle qu’on te donne.

Ce n’est pas un slogan, c’est imposé : il y a un test dans le dépôt qui échoue si un module importe le code d’un autre module. Ils ne peuvent se parler que comme toi tu peux le faire.

## Ce dont le cœur s’occupe

| Quoi | En bref | En savoir plus |
| --- | --- | --- |
| Comptes | Chaque joueur reçoit un identifiant Spell-Box permanent, un numéro de session pour cette visite et (en option) une connexion avec mot de passe et code PIN. | [Comptes et identifiants](/core/accounts) |
| Personnages | Plusieurs par compte. Chacun est un `citizenId`, une étape de vie, un dossier scolaire, un métier, de l’argent, des objets et une apparence. | [Personnages](/core/characters) |
| Argent | Gallions, Mornilles et Noises, stockés en Noises entières, avec un journal de chaque mouvement. | [L’argent](/core/money) |
| Objets | La liste des objets, les emplacements, l’empilement, et ce qui se passe quand on en utilise un. | [Objets](/core/items) |
| Métiers et gangs | Les listes et leurs grades, et les règles sur qui a droit à quoi. | [Métiers et gangs](/core/jobs-and-gangs) |
| Permissions | Des rôles faits de motifs de permissions, attribués aux comptes. | [Permissions](/core/permissions) |
| Communication | Un bus d’événements partagé, des callbacks client → serveur, des pushes serveur → client, des commandes de chat et de console. | [Événements et callbacks](/core/events-and-callbacks) |
| Saisie | Un seul gestionnaire décide quel écran a la souris et le clavier. | [Le gestionnaire de focus](/core/focus-manager) |
| Stockage | MySQL avec un pool, des sauvegardes groupées et des migrations par ressource. | [La base de données](/core/database) |

## Le parcours d’un joueur dans le système

Suivre un joueur de sa connexion jusqu’au jeu montre comment les pièces se passent le relais :

1. **Il se connecte.** `sb-core` lui donne un numéro de session et retrouve (ou crée) son compte Spell-Box.
2. **La grille.** Si la connexion est activée, `sb-login` affiche l’écran de connexion plein écran. Toutes les vérifications se font dans `sb-core` ; le module n’est que la page.
3. **`account:connected` se déclenche.** Il est connecté. `sb-characters` l’entend et affiche le choix du personnage.
4. **Il choisit ou crée un personnage.** `sb-characters` appelle `sb.characters.select(...)` ou `create(...)`. Pour un nouveau personnage, les hooks de création passent d’abord, et c’est là que `sb-school` le répartit et l’inscrit aux cours de première année.
5. **`player:loaded` se déclenche.** Le personnage est en jeu. `sb-ui` dessine le HUD, `sb-spells` applique ses verrous de sorts, et c’est au tour de tes ressources.
6. **Il joue.** Chaque changement passe par une méthode du joueur (`player.money.add`, `player.setJob`, ...), qui le valide, le synchronise avec son client et déclenche un événement.
7. **Il part, ou `/logout`.** Le personnage est sauvegardé et `player:unloaded` se déclenche.

Les personnages en jeu sont aussi sauvegardés toutes les minutes en un seul lot, donc un crash te coûte au pire une minute.

## Serveur et client

Chaque ressource peut avoir un script serveur (il tourne dans le Node.js du serveur), un script client (il tourne dans le jeu du joueur) et des pages web (l’UI). Spell-Box garde volontairement le trafic entre eux très étroit :

- **Serveur → client** passe par un seul canal. Tu appelles `player.push('my:event', data)` et tu écoutes côté client avec `getSpellBoxClient().on('my:event', ...)`.
- **Client → serveur** passe par des callbacks, limités en débit et validés : `callbacks.trigger('my:thing', input)`.
- **Les données du personnage** sont synchronisées automatiquement avec son propre client, donc le code client peut simplement lire `getPlayerData()`.

La règle derrière tout ça : **le serveur décide, le client affiche.** Les prix, les montants et les permissions sont toujours calculés sur le serveur.

## Un piège à connaître tôt

ArcaneMP *copie* les valeurs quand elles passent d’une ressource à l’autre. Seules les propriétés propres d’un objet font le voyage, donc les méthodes de classe et les getters disparaissent de l’autre côté, et modifier ta copie ne modifie pas l’original.

Spell-Box est conçu autour de ça, donc la plupart du temps tu ne le remarques jamais. Mais c’est pour ça que quelques appels de l’API te demandent de **renvoyer** ce que tu as changé :

```ts
player.updateSchool((school) => { school.year = 3; return school; });
```

Et c’est pour ça que `sb.database.db` est un constructeur de requêtes qui vit dans *ta* ressource. Plus de détails dans [La base de données](/core/database).

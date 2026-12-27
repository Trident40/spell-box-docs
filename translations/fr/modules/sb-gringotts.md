---
source: 8359cc29a9
---

# sb-gringotts

<div class="api-meta"><span class="tag server">Serveur</span><span class="tag client">Client</span></div>

La banque. Une fois que tu as quitté Poudlard, tu as un coffre, et c’est comme ça que tu t’en sers.

Tape `/gringotts` pour accéder au guichet ou utilise directement les commandes.

L’argent que tu envoies arrive tout de suite dans le coffre de l’autre personne, même si elle n’est pas connectée, et elle reçoit un hibou pour la prévenir si elle est dans les parages. Les gobelins prennent une petite commission sur les virements, évidemment.

Le guichet reprend le style de Spell-Box et nécessite [sb-ui](/modules/sb-ui). Lance ce module après sb-ui.

## Le guichet

`/gringotts` affiche côte à côte ton coffre et ta bourse. Salaires, ventes et virements de tes amis apparaissent en direct. La page comporte trois onglets.

- **Guichet** permet les dépôts et les retraits avec des raccourcis (1G, 10G, 50G, 100G, Tout). Vérifie le montant sous le champ (« 5 Gallions, 3 Mornilles ») avant de confirmer.
- **Virement** demande le numéro de coffre (identifiant citoyen), la somme et une note facultative. Vérifie le destinataire, la commission des gobelins et le solde restant sur le bordereau. Le virement part quand tu le scelles. Un clic suffit pour retrouver un bénéficiaire récent.
- **Relevé** affiche les dernières opérations datées et le solde après chacune.

`/gringotts send` (ou `transfer`) et `/gringotts statement` ouvrent directement l’onglet correspondant.

## Comment marchent les virements

Tu envoies à un **citizen id**, l’identifiant permanent d’un personnage. Chacun trouve le sien avec `/me`.

```
/transfer AB12CD34 25g
```

- Les frais sont prélevés sur l’expéditeur, en plus du montant.
- Les deux côtés ont une ligne sur leur relevé.
- Si l’autre personnage n’existe pas, ou s’il est encore élève et n’a pas de coffre, rien ne sort du tien.
- Si le coffre destinataire refuse le virement, tu récupères toute la somme, frais compris. Aucun virement partiel.
- Un double clic ne peut pas relancer le même virement pendant son traitement.
- La note ajoutée après le montant figure sur les deux relevés, par exemple `/transfer AB12CD34 10g rent for May`.

## Config

`config/gringotts.json` :

| Réglage | Par défaut | Ce qu’il fait |
| --- | --- | --- |
| `transferFee` | `0.01` | La commission des gobelins sur les virements. `0.01`, c’est 1 %, et c’est toujours au moins une Noise. `0` pour des virements gratuits. |
| `maxTransfer` | `0` | Le maximum qu’on peut envoyer en une fois, comme `"5000g"`. `0` veut dire sans limite. |

## Commandes

Réservées aux diplômés. Les élèves n’ont pas encore de coffre.

| Commande | Ce qu’elle fait |
| --- | --- |
| `/gringotts [send\|statement]` | Ouvre le guichet, éventuellement sur un onglet précis. |
| `/deposit <amount>` | De la bourse vers le coffre, comme `/deposit 5g 3s`. |
| `/withdraw <amount>` | Du coffre vers la bourse. |
| `/transfer <citizen id> <amount> [note]` | Envoie de l’argent vers un coffre avec une note facultative. |
| `/statement` | Tes dernières opérations sur le coffre. |

## Pour les développeurs

```ts
import { coins, getGringotts } from '@spellbox/sdk';

const bank = getGringotts();

bank?.deposit(player, coins(5));
bank?.withdraw(player, coins(2, 8));
await bank?.transfer(player, 'AB12CD34', coins(25), 'rent for the flat above the Leaky Cauldron');
bank?.fee(coins(100));   // what the goblins would take on 100 Galleons
```

Chaque appel renvoie `{ ok: true, message }` ou `{ ok: false, reason }`, prêts à afficher. Seuls les montants en Noises entières sont acceptés.

L’export propose aussi `quote(player, to, amount)` (destinataire et coût sans paiement), `statement(player, limit)` (opérations de la plus récente à la plus ancienne) et `open(player, tab)` (ouvre le guichet). Voir [l’API](/api/gringotts#quote).

Pour payer quelqu’un qui n’est peut-être pas connecté *sans* passer par un virement de coffre à coffre (salaires, vente en boutique, amende), utilise plutôt [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline) du cœur. Plus de détails sur la [page de l’API Gringotts](/api/gringotts).

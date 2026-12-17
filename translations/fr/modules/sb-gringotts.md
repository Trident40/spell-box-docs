---
source: 147fec7e56
---

# sb-gringotts

<div class="api-meta"><span class="tag server">Serveur</span></div>

La banque. Une fois que tu as quitté Poudlard, tu as un coffre, et c’est comme ça que tu t’en sers.

Tape `/gringotts` pour le guichet (un menu : déposer, retirer, envoyer de l’argent, relevé), ou utilise directement les commandes.

L’argent que tu envoies arrive tout de suite dans le coffre de l’autre personne, même si elle n’est pas connectée, et elle reçoit un hibou pour la prévenir si elle est dans les parages. Les gobelins prennent une petite commission sur les virements, évidemment.

## Comment marchent les virements

Tu envoies à un **citizen id**, l’identifiant permanent d’un personnage. Chacun trouve le sien avec `/me`.

```
/transfer AB12CD34 25g
```

- Les frais sont prélevés sur l’expéditeur, en plus du montant.
- Les deux côtés ont une ligne sur leur relevé.
- Si l’autre personnage n’existe pas, ou s’il est encore élève et n’a pas de coffre, rien ne sort du tien.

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
| `/gringotts` | Le menu du guichet. |
| `/deposit <amount>` | De la bourse vers le coffre, comme `/deposit 5g 3s`. |
| `/withdraw <amount>` | Du coffre vers la bourse. |
| `/transfer <citizen id> <amount>` | Envoie de l’argent sur le coffre de quelqu’un. |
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

Chacune renvoie `{ ok: true, message }` ou `{ ok: false, reason }`, les deux prêts à être montrés au joueur.

Pour payer quelqu’un qui n’est peut-être pas connecté *sans* passer par un virement de coffre à coffre (salaires, vente en boutique, amende), utilise plutôt [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline) du cœur. Plus de détails sur la [page de l’API Gringotts](/api/gringotts).

---
source: b0177ca0e1
---

# L’argent

Ici, c’est Gallions, Mornilles et Noises. Pas de dollars, pas de décimales.

## Les pièces

| Pièce | Vaut |
| --- | --- |
| 1 Gallion | 17 Mornilles (493 Noises) |
| 1 Mornille | 29 Noises |
| 1 Noise | la plus petite pièce qui existe |

Sous le capot, **chaque montant est un nombre entier de Noises**. C’est l’astuce qui fait que rien ne s’arrondit jamais : une demi-Noise, ça n’existe pas, donc 5 Gallions partagés en trois ne peuvent pas perdre une pièce en douce.

Tu ne fais jamais ces calculs toi-même. Le SDK a des fonctions pour ça :

```ts
import { coins, formatCoins, parseCoins, splitCoins } from '@spellbox/sdk';

const price = coins(2, 8);        // 2 Galleons, 8 Sickles -> 1218 Knuts
formatCoins(price);               // "2 Galleons, 8 Sickles"
formatCoins(price, 'short');      // "2G 8S"
parseCoins('5g 3s');              // 2552
splitCoins(2500);                 // { galleons: 5, sickles: 1, knuts: 6 }
```

Elles sont toutes détaillées sur la [page des fonctions d’argent](/api/money).

## Bourse et coffre

Chaque personnage a deux comptes :

- **`purse`**, c’est sa bourse, l’argent qu’il a sur lui.
- **`gringotts`**, c’est son coffre à la banque.

```ts
player.money.get('purse');                                   // balance in Knuts
player.money.add('gringotts', coins(50), 'Ministry bonus');  // true
player.money.remove('purse', coins(0, 3), 'Honeydukes: sweets'); // false if they can't afford it
player.money.set('purse', coins(20), 'staff reset');
```

`remove` ne laisse jamais un solde passer sous zéro. Il renvoie `false` et ne prend rien, donc le schéma habituel, c’est juste :

```ts
if (!player.money.remove('purse', price, 'Honeydukes: sugar quill')) {
  return player.notify(`That's ${formatCoins(price)}. Your purse is a little light.`, 'error');
}
player.items.add('sugar_quill', 1);
```

### Les élèves n’ont pas encore de coffre

Le coffre à Gringotts d’un personnage s’ouvre quand il quitte Poudlard. D’ici là, tout ce que tu verses sur `gringotts` pour un élève atterrit dans sa bourse à la place. Tu n’as pas besoin de vérifier l’étape toi-même, ça se fait tout seul.

### D’autres comptes

`purse` et `gringotts` sont ceux par défaut. Ajoute les tiens dans `core.json` et ils marchent partout tout de suite :

```json
"economy": { "accounts": ["purse", "gringotts", "house_cup_winnings"] }
```

## Dis toujours pourquoi

Le dernier argument de chaque appel d’argent est une raison, et elle n’est pas facultative.

Chaque pièce qui bouge est écrite dans le journal de l’argent (la table `sb_money_log`) : qui, quel compte, combien, le solde après, quand, et ta raison. Quand un propriétaire de serveur traque une duplication à deux heures du matin, cette raison fait toute la différence entre la trouver en une minute et ne jamais la trouver.

Écris des raisons qu’une personne pourra relire plus tard : `'Honeydukes: sugar quill'`, pas `'purchase'`.

```ts
const recent = await sb.money.history(player.citizenId, 10);
// [{ account: 'purse', delta: -87, balance: 9773, reason: 'Honeydukes: sugar quill', at: '...' }, ...]
```

## Payer quelqu’un qui n’est pas connecté

Un loyer, une vente en boutique pendant que le patron dort, une livraison par hibou. `addOffline` marche que le personnage soit en jeu ou non :

```ts
await sb.money.addOffline(citizenId, 'gringotts', coins(5), 'rent: flat above the Leaky Cauldron');
```

Un montant négatif retire de l’argent à la place. Ça renvoie `false` si ce n’est pas possible (personnage inexistant, compte inexistant, ou pas assez dessus).

Si le personnage vient de se déconnecter et que sa sauvegarde est en cours, `addOffline` attend la fin avant d'écrire. Le paiement est préservé et l'attente ne dure généralement que quelques millisecondes.

Pour un vrai virement de coffre à coffre, avec les frais des gobelins et une note sur les deux relevés, utilise plutôt [`sb-gringotts`](/modules/sb-gringotts).

## Réagir aux mouvements d’argent

```ts
sb.on('player:moneyChanged', (player, account, balance, delta, reason) => {
  if (account === 'gringotts' && balance > coins(10_000)) {
    // somebody's doing well for themselves
  }
});
```

## L’argent dans les fichiers de config

Partout où un fichier de config attend un montant, tu peux l’écrire de deux façons :

| Tu écris | Ça veut dire |
| --- | --- |
| `25` | 25 Gallions |
| `"25g"` | 25 Gallions |
| `"5s"` | 5 Mornilles |
| `"2g 8s 14k"` | 2 Gallions, 8 Mornilles, 14 Noises |

Les commandes du staff lisent les montants de la même façon : `/givemoney 3 purse 5g 3s`.

## D’où vient l’argent, d’origine

| Source | Qui | Par défaut |
| --- | --- | --- |
| Argent de départ | Les nouveaux personnages | 20 Gallions dans la bourse |
| Argent de poche | Les élèves | 5 Mornilles toutes les 15 minutes |
| Salaires | Les diplômés avec un métier payé | Selon le grade du métier, versé sur le coffre toutes les 15 minutes |

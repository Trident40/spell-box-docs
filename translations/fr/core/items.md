---
source: 1c34a8f97f
---

# Objets

Les objets, ce sont les choses dans la besace d’un personnage. `sb-core` possède la liste et les emplacements ; [`sb-inventory`](/modules/sb-inventory), c’est l’écran que voient les joueurs.

## Ce qu’est un objet

Chaque objet a une définition :

| Champ | Ce que ça veut dire |
| --- | --- |
| `label` | Le nom que voient les joueurs : `"Chocolate Frog"`. |
| `weight` | En grammes. |
| `stack` | Si plusieurs tiennent dans un seul emplacement. |
| `usable` | S’il peut être utilisé tout court. |
| `consume` | Si un exemplaire est consommé après une utilisation réussie. |
| `description` | Facultatif. Affiché dans la besace. |
| `image` | Facultatif. Une image pour la besace : une URL, ou `cdn:<path>` pour une image du [CDN d’icônes](/modules/sb-inventory#item-pictures). |
| `category` | Facultatif. L’onglet de la besace où il se range : `food`, `potion`, `ingredient`, `book`, `document`, `tool`, `clothing`, `wand`, `valuable` ou `misc`. |
| `gear` | Facultatif. Le rend [portable](#wearables) : `{ "slot": "head", "id": "Head_015" }`. |

## D’où viennent les objets

De deux endroits, et l’ordre compte.

**1. `items.json`.** La liste du propriétaire du serveur, dans `sb-core/config/items.json` :

```json
{
  "chocolate_frog": {
    "label": "Chocolate Frog", "weight": 50, "stack": true,
    "usable": true, "consume": true,
    "description": "Comes with a collectable card."
  }
}
```

**2. Les ressources.** Ta ressource peut ajouter les siens, pour que personne n’ait à modifier un fichier pour l’installer :

```ts
sb.items.define('sugar_quill', {
  label: 'Sugar Quill', weight: 10, stack: true, usable: true, consume: true,
  description: 'Looks like a quill. Tastes much better.',
});
```

Si un propriétaire a déjà un objet avec ce nom dans `items.json`, **c’est le sien qui gagne** et `define` renvoie `false`. C’est voulu. Les propriétaires ont le dernier mot sur leur propre serveur, et ça leur permet de renommer ou de rééquilibrer ton objet sans toucher à ton code.

## Les objets portables

Donne un champ `gear` à un objet et il peut être porté depuis la [besace](/modules/sb-inventory). `slot` vaut `head`, `face`, `neck`, `hands`, `back` (robes et capes), `outfit` (l’uniforme ou la tenue) ou `wand` (un style de baguette), et `id` est le GearID du jeu pour cette pièce :

```json
{
  "hat_first_year": {
    "label": "First-Year Hat", "weight": 300, "stack": false, "category": "clothing",
    "gear": { "slot": "head", "id": "Head_015" }
  }
}
```

Les objets portables ne s’empilent pas, puisque chacun est un vêtement à part. La plupart du temps, tu ne les écriras pas à la main : sb-inventory garde sa propre liste dans `wardrobe.json`, et `/wardrobe add` la remplit pour toi.

## Donner et retirer

```ts
player.items.add('butterbeer', 2);       // false if it won't fit
player.items.remove('butterbeer', 1);    // false if they haven't got one
player.items.count('butterbeer');        // 1
player.items.list();                     // every slot: [{ slot, name, count, metadata }]
```

Si tu dois travailler sur des emplacements précis (un établi d’artisanat, la reprise d’objets dans une boutique) :

```ts
player.items.at(4);                      // what's in slot 4, or null
player.items.take(4, 2);                 // takes 2 out of slot 4 and hands them back to you
player.items.put(item, 9);               // into slot 9 (merges if it's the same thing), or the first free slot
player.items.move(4, 9, 1);              // move, merge or swap, like dragging in the satchel
```

`add` accepte aussi des métadonnées, pour quand deux exemplaires du même objet ne sont pas vraiment identiques :

```ts
player.items.add('wand_holly', 1, { core: 'phoenix feather', length: '11"' });
```

Vérifie toujours ce que renvoie `add` avant de prendre l’argent de quelqu’un. Si ses poches sont pleines, rends-lui ses pièces :

```ts
if (!player.items.add('sugar_quill', 1)) {
  player.money.add('purse', price, 'Honeydukes refund: pockets full');
  return player.notify('Your pockets are full.', 'error');
}
```

## Faire faire quelque chose à un objet

Enregistre ce qui se passe quand on l’utilise :

```ts
sb.items.useable('sugar_quill', (player, slot) => {
  player.notify('Sweet. Nobody noticed you chewing it in class.');
});
```

Renvoie `false` et l’utilisation est annulée, donc l’objet n’est pas consommé :

```ts
sb.items.useable('wiggenweld_potion', (player) => {
  if (isAtFullHealth(player)) {
    player.notify("You're feeling fine already.");
    return false;
  }
  heal(player);
});
```

Quand un objet avec `consume: true` est utilisé et que ton handler ne l’annule pas, un exemplaire est retiré pour toi. `player:itemUsed` se déclenche ensuite pour tous ceux qui veulent être au courant.

Tu peux aussi utiliser un objet à la place d’un joueur, comme s’il l’avait fait lui-même :

```ts
await sb.items.use(player, 4);   // slot 4
```

## Chercher des infos

```ts
sb.items.get('butterbeer');   // the definition, or undefined
sb.items.all();               // everything, from items.json and from resources
```

## Ce qui est fourni par défaut

Des Chocogrenouilles, du jus de citrouille, de la Bièraubeurre, de la Potion Wiggenweld, *Le Livre des sorts et enchantements*, des plumes, du parchemin, une autorisation de sortie à Pré-au-Lard et un permis de transplanage, la plupart avec une image de [hogwarts-icons](https://github.com/denizwp/hogwarts-icons) par denizwp. Les vêtements viennent du `wardrobe.json` de sb-inventory. C’est un point de départ. Supprime-les, renomme-les, ajoutes-en deux cents de plus.

---
source: f9ae81db8f
---

# sb-inventory

<div class="api-meta"><span class="tag server">Serveur</span><span class="tag client">Client</span></div>

Ta besace, ta garde-robe et chaque malle et chaque coffre du monde, le tout sur un seul écran. Appuie sur **I** (tu peux changer la touche dans les Commandes, dans la section qui porte le nom de ton serveur) ou tape `/inventory`. Comme l’inventaire du jeu lui-même est bloqué, I ouvre le nôtre à la place.

<figure>
  <img src="/img/satchel.jpg" alt="La besace, le miroir et une malle d’école" loading="lazy">
  <figcaption>La besace, le miroir, et une malle d’école sur le côté.</figcaption>
</figure>

L’écran a trois parties :

- **La besace**, à gauche. 40 emplacements, une barre de poids, ta bourse, un champ de recherche et des onglets pour filtrer par type (nourriture, potions, livres, vêtements...).
- **Le miroir**, au milieu. Un reflet en direct de ton personnage, avec un emplacement pour chaque chose que tu peux porter : chapeau, visage, cou, gants, robe, tenue et baguette. Fais glisser le miroir pour te tourner, et passe de la vue en pied à la taille ou au visage.
- **Le panneau latéral**, à droite. Ce qui se trouve près de toi : une malle, un coffre partagé, ou les affaires que quelqu’un a laissées traîner par terre. Dépose des choses dans l’espace vide pour les y laisser.

Sous le miroir, il y a la **barre rapide** : les cinq premiers emplacements de la besace, liés par défaut à **5 6 7 8 9** (1 à 4 lancent déjà tes sorts). Appuie sur une touche pour utiliser ce qu’il y a dans cet emplacement sans rien ouvrir.

## Déplacer les choses

| Fais ça | Et |
| --- | --- |
| Glisser | Déplacer, empiler ou échanger. Marche entre la besace, les emplacements portés, les rangements et le sol. |
| Maj + glisser | Déplacer la moitié de la pile. |
| Ctrl + clic | Déplacement rapide vers l’autre côté (besace ↔ rangement, ou l’enfiler). |
| Double-clic | L’utiliser, le porter, le retirer ou le ramasser. |
| Clic droit | Tout le reste : utiliser, porter, diviser, donner, poser, ou le faire disparaître pour de bon (*Evanesco*). |
| Raccourci (5 à 9) | Besace ouverte, survole un objet pour l’affecter à cet emplacement. Ailleurs, utilise l’objet affecté. |
| `/` ou Ctrl + F | Recherche par nom, type et description. Échap efface la recherche. |

**Ranger**, près de la recherche, regroupe les piles semblables et trie la besace par type et nom sans modifier les raccourcis. Le volet latéral propose **Tout prendre** pour prendre tout ce qui tient, même une partie d’une pile trop lourde, et **Ranger**. Pour les malles et coffres, **Ranger l'assorti** range tes objets dans les piles correspondantes déjà présentes.

Pendant le déplacement, la jauge de poids indique « Encore 2 kg de place » ou « Trop lourd de 300 g » en rouge. Les emplacements incompatibles ou trop chargés rougissent avant que tu lâches l’objet. Pour séparer ou donner, choisis la quantité avec **1**, **Moitié** ou **Tout**.

Les autres joueurs qui regardent le même coffre ou les mêmes objets au sol voient tes changements en direct. Les dons apparaissent aussitôt dans ta besace ouverte.

<figure>
  <img src="/img/satchel-menu.jpg" alt="Clic droit sur une cape dans la besace" loading="lazy">
  <figcaption>Fais un clic droit sur n’importe quoi pour la liste complète.</figcaption>
</figure>

Tout est vérifié sur le serveur. La page ne fait que demander ; c’est sb-core qui décide. Rien ne se duplique, peu importe la vitesse à laquelle on clique, et donner retire l’objet de ta besace avant qu’il arrive dans celle de l’autre (si ses poches sont pleines, il te revient directement).

Quelqu’un qui a été ligoté avec Incarcerous ([sb-auror](/modules/sb-auror)) peut regarder dans sa besace mais ne peut rien déplacer, utiliser, poser, donner ni porter tant qu’il n’est pas détaché. Tes propres ressources peuvent vérifier la même chose avec `player.metadata.get('restrained')`.

## Les vêtements sont des objets maintenant

Les pages Inventaire et Équipement du jeu sont grisées (`blockGameMenus`), donc la besace est le seul moyen de s’habiller. Les robes, les chapeaux, les écharpes, tout ça, ce sont de vrais objets : tu peux les porter sur toi, les échanger, les vendre, les perdre.

La première fois qu’un personnage joue avec ce module, ce qu’il porte est transformé en objets et lui est remis sur le dos (`takeWornClothes`), donc personne ne se connecte tout nu. Ensuite, ce que tu portes, c’est ce qui est dans tes emplacements et rien d’autre. Si le jeu change tes vêtements dans ton dos, tu es remis dans les tiens.

Par défaut, les vêtements portés sont **purement esthétiques** (`gearStats: false`) : pas de défense ou de traits en plus grâce à un joli chapeau. Mets-le à `true` si tu veux récupérer les statistiques d’équipement du jeu.

### wardrobe.json

`config/wardrobe.json` est la liste des choses qui peuvent être portées. Il est écrit au premier démarrage du serveur, avec un ensemble de départ (robes d’école, écharpes de maison, quelques chapeaux, des lunettes, des gants de Botanique, etc.). Chaque entrée pointe vers un GearID du jeu :

```json
{
  "robe_traditional": { "label": "Traditional School Robe", "slot": "back", "id": "Back_001", "weight": 900 },
  "scarf_house": { "label": "Striped House Scarf", "slot": "neck", "id": "Neck_001", "weight": 200 }
}
```

Les emplacements sont `head`, `face`, `neck`, `hands`, `back` (robes et capes), `outfit` (l’uniforme ou la tenue en dessous) et `wand` (un *style* de baguette).

Tu ne connais pas l’id ? Enfile la pièce en jeu et tape `/wardrobe worn`, ou cherche avec `/gearids scarf`. Ensuite, `/wardrobe add neck Neck_014 Woollen Scarf` l’ajoute au fichier pour toi.

Le jeu ajoute parfois un bout à la fin d’un id (`/wardrobe worn` peut afficher `Outfit_002_Basic`). C’est la même pièce que `Outfit_002`, et les deux écritures marchent partout. Tout ce que quelqu’un porte et qui n’est pas encore dans le fichier y est ajouté automatiquement, avec son vrai nom tiré du jeu (« Common Victorian Garb »), donc tu auras rarement à nommer les choses toi-même.

Tu peux aussi donner à n’importe quel objet du `items.json` de sb-core un champ `gear` (`{ "slot": "head", "id": "Head_015" }`) et il devient portable. Les objets portables ne s’empilent pas.

## Les rangements et le sol

Place-toi là où tu en veux un et tape :

```
/stash add gryffindor_trunks 30 personal Your school trunk house=gryffindor stage=student
/stash add ministry_chest 50 shared Evidence locker job=auror
/stash add flat_wardrobe 40 personal Wardrobe stage=adult
```

`personal` veut dire que chacun a sa propre malle privée à cet endroit. `shared`, c’est un seul coffre où tout le monde peut piocher. `job=` et `house=` le réservent à un métier ou à une maison, et `stage=student` ou `stage=adult` aux élèves ou à ceux qui ont quitté Poudlard (comme ça, les malles des dortoirs restent à l’école et les rangements d’adultes sont pour les adultes). Combine-les comme tu veux. Le nom, c’est ce que tu tapes à la fin, rien n’est ajouté pour toi. `/stash list` les affiche, `/stash remove <id>` en retire un (son contenu est conservé, donc le remettre avec le même id ramène tout).

Les réserves sont en base (`sb_stashes` et `sb_stash_items`). La première modification d’une malle est écrite immédiatement, les suivantes sont regroupées environ 750 ms plus tard pour éviter une écriture par case. À l’arrêt, la ressource enregistre tout ce qui reste. À la déconnexion, tes malles sont enregistrées et libérées de la mémoire. Les objets au sol disparaissent après `ground.minutes` minutes sans interaction ou au redémarrage.

## Les images des objets {#item-pictures}

Pour chaque objet, la besace essaie, dans cet ordre :

1. `images/<item>.png` dans le dossier de cette ressource (mets-y les tiennes, elles sont ignorées par git)
2. l’`image` de l’objet dans `items.json`. `cdn:items/drinks/wy_bottle_of_butterbeer.webp` veut dire « depuis le CDN d’icônes »
3. pour les vêtements, l’image correspondante sur le CDN d’icônes, choisie selon le GearID, le genre et la maison
4. notre propre petite icône au trait pour cet emplacement ou ce type d’objet

Les images viennent de **[hogwarts-icons](https://github.com/denizwp/hogwarts-icons) par [denizwp](https://github.com/denizwp)**. Un immense merci à eux d’avoir rassemblé tout ça et de nous laisser l’utiliser. Elles sont chargées directement depuis leur CDN à l’ouverture de la besace et rien n’est copié dans ce dépôt. Mets `icons.cdn` à `""` si tu préfères ne pas les utiliser (ou fais-le pointer vers ton propre miroir).

## Config

`config/inventory.json` :

| Réglage | Par défaut | Ce qu’il fait |
| --- | --- | --- |
| `maxWeight` | `25000` | Combien un personnage peut porter, en grammes. `0` veut dire sans limite. Les vêtements portés ne comptent pas. |
| `hotbar` | `5` | Combien des premiers emplacements de la besace forment la barre rapide (de 0 à 10). |
| `gearStats` | `false` | `false` : les vêtements sont purement esthétiques. `true` : ils gardent les statistiques et les traits du jeu. |
| `blockGameMenus` | `true` | Grise les pages Inventaire et Équipement du jeu. |
| `mirrorLight` | `1.8` | L’intensité de l’éclairage de ton personnage dans le miroir. `1` correspond à l’éclairage studio du jeu. |
| `takeWornClothes` | `true` | Au premier chargement d’un personnage, transforme ce qu’il porte en objets. |
| `giveReach` | `400` | À quelle distance tu dois être pour remettre quelque chose, en cm. |
| `stashReach` | `250` | La portée par défaut des rangements placés avec `/stash`, en cm. |
| `icons.cdn` | `"https://cdn.tools.deniz.cyou/icons/"` | D’où se chargent les images des objets. `""` les désactive. |
| `ground.enabled` | `true` | Permet de poser des choses au sol. |
| `ground.reach` | `250` | À quelle distance un tas doit être pour être visible, en cm. |
| `ground.minutes` | `30` | Les tas auxquels personne ne touche disparaissent au bout de ce temps. |
| `ground.slots` | `30` | Combien de choses tiennent dans un tas. |

## Commandes

| Commande | Qui | Ce qu’elle fait |
| --- | --- | --- |
| `/inventory` | tout le monde | Ouvre la besace (I aussi). |
| `/give <id> <slot> [count]` | tout le monde | Remet quelque chose à quelqu’un tout près. |
| `/stash add\|remove\|list` | `admin.stashes` | Place, retire et liste les malles et les coffres. |
| `/gearids [filter]` | `admin.items` | Les ids des vêtements du jeu. |
| `/wardrobe add <slot> <GearID> <label>` | `admin.items` | Rend quelque chose portable. |
| `/wardrobe worn` | `admin.items` | Ce que tu portes en ce moment, en GearID. |
| `/wardrobe check` | `admin.items` | Te remet les vêtements de ta besace et dit dans le chat exactement ce que le jeu a refusé. |

## Pour les développeurs

Tout ce que tu ajoutes avec `player.items.add` ou `sb.items.define` apparaît tout seul dans la besace. Les déplacements par emplacement sont aussi sur le joueur : `player.items.at(slot)`, `take(slot, count)`, `put(item, slot)` et `move(from, to, count)` (voir [l’API du joueur](/api/player#items)).

Si tu as besoin de la besace elle-même, elle exporte ceci :

```ts
const inv = Imports('sb-inventory');

inv.equipment(player);              // { back: 'robe_traditional', neck: 'scarf_house' }
inv.equip(player, 12);              // put on what's in satchel slot 12
inv.unequip(player, 'head');        // back into the satchel
inv.weight(player);                 // grams

// A stash your resource opens itself, like a Gringotts vault or a shop's back room
inv.defineStash({ id: 'vault_713', label: 'Vault 713', personal: true, slots: 20 });
await inv.openStash(player, 'vault_713');
inv.closeStash(player, 'vault_713'); // when they walk away from the counter

inv.refresh(player);                // your resource changed their satchel: show it if it's open
await inv.flush();                  // write every trunk that's waiting to be saved
```

`refresh(player)` actualise la besace ouverte si ta ressource en change le contenu à son insu. `flush()` écrit les changements en attente avant que tu lises `sb_stash_items` toi-même.

### Créer ton propre écran de besace

La page appelle le serveur via `sb-inventory:open`, `move`, `quick`, `use`, `unequip`, `give`, `drop`, `destroy`, `side`, `sort`, `takeAll`, `stow`, `close`. Avec `{ diff: true }` à l’ouverture, chaque action renvoie uniquement les changements (`delta`). Le serveur envoie aussi `inventory:delta` tant que la page est ouverte (coffre partagé, argent reçu). Sans cette option, les anciens écrans reçoivent toujours la `view` complète. Envoie `close` à la fermeture pour arrêter les mises à jour.

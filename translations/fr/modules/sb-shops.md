---
source: 6bc6db8e11
---

# sb-shops

<div class="api-meta"><span class="tag server">Serveur</span><span class="tag client">Client</span></div>

Des comptoirs où les joueurs viennent dépenser leurs Gallions. Il y en a de trois sortes :

- **Les boutiques du Ministère.** Le staff les installe et remplit les rayons à partir d’une liste de prix. Le stock ne s’épuise jamais et les pièces sortent de l’économie, donc elles sont parfaites pour les bases : des bonbons, du parchemin, une ou deux Wiggenweld.
- **Les boutiques de métier.** Tenues par un métier de `jobs.json` (l’Apothicaire, les Trois Balais, le fabricant de baguettes). Tous ceux qui ont ce métier remplissent les rayons depuis leur besace, les grades supérieurs fixent les prix, et le patron encaisse la recette. Depuis l’onglet **Personnel** du comptoir, le patron peut embaucher, promouvoir, rétrograder et renvoyer selon les mêmes règles que sur la page `/boss` de sb-jobs.
- **Les boutiques avec acte.** Des locaux vides avec un acte de propriété à vendre. Celui qui l’achète devient le **Propriétaire** : il remplit les rayons, fixe les prix, embauche son propre personnel et garde la caisse. Il peut céder l’acte à quelqu’un d’autre contre un prix, ou le revendre au Ministère.

Chaque vente dans une boutique de métier ou avec acte va dans la caisse de la boutique, moins la taxe commerciale du Ministère (5 % par défaut). La caisse a un registre, donc le propriétaire voit qui a vendu quoi et qui a retiré de l’argent.

## Au comptoir

Maintiens Alt gauche et regarde le comptoir (sb-3rdeye), ou mets-toi devant et tape `/shop`.

| Option | Qui la voit |
| --- | --- |
| Parcourir les rayons | Tout le monde (sauf dans des locaux vides) |
| Vendre à la boutique | Tout le monde, quand la boutique achète quelque chose |
| Arrière-boutique | Le personnel de la boutique, et le staff avec `admin.shops` |
| Lire l’acte | Tout le monde, dans des locaux à vendre |

La page du comptoir a un onglet pour chaque chose que tu as le droit de faire : **Rayons** (un panier, payé depuis ta bourse ou ton coffre à Gringotts), **Nous achetons**, **Arrière-boutique** (la marchandise depuis ta besace, les prix, la liste « Ce que nous achetons », la pancarte Ouvert/Fermé), **Caisse**, **Personnel** et **Acte**.

Les prix apparaissent en Gallions d’or, Mornilles d’argent et Noises de bronze. Le champ réaffiche ta saisie (« 5 Gallions, 3 Mornilles ») avant l’enregistrement.

Clique sur un article pour en ajouter un au panier, Maj-clic pour cinq et clic droit pour en retirer un. Chaque ligne propose **−** / **+** et un champ de quantité. Le panier indique ce qui te restera ou te manque. L’onglet **Nous achetons** offre le même sélecteur avec **Tout**. Le bouton de vente indique la somme à recevoir.

De `1` à `6`, tu changes d’onglet. `/` lance une recherche dans les rayons et `Esc` ferme le comptoir. Tous ceux qui l’ont ouvert voient immédiatement les achats, ventes et réassorts.

<figure>
  <img src="/img/shop-shelves.jpg" alt="Le comptoir : les rayons et un panier" loading="lazy">
  <figcaption>Le comptoir. Remplis un panier, puis paie depuis ta bourse ou ton coffre.</figcaption>
</figure>

<figure>
  <img src="/img/shop-stock.jpg" alt="L’arrière-boutique : la marchandise depuis ta besace" loading="lazy">
  <figcaption>L’arrière-boutique. Sors des choses de ta besace et fixe les prix.</figcaption>
</figure>

## Qui peut faire quoi

| | Vendeur | Commerçant | Gérant | Propriétaire / patron |
| --- | --- | --- | --- | --- |
| Mettre de la marchandise en rayon, la reprendre | ✓ | ✓ | ✓ | ✓ |
| Fixer les prix et la liste « Ce que nous achetons », tourner la pancarte | | ✓ | ✓ | ✓ |
| Voir la caisse et son registre, verser de l’argent | | | ✓ | ✓ |
| Embaucher, promouvoir, rétrograder, renvoyer (grades inférieurs) | | | ✓ | ✓ (patrons de métier via sb-jobs) |
| Retirer de l’argent de la caisse, céder ou vendre l’acte | | | | ✓ |

Dans les boutiques de métier, les rangs viennent du métier : le grade 0 est vendeur, les grades au-dessus sont commerçants, et le grade `isBoss` du métier est le patron. Le staff avec `admin.shops` peut gérer les rayons et le personnel de n’importe quelle boutique, mais ne peut vider la caisse de personne.

Les recrues commencent au grade Vendeur et doivent accepter l’offre. Tout le monde peut démissionner dans Personnel. Dans les boutiques de métier, les vendeurs voient la liste en lecture seule et leur bouton de démission.

Chaque vente, versement ou changement d’acte est enregistré avec son écriture dans une seule transaction. La caisse et son historique concordent donc toujours. Une seule offre peut être en cours par acte.

<figure>
  <img src="/img/shop-till.jpg" alt="La caisse et son registre" loading="lazy">
  <figcaption>La caisse. Chaque vente, la taxe, et qui a retiré de l’argent.</figcaption>
</figure>

## Vendre à une boutique

La liste « Ce que nous achetons », c’est là que l’artisanat et les potions viennent se brancher : quelqu’un prépare dix Potions d’Edurus, les vend à l’Apothicaire au prix qu’il propose, et l’Apothicaire les met en vente. La boutique paie avec sa caisse (les boutiques du Ministère paient avec de l’argent sorti de nulle part), et chaque ligne peut avoir une limite (« en veut 10 ») ou prendre n’importe quelle quantité.

<figure>
  <img src="/img/shop-deed.jpg" alt="Un acte de boutique à vendre" loading="lazy">
  <figcaption>Des locaux vides. Lis l’acte et ils sont à toi pour le prix indiqué.</figcaption>
</figure>

## Commandes

| Commande | Qui |
| --- | --- |
| `/shop` | Ouvre le comptoir devant lequel tu te trouves |
| `/myshops` | Les boutiques où tu travailles. Les gérants et au-dessus ont accès à la caisse et au personnel de n’importe où |
| `/shopadmin create` | Installe une boutique là où tu es (demande le type, la liste de prix, le métier ou le prix de l’acte, et le nom) |
| `/shopadmin list`, `open <id>` | Toutes les boutiques ; ouvre l’arrière-boutique de n’importe laquelle de n’importe où |
| `/shopadmin move <id>`, `rename <id> <name>`, `reach <id> <cm>`, `price <id> <amount>` | Modifie une boutique installée en jeu |
| `/shopadmin setowner <id> <player>`, `evict <id>` | Donne un acte à quelqu’un, ou le reprend (il récupère la caisse et le prix complet de l’acte, les rayons sont vidés) |
| `/shopadmin remove <id>` | Retire une boutique (expulse d’abord son Propriétaire) |

Toutes les commandes `/shopadmin` demandent la permission `admin.shops`.

## Config

`config/shops.json`. Tous les champs sont dans la [référence de config](/reference/config#shops-json).

| Réglage | Par défaut | Ce qu’il fait |
| --- | --- | --- |
| `levy` | `0.05` | La part du Ministère sur chaque vente dans les boutiques de métier et avec acte (de 0 à 0,5). `0` la désactive. |
| `deedRefund` | `0.5` | La part du prix de l’acte que le Ministère rembourse quand un Propriétaire revend tout. |
| `maxDeeds` | `1` | Combien d’actes un personnage peut détenir. |
| `reach` | `300` | À quelle distance du comptoir tu dois te tenir, en cm. |
| `maxPrice` | `"10000g"` | Le prix maximum de n’importe quoi. |
| `maxListings` | `40` | Le nombre de lignes dans les rayons d’une boutique (et dans sa liste « Ce que nous achetons »). |
| `defaultDeedPrice` | `"500g"` | Le prix d’un nouvel acte quand le staff ne précise rien. |
| `catalogues` | Honeydukes, les Trois Balais, Scribenpenne, Potions de J. Pippin | Les listes de prix des boutiques du Ministère : `{ "label": "...", "items": { "chocolate_frog": "7s" } }`. |
| `shops` | `[]` | Des boutiques écrites dans la config au lieu d’être installées en jeu : `{ "id", "label", "kind", "spot": { "area", "x", "y", "z" }, "catalogue" \| "job" \| "deedPrice", "reach" }`. Utilise `/getloc` au comptoir pour l’emplacement. |

Les prix acceptent les Gallions, Mornilles et Noises : `"1g 2s 10k"`, `"7s"`, ou un simple nombre de Gallions.

Les listes de prix de départ vendent quelques articles qui ne sont pas dans le `items.json` de sb-core, donc sb-shops les ajoute : Dragées surprises de Bertie Crochue, Gnomes au poivre, Sucettes acidulées, Eau de Branchiflore, Flacon d’encre, Potion d’Edurus et Potion de Maxima. Un objet du même nom dans ton `items.json` a toujours la priorité.

## Pour les développeurs

D’autres ressources peuvent remplir les rayons, verser dans les caisses, bloquer une vente ou changer un prix. Voir l’[API des boutiques](/api/shops) pour l’export `shops`, et la [référence des événements](/reference/events#shops) pour `shop:purchased`, `shop:sold` et `shop:deedChanged`.

Si tu crées ton propre comptoir, le serveur envoie `shops:refresh` avec la vue actualisée à tous ceux qui ont la boutique ouverte dès que les rayons, la caisse ou le personnel changent.

---
source: 6314a3453a
---

# sb-creatures

<div class="api-meta"><span class="tag server">Serveur</span></div>

Occupe-toi d’une créature dans son enclos. Place-toi à trois mètres ou moins et utilise `/creature` pour vérifier combien de nourriture il lui reste et où en est le pansage. Les deux jauges démarrent à 100 %. La nourriture s’épuise en quatre heures et la jauge de pansage tombe à zéro en huit heures, même si l’enclos est vide.

## Soins

Avec `sb-3rdeye`, regarde l’enclos et choisis une action. Les commandes fonctionnent aussi sans ce module.

| Command | What happens |
| Commande | Effet |
| `/creature feed` | Consomme un sac de `creature_feed` et remplit la jauge de nourriture. |
| `/creature groom` | Remplit la jauge de pansage. |
| `/creature muck` | Nettoie l’enclos. |

Reste près de l’enclos pendant les quatre secondes que dure la tâche. Une seule personne à la fois peut travailler dans un même enclos. Attends une minute avant d’y répéter la même tâche. Avec `sb-leveling`, chaque tâche te rapporte 2 XP, dans la limite de 20 XP par personnage et par heure avant application des modificateurs.

## Installer un enclos

Démarre `sb-creatures` après `sb-core` et `sb-ui`. Accorde la permission `admin.creatures` à ton équipe.

1. Place-toi là où tu veux que l’animal apparaisse. Essaie `/creatureplace pen Puffskein`. Si tu indiques une espèce inconnue, le jeu affiche la liste des espèces.
2. Utilise `/creatureplace list` pour voir les identifiants et les emplacements des enclos.
3. Utilise `/creatureplace remove <id>` pour retirer un enclos.

Mets la nourriture en vente dans une boutique ou demande à un administrateur qui a la permission `admin.items` d’utiliser `/giveitem 7 creature_feed 3` pour donner trois sacs au joueur 7. Par défaut, un sac pèse 250 g.

Un animal apparaît dès qu’un joueur de la même zone et du même monde virtuel s’approche à 50 mètres ou moins de l’enclos. Il disparaît quand le dernier visiteur s’en va. Les joueurs ne peuvent pas le capturer. L’enclos et les horaires des soins restent enregistrés dans `sb_creatures_pens` même après un redémarrage.

## Réglages du serveur

Au premier démarrage, le module crée `config/creatures.json`. Les réglages manquants prennent les valeurs par défaut ci-dessous. Ton fichier reste tel que tu l’as écrit.

```json
{
  "spawnRadius": 5000,
  "reach": 300,
  "hungerHours": 4,
  "groomingHours": 8,
  "careSeconds": 4,
  "cooldownSeconds": 60,
  "xp": { "amount": 2, "hourlyCap": 20 },
  "feedItem": "creature_feed"
}
```

Les distances sont en centimètres. Veille à ce que `reach` ne dépasse pas `spawnRadius`. Règle `xp.amount` sur `0` pour désactiver les gains d’XP liés aux soins. Si tu modifies `feedItem`, utilise l’identifiant d’un objet existant.

Pour vendre la nourriture au prix d’une Mornille, ajoute `"creature_feed": "1s"` à `catalogues.hogwarts_kitchens.items` dans `sb-shops/config/shops.json`. Démarre les enclos avant les boutiques. Recharge les boutiques et utilise `/shopadmin restock <id> hogwarts_kitchens` dans une boutique existante agréée par le ministère de la Magie.

Pour placer des enclos et afficher les animaux, il te faut ArcaneMP 1.20.0 ou une version plus récente. Sur les anciens serveurs, tu peux toujours t’occuper des enclos enregistrés, consulter les jauges et faire des tournées. Les animaux sont dociles et restent au repos dans un rayon de 150 cm autour de l’enclos. Les commandes de déplacement peuvent les faire sortir de cette zone. L’API du jeu ne permet pas d’activer ou de désactiver l’invulnérabilité ou l’agressivité.

## Tournées des gardiens

Avec `sb-jobs`, chaque enclos ajoute une étape au groupe `pens` du métier `creature_keeper`. Les étapes existantes restent en place. Si le métier existe sans itinéraire, le module propose une tournée d’inspection d’une seule étape qui rapporte un Gallion. Les tournées du métier et les soins apportés directement aux créatures sont indépendants. Terminer une tournée ne consomme pas de nourriture et ne remplit pas les jauges.

Les scripts du serveur peuvent consulter les enclos actuels et leurs jauges avec `getCreatures()?.pens()` de `@spellbox/sdk`.

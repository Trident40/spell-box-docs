---
source: 45305927e7
---

# La base de données

Spell-Box enregistre dans MySQL ou MariaDB. Tu lui indiques une base vide et il s’occupe du reste.

## MySQL pour les serveurs, SQLite pour bricoler

| Pilote | À utiliser pour |
| --- | --- |
| `mysql` | Les serveurs en production. MySQL 8+ ou MariaDB 10.6+. C’est la valeur par défaut. |
| `sqlite` | Jeter un œil sur ton propre PC, et développer des ressources. Un seul fichier, pas de serveur de base de données. |

MySQL passe par un pool de connexions. Les 20 connexions par défaut suffisent largement pour quelques centaines de joueurs ; augmente `database.mysql.connectionLimit` si tu es bien au-delà.

L’installation est dans le [guide d’installation](/guide/installation#_2-make-a-database), et les réglages dans la [référence de config](/reference/config#database).

## Quand les choses sont sauvegardées

- **Toutes les minutes**, chaque personnage en jeu qui a changé est sauvegardé, tous ensemble en un seul lot.
- **Quand un personnage quitte le jeu** (il se déconnecte ou fait `/logout`), il est sauvegardé sur-le-champ.
- **Quand le serveur s’arrête**, tout le monde est sauvegardé.
- **L’argent est enregistré à l’instant où il bouge**, indépendamment de la sauvegarde du personnage.

C’est le regroupement qui rend ça rapide : 300 personnages se sauvegardent en bien moins d’un dixième de seconde sur une MariaDB standard.

Tu peux forcer une sauvegarde depuis la console avec `spellbox save`, et depuis le code avec `await player.save()`.

## Les migrations

Tu ne lances jamais de SQL à la main pour installer ou mettre à jour Spell-Box. Le cœur et chaque module ont leurs propres migrations : de petites étapes numérotées qui s’exécutent chacune exactement une fois.

Les migrations de chaque propriétaire sont suivies séparément dans la base, donc `sb-school` peut ajouter une table sans que `sb-core` le sache ou s’en soucie, et ta ressource aussi.

## Les tables

Pour les curieux, et pour ceux qui écrivent des rapports à partir de la base :

| Table | Appartient à | Contient |
| --- | --- | --- |
| `sb_users` | sb-core | Les comptes Spell-Box : identifiant, nom de compte, hachages du mot de passe et du PIN, verrouillages. |
| `sb_user_devices` | sb-core | Quels PC sont liés à quel compte. |
| `sb_characters` | sb-core | Tous les personnages : noms, étape, dossier scolaire, métier, argent, objets, métadonnées, apparence. |
| `sb_money_log` | sb-core | Chaque pièce qui a bougé un jour, avec une raison. |
| `sb_account_roles` | sb-core | Quel compte a quel rôle de staff. |
| `sb_character_spawns` | sb-characters | Où chaque personnage se tenait en dernier dans le monde ouvert, pour [le réveil](/modules/sb-characters#waking-up). |
| `sb_house_points` | sb-school | Les points de maison de ce trimestre. |
| `sb_house_cup` | sb-school | Les résultats passés de la Coupe des Quatre Maisons. |
| `sb_migrations_*` | tout le monde | Quelles migrations ont tourné, par propriétaire. |

::: warning Lis, n’écris pas
Interroge ces tables autant que tu veux pour des tableaux de bord et des rapports. Mais modifie les personnages via l’API, pas avec `UPDATE`. Un personnage en jeu vit en mémoire, et la prochaine sauvegarde écrasera ce que tu as écrit.
:::

## Utiliser la base de données depuis ta ressource

Ta ressource a accès à la même base de données, via `sb.database`. `db` est un constructeur de requêtes [Kysely](https://kysely.dev), donc les requêtes sont typées et marchent de la même façon sur MySQL et SQLite.

Crée tes tables avec une migration :

```ts
await sb.database.migrate('honeydukes', {
  '0001_stock': {
    async up(db) {
      await db.schema.createTable('honeydukes_stock')
        .addColumn('item', 'varchar(48)', (c) => c.primaryKey())
        .addColumn('count', 'integer', (c) => c.notNull())
        .execute();
    },
  },
});
```

Puis lance tes requêtes :

```ts
const rows = await sb.database.db
  .selectFrom('honeydukes_stock')
  .selectAll()
  .where('count', '>', 0)
  .execute();
```

Il y a un vrai guide avec les bonnes pratiques dans [Tes propres tables](/build/database).

### Pourquoi `db` appartient à ta ressource

Souviens-toi qu’ArcaneMP copie les valeurs entre les ressources, et que les méthodes de classe ne survivent pas au voyage. Une instance Kysely n’est faite que de méthodes, donc celle du cœur arriverait dans ta ressource comme une coquille vide.

Alors le SDK construit une instance Kysely *dans ta ressource* quand tu appelles `waitForSpellBox()`, et cette instance envoie son SQL à `sb-core` pour qu’il l’exécute sur le pool partagé. Tu as un constructeur de requêtes normal, un seul pool de connexions pour tout le serveur, et tu n’as plus jamais besoin d’y penser.

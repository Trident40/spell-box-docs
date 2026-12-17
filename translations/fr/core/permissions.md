---
source: 177fbc0c41
---

# Permissions

Qui a le droit de faire quoi. Ce sont des rôles, les rôles sont des listes de permissions, et les rôles sont attribués aux comptes.

## Comment ça s’emboîte

```
an account (SB-7KQ2MX)  ──holds──▶  roles (professor)  ──grant──▶  permissions (school.teach)
```

Les permissions appartiennent au **compte**, pas à un personnage. Un professeur reste professeur quel que soit le personnage qu’il joue, et les commandes du staff marchent aussi depuis l’écran des personnages.

## Les permissions, ce ne sont que des noms

Une permission est un nom à points comme `school.teach` ou `admin.money`. Une commande dit de laquelle elle a besoin, et c’est tout.

Les rôles listent les permissions qu’ils accordent, avec deux jokers :

| Motif | Correspond à |
| --- | --- |
| `school.teach` | Exactement celle-là. |
| `school.*` | Tout ce qui commence par `school.` |
| `*` | Tout. |

## Les rôles fournis

Dans `core.json` :

```json
"permissions": {
  "roles": {
    "owner": ["*"],
    "admin": ["admin.*", "school.*"],
    "headmaster": ["school.*"],
    "professor": ["school.teach", "school.points", "school.exam"],
    "prefect": ["school.points"],
    "moderator": ["admin.panel", "admin.players", "admin.kick", "admin.warn", "admin.dm", "admin.spectate", "admin.teleport", "admin.freeze", "admin.heal", "admin.reports", "admin.notes", "admin.history", "admin.noclip", "admin.ids"]
  },
  "owners": []
}
```

Change-les comme tu veux, ou ajoute les tiens. Un bibliothécaire qui peut seulement distribuer des retenues, un arbitre de Quidditch, un rôle de « modérateur à l’essai » avec la moitié de ce qu’a un admin :

```json
"groundskeeper": ["school.points", "creatures.feed"]
```

Chaque permission vérifiée par les modules intégrés est listée dans la [référence des permissions](/reference/permissions).

## Attribuer des rôles

Depuis la console du serveur (il faut que `sb-admin` tourne) :

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

`<who>` est un identifiant Spell-Box, un nom de compte ou le numéro de session de quelqu’un en ligne. Les rôles sont stockés dans la base de données, donc ils restent.

### Les propriétaires

Tout ce qui est dans `permissions.owners` a toujours le rôle `owner`, quoi qu’en dise la base de données. C’est ta porte de secours si jamais tu t’enfermes dehors :

```json
"owners": ["SB-7KQ2MX"]
```

## Rôles du staff et rôles d’école, ce n’est pas pareil

Celle-là fait trébucher pas mal de monde, donc autant être clair.

- Un **rôle** (cette page) appartient à un compte et débloque des commandes. `professor` est un rôle.
- Un **rôle d’école** appartient à un *personnage élève* et vit dans son dossier scolaire. `prefect`, `head_student` et `quidditch_captain` sont des rôles d’école, attribués avec `/schoolrole`.

Un préfet, c’est un élève qui a le droit de retirer quelques points. C’est un rôle d’école, et c’est expliqué sur la [page de `sb-school`](/modules/sb-school#prefects).

## Dans ton propre code

Protège une commande en nommant une permission. Spell-Box la vérifie avant même que ton handler tourne :

```ts
sb.commands.register('feedhippogriff', { help: '/feedhippogriff', permission: 'creatures.feed' }, (player, args, source) => {
  // only accounts with creatures.feed get here
});
```

Vérifie-en une à la main n’importe où ailleurs :

```ts
if (!sb.permissions.has(source, 'creatures.feed')) return;
```

Et accorde ou retire des rôles depuis le code :

```ts
await sb.permissions.grant('SB-7KQ2MX', 'professor', 'the headmaster');  // false if the role doesn't exist
await sb.permissions.revoke('SB-7KQ2MX', 'professor');
```

::: tip Invente tes propres noms de permissions
Tu n’enregistres les permissions nulle part. Choisis un nom avec ta ressource comme préfixe (`creatures.feed`), vérifie-le dans ton code, et dis aux propriétaires de serveur de l’ajouter aux rôles qui doivent l’avoir. Tous ceux qui ont `*` l’ont déjà.
:::

Un petit détail : les commandes avec une `permission` n’ont pas besoin d’un personnage en jeu, donc `player` peut être `undefined` dans le handler. Utilise l’argument `source` pour savoir qui demande.

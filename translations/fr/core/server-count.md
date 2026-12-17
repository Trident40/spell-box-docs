---
source: b258fa1f72
---

# Le compteur de serveurs

Le badge sur la page d’accueil et dans le README compte les serveurs qui font tourner Spell-Box. Voici exactement comment ce nombre est calculé, et comment ne pas y figurer.

## Ce qui est envoyé

Environ deux fois par jour, `sb-core` envoie un petit message au compteur :

```json
{ "id": "3f9c0a7e5b1d48c2a6e0f4b9d2c7183a", "v": "0.2.28", "p": "11-50" }
```

| Champ | Ce que c’est |
| --- | --- |
| `id` | Un identifiant aléatoire créé au premier démarrage de `sb-core`, enregistré dans `resources/sb-core/data/install-id`. Il ne repose sur rien qui concerne ton serveur, donc on ne peut pas remonter jusqu’à lui. |
| `v` | Ta version de Spell-Box. |
| `p` | À peu près combien de joueurs sont connectés en ce moment : `0`, `1-10`, `11-50`, `51-100`, `101-250` ou `250+`. Jamais le nombre exact, jamais qui. |

C’est tout. Pas de nom de serveur, pas d’adresse, pas de noms de joueurs, pas de config, rien de la base de données. Le compteur ne garde pas non plus les adresses IP. Chaque identifiant est tout simplement oublié après environ une journée sans nouvelles, donc le nombre veut dire « serveurs vus durant la dernière journée ».

Le premier message part quelques minutes après le démarrage, puis toutes les 12 heures environ. Si le compteur est injoignable, il ne se passe rien et rien n’est loggé au-dessus du niveau debug. Ton serveur ne l’attend jamais.

## Ne pas participer

Une ligne dans `resources/sb-core/config/core.json` :

```json
"counter": { "enabled": false }
```

Redémarre `sb-core` et ça s’arrête. Tant que c’est activé, la console le signale une fois au démarrage, pour que ce ne soit jamais une surprise.

Tu peux supprimer `data/install-id` quand tu veux. Un nouvel identifiant aléatoire est créé la fois suivante.

## Voir les chiffres

Tout le monde peut consulter la [page du compteur en direct](https://spellbox-stats.spellbox.workers.dev/), avec les versions et les tailles de serveurs. Pour le code :

- [`/count.json`](https://spellbox-stats.spellbox.workers.dev/count.json) donne le total, plus le nombre de serveurs sur chaque version et dans chaque tranche de joueurs.
- [`/badge`](https://spellbox-stats.spellbox.workers.dev/badge), c’est le badge, dans le format que lit [shields.io](https://shields.io/badges/endpoint-badge).

La répartition par version aide à décider combien de temps continuer à prendre en charge les anciennes versions.

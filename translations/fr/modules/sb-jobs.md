---
source: a7c2cd8c71
---

# sb-jobs

<div class="api-meta"><span class="tag server">Serveur</span></div>

Prendre son service et être payé. Toutes les quelques minutes, tous ceux qui ont un métier payé reçoivent leur salaire sur leur coffre à Gringotts. Les métiers avec `dutyRequired` ne paient que pendant le service.

Les métiers eux-mêmes vivent dans le `jobs.json` de `sb-core`, pour que chaque ressource voie la même liste. [Métiers et gangs](/core/jobs-and-gangs) explique comment ils sont définis. Ce module, c’est tout ce que tu *fais* avec.

La liste par défaut est bien sorcière : le Bureau des Aurors, la Brigade de police magique, Ste Mangouste, le Ministère, Gringotts, un apothicaire, un fabricant de baguettes, les Trois Balais et le personnel de Poudlard.

## Le tableau des emplois

Les métiers marqués `"open": true` dans `jobs.json` apparaissent sur le tableau des emplois du Ministère (`/jobs`). Tous ceux qui remplissent les conditions peuvent s’y inscrire au grade le plus bas avec `/applyjob`.

D’origine, ça concerne la Patrouille, le Ministère, l’apothicaire, le fabricant de baguettes et les Trois Balais. Le Bureau des Aurors, Ste Mangouste et Gringotts embauchent par leurs patrons.

## Gérer un lieu de travail

Chaque métier a un grade le plus haut marqué `isBoss` : Chef du Bureau des Aurors, Patron des Trois Balais, et ainsi de suite. Si le `jobs.json` d’un serveur oublie d’en marquer un, le grade le plus haut devient patron quand même, donc chaque lieu de travail a toujours quelqu’un qui peut embaucher, renvoyer et promouvoir.

Les patrons ont `/boss`, un menu avec les membres de leur équipe qui sont en ville. De là, ils peuvent promouvoir ou rétrograder quelqu’un à n’importe quel grade inférieur au leur, le congédier, ou embaucher quelqu’un de nouveau.

Une offre d’emploi s’affiche chez l’autre joueur pour qu’il l’accepte ou la refuse, donc personne n’est embauché par surprise. Et les conditions du métier s’appliquent toujours : même le Chef du Bureau des Aurors ne peut pas embaucher quelqu’un qui n’a pas les ASPIC.

## Les salaires

- Versés toutes les `paycheckMinutes` (15 par défaut).
- Le montant est le `pay` du grade du personnage dans `jobs.json`.
- Ils vont sur le coffre à Gringotts, avec une ligne sur le relevé.
- Les métiers avec `dutyRequired` ne paient que pendant le service. `/duty` l’active ou le désactive.

Les élèves ne touchent pas de salaire. Ils reçoivent de l’[argent de poche](/modules/sb-school#config) de l’école à la place.

## Config

`config/jobs.json` (celui de `sb-jobs`, pas la liste des métiers de `sb-core`) a un seul réglage :

| Réglage | Par défaut | Ce qu’il fait |
| --- | --- | --- |
| `paycheckMinutes` | `15` | La fréquence de versement des salaires. |

## Commandes

| Commande | Qui |
| --- | --- |
| `/job` | Ton métier et ton salaire. |
| `/duty` | Diplômés : prendre ou quitter son service. |
| `/jobs` | Le tableau des emplois du Ministère. |
| `/applyjob <job>` | Diplômés : s’inscrire à un métier du tableau. |
| `/quitjob` | Donner ta démission. |
| `/boss` | Patrons : gérer ton équipe. |
| `/hire <id>`, `/promote <id> <grade>`, `/fire <id>` | Patrons. |
| `/setjob <id> <job> <grade>` | `admin.jobs` |
| `/setgang <id> <gang> <grade>` | `admin.jobs` |

## Pour les développeurs

```ts
import { getJobs } from '@spellbox/sdk';

const jobs = getJobs();

jobs?.apply(player, 'three_broomsticks');   // a Result
jobs?.quit(player);
await jobs?.hire(boss, target);             // resolves once they've answered the offer
jobs?.setGrade(boss, target, 1);
jobs?.fire(boss, target);
jobs?.payday();                             // run one round of wages right now
```

Changer de métier déclenche `player:jobChanged` du cœur, et prendre ou quitter son service déclenche `player:dutyChanged`. Plus de détails sur la [page de l’API des métiers](/api/jobs).

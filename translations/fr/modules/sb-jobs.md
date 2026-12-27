---
source: e0fb8cf167
---

# sb-jobs

<div class="api-meta"><span class="tag server">Serveur</span><span class="tag client">Client</span></div>

Prendre son service et être payé. Toutes les quelques minutes, tous ceux qui ont un métier payé reçoivent leur salaire sur leur coffre à Gringotts. Les métiers avec `dutyRequired` ne paient que pendant le service.

Les métiers eux-mêmes vivent dans le `jobs.json` de `sb-core`, pour que chaque ressource voie la même liste. [Métiers et gangs](/core/jobs-and-gangs) explique comment ils sont définis. Ce module, c’est tout ce que tu *fais* avec.

La liste par défaut est bien sorcière : le Bureau des Aurors, la Brigade de police magique, Ste Mangouste, le Ministère, Gringotts, un apothicaire, un fabricant de baguettes, les Trois Balais et le personnel de Poudlard.

Ses nouvelles pages au style de Spell-Box nécessitent [sb-ui](/modules/sb-ui). Le module démarre après lui.

## Ton poste

`/job` ouvre Ton poste. Tu peux prendre ou quitter ton service et consulter ton salaire, le délai avant la prochaine paie et les grades du métier. En service, le suivi du HUD indique ton statut et le temps restant avant la paie.

`/duty` fonctionne toujours dans le chat. Sans poste (métier par défaut), tu reçois un avertissement et tu ne prends pas ton service.

## Le tableau des emplois

Les métiers marqués `"open": true` dans `jobs.json` figurent au tableau du Ministère (`/jobs`) sur des parchemins avec le grade et le salaire de départ. Chaque annonce précise si tu remplis les conditions et ce qui te manque (une BUSE, un ASPIC, un niveau). Si tu remplis les conditions, commence au premier grade depuis l’annonce ou avec `/applyjob`.

D’origine, ça concerne la Patrouille, le Ministère, l’apothicaire, le fabricant de baguettes et les Trois Balais. Le Bureau des Aurors, Ste Mangouste et Gringotts embauchent par leurs patrons.

## Gérer un lieu de travail

Les grades marqués `isBoss` et toujours le plus élevé (Chef du Bureau des Aurors, Patron des Trois Balais, etc.) dirigent le personnel. Même si le `jobs.json` du serveur ne marque aucun grade, le plus élevé peut embaucher, renvoyer et promouvoir. La console signale chaque oubli une fois au démarrage pour que tu puisses le corriger.

Avec `/boss`, les patrons ouvrent la page du personnel. Ils voient toute l’équipe, même les absents, qui est de service et la dernière présence des autres. Tu peux promouvoir, rétrograder ou renvoyer tes subordonnés (double confirmation pour le renvoi) et embaucher quelqu’un en ville.

L’autre joueur voit une offre à accepter ou refuser. Avant l’envoi, les conditions sont vérifiées et le patron sait exactement ce qui manque. Même le Chef du Bureau des Aurors ne peut embaucher quelqu’un sans ASPIC. Une seule offre en attente par personne.

### Personnel absent

Les patrons gèrent aussi les absents depuis la page du personnel ou avec `/promote` et `/fire` et leur identifiant de citoyen. La modification attend dans le **registre du personnel** et prend effet à la prochaine connexion. Un hibou précise qui en est à l’origine. Une promotion n’interrompt pas le service.

Le registre correspond à la table `sb_jobs_roster`, créée au premier démarrage sans configuration.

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
| `/job` | Ouvre la page du poste, du salaire et du service. |
| `/duty` | Permet aux diplômés en poste de prendre ou quitter leur service. |
| `/jobs` | Ouvre le tableau des emplois du Ministère. |
| `/applyjob <job>` | Diplômés : s’inscrire à un métier du tableau. |
| `/quitjob` | Donner ta démission. |
| `/boss` | Ouvre la page du personnel pour les patrons. |
| `/hire <id>` | Les patrons proposent un poste à quelqu’un en ville. |
| `/promote <id or citizen id> <grade>`, `/fire <id or citizen id>` | Les patrons peuvent viser un absent par son identifiant de citoyen. |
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

// New in 0.2.35 (not on the SDK's type yet, see the API page)
jobs?.isBoss(player);                       // runs their workplace?
await jobs?.manage(boss, 'AB12CD34', { grade: 2 });   // in town or not
await jobs?.open(player, 'board');          // 'job', 'board' or 'staff'
jobs?.nextPayday();                         // ms until the next wages
```

Changer de métier déclenche `player:jobChanged` du cœur, et prendre ou quitter son service déclenche `player:dutyChanged`. Plus de détails sur la [page de l’API des métiers](/api/jobs).

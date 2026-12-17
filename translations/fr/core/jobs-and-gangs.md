---
source: 61d3f1204f
---

# Métiers et gangs

Les listes des métiers et des gangs vivent dans le cœur, pour que chaque ressource voie les mêmes. Ce que tu *fais* d’un métier (salaires, service, embauches), c’est [`sb-jobs`](/modules/sb-jobs).

## Un métier

Les métiers sont dans `sb-core/config/jobs.json`. Voici le Bureau des Aurors :

```json
"auror": {
  "label": "Auror Office",
  "dutyRequired": true,
  "requires": {
    "stage": "graduate",
    "newts": { "defence": "E", "charms": "E", "potions": "E", "transfiguration": "E" }
  },
  "grades": {
    "0": { "label": "Trainee Auror", "pay": "30g" },
    "1": { "label": "Auror", "pay": "50g" },
    "2": { "label": "Senior Auror", "pay": "70g" },
    "3": { "label": "Head of the Auror Office", "pay": "100g", "isBoss": true }
  }
}
```

| Champ | Ce que ça veut dire |
| --- | --- |
| `label` | Le nom que voient les joueurs. |
| `grades` | Les grades, numérotés à partir de `0`. Chacun a un `label`, son salaire `pay` par paie et, en option, `isBoss`. |
| `requires` | Ce qu’il faut à un personnage pour pouvoir occuper ce métier. Facultatif. |
| `dutyRequired` | Il n’est payé que lorsqu’il est en service. |
| `open` | Le métier est affiché sur le tableau des emplois du Ministère, donc tous ceux qui remplissent les conditions peuvent s’inscrire au grade 0. |

::: tip Le grade le plus haut est toujours un patron
Chaque métier et chaque gang (sauf `unemployed` et `none`, ceux par défaut) a un patron, pour qu’il y ait toujours quelqu’un qui puisse embaucher, congédier et promouvoir. Si le grade le plus haut n’est pas marqué `isBoss`, sb-core le marque au démarrage et le signale dans la console. Tu peux quand même faire de grades inférieurs des patrons aussi.
:::

## Les conditions

C’est là que l’école paie. Un métier (ou un gang) peut demander n’importe quelle combinaison de ces conditions :

| Condition | Exemple | Ce que ça veut dire |
| --- | --- | --- |
| `stage` | `"graduate"` | Les élèves ne peuvent pas postuler. |
| `newts` | `{ "defence": "E" }` | Au moins cette note aux ASPIC dans chaque matière listée. |
| `owls` | `{ "potions": "A" }` | Pareil, pour les BUSE. |
| `minYear` | `5` | Pour les rôles d’élève : au moins cette année d’études. |
| `house` | `["Slytherin"]` | Seulement ces maisons. |
| `level` | `20` | Au moins ce niveau, venant de [sb-leveling](/modules/sb-leveling). Sans lui, tout le monde compte comme niveau 1. |

Les notes vont de **O, E, A, P, D, T**, de la meilleure à la pire. O, E et A sont des réussites. « Au moins E » veut dire O ou E.

Quand un personnage ne remplit pas les conditions, `setJob` refuse et te dit pourquoi, avec des mots que tu peux lui montrer :

```ts
const result = player.setJob('auror', 0);
// { ok: false, reason: 'You need at least E in your Defence Against the Dark Arts N.E.W.T.' }
if (!result.ok) player.notify(result.reason, 'error');
```

La vérification vit dans le cœur, donc elle s’applique peu importe qui demande : le tableau des emplois, un patron qui embauche, une commande du staff ou ta ressource.

## Attribuer un métier

```ts
player.setJob('healer', 1);   // a Result
player.setDuty(true);
player.data.job;
// { name: 'healer', label: "St Mungo's Hospital...", grade: 1, gradeLabel: 'Healer',
//   pay: 22185, onDuty: true, isBoss: false }
```

`player:jobChanged` et `player:dutyChanged` se déclenchent pour que le reste du serveur puisse réagir :

```ts
sb.on('player:jobChanged', (player, job, previous) => {
  if (job.name === 'auror') player.items.add('auror_badge', 1);
  if (previous.name === 'auror') player.items.remove('auror_badge', 1);
});
```

Tout le monde a un métier en permanence. Celui par défaut est `unemployed`, et c’est là que tu atterris si tu démissionnes ou si tu es renvoyé. Tu peux changer le métier par défaut avec `jobs.default` dans `core.json`.

## Les métiers fournis

| Métier | Sur le tableau ? | Il faut |
| --- | --- | --- |
| Bureau des Aurors | Embauche par le patron | E aux ASPIC de Défense, Sortilèges, Potions et Métamorphose |
| Brigade de police magique | Oui | Être diplômé |
| Ste Mangouste | Embauche par le patron | E aux ASPIC de Potions et de Botanique |
| Ministère de la Magie | Oui | Être diplômé |
| Banque des sorciers Gringotts | Embauche par le patron | A à la BUSE d’Arithmancie |
| Apothicaire | Oui | A à la BUSE de Potions |
| Fabricant de baguettes | Oui | A à l’ASPIC de Sortilèges |
| Les Trois Balais | Oui | Être diplômé |
| Personnel de Poudlard | Embauche par le patron | Être diplômé |

## Les gangs

Les gangs marchent exactement comme les métiers, sans les salaires. Ils sont dans `gangs.json`, ils ont des grades et un patron, et ils peuvent avoir des conditions. Spell-Box n’en fournit aucun, parce que ce qu’est un « gang » dépend entièrement de ton serveur : un club de duel, une société de sang-pur, un réseau de contrebande dans l’allée des Embrumes.

```json
"knockturn_runners": {
  "label": "The Knockturn Runners",
  "requires": { "stage": "graduate" },
  "grades": {
    "0": { "label": "Lookout" },
    "1": { "label": "Runner" },
    "2": { "label": "Fence", "isBoss": true }
  }
}
```

```ts
player.setGang('knockturn_runners', 0);
sb.on('player:gangChanged', (player, gang, previous) => { /* ... */ });
```

Un personnage peut avoir un métier et un gang en même temps.

## Lire les listes

```ts
sb.jobs.get('auror');   // the definition
sb.jobs.all();
sb.jobs.default;        // 'unemployed'
sb.gangs.all();
```

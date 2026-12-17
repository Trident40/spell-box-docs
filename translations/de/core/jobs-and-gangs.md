---
source: 61d3f1204f
---

# Jobs & Gangs

Die Listen der Jobs und Gangs liegen im Kern, damit jede Ressource dieselben sieht. Was du mit einem Job *machst* (Lohn, Dienst, Einstellen), ist Sache von [`sb-jobs`](/modules/sb-jobs).

## Ein Job

Jobs stehen in `sb-core/config/jobs.json`. Hier die Aurorenzentrale:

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

| Feld | Bedeutet |
| --- | --- |
| `label` | Der Name, den Spieler sehen. |
| `grades` | Die Ränge, nummeriert ab `0`. Jeder hat ein `label`, seinen Lohn `pay` pro Zahltag und optional `isBoss`. |
| `requires` | Was ein Charakter überhaupt braucht, um den Job zu haben. Optional. |
| `dutyRequired` | Bezahlt wird nur im Dienst. |
| `open` | Der Job steht auf der Jobbörse des Ministeriums, also kann sich jeder, der die Voraussetzungen erfüllt, auf Rang 0 eintragen. |

::: tip Der höchste Rang ist immer ein Chef
Jeder Job und jede Gang (außer den Standards `unemployed` und `none`) hat einen Chef, damit immer jemand einstellen, entlassen und befördern kann. Ist der höchste Rang nicht als `isBoss` markiert, markiert sb-core ihn beim Start und sagt das in der Konsole. Du kannst trotzdem auch niedrigere Ränge zu Chefs machen.
:::

## Voraussetzungen

Hier zahlt sich die Schule aus. Ein Job (oder eine Gang) kann eine beliebige Mischung hiervon verlangen:

| Voraussetzung | Beispiel | Bedeutet |
| --- | --- | --- |
| `stage` | `"graduate"` | Schüler brauchen sich nicht zu bewerben. |
| `newts` | `{ "defence": "E" }` | Mindestens diese UTZ-Note in jedem aufgeführten Fach. |
| `owls` | `{ "potions": "A" }` | Dasselbe für ZAG. |
| `minYear` | `5` | Für Schülerrollen: mindestens dieser Jahrgang. |
| `house` | `["Slytherin"]` | Nur diese Häuser. |
| `level` | `20` | Mindestens dieses Level, aus [sb-leveling](/modules/sb-leveling). Ohne das zählt jeder als Level 1. |

Die Noten gehen **O, E, A, P, D, T**, von der besten zur schlechtesten. O, E und A sind bestanden. „Mindestens E“ heißt O oder E.

Erfüllt ein Charakter die Voraussetzungen nicht, verweigert `setJob` und sagt dir den Grund in Worten, die du ihm zeigen kannst:

```ts
const result = player.setJob('auror', 0);
// { ok: false, reason: 'You need at least E in your Defence Against the Dark Arts N.E.W.T.' }
if (!result.ok) player.notify(result.reason, 'error');
```

Die Prüfung sitzt im Kern, sie gilt also, egal wer fragt: die Jobbörse, ein Chef beim Einstellen, ein Team-Befehl oder deine Ressource.

## Einen Job setzen

```ts
player.setJob('healer', 1);   // a Result
player.setDuty(true);
player.data.job;
// { name: 'healer', label: "St Mungo's Hospital...", grade: 1, gradeLabel: 'Healer',
//   pay: 22185, onDuty: true, isBoss: false }
```

`player:jobChanged` und `player:dutyChanged` feuern, damit der Rest des Servers reagieren kann:

```ts
sb.on('player:jobChanged', (player, job, previous) => {
  if (job.name === 'auror') player.items.add('auror_badge', 1);
  if (previous.name === 'auror') player.items.remove('auror_badge', 1);
});
```

Jeder hat immer einen Job. Der Standard ist `unemployed`, und dort landest du, wenn du kündigst oder gefeuert wirst. Welcher Job der Standard ist, stellst du mit `jobs.default` in `core.json` ein.

## Die mitgelieferten Jobs

| Job | Auf der Jobbörse? | Braucht |
| --- | --- | --- |
| Aurorenzentrale | Vom Chef eingestellt | E in den UTZ Verteidigung, Zauberkunst, Zaubertränke und Verwandlung |
| Magische Polizeibrigade | Ja | Abschluss |
| St. Mungo | Vom Chef eingestellt | E in den UTZ Zaubertränke und Kräuterkunde |
| Zaubereiministerium | Ja | Abschluss |
| Zaubererbank Gringotts | Vom Chef eingestellt | A im ZAG Arithmantik |
| Apotheke | Ja | A im ZAG Zaubertränke |
| Zauberstabmacher | Ja | A im UTZ Zauberkunst |
| Die Drei Besen | Ja | Abschluss |
| Hogwarts-Kollegium | Vom Chef eingestellt | Abschluss |

## Gangs

Gangs funktionieren genau wie Jobs, nur ohne Lohn. Sie stehen in `gangs.json`, haben Ränge und einen Chef und können Voraussetzungen haben. Spell-Box liefert keine mit, denn was eine „Gang“ ist, hängt ganz von deinem Server ab: ein Duellierclub, eine reinblütige Gesellschaft, ein Schmugglerring aus der Nokturngasse.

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

Ein Charakter kann gleichzeitig einen Job und eine Gang haben.

## Die Listen lesen

```ts
sb.jobs.get('auror');   // the definition
sb.jobs.all();
sb.jobs.default;        // 'unemployed'
sb.gangs.all();
```

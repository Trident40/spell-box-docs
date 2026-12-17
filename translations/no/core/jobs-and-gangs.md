---
source: 61d3f1204f
---

# Jobber og gjenger

Listene over jobber og gjenger ligger i kjernen, så hver ressurs ser de samme. Det du *gjør* med en jobb (lønn, vakt, ansettelser) er [`sb-jobs`](/modules/sb-jobs).

## En jobb

Jobbene ligger i `sb-core/config/jobs.json`. Her er Aurorkontoret:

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

| Felt | Betyr |
| --- | --- |
| `label` | Navnet spillerne ser. |
| `grades` | Gradene, nummerert fra `0`. Hver har en `label`, sin `pay` per lønning, og eventuelt `isBoss`. |
| `requires` | Hva en karakter trenger for å ha jobben i det hele tatt. Valgfritt. |
| `dutyRequired` | De får bare betalt mens de er på vakt. |
| `open` | Den står på Departementets jobbtavle, så alle som oppfyller kravene kan melde seg på i grad 0. |

::: tip Den øverste graden er alltid sjef
Hver jobb og gjeng (bortsett fra standardene `unemployed` og `none`) har en sjef, så noen kan alltid ansette, si opp og forfremme. Hvis den høyeste graden ikke er merket `isBoss`, merker sb-core den ved oppstart og sier fra i konsollen. Du kan fortsatt gjøre lavere grader til sjefer også.
:::

## Krav

Det er her skolen lønner seg. En jobb (eller en gjeng) kan be om en hvilken som helst blanding av disse:

| Krav | Eksempel | Betyr |
| --- | --- | --- |
| `stage` | `"graduate"` | Elever trenger ikke søke. |
| `newts` | `{ "defence": "E" }` | Minst denne N.E.W.T.-karakteren i hvert fag som er listet. |
| `owls` | `{ "potions": "A" }` | Det samme, for O.W.L. |
| `minYear` | `5` | For elevroller: minst dette klassetrinnet. |
| `house` | `["Slytherin"]` | Bare disse husene. |
| `level` | `20` | Minst dette nivået, fra [sb-leveling](/modules/sb-leveling). Uten den regnes alle som nivå 1. |

Karakterene går **O, E, A, P, D, T**, fra best til dårligst. O, E og A er bestått. "Minst E" betyr O eller E.

Når en karakter ikke oppfyller kravene, nekter `setJob` og forteller deg hvorfor, med ord du kan vise dem:

```ts
const result = player.setJob('auror', 0);
// { ok: false, reason: 'You need at least E in your Defence Against the Dark Arts N.E.W.T.' }
if (!result.ok) player.notify(result.reason, 'error');
```

Sjekken ligger i kjernen, så den gjelder uansett hvem som spør: jobbtavlen, en sjef som ansetter, en stabskommando eller ressursen din.

## Sette en jobb

```ts
player.setJob('healer', 1);   // a Result
player.setDuty(true);
player.data.job;
// { name: 'healer', label: "St Mungo's Hospital...", grade: 1, gradeLabel: 'Healer',
//   pay: 22185, onDuty: true, isBoss: false }
```

`player:jobChanged` og `player:dutyChanged` utløses, så resten av serveren kan reagere:

```ts
sb.on('player:jobChanged', (player, job, previous) => {
  if (job.name === 'auror') player.items.add('auror_badge', 1);
  if (previous.name === 'auror') player.items.remove('auror_badge', 1);
});
```

Alle har en jobb hele tiden. Standarden er `unemployed`, og det er der du havner når du sier opp eller får sparken. Du kan endre hvilken jobb som er standard med `jobs.default` i `core.json`.

## Jobbene som følger med

| Jobb | På tavlen? | Krever |
| --- | --- | --- |
| Aurorkontoret | Ansettes av sjefen | E på N.E.W.T. i Forsvar mot svartekunster, Formler, Eliksirer og Transfigurasjon |
| Magisk lovhåndhevingspatrulje | Ja | Uteksaminert |
| St. Mungos | Ansettes av sjefen | E på N.E.W.T. i Eliksirer og Urtologi |
| Magidepartementet | Ja | Uteksaminert |
| Flirgots trollmannsbank | Ansettes av sjefen | A på O.W.L. i Aritmanti |
| Apotek | Ja | A på O.W.L. i Eliksirer |
| Tryllestavmaker | Ja | A på N.E.W.T. i Formler |
| De tre sopelimer | Ja | Uteksaminert |
| Galtvorts stab | Ansettes av sjefen | Uteksaminert |

## Gjenger

Gjenger virker akkurat som jobber, bare uten lønn. De ligger i `gangs.json`, de har grader og en sjef, og de kan ha krav. Spell-Box har ingen med fra start, fordi hva en "gjeng" er avhenger helt av serveren din: en duellklubb, et renblodsselskap, en smuglerring fra Spindelsmauet.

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

En karakter kan ha én jobb og én gjeng samtidig.

## Lese listene

```ts
sb.jobs.get('auror');   // the definition
sb.jobs.all();
sb.jobs.default;        // 'unemployed'
sb.gangs.all();
```

---
source: 61d3f1204f
---

# Banen & bendes

De lijsten met banen en bendes staan in de kern, zodat elke resource dezelfde ziet. Wat je *doet* met een baan (loon, dienst, aannemen) regelt [`sb-jobs`](/modules/sb-jobs).

## Een baan

Banen staan in `sb-core/config/jobs.json`. Dit is het Schouwersbureau:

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

| Veld | Betekent |
| --- | --- |
| `label` | De naam die spelers zien. |
| `grades` | De rangen, genummerd vanaf `0`. Elke rang heeft een `label`, zijn `pay` per salaris, en eventueel `isBoss`. |
| `requires` | Wat een personage nodig heeft om de baan überhaupt te mogen hebben. Optioneel. |
| `dutyRequired` | Hij krijgt alleen betaald als hij in dienst is. |
| `open` | De baan staat op het vacaturebord van het Ministerie, dus iedereen die eraan voldoet kan zich inschrijven op rang 0. |

::: tip De hoogste rang is altijd een baas
Elke baan en bende (behalve de standaard `unemployed` en `none`) heeft een baas, zodat er altijd iemand is die kan aannemen, ontslaan en promoveren. Is de hoogste rang niet als `isBoss` gemarkeerd, dan doet sb-core dat bij het opstarten en meldt het in de console. Je kunt lagere rangen nog steeds ook baas maken.
:::

## Eisen

Hier betaalt de school zich uit. Een baan (of een bende) kan elke combinatie hiervan vragen:

| Eis | Voorbeeld | Betekent |
| --- | --- | --- |
| `stage` | `"graduate"` | Leerlingen hoeven niet te solliciteren. |
| `newts` | `{ "defence": "E" }` | Minstens dit PUIST-cijfer in elk genoemd vak. |
| `owls` | `{ "potions": "A" }` | Hetzelfde, voor SLIJMBALlen. |
| `minYear` | `5` | Voor leerlingrollen: minstens dit schooljaar. |
| `house` | `["Slytherin"]` | Alleen deze afdelingen. |
| `level` | `20` | Minstens dit level, uit [sb-leveling](/modules/sb-leveling). Zonder die module telt iedereen als level 1. |

De cijfers lopen **O, E, A, P, D, T**, van best naar slechtst. O, E en A zijn voldoendes. "Minstens E" betekent O of E.

Voldoet een personage niet, dan weigert `setJob` en vertelt het je waarom, in woorden die je hem kunt laten zien:

```ts
const result = player.setJob('auror', 0);
// { ok: false, reason: 'You need at least E in your Defence Against the Dark Arts N.E.W.T.' }
if (!result.ok) player.notify(result.reason, 'error');
```

De controle zit in de kern, dus hij geldt wie er ook vraagt: het vacaturebord, een baas die iemand aanneemt, een teamcommando of jouw resource.

## Een baan instellen

```ts
player.setJob('healer', 1);   // a Result
player.setDuty(true);
player.data.job;
// { name: 'healer', label: "St Mungo's Hospital...", grade: 1, gradeLabel: 'Healer',
//   pay: 22185, onDuty: true, isBoss: false }
```

`player:jobChanged` en `player:dutyChanged` gaan af, zodat de rest van de server kan reageren:

```ts
sb.on('player:jobChanged', (player, job, previous) => {
  if (job.name === 'auror') player.items.add('auror_badge', 1);
  if (previous.name === 'auror') player.items.remove('auror_badge', 1);
});
```

Iedereen heeft altijd een baan. De standaard is `unemployed`, en daar kom je terecht als je ontslag neemt of ontslagen wordt. Welke baan de standaard is, verander je met `jobs.default` in `core.json`.

## De banen die erbij zitten

| Baan | Op het bord? | Nodig |
| --- | --- | --- |
| Schouwersbureau | Aangenomen door de baas | E voor de PUISTen Verweer, Bezweringen, Toverdranken en Gedaanteverwisselingen |
| Magische Wetshandhavingspatrouille | Ja | Afgestudeerd |
| Sint-Holisto | Aangenomen door de baas | E voor de PUISTen Toverdranken en Kruidenkunde |
| Ministerie van Toverkunst | Ja | Afgestudeerd |
| Goudgrijp Tovenaarsbank | Aangenomen door de baas | A voor de SLIJMBAL Voorspellend Rekenen |
| Apotheker | Ja | A voor de SLIJMBAL Toverdranken |
| Toverstokmaker | Ja | A voor de PUIST Bezweringen |
| De Drie Bezemstelen | Ja | Afgestudeerd |
| Personeel van Zweinstein | Aangenomen door de baas | Afgestudeerd |

## Bendes

Bendes werken precies zoals banen, maar dan zonder loon. Ze staan in `gangs.json`, ze hebben rangen en een baas, en ze kunnen eisen hebben. Spell-Box levert er geen mee, want wat een "bende" is hangt helemaal af van je server: een duelleerclub, een volbloedgenootschap, een smokkelbende vanuit de Verdonkeremaansteeg.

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

Een personage kan tegelijk één baan en één bende hebben.

## De lijsten uitlezen

```ts
sb.jobs.get('auror');   // the definition
sb.jobs.all();
sb.jobs.default;        // 'unemployed'
sb.gangs.all();
```

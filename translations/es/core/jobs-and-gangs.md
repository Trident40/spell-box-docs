---
source: 61d3f1204f
---

# Trabajos y bandas

Las listas de trabajos y bandas viven en el núcleo, así que todos los recursos ven las mismas. Lo que *haces* con un trabajo (sueldos, servicio, contrataciones) es cosa de [`sb-jobs`](/modules/sb-jobs).

## Un trabajo

Los trabajos están en `sb-core/config/jobs.json`. Esta es la Oficina de Aurores:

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

| Campo | Significa |
| --- | --- |
| `label` | El nombre que ven los jugadores. |
| `grades` | Los rangos, numerados desde `0`. Cada uno tiene un `label`, su `pay` por paga y, si quieres, `isBoss`. |
| `requires` | Lo que necesita un personaje para poder tener el trabajo. Opcional. |
| `dutyRequired` | Solo cobran mientras están de servicio. |
| `open` | Aparece en el tablón de empleo del Ministerio, así que cualquiera que cumpla los requisitos puede apuntarse con el rango 0. |

::: tip El rango más alto siempre es jefe
Todos los trabajos y bandas (menos los de por defecto, `unemployed` y `none`) tienen un jefe, para que siempre haya alguien que pueda contratar, despedir y ascender. Si el rango más alto no está marcado con `isBoss`, sb-core lo marca al arrancar y lo avisa en la consola. Aun así puedes hacer jefes a rangos más bajos también.
:::

## Requisitos

Aquí es donde el colegio da sus frutos. Un trabajo (o una banda) puede pedir cualquier combinación de esto:

| Requisito | Ejemplo | Significa |
| --- | --- | --- |
| `stage` | `"graduate"` | Los alumnos no hace falta que se presenten. |
| `newts` | `{ "defence": "E" }` | Como mínimo esta nota de ÉXTASIS en cada asignatura de la lista. |
| `owls` | `{ "potions": "A" }` | Lo mismo, para los TIMOS. |
| `minYear` | `5` | Para puestos de alumnos: como mínimo este curso. |
| `house` | `["Slytherin"]` | Solo estas casas. |
| `level` | `20` | Como mínimo este nivel, de [sb-leveling](/modules/sb-leveling). Sin él, todo el mundo cuenta como nivel 1. |

Las notas van **O, E, A, P, D, T**, de mejor a peor. O, E y A son aprobados. "Como mínimo E" significa O o E.

Cuando un personaje no cumple los requisitos, `setJob` se niega y te dice por qué con palabras que puedes enseñarle:

```ts
const result = player.setJob('auror', 0);
// { ok: false, reason: 'You need at least E in your Defence Against the Dark Arts N.E.W.T.' }
if (!result.ok) player.notify(result.reason, 'error');
```

La comprobación vive en el núcleo, así que se aplica pregunte quien pregunte: el tablón de empleo, un jefe que contrata, un comando de staff o tu recurso.

## Asignar un trabajo

```ts
player.setJob('healer', 1);   // a Result
player.setDuty(true);
player.data.job;
// { name: 'healer', label: "St Mungo's Hospital...", grade: 1, gradeLabel: 'Healer',
//   pay: 22185, onDuty: true, isBoss: false }
```

Se disparan `player:jobChanged` y `player:dutyChanged` para que el resto del servidor pueda reaccionar:

```ts
sb.on('player:jobChanged', (player, job, previous) => {
  if (job.name === 'auror') player.items.add('auror_badge', 1);
  if (previous.name === 'auror') player.items.remove('auror_badge', 1);
});
```

Todo el mundo tiene un trabajo en todo momento. El de por defecto es `unemployed`, y ahí acabas si lo dejas o te despiden. Puedes cambiar cuál es el trabajo por defecto con `jobs.default` en `core.json`.

## Los trabajos que vienen de serie

| Trabajo | ¿En el tablón? | Necesita |
| --- | --- | --- |
| Oficina de Aurores | Contrata el jefe | E en los ÉXTASIS de Defensa, Encantamientos, Pociones y Transformaciones |
| Patrulla de Seguridad Mágica | Sí | Graduado |
| San Mungo | Contrata el jefe | E en los ÉXTASIS de Pociones y Herbología |
| Ministerio de Magia | Sí | Graduado |
| Banco Mágico Gringotts | Contrata el jefe | A en el TIMO de Aritmancia |
| Boticario | Sí | A en el TIMO de Pociones |
| Fabricante de varitas | Sí | A en el ÉXTASIS de Encantamientos |
| Las Tres Escobas | Sí | Graduado |
| Personal de Hogwarts | Contrata el jefe | Graduado |

## Bandas

Las bandas funcionan exactamente igual que los trabajos, pero sin sueldo. Viven en `gangs.json`, tienen rangos y un jefe, y pueden tener requisitos. Spell-Box no trae ninguna, porque lo que es una "banda" depende por completo de tu servidor: un club de duelo, una sociedad de sangre pura, una red de contrabando del callejón Knockturn.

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

Un personaje puede tener un trabajo y una banda a la vez.

## Consultar las listas

```ts
sb.jobs.get('auror');   // the definition
sb.jobs.all();
sb.jobs.default;        // 'unemployed'
sb.gangs.all();
```

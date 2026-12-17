---
source: a7c2cd8c71
---

# sb-jobs

<div class="api-meta"><span class="tag server">Servidor</span></div>

Entrar de servicio y cobrar. Cada pocos minutos, todos los que tienen un trabajo pagado reciben su sueldo en su cámara de Gringotts. Los trabajos con `dutyRequired` solo pagan mientras estás de servicio.

Los trabajos en sí viven en el `jobs.json` de `sb-core`, así que todos los recursos ven la misma lista. [Trabajos y bandas](/core/jobs-and-gangs) explica cómo se definen. Este módulo es todo lo que *haces* con uno.

El conjunto de serie es mágico de verdad: la Oficina de Aurores, la Patrulla de Seguridad Mágica, San Mungo, el Ministerio, Gringotts, un boticario, un fabricante de varitas, Las Tres Escobas y el personal de Hogwarts.

## El tablón de empleo

Los trabajos marcados con `"open": true` en `jobs.json` van al tablón de empleo del Ministerio (`/jobs`). Cualquiera que cumpla los requisitos puede apuntarse con el rango más bajo usando `/applyjob`.

De serie son la Patrulla, el Ministerio, el boticario, el fabricante de varitas y Las Tres Escobas. La Oficina de Aurores, San Mungo y Gringotts contratan a través de sus jefes.

## Llevar un lugar de trabajo

Cada trabajo tiene un rango superior marcado con `isBoss`: Jefe de la Oficina de Aurores, el Posadero de Las Tres Escobas, etc. Si el `jobs.json` de un servidor se olvida de marcar uno, el rango más alto pasa a ser el jefe igualmente, así que cada lugar de trabajo siempre tiene a alguien que puede contratar, despedir y ascender.

Los jefes tienen `/boss`, un menú con su personal que está por la zona. Desde ahí pueden ascender o bajar a alguien a cualquier rango por debajo del suyo, despedirle o contratar a alguien nuevo.

Al otro jugador le aparece una oferta de trabajo para aceptarla o rechazarla, así que nadie acaba contratado por sorpresa. Y los requisitos del trabajo se siguen aplicando: ni siquiera el Jefe de la Oficina de Aurores puede contratar a alguien sin los ÉXTASIS.

## Sueldos

- Se pagan cada `paycheckMinutes` (15 por defecto).
- La cantidad es el `pay` del rango del personaje en `jobs.json`.
- Va a la cámara de Gringotts, con una línea en su extracto.
- Los trabajos con `dutyRequired` solo pagan mientras se está de servicio. `/duty` lo activa y desactiva.

Los alumnos no cobran sueldo. En su lugar reciben [dinero de bolsillo](/modules/sb-school#config) del colegio.

## Configuración

`config/jobs.json` (el de `sb-jobs`, no la lista de trabajos de `sb-core`) tiene un solo ajuste:

| Ajuste | Por defecto | Qué hace |
| --- | --- | --- |
| `paycheckMinutes` | `15` | Cada cuánto se pagan los sueldos. |

## Comandos

| Comando | Quién |
| --- | --- |
| `/job` | Tu trabajo y tu sueldo. |
| `/duty` | Graduados: entrar o salir de servicio. |
| `/jobs` | El tablón de empleo del Ministerio. |
| `/applyjob <job>` | Graduados: apuntarse a un trabajo del tablón. |
| `/quitjob` | Presentar tu dimisión. |
| `/boss` | Jefes: gestionar a tu personal. |
| `/hire <id>`, `/promote <id> <grade>`, `/fire <id>` | Jefes. |
| `/setjob <id> <job> <grade>` | `admin.jobs` |
| `/setgang <id> <gang> <grade>` | `admin.jobs` |

## Para desarrolladores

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

Cambiar de trabajo dispara el `player:jobChanged` del núcleo, y entrar o salir de servicio dispara `player:dutyChanged`. Más en la [página de la API de trabajos](/api/jobs).

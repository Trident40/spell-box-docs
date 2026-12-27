---
source: e0fb8cf167
---

# sb-jobs

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Entrar de servicio y cobrar. Cada pocos minutos, todos los que tienen un trabajo pagado reciben su sueldo en su cámara de Gringotts. Los trabajos con `dutyRequired` solo pagan mientras estás de servicio.

Los trabajos en sí viven en el `jobs.json` de `sb-core`, así que todos los recursos ven la misma lista. [Trabajos y bandas](/core/jobs-and-gangs) explica cómo se definen. Este módulo es todo lo que *haces* con uno.

El conjunto de serie es mágico de verdad: la Oficina de Aurores, la Patrulla de Seguridad Mágica, San Mungo, el Ministerio, Gringotts, un boticario, un fabricante de varitas, Las Tres Escobas y el personal de Hogwarts.

Ahora tiene páginas propias con el estilo de Spell-Box. Necesita [sb-ui](/modules/sb-ui) en marcha y arranca después.

## Tu puesto

`/job` abre Tu puesto. Puedes entrar o salir de servicio y consultar el sueldo, la cuenta atrás hasta la próxima paga y los rangos de tu trabajo. Durante el servicio, el HUD muestra tu estado y cuánto falta para cobrar.

`/duty` sigue disponible en el chat. Si no tienes puesto (trabajo predeterminado), recibes un aviso y no entras de servicio.

## El tablón de empleo

Los trabajos con `"open": true` en `jobs.json` aparecen en el tablón del Ministerio (`/jobs`) en pergaminos con el rango y el sueldo iniciales. Cada anuncio indica si cumples los requisitos y qué te falta (un TIMO, un ÉXTASIS, un nivel). Si cumples, puedes empezar en el rango más bajo desde el anuncio o con `/applyjob`.

De serie son la Patrulla, el Ministerio, el boticario, el fabricante de varitas y Las Tres Escobas. La Oficina de Aurores, San Mungo y Gringotts contratan a través de sus jefes.

## Llevar un lugar de trabajo

Dirigen cada trabajo los rangos con `isBoss` y siempre el superior (Jefe de la Oficina de Aurores, Posadero de Las Tres Escobas, etc.). Aunque el `jobs.json` del servidor no marque ninguno, el rango superior puede contratar, despedir y ascender. Al arrancar, la consola avisa una vez por cada trabajo sin marcar para que puedas corregirlo.

Si eres jefe, `/boss` abre la página de personal. Ves al equipo entero, quién está de servicio y cuándo se vio por última vez a los ausentes. Puedes ascender o degradar a tus subordinados, despedirlos (doble confirmación) o contratar a alguien en la ciudad.

Al otro jugador le aparece una oferta para aceptar o rechazar. Antes de enviarla se comprueban los requisitos y el jefe recibe el detalle de lo que falta. Ni el Jefe de la Oficina de Aurores puede contratar a alguien sin los ÉXTASIS. Solo puede haber una oferta pendiente por persona.

### Personal ausente

Los jefes también gestionan a los ausentes desde la página de personal o con `/promote` y `/fire` y su ID de ciudadano. El cambio espera en el **libro de personal** y se aplica cuando vuelven a jugar. Una lechuza les dice quién lo hizo. Ascender no interrumpe el servicio.

El libro de personal es la tabla `sb_jobs_roster`. Se crea al primer arranque sin configurar nada.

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
| `/job` | Abre tu puesto, sueldo y servicio. |
| `/duty` | Graduados con puesto, entrar o salir de servicio. |
| `/jobs` | Abre el tablón de empleo del Ministerio. |
| `/applyjob <job>` | Graduados: apuntarse a un trabajo del tablón. |
| `/quitjob` | Presentar tu dimisión. |
| `/boss` | Abre la página de personal para los jefes. |
| `/hire <id>` | Los jefes ofrecen trabajo a alguien en la ciudad. |
| `/promote <id or citizen id> <grade>`, `/fire <id or citizen id>` | Los jefes pueden usar el ID de ciudadano para los ausentes. |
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

// New in 0.2.35 (not on the SDK's type yet, see the API page)
jobs?.isBoss(player);                       // runs their workplace?
await jobs?.manage(boss, 'AB12CD34', { grade: 2 });   // in town or not
await jobs?.open(player, 'board');          // 'job', 'board' or 'staff'
jobs?.nextPayday();                         // ms until the next wages
```

Cambiar de trabajo dispara el `player:jobChanged` del núcleo, y entrar o salir de servicio dispara `player:dutyChanged`. Más en la [página de la API de trabajos](/api/jobs).

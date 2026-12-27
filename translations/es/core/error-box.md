---
source: 74ae856ccf
---

# La caja de errores

Cuando un script se rompe, nadie debería tener que adivinar. Spell-Box le muestra el error al jugador al momento, en una caja roja en la esquina superior izquierda, y le da una forma de copiarlo entero con un clic y enviártelo.

<img src="/img/error-boxes.jpg" alt="Cajas de error rojas en la esquina superior izquierda" loading="lazy">

Cada caja dice qué recurso se ha roto, dónde (un script de cliente, un script de servidor o una página de la interfaz), el error y una referencia corta como `C-7K2M9Q`. La consola de tu servidor imprime el mismo error con la misma referencia, así que un jugador puede pegarte "C-7K2M9Q" y tú puedes encontrarlo.

## Copiar un error

Las cajas nunca se quedan con el ratón, así que no pueden estorbar mientras juegas. Para hacer clic en una, el jugador pulsa **F10** (o escribe `/errors`) y se abre el registro de errores:

<img src="/img/error-log.jpg" alt="El registro de errores, con un error copiado y otro mostrando su stack" loading="lazy">

Al hacer clic en un error se copia en su portapapeles un informe como este:

````
```
Spell-Box error report (C-7K2M9Q)
Where:   sb-inventory, client script (satchel)
Error:   TypeError: Cannot read properties of undefined (reading 'slot')
Seen:    4 times, first 2026-12-17 00:58:12, last 2026-12-17 00:59:40
Player:  session 4, SB-7KQ2MX, character CIT10293
Version: Spell-Box 0.2.28, ArcaneMP 1.18.2
Stack:
  at useItem (sb-inventory/dist/client.js:212:18)
  at Object.use (sb-inventory/dist/client.js:240:5)
```
````

El bloque de código se pega bien en Discord. **Copiar todo** copia todos los errores del registro, **Detalles** muestra la pila de llamadas y **Esc** o F10 de nuevo cierra el registro.

Usa **↑** y **↓** para cambiar de error, **Inicio** y **Fin** para saltar al primero o al último, **Intro** para copiar el actual y **→** y **←** para mostrar u ocultar los detalles. Los jugadores pueden cambiar la tecla en Controles, bajo el nombre de tu servidor. El menú de pausa queda bloqueado mientras el registro está abierto, así que Esc solo cierra el registro.

## Qué se captura

Todo, en todos los recursos `sb-*`, sin que tengas que hacer nada:

| Dónde | Qué |
| --- | --- |
| Scripts de cliente | Todo lo que se registra con `console.error`, los handlers de `Events.on` que lanzan un error o se rechazan, los temporizadores que lanzan un error. |
| Páginas de la interfaz | Errores de script y promesas rechazadas sin gestionar en cualquier página hecha con `@spellbox/ui-kit`. |
| Scripts de servidor | Comandos, callbacks, listeners de `sb.on`, temporizadores de `sb.every`, todo lo que se registra con `sb.logger(...).error`, y los errores que nadie captura. |

Un error de servidor que pertenece a un jugador (se rompió su comando, falló su callback) le llega a ese jugador. Uno que no es de nadie, como un temporizador, les llega a los miembros del staff conectados.

Tus propios recursos se pueden sumar con una línea. Mira [capturar tus propios errores](#your-own-resources) más abajo.

## Que no haya demasiado ruido

- El mismo error otra vez es la misma caja, con un contador (`×20`), no veinte cajas.
- Las cajas se desvanecen pasados `fadeSeconds` (12 por defecto). Una línea fina en la parte de abajo muestra cuánto queda.
- Solo se muestran `maxOnScreen` cajas (3) a la vez, la más nueva arriba. Las más antiguas siguen en el registro.
- La consola imprime un error como mucho una vez por minuto, y luego dice cuántas veces más ha pasado.
- Un cliente solo puede enviar un número limitado de errores por segundo, y nunca el mismo más de dos veces por minuto.

## Lo que los jugadores no ven nunca

Los errores pueden llevar cosas que nadie de fuera de tu servidor debería leer, así que hay dos capas.

**Los errores de servidor se resumen para los jugadores.** Por defecto, un jugador que no es del staff ve "Algo salió mal en el servidor" con la referencia y el comando que se rompió, nunca el texto del error ni el stack. El staff, y tú, veis el error de verdad.

**Todo lo que ve un jugador se limpia.** Las rutas de carpetas del servidor se recortan hasta el recurso (`sb-core/dist/server.js:120`), y las contraseñas, tokens, cadenas de conexión (`mysql://user:pass@...`), hashes guardados y direcciones IP se borran. Eso vale también para el staff.

El error completo, sin limpiar, solo está en la consola de tu servidor.

## Ajustes

Bajo `errors` en `sb-core/config/core.json`:

```json
"errors": {
  "enabled": true,
  "show": "everyone",
  "serverDetail": "staff",
  "serverErrorsToStaff": true,
  "logClientErrors": true,
  "fadeSeconds": 12,
  "maxOnScreen": 3
}
```

| Ajuste | Por defecto | Qué hace |
| --- | --- | --- |
| `enabled` | `true` | Todo el sistema, activado o desactivado. |
| `show` | `"everyone"` | Quién ve las cajas y el registro: `everyone`, `staff` (jugadores con `admin.errors`) u `off`. Tu consola sigue recibiendo todos los errores. |
| `serverDetail` | `"staff"` | Quién ve el texto real de los errores de servidor. `everyone` se lo muestra también a los jugadores, ya limpio. |
| `serverErrorsToStaff` | `true` | Los errores de servidor que no son de un jugador concreto les llegan al staff conectado. |
| `logClientErrors` | `true` | Imprime en tu consola los errores de cliente y de página de los jugadores, con quién los tuvo. |
| `fadeSeconds` | `12` | Cuánto dura una caja, hasta 600. `0` la deja hasta que se abre el registro. |
| `maxOnScreen` | `3` | Cajas en pantalla a la vez, de 1 a 8. |

"Staff" significa el permiso `admin.errors`. Lo tienen los dueños y el rol `admin` de serie.

## Comandos

| Comando | Quién | Hace |
| --- | --- | --- |
| `/errors` | Cualquiera | Abre tu registro de errores. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | Crea un error de prueba inofensivo para que veas que todo funciona. Sin argumento hace los tres. |
| `sberrors` | Consola del servidor | Los últimos 15 errores con sus referencias. |
| `sberrors <ref>` | Consola del servidor | Un error completo, con stack y todo. |

## Tus propios recursos

**Scripts de cliente:** una línea justo al principio.

```ts
import { catchErrors } from '@spellbox/sdk';
catchErrors('honeydukes');
```

Ahora tus errores aparecen con la etiqueta `honeydukes`. No cambia nada de cómo se ejecuta tu código: los errores se siguen lanzando exactamente igual que antes. Devuelve una función para los errores que capturas tú y quieres mostrar de todas formas:

```ts
const report = catchErrors('honeydukes');
report({ message: 'The shop had no stock list', context: 'shop' });
```

**Páginas:** si tu página usa `@spellbox/ui-kit` y la abres con [`createManagedView`](/api/views-and-focus), sus errores ya se capturan.

**Scripts de servidor:** los errores de tus comandos, callbacks y listeners de `sb.on` se reportan solos, igual que todo lo que registres con `sb.logger('honeydukes').error('restock failed', err)`. Para todo lo demás:

```ts
sb.errors.report(err, { source: player.source, context: 'restock' });
```

Con `source`, lo ve ese jugador. Sin él, lo ve el staff. Devuelve la referencia.

¿No usas la API de Spell-Box en ese archivo? `reportServerError('honeydukes', err)` del SDK hace lo mismo, y no hace nada si `sb-core` no está en marcha.

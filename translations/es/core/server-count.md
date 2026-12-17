---
source: b258fa1f72
---

# El contador de servidores

La insignia de la página de inicio y del README cuenta los servidores que usan Spell-Box. Aquí tienes exactamente cómo se calcula ese número, y cómo quedarte fuera.

## Qué se envía

Más o menos dos veces al día, `sb-core` envía un mensaje pequeño al contador:

```json
{ "id": "3f9c0a7e5b1d48c2a6e0f4b9d2c7183a", "v": "0.2.28", "p": "11-50" }
```

| Campo | Qué es |
| --- | --- |
| `id` | Un id aleatorio que se crea la primera vez que arranca `sb-core` y se guarda en `resources/sb-core/data/install-id`. No se basa en nada de tu servidor, así que no se puede rastrear hasta él. |
| `v` | Tu versión de Spell-Box. |
| `p` | Más o menos cuántos jugadores hay conectados ahora mismo: `0`, `1-10`, `11-50`, `51-100`, `101-250` o `250+`. Nunca el número exacto, nunca quiénes. |

Eso es todo. Ni nombre del servidor, ni dirección, ni nombres de jugadores, ni configuración, nada de la base de datos. El contador tampoco guarda direcciones IP. Cada id simplemente se olvida cuando lleva un día más o menos sin dar señales, así que el número significa "servidores vistos en el último día".

El primer mensaje sale un par de minutos después de arrancar, y luego cada 12 horas o así. Si no se puede llegar al contador, no pasa nada y no se registra nada por encima del nivel debug. Tu servidor nunca se queda esperándolo.

## Desactivarlo

Una línea en `resources/sb-core/config/core.json`:

```json
"counter": { "enabled": false }
```

Reinicia `sb-core` y deja de enviar. Mientras está activado, la consola lo dice una vez al arrancar, así que nunca te pillará por sorpresa.

Puedes borrar `data/install-id` cuando quieras. La próxima vez se crea un id aleatorio nuevo.

## Ver los números

Cualquiera puede mirar la [página del contador en directo](https://spellbox-stats.spellbox.workers.dev/), con las versiones y los tamaños de los servidores. Para código:

- [`/count.json`](https://spellbox-stats.spellbox.workers.dev/count.json) da el total, y cuántos servidores hay en cada versión y en cada rango de jugadores.
- [`/badge`](https://spellbox-stats.spellbox.workers.dev/badge) es la insignia, en el formato que lee [shields.io](https://shields.io/badges/endpoint-badge).

El reparto por versiones ayuda a decidir cuánto tiempo seguir dando soporte a las versiones antiguas.

---
source: a422737257
---

# sb-core

<div class="api-meta"><span class="tag">Obligatorio</span><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

El corazón de Spell-Box. Guarda las cuentas, los personajes, el dinero, los objetos, las listas de trabajos y bandas, los permisos y la base de datos, y reparte la API sobre la que están hechos todos los demás recursos `sb-*` (y los tuyos).

Por sí solo solo dibuja una cosa, la [caja de errores](/core/error-box), y añade poca jugabilidad. Es a propósito: las pantallas, el colegio, los sueldos y las herramientas de staff viven cada uno en su propio recurso, para que puedas cambiar cualquiera de ellos.

Cada pieza tiene su propia página en [Cómo funciona el núcleo](/core/overview). Esta página es la referencia rápida.

## Qué hace

- Le da a cada jugador una [cuenta de Spell-Box](/core/accounts) y un número de sesión, y comprueba su inicio de sesión.
- Carga, guarda y crea [personajes](/core/characters), y hace cumplir sus reglas.
- Mueve el [dinero](/core/money) y registra cada moneda.
- Es el dueño de la [lista de objetos](/core/items) y de las ranuras de cada personaje.
- Es el dueño de las listas de [trabajos y bandas](/core/jobs-and-gangs) y comprueba los requisitos.
- Comprueba los [permisos](/core/permissions).
- Lleva el [bus de eventos, los callbacks y los comandos](/core/events-and-callbacks).
- Decide [quién tiene el ratón y el teclado](/core/focus-manager).
- Muestra los errores de script de todos los recursos en una [caja roja con un informe que se puede copiar](/core/error-box).
- Se conecta a [la base de datos](/core/database) y ejecuta las migraciones.

## Configuración

Cuatro archivos en `sb-core/config/`. Todos los detalles en la [referencia de configuración](/reference/config#sb-core).

| Archivo | Qué contiene |
| --- | --- |
| `core.json` | La base de datos, la pantalla de inicio de sesión, los idiomas, la caja de errores, el contador de servidores, los límites de personajes, el dinero y la etapa iniciales, las cuentas de dinero, el trabajo por defecto, los roles y los dueños. |
| `items.json` | Todos los objetos: nombre, peso, si se apilan o se pueden usar. |
| `jobs.json` | Los trabajos, sus rangos y sueldos, y lo que necesitas para conseguirlos. |
| `gangs.json` | La misma idea que los trabajos, para las bandas. |

`sb-core` nunca los sobrescribe una vez que existen. Si rompes uno, te dice exactamente qué campo está mal al arrancar el servidor.

## Comandos

| Comando | Quién | Hace |
| --- | --- | --- |
| `/help` | Cualquiera | Todos los comandos que puedes usar, de todos los recursos. |
| `/id` | Cualquiera | Tu número de sesión y tu id de Spell-Box. |
| `/me` | Cualquiera con un personaje | Tu personaje de un vistazo. |
| `/language [code]` | Cualquiera | Elige el [idioma](/core/languages) en el que te habla Spell-Box. Funciona también en la pantalla de inicio de sesión. |
| `/sbaccount info\|unlock\|reset\|unlink <who>` | `admin.accounts` | [Herramientas de cuentas](/core/accounts#staff-tools). |
| `/errors` | Cualquiera | Abre el [registro de errores](/core/error-box). **F10** hace lo mismo. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | Un error de prueba inofensivo, para ver la [caja de errores](/core/error-box) en acción. |

### Consola del servidor

| Comando | Hace |
| --- | --- |
| `spellbox save` | Guarda de inmediato los personajes activos con cambios pendientes e indica cuántos y cuánto ha tardado. |
| `spellbox stats` | Jugadores activos, colas de guardado y registro monetario, contadores de límites de frecuencia y uso de memoria. |
| `spellbox players` | Lista quién está en juego, con los números de sesión. |
| `sbaccount info\|unlock\|reset\|unlink <who>` | Las mismas herramientas de cuentas que en el juego. |
| `sbcheck [session]` | Pregunta a los juegos de los jugadores [qué tiene su ratón y su teclado](/core/focus-manager#when-a-cursor-does-get-stuck-sbcheck). |
| `sberrors [ref]` | Los últimos [errores](/core/error-box), o uno completo. |

## Qué aparece en la consola

Además de los errores, sb-core registra brevemente la actividad del servidor.

- Qué personaje carga cada jugador, cuándo se va y cuánto ha jugado.
- Un aviso si tarda el guardado de cada minuto y por [cada consulta lenta](/core/database#slow-queries).
- Cuántos personajes guarda al apagar.
- La causa concreta si [no conecta con MySQL](/guide/troubleshooting#sb-core-says-it-can-t-log-in-to-mysql) o falla una migración.

Si un callback recibe datos no válidos, los rechaza con un breve aviso en la consola sin mostrar un recuadro rojo de error.

## Qué exporta

Dos cosas, que son las que te traen las funciones de ayuda del SDK:

| Export | Dónde | Cómo conseguirlo |
| --- | --- | --- |
| `core` | Servidor | [`waitForSpellBox()` / `getSpellBox()`](/api/server) |
| `client` | Cliente | [`getSpellBoxClient()`](/api/client) |

## Eventos que dispara

`account:connected`, `account:disconnected`, `character:created`, `player:loaded`, `player:unloaded`, `player:moneyChanged`, `player:jobChanged`, `player:gangChanged`, `player:dutyChanged`, `player:stageChanged`, `player:itemUsed`, `player:appearanceChanged` y `player:languageChanged`. Los argumentos de cada uno están en la [referencia de eventos](/reference/events).

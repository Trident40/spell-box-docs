---
source: 8c5af1fc6c
---

# sb-3rdeye

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Mantén **Alt izquierdo** y se abre un pequeño ojo en el centro de tu pantalla. Mira algo y, si puedes hacer algo con ello, el ojo se despierta (iris dorado, un anillo de runas girando despacio) y las opciones aparecen a su lado. **Haz clic** para abrir el menú, y luego haz clic en una, o pulsa su número.

Funciona con otros jugadores, NPC, bestias, objetos, los objetos colocados del propio mapa (bancos, cofres, puertas) y simples puntos del mundo. Las opciones las añaden otros recursos. sb-3rdeye se encarga del ojo, del rayo, del menú, de las comprobaciones de distancia y de la seguridad.

<figure>
  <img src="/img/eye-on-player.jpg" alt="El tercer ojo sobre otro jugador, con sus opciones al lado" loading="lazy">
  <figcaption>Manteniendo Alt sobre otro alumno. El ojo se vuelve dorado cuando hay algo que hacer.</figcaption>
</figure>

## Lo que puedes hacer con otros jugadores

De serie ya hace bastante, así que un servidor tiene algo desde el primer día. Mira a alguien que esté a un par de metros:

| Opción | Quién la ve | Qué pasa |
| --- | --- | --- |
| **Presentarte** | Todo el mundo | Se le dice tu nombre. Buenos modales, y así es como corren los nombres en el rol. |
| **Enseñar tus papeles** | Todo el mundo | Le aparece una tarjeta en pantalla: tu nombre, de dónde eres, tu casa y curso (alumnos) o tu trabajo (graduados), y tu nivel cuando sb-leveling está en marcha. |
| **Dar monedas** | Cualquiera con monedas en el monedero | Escribe una cantidad (`2g 5s`) y pasa de monedero a monedero. Como mucho 100 galeones cada vez por defecto, y si se va mientras las cuentas, se quedan contigo. |
| **Entregar algo** | Cualquiera con algo en el morral | Elige un objeto y di cuántos. Pasa por la función de dar del propio morral, así que el peso cuenta y no se puede duplicar nada. Necesita sb-inventory. |
| **Ofrecerle un trabajo** | Jefes | Le llega la oferta de trabajo y puede decir que sí o que no. Necesita sb-jobs. |
| **Gestionar empleado** | Jefes, mirando a su propio personal | Ascender, bajar de rango o despedir. Necesita sb-jobs. |
| **Dar / quitar puntos a la casa** | Prefectos (hasta 5) y staff con `school.points` (hasta 50) | Elige cuántos, di por qué, y listo. Queda en el registro de la Copa de las Casas. Necesita sb-school. |
| **¿Quién es? (staff)** | Staff con `admin.lookup` | Número de sesión, id de Spell-Box, citizen id, curso o trabajo, monedero. Funciona desde más lejos. |

Cada pareja tiene una breve espera entre presentaciones o muestras de documentos para no saturar la pantalla. La opción queda en gris con «Espera un momento» debajo. Puedes desactivar cada opción por separado en la configuración o todas a la vez si prefieres usar las tuyas.

<figure>
  <img src="/img/eye-menu.jpg" alt="El menú del tercer ojo abierto, con opciones numeradas" loading="lazy">
  <figcaption>Haz clic y se abre el menú. Elige con el ratón o del 1 al 9.</figcaption>
</figure>

## Controles

| Acción | Por defecto |
| --- | --- |
| Abrir el ojo | Mantén **Alt izquierdo**. Los jugadores pueden cambiarlo en los Controles del juego, bajo el nombre de tu servidor. |
| Abrir el menú | **Clic izquierdo** |
| Elegir | Haz clic, pulsa del **1 al 9** o usa **↑/↓** (también W/S, Tab y Mayús+Tab) y luego **Intro**. **Inicio** y **Fin** saltan a la primera o última opción. Las flechas recorren la lista en bucle y omiten las opciones en gris. |
| Cerrar | Suelta Alt, **Esc**, **clic derecho**, o haz clic en cualquier otro sitio |

Si miras algo con opciones pero demasiado lejos, el ojo se entreabre y muestra **Acércate** y la distancia aproximada en metros. Debajo indica qué estás mirando. Si te alejas de alguien con el menú abierto, las opciones fuera de alcance quedan en gris hasta que vuelves.

Algunas opciones siguen en gris con el motivo debajo («Espera un momento», «No te llega»). No podrás elegirlas hasta que desaparezca el motivo.

Mientras el ojo está abierto solo se bloquea lanzar hechizos, para que el clic no lance también un hechizo. Puedes seguir andando y mirando a tu alrededor. El ojo no se abre mientras el morral, un menú o el chat tienen el teclado, ni antes de que haya un personaje en juego.

## Configuración

`config/3rdeye.json`. Todos los campos están en la [referencia de configuración](/reference/config#_3rdeye-json).

| Ajuste | Por defecto | Qué hace |
| --- | --- | --- |
| `key` | `"lalt"` | La tecla del ojo por defecto. |
| `mode` | `"hold"` | `"hold"` (mantener) o `"toggle"` (alternar). |
| `selectKey` | `"mouse1"` | Abre el menú. |
| `rayLength` | `1500` | Hasta dónde ve el ojo, en cm. |
| `defaultDistance` | `300` | Lo cerca que tienes que estar para una opción que no lo indica, en cm. |
| `traceIntervalMs` | `50` | Intervalo en ms entre comprobaciones del ojo con la cámara en movimiento. |
| `idleTraceMs` | `250` | Intervalo en ms entre comprobaciones con la cámara quieta. |
| `freezeMovement` | `false` | Impide que el jugador ande mientras el ojo está abierto. |
| `interactions` | | Las opciones de jugador incluidas: cada una activada o no, alcance, límite de monedas, límites de puntos, tiempo de espera. |

## Comandos

| Comando | Quién | Hace |
| --- | --- | --- |
| `/3rdeye list` | `admin.3rdeye` | Todo lo registrado: id, tipo, recurso, opciones. |
| `/3rdeye debug` | `admin.3rdeye` | Registra en la consola del servidor lo que la gente mira y elige. También muestra las claves de los objetos del propio mapa. |

Los dos funcionan también en la consola del servidor como `3rdeye list` y `3rdeye debug`.

## Si el ojo no aparece

- La consola del servidor debería decir `[sb-3rdeye] ready`.
- Comprueba que nada más en el PC del jugador use Alt izquierdo. O pon `key` en otra cosa (`"g"`, `"mouse4"`), o `mode` en `"toggle"`.
- El ojo no se abre mientras el chat, el morral o cualquier menú de Spell-Box tienen el teclado.
- El ojo solo consulta al servidor los tipos de objetivos con opciones registradas (jugadores, PNJ, objetos del nivel, zonas...). Es normal que no envíe nada al mirar el suelo sin opciones registradas.
- ¿Nada sobre alguien? Activa `/3rdeye debug`, míralo y vigila la consola. `0 option(s)` significa que no coincidió nada: demasiado lejos, o todos los `canInteract` dijeron que no.

## Para desarrolladores

Con la [API del tercer ojo](/api/thirdeye) añades opciones a jugadores, PNJ, bestias, elementos decorativos, objetos del mapa y zonas. Cada opción puede ejecutarse en el servidor, lanzar un evento o pedir al cliente que abra tu pantalla. Pasa `{ resource: 'your-resource' }` para eliminar las opciones automáticamente al detener el recurso. También puedes [mostrarlas en gris con el motivo](/api/thirdeye#greyed-out-options) en vez de ocultarlas.

Evento: `3rdeye:selected`.

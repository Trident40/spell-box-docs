---
source: dbdda2ab43
---

# sb-auror

Ley y orden para tu ciudad. Los aurores y la Patrulla de Seguridad Mágica pueden atar a la gente con Incarcerous, llevarla del brazo, registrarla, quitarle la varita y luego decidir qué pasa en la **Oficina de Aurores**: una amonestación, una multa, una celda o una temporada en Azkaban. Todo queda en unos antecedentes penales que se guardan en la base de datos, y los carteles de "se busca" aparecen solos en tus tablones de sb-billboards.

Necesita [sb-core](/modules/sb-core). Mejora mucho con [sb-3rdeye](/modules/sb-3rdeye) (todo lo que se hace en persona vive ahí), [sb-inventory](/modules/sb-inventory) (registrar e incautar), [sb-gringotts](/modules/sb-gringotts) (multas que tiran de la cámara) y [sb-billboards](/modules/sb-billboards) (carteles de "se busca").

## Quién puede hacer qué

Por defecto hay dos trabajos de `jobs.json` que son fuerzas del orden. Cada poder se desbloquea en un rango, y puedes cambiar cualquiera de ellos en `config/auror.json`:

| Poder | Oficina de Aurores | Patrulla de Seguridad Mágica |
| --- | --- | --- |
| Inmovilizar, llevar del brazo, registrar, celdas, multas, antecedentes | Auror en prácticas (0) | Mago patrullero (0) |
| Quitar una varita | Auror en prácticas (0) | Mago patrullero veterano (1) |
| Enviar a Azkaban | Auror (1) | nunca |
| Emitir órdenes de arresto | Auror veterano (2) | Capitán de patrulla (2) |
| Indultar un expediente | Jefe de la Oficina de Aurores (3) | nunca |

Los agentes deben estar de servicio (`/duty`) salvo que desactives `dutyRequired`. El rango superior de cada cuerpo lo dirige y puede contratar, despedir y ascender desde la [página de jefatura](/modules/sb-jobs#running-a-workplace) (`/boss`) o desde **Personal** en la Oficina de Aurores.

## En la calle

Usa el tercer ojo sobre alguien que tengas a tu alcance:

- **Incarcerous (inmovilizar)**: un hechizo corto y luego cuerdas. No puede andar, lanzar hechizos ni tocar su morral. Si se desconecta atado, vuelve atado donde estaba.
- **Relashio (soltar)**: fuera cuerdas.
- **Llevarle del brazo**: camina detrás de ti hasta que le sueltes.
- **Registrarle**: ves su monedero y su morral. El contrabando (por defecto, un Objeto maldito) se puede incautar como prueba. Los agentes veteranos pueden incautar cualquier cosa.
- **Confiscar su varita / Devolverle la varita**: sin varita no hay hechizos.
- **Abrir un expediente / Ver sus antecedentes**: te lleva directo a la Oficina con esa persona ya elegida.

Quien está atado puede pulsar **Espacio** para forcejear. Tarda unos segundos y sale bien una vez de cada cinco, con un respiro entre intentos. Nadie puede forcejear mientras le llevan del brazo. Los agentes de servicio cercanos (a menos de 50 m) se enteran cuando alguien se suelta. ¿No te convence? Pon `restrain.struggle` a `false`.

También hay comandos, para cuando el ojo no viene a mano: `/incarcerous <id>`, `/relashio <id>`, `/escort <id>`, `/search <id>` y `/backup`, que manda un patronus a todos los agentes de servicio y les pone un marcador en el mapa.

## La Oficina de Aurores

**F5** (o `/auror`) abre la oficina a los agentes. Puedes cambiar la tecla en los controles del juego. **1** a **5** cambian de página, **/** lleva a la búsqueda, **Intro** confirma un diálogo y **Esc** lo cierra.

- **Expediente**. Elige a un sospechoso en la ciudad o indica su ID de ciudadano o referencia de caso si está fuera. Marca cargos, añade notas y elige amonestación, multa, calabozo o Azkaban. La multa y ambos tiempos de reclusión se suman al marcar. Solo se guarda tras revisar la **hoja de sentencia**. Incluso si está fuera, se cobra primero del monedero y después de la cámara, combinándolos si hace falta. La deuda queda anotada. Puedes amonestar o multar a un ausente. En vez de encerrarlo, la oficina ofrece **Emitir una orden de búsqueda**.
- **Buscados**: las órdenes abiertas, como carteles de pergamino. Emite una nueva con un motivo y una recompensa opcional, o retira una. Abrir un expediente contra alguien da por cumplidas sus órdenes.
- **Antecedentes**. Busca por nombre, ID de ciudadano o referencia de caso u orden, incluso a los ausentes. Cada ficha muestra todos los casos y órdenes con totales de multas, deuda y condenas a Azkaban. La jefatura puede indultar. El caso queda marcado y quien siga preso sale en libertad.
- **Detenidos**: todos los que están en una celda o en Azkaban, cuánto les queda y un botón para soltarlos antes de tiempo.
- **Personal** (solo jefatura). Consulta los miembros presentes, su rango y servicio. Cambia de rango o despide a subordinados, u ofrece el rango inicial a alguien presente. Responderá en su pantalla y deberá cumplir los requisitos habituales. Hace falta tener [sb-jobs](/modules/sb-jobs) activo.

## Celdas y Azkaban

La condena solo avanza en la ciudad. Desconectarse no sirve. Si alguien se aleja demasiado, vuelve a la fuerza y recibe un aviso. Al terminar sale en el punto de liberación. Si le conceden la libertad anticipada mientras está fuera (indulto, **Detenidos**, `/release`), aparecerá allí con su varita al volver.

El staff configura los sitios en el juego. Ponte donde lo quieras y escribe:

```
/aurorplace azkaban                 where Azkaban prisoners are kept
/aurorplace release                 where people are let out
/aurorplace cell <name> [label]     a holding cell (add as many as you like)
/aurorplace remove <name>
/aurorplace list
```

Mientras no existan Azkaban y un punto de salida, la Oficina no manda a nadie allí y lo avisa. Una celda manda al preso a la que esté más vacía.

El staff con `admin.auror` tiene además `/release <id>` (fuera de custodia, sin cuerdas y con la varita de vuelta) y `/clearrecord <id or citizen id>` (indulta todos los expedientes de sus antecedentes y cierra sus órdenes).

## Carteles de "se busca"

Si sb-billboards está en marcha, cada tablón cuyo nombre contenga `wanted` muestra las órdenes abiertas como carteles, y un aviso de "nadie está en busca y captura" cuando no hay ninguna. Cambia la palabra con `billboards.match`.

## Config

`config/auror.json` se escribe la primera vez que arranca el servidor. Abajo están las partes que más probablemente vas a tocar, y todos los campos están en la [referencia de config](/reference/config#auror-json).

| Ajuste | Por defecto | Qué hace |
| --- | --- | --- |
| `key` | `"f5"` | Abre la Oficina. F9 y F12 no se pueden usar. |
| `dutyRequired` | `true` | Solo funciona estando de servicio. |
| `forces` | auror, mlep | Qué trabajos son fuerzas del orden y en qué rango se desbloquea cada poder. |
| `reach` | `250` | A qué distancia tienes que estar para lo que se hace en persona, en cm. |
| `restrain.castMs` | `1500` | Cuánto tarda Incarcerous. |
| `restrain.struggle` / `breakChance` / `struggleCooldown` | `true` / `0.2` / `30` | Soltarse forcejeando. |
| `restrain.keepOnLogout` | `true` | Desconectarse no te desata. |
| `search.contraband` | `["dark_artefact"]` | Objetos que cualquier agente puede incautar. |
| `search.seizeAnythingFrom` | `2` | Rango que puede incautar cualquier cosa. `-1` para nadie. |
| `cells.maxMinutes` / `defaultMinutes` | `15` / `5` | Límites de las celdas. |
| `azkaban.maxMinutes` | `60` | La condena más larga en Azkaban. |
| `fines.max` | `"1000g"` | La multa más alta en un expediente. |
| `fines.mode` | `"vanish"` | `"vanish"` saca las multas del juego, `"treasury"` las guarda en un tesoro del Ministerio que la Oficina puede ver. |
| `fines.fromVault` | `true` | Saca el resto de Gringotts cuando el monedero se queda seco. |
| `charges` | 12 cargos | Cada cargo con su multa y sus minutos de Azkaban. Añade los tuyos. |
| `warrants.maxReward` | `"500g"` | La recompensa más alta en una orden. |
| `billboards.enabled` / `match` | `true` / `"wanted"` | Carteles en los tablones de sb-billboards. |
| `backup.seconds` | `180` | Cuánto se queda en el mapa un marcador de refuerzos. |

## Para desarrolladores

Otros recursos llegan a todo esto a través de [`getAuror()`](/api/auror): comprobar si alguien está atado, abrir un expediente, emitir una orden, leer unos antecedentes. Los [eventos](/reference/events#auror) te avisan cuando alguien es inmovilizado, acusado, encerrado o soltado.

La oficina usa callbacks del servidor. La versión 0.2.35 añade `sb-auror:search`, `sb-auror:promote`, `sb-auror:dismiss` y `sb-auror:recruit` y devuelve `online` y `totals` en la ficha. Dos migraciones se ejecutan solas. `006_lookups` indexa las búsquedas y la lista de personas buscadas, y `007_pending` recuerda las liberaciones en ausencia.

Cada acción de un agente también queda en el registro de actividad de [sb-admin](/modules/sb-admin), a través de [`getAdmin().log()`](/api/admin#log).

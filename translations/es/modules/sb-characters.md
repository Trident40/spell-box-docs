---
source: 5fa2de6493
---

# sb-characters

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Selección y creación de personajes. Al entrar o escribir `/logout`, ves tarjetas a pantalla completa con el último personaje preseleccionado. Elige con flechas, números, Inicio/Fin o ratón. Para borrar pulsa ✕ o `Delete` y repite antes de cuatro segundos. La creación tiene cuatro pasos. Tras la identidad, el aspecto y la Selección, llega la carta de Hogwarts o del Ministerio si tu servidor permite a estudiantes mayores saltarse el colegio.

<figure>
  <img src="/img/character-select.jpg" alt="Selección de personaje" loading="lazy">
  <figcaption>Selección de personaje.</figcaption>
</figure>

## El espejo

En **Tu aspecto**, el centro se convierte en un espejo de cuerpo entero. La cámara muestra cada cambio en tu personaje al instante. Arrastra o mantén `Q` / `E` para girarlo, usa la rueda para acercarte al rostro o pulsa *Sorpréndeme*. Con *Deshacer* (o `Ctrl+Z`, hasta 40 pasos) reviertes los cambios. *Empezar de nuevo* restaura el aspecto inicial.

<figure>
  <img src="/img/looking-glass.jpg" alt="El espejo, eligiendo un peinado" loading="lazy">
  <figcaption>Eligiendo el pelo ante el espejo.</figcaption>
</figure>

Lo que puedes cambiar sale del propio creador del juego, así que las opciones nuevas aparecen solas cuando ArcaneMP las añade:

- **Complexión**: el cuerpo y el punto de partida
- **Cara**, **Tez**, **Ojos**, **Cejas**, **Marcas**
- **Pelo**: estilo y color, de los preajustes del juego o del color que quieras
- **Vello facial** y **Gafas**
- **Voz**: voz uno o dos y el tono, con una frase de muestra
- **Últimos detalles**: todo lo demás que ofrezca el juego

El aspecto final se envía con el personaje nuevo y lo guarda `sb-core`. Mira [aspecto](/core/characters#looks) para ver cómo se guarda y cómo cambiarlo más tarde.

## La Selección y la carta

<figure>
  <img src="/img/sorting.jpg" alt="El paso de la Selección" loading="lazy">
  <figcaption>La Selección.</figcaption>
</figure>

Según `sorting` en [`school.json`](/reference/config#school-json), **La Selección** muestra la decisión del Sombrero Seleccionador, sus preguntas, cuatro casas para elegir o un aviso de que un profesor te asignará casa en persona. Después llega la carta. *Aceptar y empezar* lleva directamente a elegir dónde despertar sin volver a pulsar la tarjeta.

Con `"sorting": "quiz"`, el Sombrero hace las preguntas de una en una. Haz clic en una respuesta o pulsa la tecla con su número. Con *Atrás* vuelves a la pregunta anterior. Tras la última respuesta, el Sombrero se lo piensa un momento y anuncia tu casa. Si quieres intentarlo otra vez antes de recibir la carta, elige *Volver a ponerte el Sombrero*.

<figure>
  <img src="/img/sorting-quiz.jpg" alt="Una de las preguntas del Sombrero Seleccionador" loading="lazy">
  <figcaption>El Sombrero tiene unas preguntas.</figcaption>
</figure>

<figure>
  <img src="/img/sorting-verdict.jpg" alt="El Sombrero Seleccionador anuncia una casa" loading="lazy">
  <figcaption>Que sea…</figcaption>
</figure>

En [`sorting.json`](/modules/sb-school#the-sorting-hat-s-questions) defines las preguntas y qué casa favorece cada respuesta.

<figure>
  <img src="/img/letter.jpg" alt="La carta de Hogwarts" loading="lazy">
  <figcaption>Nos complace informarle...</figcaption>
</figure>

## El escenario

Mientras alguien elige o crea un personaje, se le lleva a un sitio bonito: por defecto, la primera Llama Flu del valle de Hogwarts que conoce el juego (el castillo de Falbarton, y si no algunas otras), a la hora dorada. Cuando elige un personaje, va a donde haya decidido [despertar](#waking-up).

¿Quieres tu propio sitio? Ve allí con cualquier personaje y escribe `/creatorspot` (necesita el permiso `admin.creator`, que tienen los admins). Guarda el sitio exacto y hacia dónde miras en `config/creator.json`.

## Despertar

Después de elegir un personaje, los jugadores eligen dónde despiertan.

<figure>
  <img src="/img/wake-up.jpg" alt="Eligiendo dónde despertar" loading="lazy">
  <figcaption>¿Dónde quieres despertar?</figcaption>
</figure>

- **Donde lo dejaste.** Spell-Box recuerda dónde estaba cada personaje en el mundo abierto. Apunta su posición cada pocos segundos y la guarda cada minuto y cuando se va. Las mazmorras y otros mapas no se recuerdan, así que quien sale del juego dentro de uno despierta donde estuvo por última vez fuera.
- **Tu sala común**, para los alumnos que ya han pasado por la Selección.
- **Cualquier sitio que prepares**: una Llama Flu por su nombre, o un sitio exacto. De serie son Hogsmeade para todo el mundo y el Gran Comedor para los alumnos.

Cada personaje tiene preseleccionado su último lugar de despertar. Los números eligen al instante y Retroceso o Esc vuelve a los personajes. Si solo hay una opción se omite la pantalla. Los presos de [sb-auror](/modules/sb-auror) en el calabozo o Azkaban vuelven directamente a su celda. Solo aparecen las llamas Flu que el juego localiza en su mapa.

Los jugadores aparecen en el suelo justo debajo del punto elegido. El juego los mantiene ahí hasta que se carga la sala. Así funcionan también los puntos en lo alto del castillo, como un dormitorio, una torre o una sala común. Quien se haya desconectado en una escoba cae al suelo sin sufrir daño.

Desde el chat, `/play <slot>` le despierta donde lo dejó, y `/play <slot> <where>` elige otro sitio por su id: `last`, `common_room` o uno de los tuyos que no sea una Llama Flu.

### Preparar sitios

Ve al sitio y escribe `/spawnspot add <id> <name>`, por ejemplo `/spawnspot add leaky_cauldron The Leaky Cauldron`. Guarda el sitio y hacia dónde miras en `config/spawns.json`. `/spawnspot list` los muestra y `/spawnspot remove <id>` quita uno. Necesita el permiso `admin.spawns`, que tienen los admins.

Un sitio se puede reservar para alumnos o graduados, para ciertos trabajos (un sitio en la Oficina de Aurores para `auror`), o para cuentas con un permiso. Todo está en [`spawns.json`](/reference/config#spawns-json).

Las últimas posiciones se guardan en su propia tabla, `sb_character_spawns`, una fila por personaje.

## Ajustar la cámara

El espejo está en el centro de la pantalla y la cámara encuadra ahí al personaje. Si hay una pared detrás de la cámara, se acerca y abre el objetivo ella sola.

Si tu personaje se ve mal, abre el creador en el juego y pulsa `F7`. Mueve los deslizadores hasta que quede bien en el espejo, tanto en *Cuerpo entero* como en *Primer plano*, luego pulsa *Copiar para creator.json* y pega el resultado en `config/creator.json`. Se lee cuando arranca el recurso.

| Campo | Significa |
| --- | --- |
| `dist` | A qué distancia delante del personaje está la cámara, en cm. |
| `height` | A qué altura está la cámara, en cm por encima del origen del jugador. |
| `pitch` | Inclinación, en grados. Negativo mira hacia abajo. |
| `fov` | Campo de visión horizontal, en grados. Cuanto más bajo, más zoom. |
| `shift` | Mueve al personaje a la izquierda (negativo) o a la derecha en pantalla, en cm. |

El archivo completo está en la [referencia de configuración](/reference/config#creator-json).

## Comandos

Todos menos `/logout` y `/spawnspot` funcionan antes de elegir personaje.

| Comando | Hace |
| --- | --- |
| `/characters` | Lista tus personajes (y abre la pantalla). |
| `/newchar <first> <last> [male\|female] [mature] [house]` | Crea un personaje desde el chat. |
| `/play <slot> [where]` | Juega con un personaje, si quieres despertando en otro sitio (`last`, `common_room` o el id de un sitio). |
| `/deletechar <slot> confirm` | Borra uno, para siempre. |
| `/logout` | Vuelve a la selección de personaje. |
| `/creatorspot` | Staff: usa el sitio donde estás como escenario de la pantalla de personajes. |
| `/spawnspot add <id> <name>`, `remove <id>`, `list` | Staff: prepara los sitios donde pueden despertar los jugadores. |
| `/sbcheck` | Dice en el chat qué pantalla (si hay alguna) tiene tu ratón y tu teclado. |

## Cambiarlo por otro

`sb-core` y `sb-school` gestionan los espacios, la validación de nombres, la casa y el guardado. Este recurso solo muestra pantallas y transmite elecciones. Puedes reescribirlo fácilmente para cambiar el diseño.

Si mantienes el script del cliente y cambias solo la página, el espejo tiene tres mensajes más. La página envía `creatorUndo` y `creatorReset`. El cliente responde con `creatorHistory` (`{ undo, changed }` indica cuántos pasos puedes deshacer y si el aspecto ha cambiado) para que actives los botones.

La lista de personajes se guarda 30 segundos en pantalla y se invalida al cambiar. Los lugares de despertar se consultan una vez, evitando leer tres veces las mismas filas al elegir. Consulta [Sustituir un módulo integrado](/build/replacing-a-module).

---
source: 6717b21bf6
---

# sb-characters

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

La selección y la creación de personajes. Cuando alguien entra (o escribe `/logout`) le aparece una página a pantalla completa con sus personajes en tarjetas. Puede elegir uno, borrar uno (lo pregunta dos veces) o crear uno nuevo en cuatro pasos: quién es, su aspecto, la Selección y su carta de Hogwarts. O una carta del Ministerio, si tu servidor deja que los alumnos mayores se salten el colegio.

<figure>
  <img src="/img/character-select.jpg" alt="Selección de personaje" loading="lazy">
  <figcaption>Selección de personaje.</figcaption>
</figure>

## El espejo

El paso del aspecto convierte el centro de la pantalla en un espejo de pie y apunta la cámara del juego al propio personaje del jugador, así que cada elección se ve en él en directo. Arrastra (o mantén `Q` / `E`) para girarlo, usa la rueda para ir del cuerpo entero a un primer plano de la cara, o pulsa *Sorpréndeme*.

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

Lo que muestra el paso de la Selección depende de `sorting` en [`school.json`](/reference/config#school-json): la decisión del Sombrero, elegir entre las cuatro casas, o una nota diciendo que un profesor los seleccionará en persona. Luego llega la carta, y ya están dentro.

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

Si solo hay una opción, la pantalla se salta. A quien esté retenido en una celda o en Azkaban por [sb-auror](/modules/sb-auror) también se le salta, porque vuelve a su celda. Un sitio de Llama Flu solo aparece cuando el juego del jugador encuentra esa Llama Flu en su mapa.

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

Las reglas (huecos, comprobación de nombres, la casa, el guardado) viven todas en `sb-core` y `sb-school`. Este recurso solo muestra las pantallas y pasa las elecciones, así que es uno bueno para reescribir si quieres otro estilo. Hay una guía en [Sustituir un módulo incluido](/build/replacing-a-module).

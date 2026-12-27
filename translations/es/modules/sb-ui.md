---
source: 124a6b6adf
---

# sb-ui

<div class="api-meta"><span class="tag client">Cliente</span><span class="tag">Servidor</span></div>

Todo lo que ves mientras juegas: el HUD, las notificaciones, el menú lateral, la entrada de texto y la barra de progreso. Una sola vista web con el estilo de medianoche y oro de Spell-Box. `sb-core` le dice qué mostrar y ella le devuelve las respuestas. El servidor envía a cada jugador sus ajustes del HUD y filtra la lista de quienes hablan cerca.

<figure>
  <img src="/img/hud.jpg" alt="El HUD de Spell-Box en una alumna: ubicación, reloj, tarjeta con el nombre, monedero, la clase en curso, salud y aliento" loading="lazy">
  <figcaption>Una alumna de tercero de camino a Encantamientos.</figcaption>
</figure>

## El HUD

**Arriba a la derecha**

- **Lugar y hora.** El minimapa indica el castillo de Hogwarts y la planta, Hogsmeade o las Tierras Altas. Si [`sb-school`](/modules/sb-school#the-school-day) controla el tiempo, al lado aparece el reloj del castillo con un sol o una luna que cambian al amanecer y al anochecer.
- **La tarjeta con el nombre.** Debajo del nombre y del número de sesión (el que escribes en los comandos) aparece una línea discreta. Para los alumnos muestra la casa y el curso («Ravenclaw · Curso 3») y para los adultos, el trabajo y la etiqueta **De servicio**. ¿Quieres recuperar el escudo? Con [`house.style`](#the-house-line) aparece uno pequeño junto a esa línea.
- **El monedero.** Galeones, sickles y knuts. Al cobrar, el contador sube y la diferencia flota como «+ 3S». Al pagar baja y aparece en rojo. Los adultos ven debajo su cámara de Gringotts.
- **Seguimiento.** Otros recursos muestran líneas con cuenta atrás. `sb-school` indica clase, almuerzo, tiempo libre y toque de queda. Las líneas entran y salen deslizándose. Puedes añadir las tuyas como se explica [más abajo](#putting-things-on-the-tracker).

**Abajo en el centro**, lejos del minimapa del juego

- **Tus hechizos.** Los cuatro hechizos equipados aparecen en una pequeña fila sobre la barra de salud, con el conjunto de hechizos (del I al IV) al lado. Mientras un hechizo se recarga, se atenúa y una barra muy fina se va llenando debajo. Esta fila sustituye al rombo de hechizos del juego, que [se oculta de forma predeterminada](#the-game-s-own-hud).
- **Salud**, directa del juego. Un golpe deja un rastro pálido que se vacía al momento, curarse brilla, y a un cuarto o menos el corazón late y los bordes de la pantalla laten en rojo.
- **Aliento** (aguante). Es cosa de Spell-Box: correr, saltar y esquivar lo gastan, y vuelve en cuanto paras. Si lo agotas te quedas **sin aliento**, y no puedes correr hasta que recuperas más o menos un tercio. Se esconde solo cuando está lleno.
- **Escoba y montura.** El medidor de impulso de la escoba mientras vuelas, y la salud de tu hipogrifo o thestral mientras montas.
- Una pequeña marca de Spell-Box bajo los medidores, o el nombre de tu servidor.

<figure>
  <img src="/img/hud-adult.jpg" alt="El HUD de un auror de servicio, volando en escoba" loading="lazy">
  <figcaption>Un auror de patrulla, en escoba.</figcaption>
</figure>

Al caer, la pantalla se oscurece y aparece **Gravemente herido** hasta que te levantes. La tarjeta se atenúa y solo queda la salud. Se ocultan el aire, la escoba y la montura. El HUD desaparece al pausar, elegir personaje o abrir otra pantalla con `createManagedView`, como la bolsa o una tienda. Un menú lateral desplaza la tarjeta y un campo de texto atenúa el HUD. La escala depende de la altura y, en pantallas estrechas, también del ancho.

Con salud y aire al máximo, sin montar y sin novedades en el monedero ni el seguimiento, los indicadores y la tarjeta se atenúan tras `fadeWhenIdle` segundos. Vuelven en cuanto cambia algo.

La barra de progreso sube con los indicadores al montar para no taparlos. Las notificaciones idénticas aún visibles suman repeticiones (×3).

<figure>
  <img src="/img/hud-low.jpg" alt="Poca salud, sin aliento, montando un thestral" loading="lazy">
  <figcaption>Con poca salud y sin aliento, a lomos de un thestral.</figcaption>
</figure>

## Chat de voz

Cuando hablas, aparece una onda sonora dorada debajo de la tarjeta con tu nombre. Si el juego indica el alcance de tu voz, también verás «Susurro», «Voz normal» o «Grito». La lista de debajo muestra hasta cuatro personas que hablan cerca de ti, empezando por la más cercana. Solo verás a los personajes de tu zona y tu mundo virtual que estén dentro del alcance y a los que puedas oír. Los personajes silenciados no aparecen en la lista.

Ambos ajustes están activados de forma predeterminada, incluso si usas una versión anterior de `config/hud.json`. Pon `voice.nearby` en `false` para ocultar los nombres o `voice.show` en `false` para ocultar todo el indicador. Estos ajustes solo afectan al HUD.

## Config

`config/hud.json`, que se escribe con los valores por defecto en el primer arranque. Todos los ajustes están en la [referencia de config](/reference/config#hud-json).

```json
{
  "health": { "show": true, "numbers": true, "lowAt": 25 },
  "stamina": { "enabled": true, "max": 100, "sprintPerSecond": 12, "jumpCost": 6, "dodgeCost": 10, "regenPerSecond": 18, "regenDelay": 1.2, "windedBelow": 30 },
  "mounts": true,
  "location": true,
  "clock": true,
  "tracker": true,
  "session": true,
  "brand": { "show": true, "text": "" },
  "scale": 1,
  "vitals": "bottom-centre",
  "crests": "crests/{house}.webp",
  "house": { "style": "text" },
  "spells": "auto",
  "voice": { "show": true, "nearby": true },
  "hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false },
  "fadeWhenIdle": 12
}
```

Algunos que conviene conocer:

- `brand.text` es donde va el nombre de tu servidor.
- `stamina.enabled: false` quita el medidor de aliento y le devuelve el correr al juego.
- `vitals: "bottom-left"` mueve los medidores a la esquina, por si tus jugadores quitan el minimapa.
- `house.style` determina cómo se muestra la casa de cada alumno. Puedes elegir entre `"text"`, `"crest"` y `"off"`. Consulta [la línea de la casa](#the-house-line).
- `crests` indica la ruta de los escudos de las casas para `house.style: "crest"` e incluye `{house}`. Por defecto se usan los cuatro escudos que vienen en `dist/ui/crests/` de sb-ui. Son los mismos que ves al elegir o crear un personaje. Sustitúyelos por tus propios archivos o indica una dirección web. Si una imagen no se carga, aparece un escudo dibujado.
- `hideGameHud` oculta la barra de salud y el rombo de hechizos del juego porque ya tienes los medidores y la fila de hechizos de Spell-Box. Consulta [el HUD propio del juego](#the-game-s-own-hud).
- `spells` controla nuestra fila de hechizos equipados. Con `"auto"` aparece cuando se ocultan los hechizos del juego. Con `true` se muestra siempre y con `false` no se muestra nunca.
- `fadeWhenIdle` fija los segundos de inactividad antes de atenuar los indicadores y la tarjeta (0 a 600). Con `0` conservan todo el brillo.

### La línea de la casa

A quienes probaron el HUD les pareció que el escudo grande destacaba demasiado en la tarjeta. Por eso ahora la casa aparece en una sola línea bajo el nombre.

| `house.style` | Lo que ve el alumno |
| --- | --- |
| `"text"` (por defecto) | `Ravenclaw · Year 3` y una franja fina del color de la casa a lo largo del borde de la tarjeta. |
| `"crest"` | La misma línea con un escudo pequeño al lado. |
| `"off"` | Solo `Year 3`, sin mencionar la casa. |

Antes de la Selección aparece `Year 1 · awaiting the Sorting`. Los adultos ya han terminado sus estudios. Sea cual sea el estilo, en esa línea aparece su trabajo (o «Entre trabajos»), nunca su casa.

<figure>
  <img src="/img/hud-house.png" alt="La tarjeta con el nombre y la casa en una línea de texto, sin escudo y con un escudo pequeño al lado" loading="lazy">
  <figcaption>«text» a la izquierda y «crest» a la derecha.</figcaption>
</figure>

### El HUD propio del juego

Nuestros medidores y la fila de hechizos sustituyen a la barra de salud y al rombo de hechizos del juego, que se ocultan de forma predeterminada.

```json
"hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false }
```

- `health` y `spells` se controlan por separado. Si desactivas `spells`, vuelve a aparecer el rombo del juego. Con `"spells": "auto"`, nuestra fila se oculta para que no veas los hechizos por duplicado.
- Con `groups` puedes ocultar otros elementos por el nombre exacto que les da el juego.
- `useGameSettings` es una alternativa que viene desactivada por defecto. Más abajo te explicamos cómo funciona.

El juego dibuja el HUD en grupos con nombre y decide qué grupos existen. sb-ui pide la lista al juego y oculta los grupos cuyo nombre parece corresponder a la barra de salud o al rombo de hechizos. Deja intactos los que parecen corresponder a la barra de un enemigo, la clase de hechizos, la rueda de herramientas o el minimapa. sb-ui oculta los grupos de forma temporal sin cambiar los ajustes del HUD del jugador. El juego anula ese efecto cuando el jugador se desconecta.

Al cargar un personaje, la consola del cliente indica qué grupos ha encontrado sb-ui y cuáles ha ocultado.

```
[sb-ui] the game's HUD groups: Minimap, PlayerHealth, SpellLoadout, ... Hidden: PlayerHealth, SpellLoadout.
```

Si ningún nombre de la lista parece corresponder a la barra de salud o a los hechizos, la misma línea lo indica. Elige los nombres correctos de la lista y añádelos a `groups`. Si de verdad no existe un grupo para esos elementos, `"useGameSettings": true` los desactiva a través de los ajustes del HUD del jugador y restablece esos ajustes cuando el personaje sale del juego. Esta opción viene desactivada por defecto porque el juego puede guardar los ajustes mientras están modificados.

::: tip Si actualizas desde la versión 0.2.36 o una anterior
En tu archivo `hud.json` figura `"hideGameHud": []`. Esa lista vacía era el valor predeterminado anterior. Ahora aplica el nuevo valor predeterminado y oculta la barra de salud y los hechizos del juego. Si habías añadido nombres de grupos a la lista, se siguen ocultando solo esos grupos. Para que el HUD del juego se quede tal cual, usa `"hideGameHud": { "health": false, "spells": false }`.
:::

### Cómo se reduce la carga

El HUD consulta el juego diez veces por segundo al correr, recuperar el aliento, montar o acabar de recibir un golpe. El resto del tiempo lo hace cinco veces por segundo y aún menos en pausa. El aire depende del tiempo real entre lecturas, independientemente de los fotogramas por segundo.

Solo se envían cambios y la página actualiza lo ya dibujado. Las animaciones solo cambian posición y opacidad, sin desenfocar el fondo. Si se reconstruye la página, recibe inmediatamente los indicadores, los ajustes y el seguimiento.

## Cómo se usa

Casi nunca llamas a `sb-ui` directamente. Llamas al jugador desde el servidor, y `sb-ui` es quien lo dibuja:

```ts
player.notify('The owl post has arrived.', 'info');

const pick = await player.ui.menu('Honeydukes', [
  { label: 'Sugar Quill', description: '3 Sickles', value: 'sugar_quill' },
  { label: 'Chocolate Frog', description: '5 Sickles', value: 'chocolate_frog' },
], 'Sweets for every occasion');

const name = await player.ui.input('Name your owl', 'Name', 'Hedwig');
const done = await player.ui.progress('Wrapping it up...', 3000);
```

Desde código de cliente, usa su export directamente:

```ts
import { getSpellBoxUi } from '@spellbox/sdk';

getSpellBoxUi()?.notify('Sweets!', 'success');
```

Todo lo que hay en el export está en la [página de la API de UI](/api/ui).

### Poner cosas en el seguimiento

```ts
player.ui.track('honeydukes:shift', {
  title: 'Shift at Honeydukes',
  detail: 'Restock the shelves',
  icon: 'briefcase',
  endsInMs: 20 * 60_000,
});

player.ui.track('honeydukes:shift', null); // take it off
```

Misma clave, misma línea: si la vuelves a mandar, sustituye a la anterior. Con `startsInMs` cuenta atrás hasta el inicio, luego hasta el final, y desaparece un momento después de terminar. El icono puede ser cualquiera de los [glifos](/build/glyphs) de Spell-Box por su nombre (`bell`, `book`, `goblet`, `hourglass`, `case`, `potion`...); un nombre que no conoce muestra la estrella. Se ven hasta cuatro líneas a la vez.

## Las piezas

| Pieza | Para qué sirve |
| --- | --- |
| HUD | Quién eres, tu monedero, salud, aliento, dónde estás, la hora y lo que toca. Se actualiza solo. |
| Notificaciones | Cuatro tipos, `info`, `success`, `warning` (o `warn`) y `error`. Las repeticiones mientras siguen visibles se cuentan con ×2, ×3. |
| Menú | Lista con título. Elige una opción con ratón, flechas, Inicio/Fin o Intro, o ciérrala. |
| Entrada | Una línea de texto con una etiqueta. |
| Barra de progreso | Una barra con tiempo que el jugador puede cancelar. |

## Hazlo tuyo

Puedes cambiarle el estilo, o tirarlo y escribir el tuyo. Si lo sustituyes, mantén el export `ui` (`notify`, `menu`, `input`, `progress`, `cancelProgress`, `track`) para que todo lo demás siga funcionando, y escucha estos pushes del cliente de `sb-core`:

| Push | Qué hacer |
| --- | --- |
| `notify` | Mostrar un aviso: `{ message, kind }`. |
| `ui` | El servidor espera un menú, una entrada o una barra de progreso. Responde con `getSpellBoxClient().respond(id, value)`. |
| `characters` | La selección de personaje está abierta, así que oculta tu HUD. |
| `hud:track` | Una línea de seguimiento: `{ key, title, detail?, icon?, startsInMs?, endsInMs? }`, o `{ key, off: true }`. |
| `hud:clock` | La hora del juego: `{ minute, perSecond }`, minutos desde medianoche y minutos de juego por segundo real. |
| `sb-ui:hud` | La config propia de sb-ui y el número de sesión del jugador. |

Los datos del jugador llegan a través de `getSpellBoxClient().onPlayerData(...)`.

```ts
const client = getSpellBoxClient();

client.on('notify', ({ message, kind }) => showToast(message, kind));
client.on('ui', async (request) => {
  // request is { id, kind: 'menu' | 'input' | 'progress', ...whatever that kind needs }
  const answer = await drawIt(request);
  client.respond(request.id, answer);
});
client.onPlayerData((data) => drawHud(data));
```

Crea tu vista con [`createManagedView`](/build/client-and-ui) para que la entrada se gestione como es debido.

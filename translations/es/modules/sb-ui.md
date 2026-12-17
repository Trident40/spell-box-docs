---
source: 0003582e1d
---

# sb-ui

<div class="api-meta"><span class="tag client">Cliente</span><span class="tag">Servidor</span></div>

Todo lo que ves mientras juegas: el HUD, las notificaciones, el menú lateral, la entrada de texto y la barra de progreso. Una sola vista web con el estilo de medianoche y oro de Spell-Box. `sb-core` le dice qué mostrar y ella le devuelve las respuestas. Su mitad de servidor solo lee `config/hud.json` y se lo pasa al HUD de cada jugador.

<figure>
  <img src="/img/hud.jpg" alt="El HUD de Spell-Box en una alumna: ubicación, reloj, tarjeta con el nombre, monedero, la clase en curso, salud y aliento" loading="lazy">
  <figcaption>Una alumna de tercero de camino a Encantamientos.</figcaption>
</figure>

## El HUD

**Arriba a la derecha**

- **Dónde y cuándo.** Castillo de Hogwarts (y en qué planta), Hogsmeade o las Tierras Altas, sacado del minimapa del juego. Al lado, el reloj del castillo, cuando [`sb-school`](/modules/sb-school#the-school-day) lleva la hora del juego, con un sol de día y una luna de noche.
- **La tarjeta con el nombre.** El escudo de la casa (el arte de escudos propio de Spell-Box, que puedes cambiar con [`crests`](#config)), el nombre, su número de sesión (el que la gente escribe en los comandos) y luego casa y curso, o para los adultos su trabajo y una etiqueta de **De servicio**.
- **El monedero.** Galeones, sickles y knuts. El dinero que entra brilla y sube flotando como "+ 3S"; el que sale hace lo mismo en rojo. Los adultos tienen debajo su cámara de Gringotts.
- **El seguimiento.** Líneas que otros recursos mantienen en pantalla con una cuenta atrás. `sb-school` pone ahí la clase en curso, luego la comida, el tiempo libre y el toque de queda. Los tuyos también pueden, mira [más abajo](#putting-things-on-the-tracker).

**Abajo en el centro**, lejos del minimapa del juego

- **Salud**, directa del juego. Un golpe deja un rastro pálido que se vacía al momento, curarse brilla, y a un cuarto o menos el corazón late y los bordes de la pantalla laten en rojo.
- **Aliento** (aguante). Es cosa de Spell-Box: correr, saltar y esquivar lo gastan, y vuelve en cuanto paras. Si lo agotas te quedas **sin aliento**, y no puedes correr hasta que recuperas más o menos un tercio. Se esconde solo cuando está lleno.
- **Escoba y montura.** El medidor de impulso de la escoba mientras vuelas, y la salud de tu hipogrifo o thestral mientras montas.
- Una pequeña marca de Spell-Box bajo los medidores, o el nombre de tu servidor.

<figure>
  <img src="/img/hud-adult.jpg" alt="El HUD de un auror de servicio, volando en escoba" loading="lazy">
  <figcaption>Un auror de patrulla, en escoba.</figcaption>
</figure>

Caer oscurece la pantalla y muestra **Gravemente herido** hasta que te levantas. Todo el HUD se desvanece mientras el menú de pausa del juego está abierto, mientras se ve la pantalla de personajes y mientras está abierta la pantalla de otro recurso (el morral, una tienda: cualquier cosa que reclame la pantalla con `createManagedView`), y se escala con la altura de la pantalla.

<figure>
  <img src="/img/hud-low.jpg" alt="Poca salud, sin aliento, montando un thestral" loading="lazy">
  <figcaption>Con poca salud y sin aliento, a lomos de un thestral.</figcaption>
</figure>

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
  "hideGameHud": []
}
```

Algunos que conviene conocer:

- `brand.text` es donde va el nombre de tu servidor.
- `stamina.enabled: false` quita el medidor de aliento y le devuelve el correr al juego.
- `vitals: "bottom-left"` mueve los medidores a la esquina, por si tus jugadores quitan el minimapa.
- `crests` es de donde salen los escudos de las casas, con `{house}` dentro. Por defecto son los cuatro escudos que vienen en `dist/ui/crests/` de sb-ui (la selección y la creación de personajes usan el mismo arte). Pon tus propios archivos encima, o apúntalo a una dirección. Si una imagen no carga, se muestra un escudo dibujado.
- `hideGameHud` oculta partes del HUD propio del juego mientras juegas. Cuando se carga un personaje, la consola del cliente lista los nombres que conoce el juego.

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
| Notificaciones | Avisos emergentes de tres tipos: `info`, `success` y `error`. |
| Menú | Una lista con título. El jugador elige una opción o lo cierra. |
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

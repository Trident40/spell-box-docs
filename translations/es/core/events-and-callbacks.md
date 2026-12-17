---
source: 230a000723
---

# Eventos, callbacks y pushes

En Spell-Box hay cuatro formas de que un código hable con otro. Cada una tiene un solo trabajo, así que elegir la buena es fácil.

| Quiero... | Usa | Dirección |
| --- | --- | --- |
| Saber cuándo ha pasado algo | Un **evento** | Servidor ↔ servidor, entre recursos |
| Preguntar algo al servidor desde el cliente | Un **callback** | Cliente → servidor → cliente |
| Decirle algo al cliente de un jugador | Un **push** | Servidor → cliente |
| Dejar que los jugadores o el staff escriban algo | Un **comando** | Chat o consola → servidor |

## Eventos

El bus de eventos compartido es la forma en que los recursos se enteran de lo que hacen los demás sin conocerse entre sí. El núcleo dispara eventos cuando les pasa algo a las cuentas y a los personajes, los módulos disparan los suyos, y tú puedes hacer las dos cosas.

```ts
sb.on('player:loaded', (player) => {
  player.notify(`Good to see you, ${player.data.charinfo.firstName}.`);
});

sb.on('player:moneyChanged', (player, account, balance, delta, reason) => { /* ... */ });
sb.on('player:graduated', (player) => { /* sb-school */ });
sb.on('school:houseCupWon', (winners, standings) => { /* sb-school */ });
```

`sb.on` te devuelve una función que deja de escuchar:

```ts
const stop = sb.on('player:loaded', handler);
stop();
```

Si un listener lanza un error, se registra en el log y no rompe a los demás. Tu editor autocompleta los nombres y te da los tipos de los argumentos. La lista completa está en la [referencia de eventos](/reference/events).

### Disparar los tuyos

Así es como otros pueden construir sobre *tu* recurso. Dispara eventos en el mismo bus y ponles como prefijo el nombre de tu recurso:

```ts
sb.emit('honeydukes:sold', player, 'sugar_quill', price);

// ...and in someone else's resource
sb.on('honeydukes:sold', (player, item, price) => { /* a loyalty card, maybe */ });
```

## Callbacks

Cuando tu script de cliente o tu página web necesita algo del servidor, lo pide con un callback y espera la respuesta con `await`.

En el servidor:

```ts
sb.callbacks.register('honeydukes:stock', (player) => {
  return getStock();
});
```

En el cliente:

```ts
import { getSpellBoxClient } from '@spellbox/sdk';

const stock = await getSpellBoxClient().callbacks.trigger('honeydukes:stock');
```

### Vienen protegidos

Los clientes pueden enviar lo que quieran, tan rápido como quieran. Por eso cada callback:

- **Tiene límite de frecuencia** por jugador y por callback. Cinco por segundo, salvo que digas otra cosa.
- **Solo responde a un personaje en juego.** Tu handler siempre recibe un `player` de verdad.
- **Se valida**, si le das una función `validate`. Hazlo. Se ejecuta antes que tu handler, y lo que devuelve es lo que recibe tu handler.

```ts
sb.callbacks.register('honeydukes:buy', (player, item) => buy(player, item), {
  perSecond: 2,
  validate: (input) => {
    if (typeof input !== 'string' || input.length > 40) throw new Error('bad item');
    return input;
  },
});
```

Si un handler lanza un error, el cliente recibe un simple "algo salió mal" y los detalles se quedan en el log de tu servidor, donde los jugadores no pueden leerlos.

::: danger No te fíes nunca de lo que llega
La entrada de un callback es lo que al cliente le haya dado la gana enviar. Envía *lo que quieren* (`'sugar_quill'`) y calcula *lo que cuesta* en el servidor. Nunca aceptes un precio, una cantidad o el id de otro jugador como algo cierto.
:::

### Antes de elegir personaje

Las pantallas que existen antes de que haya un personaje en juego (una selección de personaje propia, por ejemplo) usan `registerPreLogin`. El handler recibe el `source` en vez de un jugador:

```ts
sb.callbacks.registerPreLogin('mychars:list', (source) => sb.characters.list(source));
```

## Pushes

En el otro sentido. Para enviar algo al cliente de un jugador:

```ts
// server
player.push('honeydukes:restocked', { item: 'sugar_quill' });

// client
getSpellBoxClient().on('honeydukes:restocked', ({ item }) => { /* ... */ });
```

Para un jugador que todavía no ha elegido personaje existe `sb.push(source, event, payload)`.

El orden de arranque en el cliente da igual: si llega un push antes de que nadie esté escuchando, se guarda el último de ese evento y se entrega en cuanto alguien se suscribe.

Los datos del propio personaje no necesitan un push. Se sincronizan solos:

```ts
const client = getSpellBoxClient();
client.getPlayerData();                    // the latest copy, or undefined before one is picked
client.onPlayerData((data) => redraw(data)); // every time it changes
```

## Comandos

Comandos de chat para jugadores y staff:

```ts
sb.commands.register('owl', { help: '/owl <message>', graduatesOnly: true }, (player, args, source) => {
  player!.notify(`Your owl flies off with: ${args.join(' ')}`);
});
```

| Opción | Hace |
| --- | --- |
| `help` | La línea que se muestra en `/help`. |
| `permission` | Solo pueden usarlo las cuentas con este permiso. |
| `studentsOnly` / `graduatesOnly` | Comprueba la etapa del personaje por ti. |
| `preLogin` | Funciona antes de elegir personaje. En ese caso `player` es `undefined`. |

Spell-Box hace las comprobaciones y envía el mensaje de "no puedes hacer eso" antes de que se ejecute tu handler. `/help` muestra todos los comandos que un jugador puede usar, de todos los recursos.

Y para la consola del servidor:

```ts
sb.console.register('honeydukes', (args) => {
  if (args[0] === 'restock') restock();
});
```

## Preguntarle algo al jugador

Una más, porque es la parte más bonita de la API. Desde el servidor puedes abrir un menú, un cuadro de texto o una barra de progreso en la pantalla de un jugador y simplemente esperar la respuesta con `await`:

```ts
const choice = await player.ui.menu('The Leaky Cauldron', [
  { label: 'A room for the night', description: '1 Galleon', value: 'room' },
  { label: 'Butterbeer', description: '2 Sickles', value: 'butterbeer' },
]);

const name = await player.ui.input('Name your owl', 'Name');
const finished = await player.ui.progress('Brewing...', 5000);
```

Te puedes fiar de lo que vuelve:

- Un menú solo te devuelve un `value` que tú ofreciste, o `null` si lo cerró.
- Solo cuentan las respuestas del jugador al que preguntaste.
- Si se desconecta, todo se resuelve como `null` o `false`.

[`sb-ui`](/modules/sb-ui) es quien dibuja todo esto. En un servidor sin él, un menú se resuelve como `null` a los dos minutos, así que gestiona siempre el caso de "sin respuesta".

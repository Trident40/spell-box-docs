---
source: 29f588f251
---

# El gestor de foco

Esta es la parte del núcleo que decide qué pantalla tiene el ratón y el teclado. Si nunca vas a hacer tu propia vista web, puedes saltarte esta página. Si vas a hacerla, léela primero. Te ahorrará una tarde horrible.

## El problema que resuelve

ArcaneMP deja que cualquier recurso enfoque una vista web, lo que le da a esa página el cursor y el teclado. El foco es fácil de coger y facilísimo de olvidarse de devolver. Un solo "unfocus" que falte en un solo camino del código, y el jugador se queda en el castillo con un cursor en pantalla y un personaje que no se mueve.

Con quince recursos abriendo pantallas, "que todo el mundo se acuerde de quitar el foco" no es un plan. Así que en Spell-Box nadie enfoca nada por su cuenta. Cada pantalla se lo pide a un único gestor, y el gestor siempre recupera la entrada.

## Las reglas

**Solo una vista tiene la entrada a la vez.** Si hay dos pantallas abiertas, la tiene la del `zIndex` más alto. Cuando esa se cierra, la otra la recupera.

**La entrada siempre vuelve al juego.** Cuando se cierra la última pantalla, se quita el foco a todas las vistas de Spell-Box, y luego unas cuantas veces más durante los siguientes segundos por si el juego no se enteró.

**Un personaje en juego gana a una pantalla previa.** El inicio de sesión y la selección de personaje son "puertas". En cuanto se carga un personaje, todas las puertas pierden la entrada, incluso una que se olvidó de cerrarse.

**Se pilla a la página que sigue recibiendo entrada después de cerrarse.** Las páginas informan de las teclas y los clics que reciben. Si una página cerrada los sigue recibiendo, se le vuelve a quitar el foco. Si sigue pasando, la vista se descarta y se crea de nuevo desde cero.

**Nada de bloqueos de controles.** Spell-Box nunca llama a `Game.lockControls`. Una vista con foco ya tiene la entrada, y un bloqueo es una cosa más que se puede quedar olvidada.

## Puertas y pantallas

Cada petición de entrada es de uno de dos tipos:

| Tipo | Para | Lo especial |
| --- | --- | --- |
| `'gate'` | Cosas que solo existen antes de que haya un personaje en juego: un inicio de sesión, una selección de personaje. | Se retira sola cuando se carga un personaje. |
| `'screen'` | Todo lo que un jugador abre mientras juega: un menú, el morral, tu tienda. | Se mantiene hasta que la devuelvas. |

## Cómo usarlo: `createManagedView`

No hablas con el gestor directamente. Creas tu vista con `createManagedView` del SDK, en lugar de `Web.createView`, y ella se encarga de la conversación por ti.

```ts
import { createManagedView, getSpellBoxClient } from '@spellbox/sdk';

const view = createManagedView(getSpellBoxClient(), {
  resource: 'honeydukes',
  name: 'shop',
  zIndex: 30,
  url: 'fw://resources/honeydukes/dist/ui/index.html',
  onRevoked: () => view.emit('close'),   // the manager took input back, so close your screen
});

view.on('buy', ({ item }) => { /* from the page, payload already parsed */ });
view.emit('stock', stock);               // to the page, held until the page says 'ready'

view.take('screen', 'sweet shop');       // the mouse and keyboard are yours
view.give();                             // ...and back to the game. Calling it twice is fine.
```

Ese es todo el baile: `take` cuando abres, `give` cuando cierras.

::: danger Dos cosas que no debes hacer
No llames tú a `Web.focusView` ni a `Game.lockControls`. Las dos se saltan el gestor, y las dos son justo la forma en que los cursores se quedan atascados.
:::

Hay una guía completa, incluida la parte de la página, en [Scripts de cliente y vistas web](/build/client-and-ui).

## Lo que tiene que hacer tu página

Dos cosas pequeñas:

1. Enviar `ready` cuando haya cargado. Hasta entonces, todo lo que envíes con `emit` se queda en cola.
2. Usar `send` y `on` de `@spellbox/ui-kit`. El kit se encarga en silencio de los avisos de los que depende el gestor: dice cuándo la página recibe una tecla o un clic, y suelta cualquier cuadro de texto con foco cuando le dicen que la pantalla se ha cerrado.

```ts
import { on, send } from '@spellbox/ui-kit';

on('stock', (stock) => render(stock));
send('ready');
```

## Cuando un cursor se queda atascado: `sbcheck`

Escribe `sbcheck` en la consola del servidor (o `sbcheck 3` para el jugador con el número de sesión 3). Le pregunta al juego del jugador e imprime lo que encuentra, en palabras claras:

```
Input: HELD. honeydukes/shop holds the mouse and keyboard (screen: sweet shop).
Movement keys last reached the game: 42s ago | Control lock: no | Chat open: no
  sb-ui/hud (view 1): closed, visible, last key/click never
  honeydukes/shop (view 4): HAS INPUT, visible, last key/click 3s ago
```

Eso te dice al momento qué recurso tiene la entrada y por qué. Los jugadores pueden escribir `/sbcheck` en el chat para ver el mismo informe, lo que viene muy bien para los reportes de bugs.

Cuando todo va bien, también te lo dice:

```
Input: Spell-Box holds nothing. No screen is open, no page has the keyboard, no control lock.
```

Si informa de un bloqueo de controles, ese bloqueo es de un recurso que no es de Spell-Box.

Los clientes también se vigilan a sí mismos. Si se carga un personaje y algo sigue reteniendo la entrada unos segundos después, el cliente avisa al servidor y aparece un aviso en tu consola sin que nadie lo pida.

## La API de bajo nivel

Si estás escribiendo algo poco habitual y `createManagedView` no te encaja, el gestor en sí está en `getSpellBoxClient().focus`: `register`, `claim`, `release`, `stray`, `unregister` y `report`. Está documentado en la página de [vistas gestionadas y foco](/api/views-and-focus#the-focus-manager). Nueve de cada diez veces lo que quieres es la vista gestionada.

---
source: 28c8d38c4b
---

# Personajes

Un personaje es lo que un jugador juega de verdad. Una cuenta puede tener varios (tres por defecto, hasta diez si subes `characters.maxCharacters`).

## El citizen id

Cada personaje tiene un **citizen id** permanente de ocho caracteres, como `AB12CD34`. Nunca cambia y nunca se reutiliza.

Este es el id que debes poner en tus propias tablas. Ni el número de sesión ni `source`: los dos pertenecen a una conexión y más tarde significan otra persona.

```ts
const player = sb.getPlayer(source);            // by connection
const same = sb.getPlayerByCitizenId('AB12CD34'); // by character, if they're in play

// Works whether they're online or not
const who = await sb.characters.lookup('AB12CD34');
// -> { citizenId: 'AB12CD34', name: 'Hermione Granger', stage: 'graduate' }
```

## De qué está hecho un personaje

`player.data` es todo sobre él. Es de solo lectura; para cambiar algo usas los métodos del jugador.

| Campo | Qué contiene |
| --- | --- |
| `citizenId` | El id permanente del personaje. |
| `accountId` | El id de Spell-Box de la cuenta a la que pertenece. |
| `source` | Su conexión ahora mismo. |
| `charinfo` | Nombre y apellido, fecha de nacimiento, género, nacionalidad. |
| `stage` | `'student'` o `'graduate'`. Mira abajo, importa mucho. |
| `school` | Casa, curso, clases, lecciones aprobadas, resultados de TIMOS y ÉXTASIS, puntos de casa, cargos escolares. Se guarda de por vida. |
| `job` / `gang` | Nombre, etiqueta, rango, sueldo, de servicio, jefe. |
| `money` | `purse` y `gringotts`, en knuts. |
| `items` | Su morral, ranura a ranura. |
| `metadata` | Una bolsa para todo lo que tus recursos quieran recordar. |
| `appearance` | Su aspecto: cara, pelo, piel, voz. |

La forma exacta de cada uno está en la [página de tipos](/api/types#playerdata).

## Alumno o graduado

Esta es la idea sobre la que gira todo el framework. Cada personaje está en una de dos etapas:

- **`student`**: en Hogwarts. Tiene casa, curso y clases. Lleva monedero, pero todavía no tiene cámara.
- **`graduate`**: ya se ha ido. Se abren los trabajos, los sueldos, el banco y la bolsa de trabajo.

Muchas cosas comprueban la etapa por ti. Los comandos pueden ser `studentsOnly` o `graduatesOnly`. Los trabajos pueden pedir `stage: 'graduate'`. El dinero que se ingresa en la cámara de un alumno acaba en su monedero.

```ts
if (player.data.stage === 'student') {
  player.notify(`Shouldn't you be in ${player.data.school.house} tower by now?`);
}
```

El paso de una a otra es la graduación, de la que se encarga [`sb-school`](/modules/sb-school). El expediente escolar se queda en el personaje después, y así es como un trabajo puede pedir ÉXTASIS años más tarde.

## Cambiar un personaje

Cada cambio pasa por un método. Cada uno valida lo que has pedido, actualiza el personaje, sincroniza su cliente y dispara un evento.

```ts
player.money.add('purse', coins(5), 'found it down the back of a sofa');
player.items.add('chocolate_frog', 3);
player.setJob('auror', 0);     // { ok: false, reason: 'You need at least E in your Defence...' }
player.setDuty(true);
player.metadata.set('quidditch:position', 'seeker');
player.notify('Welcome to the team!', 'success');
```

Los métodos que se pueden rechazar por un motivo real devuelven un `Result`: o `{ ok: true }` o `{ ok: false, reason }`, donde `reason` ya está escrito para que lo lea el jugador. Así que puedes hacer esto:

```ts
const result = player.setJob('healer', 0);
if (!result.ok) player.notify(result.reason, 'error');
```

Todo lo que puedes llamar está en la [página de la API del jugador](/api/player).

## Metadata: tus propias notas sobre un personaje

`metadata` es donde tu recurso recuerda cosas de un personaje sin necesitar su propia tabla. Se guarda con el personaje.

```ts
player.metadata.set('ollivanders:wand', 'wand_holly');
const wand = player.metadata.get<string>('ollivanders:wand');
```

Pon el nombre de tu recurso delante de tus claves para que dos recursos nunca se peleen por la misma. Para cualquier cosa grande, o que necesites consultar en muchos personajes a la vez, haz mejor [tu propia tabla](/build/database).

## Aspecto

Cada personaje guarda su propia cara, pelo, piel y voz, hechos en el [espejo](/modules/sb-characters#the-looking-glass). `sb-core` le vuelve a poner su aspecto cada vez que se juega con el personaje.

La ropa no forma parte del aspecto. Sale del equipo del personaje, así que un aspecto nunca puede regalar túnicas a nadie.

El aspecto cambia por código, que es justo lo que quieres para un barbero, un espejo o una poción multijugos que se pasa:

```ts
const look = player.appearance.get();
if (look) {
  player.appearance.set({ ...look, presets: { ...look.presets, hairStyle: 'HairFemale040' } });
}
```

`sb-core` limpia cada aspecto antes de guardarlo, así que la basura de un cliente nunca llega a tu base de datos.

::: info Conservar los cambios que informa el juego
Por defecto un aspecto solo cambia con `appearance.set`. Si prefieres conservar los cambios que informa el propio juego, pon `characters.keepGameLookChanges` a `true` en `core.json`. Está desactivado porque, si no, un cliente manipulado podría reescribirse la cara para siempre.
:::

## El ciclo de vida, y dónde puedes engancharte

| Momento | Evento | Sirve para |
| --- | --- | --- |
| Ha iniciado sesión, aún sin personaje | `account:connected` | Mostrar tu propia pantalla de personajes |
| Se acaba de crear un personaje | `character:created` | Lechuzas de bienvenida, preparativos de una sola vez |
| Un personaje entra en juego | `player:loaded` | Casi todo: restaurar estado, saludarlo |
| Un personaje sale del juego | `player:unloaded` | Recoger lo que estuvieras siguiendo |

Para cambiar con qué empieza un personaje recién creado, o para rechazarlo, usa un hook de creación. Se ejecuta antes de guardar el personaje:

```ts
sb.characters.onCreate((draft, input) => {
  if (input.lastName.toLowerCase() === 'voldemort') return 'We do not say that name here.';
  draft.items.push({ slot: 1, name: 'chocolate_frog', count: 3, metadata: {} });
  return draft;
});
```

Devuelve un texto para rechazar el personaje con ese mensaje. Si no, devuelve el borrador. Ese `return draft` importa, porque a tu recurso le llega una copia.

Las pantallas para todo esto son [`sb-characters`](/modules/sb-characters). La lógica de debajo (`sb.characters.list / create / select / remove / logout`) está en el núcleo, y por eso puedes [sustituir las pantallas](/build/replacing-a-module) sin reescribir las reglas.

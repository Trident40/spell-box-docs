---
source: 5dc1f0ab66
---

# La visión general

Antes de los detalles, aquí tienes todo en una sola página. Si solo lees una página de esta sección, que sea esta.

## Un núcleo y un anillo de módulos

```
                    ┌───────────────────────────────────────────────┐
                    │                    sb-core                    │
                    │  accounts · characters · money · items        │
                    │  jobs & gangs data · permissions · database   │
                    │  events · callbacks · commands · focus        │
                    └───────────────────────┬───────────────────────┘
                                            │  the public API
      ┌──────────┬───────────┬──────────┬───┴──────┬───────────┬──────────┬──────────┐
   sb-ui    sb-login   sb-characters  sb-school  sb-spells   sb-jobs  sb-gringotts  ...
                                                                              your resources
```

`sb-core` es el dueño de los datos y de las reglas. Aparte de la [caja de errores](/core/error-box) no dibuja nada, y apenas añade jugabilidad por su cuenta. Las pantallas, el colegio, los sueldos, el banco y las herramientas de staff viven cada uno en su propio recurso, y todos están hechos sobre la misma API que te damos a ti.

No es un eslogan, se hace cumplir: hay un test en el repo que falla si un módulo importa código de otro módulo. La única forma que tienen de hablar es la misma que tienes tú.

## De qué se encarga el núcleo

| Cosa | En resumen | Más información |
| --- | --- | --- |
| Cuentas | Cada jugador tiene un id de Spell-Box permanente, un número de sesión para esta visita y (opcional) un inicio de sesión con contraseña y PIN. | [Cuentas e ids](/core/accounts) |
| Personajes | Varios por cuenta. Cada uno es un `citizenId`, una etapa de la vida, un expediente escolar, un trabajo, dinero, objetos y un aspecto. | [Personajes](/core/characters) |
| Dinero | Galeones, sickles y knuts, guardados como knuts enteros, con un registro de cada movimiento. | [Dinero](/core/money) |
| Objetos | La lista de objetos, las ranuras, cómo se apilan y qué pasa cuando se usa uno. | [Objetos](/core/items) |
| Trabajos y bandas | Las listas y sus rangos, y las reglas de quién puede tener cuál. | [Trabajos y bandas](/core/jobs-and-gangs) |
| Permisos | Roles hechos de patrones de permisos, asignados a cuentas. | [Permisos](/core/permissions) |
| Comunicación | Un bus de eventos compartido, callbacks de cliente a servidor, pushes de servidor a cliente, y comandos de chat y consola. | [Eventos y callbacks](/core/events-and-callbacks) |
| Entrada | Un único gestor decide qué pantalla tiene el ratón y el teclado. | [El gestor de foco](/core/focus-manager) |
| Almacenamiento | MySQL con pool, guardados por lotes y migraciones por recurso. | [La base de datos](/core/database) |

## El viaje de un jugador por el sistema

Seguir a un jugador desde que entra hasta que juega muestra cómo se pasan el testigo las piezas:

1. **Se conecta.** `sb-core` le da un número de sesión y busca (o crea) su cuenta de Spell-Box.
2. **La puerta.** Si el inicio de sesión está activado, `sb-login` muestra la pantalla completa de acceso. Toda la comprobación ocurre en `sb-core`; el módulo es solo la página.
3. **Se dispara `account:connected`.** Ha iniciado sesión. `sb-characters` lo oye y muestra la selección de personaje.
4. **Elige o crea un personaje.** `sb-characters` llama a `sb.characters.select(...)` o `create(...)`. En un personaje nuevo se ejecutan primero los hooks de creación, y ahí es donde `sb-school` lo selecciona para una casa y lo matricula en las clases de primero.
5. **Se dispara `player:loaded`.** El personaje está en juego. `sb-ui` dibuja el HUD, `sb-spells` aplica sus bloqueos de hechizos y llega el turno de tus recursos.
6. **Juega.** Cada cambio pasa por un método del jugador (`player.money.add`, `player.setJob`, ...), que lo valida, lo sincroniza con su cliente y dispara un evento.
7. **Se va, o `/logout`.** El personaje se guarda y se dispara `player:unloaded`.

Los personajes en juego también se guardan cada minuto en un solo lote, así que un cuelgue te cuesta como mucho un minuto.

## Servidor y cliente

Cada recurso puede tener un script de servidor (se ejecuta en el Node.js del servidor), un script de cliente (se ejecuta en el juego del jugador) y páginas web (la UI). Spell-Box mantiene el tráfico entre ellos estrecho a propósito:

- **Servidor → cliente** va por un único canal. Llamas a `player.push('my:event', data)` y escuchas en el cliente con `getSpellBoxClient().on('my:event', ...)`.
- **Cliente → servidor** va por callbacks, con límite de frecuencia y validación: `callbacks.trigger('my:thing', input)`.
- **Los datos del personaje** se sincronizan solos con su cliente, así que el código de cliente puede leer `getPlayerData()` sin más.

La regla detrás de todo: **el servidor decide, el cliente muestra.** Precios, cantidades y permisos siempre se calculan en el servidor.

## Una trampa que conviene conocer pronto

ArcaneMP *copia* los valores cuando pasan de un recurso a otro. Solo viajan las propiedades propias de un objeto, así que los métodos de clase y los getters desaparecen al otro lado, y cambiar tu copia no cambia el original.

Spell-Box está construido teniendo eso en cuenta, así que casi nunca lo notarás. Pero por eso un par de llamadas de la API te piden que **devuelvas** lo que has cambiado:

```ts
player.updateSchool((school) => { school.year = 3; return school; });
```

Y por eso `sb.database.db` es un constructor de consultas que vive dentro de *tu* recurso. Más sobre eso en [La base de datos](/core/database).

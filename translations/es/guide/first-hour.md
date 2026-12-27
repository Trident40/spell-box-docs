---
source: 2a79e5fe18
---

# La primera hora en tu servidor

Ya está instalado y eres el dueño. Esto es lo que yo haría a continuación, más o menos en este orden.

## Decide cómo funciona la Selección

Abre `sb-school/config/school.json`. El ajuste `sorting` es el importante:

| Valor | Qué pasa |
| --- | --- |
| `"random"` | El Sombrero decide cuando se crea el personaje. Es el valor por defecto. |
| `"quiz"` | El Sombrero Seleccionador hace unas preguntas en el creador de personajes y asigna la casa según las respuestas. Nadie sabe a qué casa pertenece hasta que el Sombrero la anuncia. |
| `"choice"` | Los jugadores eligen su casa en el creador. |
| `"staff"` | Los alumnos nuevos llegan sin casa y un profesor los selecciona en persona con `/sortplayer`. Precioso para una ceremonia como es debido. |

Con `"quiz"` puedes reescribir las preguntas en `sb-school/config/sorting.json`. Consulta [las preguntas del Sombrero Seleccionador](/modules/sb-school#the-sorting-hat-s-questions).

Ya que estás ahí, `allowMatureStudents` deja que los personajes nuevos se salten el colegio y empiecen como graduados. Viene desactivado.

¿Tu servidor no tiene colegio? Deja fuera `sb-school` y pon `characters.startingStage` a `"graduate"` en `sb-core/config/core.json`. Todo el mundo empieza como adulto.

## Da sus roles a tu staff

Los roles viven en `core.json`. De serie tienes estos:

| Rol | Puede |
| --- | --- |
| `owner` | Todo. |
| `admin` | Todos los comandos `admin.*` y `school.*`. |
| `headmaster` | Todo lo relacionado con el colegio, incluido cerrar la Copa de las Casas. |
| `professor` | Dar clases, dar y quitar puntos, registrar exámenes. |
| `prefect` | Dar y quitar puntos. |
| `moderator` | Staff del día a día: el menú de staff, expulsiones, avisos, notas, reportes, espectar, congelar, teletransportar, curar y noclip. Nada de baneos, dinero ni objetos. |

Repártelos desde la consola del servidor. `<who>` puede ser un id de Spell-Box, un nombre de cuenta o el número de sesión de alguien conectado:

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

Puedes cambiar lo que puede hacer cada rol, o inventarte los tuyos. Todo eso está en la [página de permisos](/core/permissions).

## Elige un sitio para la pantalla de personajes

Mientras alguien elige o crea un personaje, está en algún lugar bonito (por defecto, en el valle de Hogwarts a la hora dorada). Para usar tu propio sitio, ve allí en el juego, mira hacia donde quieres que miren y escribe:

```
/creatorspot
```

Listo. Se guarda en `sb-characters/config/creator.json`.

## Marca el Gran Comedor y la Biblioteca

Hogwarts funciona solo: una jornada de campanas, clases, comida y toque de queda se repite cada 4 horas, y a los alumnos se les muestra el camino a cada clase con la ruta dorada del juego. Cada aula y sala común ya sabe dónde está gracias a los datos de salas del propio juego, así que aquí hay muy poco que hacer.

Hay dos salas que no están en esos datos: el Gran Comedor (comida) y la Biblioteca (`/study`). Ve a cada una (el noclip ayuda), ponte en el centro y escribe:

```
/place set great_hall 30
/place set library 25
```

El número es el radio en metros. `/place list` muestra lo que aún falta, y la consola del servidor también lo lista al arrancar. ¿Quieres una clase en otra sala? `/place use` y la lista completa están en la [página de sb-school](/modules/sb-school#setting-up-the-classrooms).

Mientras el Gran Comedor y la Biblioteca no estén puestos, la comida y el estudio siguen pasando. Solo que no se guía a los alumnos hasta allí.

## Échale un ojo a la economía

Unos cuantos números que conviene saber antes de que los jugadores empiecen a ganar dinero:

| Ajuste | Dónde | Por defecto |
| --- | --- | --- |
| Dinero inicial | `core.json` → `characters.startingMoney` | 20 galeones en el monedero |
| Paga de los alumnos | `school.json` → `studentAllowance` | 5 sickles cada 15 minutos |
| Sueldos | `sb-core/config/jobs.json`, por rango | De 10 a 100 galeones por paga |
| Cada cuánto se paga | `sb-jobs/config/jobs.json` → `paycheckMinutes` | 15 |
| Comisión de transferencia de Gringotts | `gringotts.json` → `transferFee` | 1 % |

En cualquier sitio donde la config pida dinero puedes poner un número a secas (son galeones) o escribirlo entero: `"25g"`, `"5s"`, `"2g 8s 14k"`.

## Decide sobre el bloqueo de hechizos

Por defecto un personaje solo puede lanzar lo que de verdad ha aprendido, igual que se desbloquean los hechizos en el juego para un jugador. Si prefieres que todos puedan lanzar de todo desde el primer día, pon `lockSpells` a `false` en `sb-spells/config/spells.json`. O quédate en el medio y dale unos cuantos a cada personaje nuevo con `starterSpells`.

## Pruébalo como jugador

Sinceramente, lo mejor que puedes hacer ahora es jugarlo una vez entero:

1. Crea un personaje y pasa por la Selección.
2. `/timetable` para ver tu grupo y lo siguiente, luego `/nextclass` y sigue la ruta dorada.
3. Entra y ya estás sentado. Quédate a la lección y traza el movimiento de varita cuando salga la práctica.
4. Date el rol de profesor y toma una clase con `/class start charms lumos`, luego `/class end charms pass`.
5. `/graduate <id>` a ti mismo, y luego prueba `/jobs`, `/gringotts` y el morral con la **I**.

Todos los comandos están en la [página de comandos](/reference/commands).

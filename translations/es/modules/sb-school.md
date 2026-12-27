---
source: 2ce8184ddc
---

# sb-school

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Hogwarts. Cada personaje nuevo llega como alumno de primero y pasa por la Selección. A partir de ahí es una jornada escolar viva: campanas, clases en aulas de verdad, comida en el Gran Comedor, toque de queda en tu sala común. Por el camino los alumnos van sumando hechizos, puntos de casa, TIMOS y ÉXTASIS, y luego se gradúan y pasan a la vida adulta.

El colegio es el primer capítulo, no el libro entero. De serie, un alumno pasa los siete cursos en unas 8 a 10 horas de juego, que para casi todo el mundo es un día o dos. Todo ese ritmo está en la config.

Las notas de los exámenes se quedan con el personaje en su [expediente de Hogwarts](#hogwarts-records), así que los [trabajos](/core/jobs-and-gangs#requirements) pueden pedirlas y los empleadores pueden consultarlas. La Oficina de Aurores quiere unos ÉXTASIS decentes.

::: tip ¿Tu servidor no tiene colegio?
Deja fuera este recurso y pon `characters.startingStage` a `"graduate"` en el `core.json` de `sb-core`. Todo el mundo empieza como adulto.
:::

## Las preguntas del Sombrero Seleccionador

Por defecto, el Sombrero decide por su cuenta (`"sorting": "random"`). Si pones `"sorting": "quiz"` en `school.json`, primero hace unas preguntas en el creador de personajes. Luego anuncia la casa que mejor encaja con las respuestas. Hasta ese momento nadie ve su casa.

Las preguntas están en `config/sorting.json`, que se crea al arrancar por primera vez con ocho preguntas para empezar. Aquí tienes una de ellas.

```json
{
  "id": "table",
  "question": "Four things sit on a table. Which do you reach for?",
  "answers": [
    { "text": "A sword with a nicked blade", "houses": { "Gryffindor": 1 } },
    { "text": "A warm loaf, enough to share", "houses": { "Hufflepuff": 1 } },
    { "text": "A book with no title", "houses": { "Ravenclaw": 1 } },
    { "text": "A silver ring that fits perfectly", "houses": { "Slytherin": 1 } }
  ]
}
```

- `id` es un nombre corto que eliges tú. Debe ser único y solo admite letras minúsculas, números y `_`.
- `answers` admite entre 2 y 6 respuestas. En `houses` indicas cuántos puntos da cada respuesta a cada casa. Una respuesta puede favorecer a dos casas, por ejemplo `{ "Gryffindor": 2, "Slytherin": 1 }`.
- Gana la casa que más puntos tenga al final. Si dos casas empatan en el primer puesto, el Sombrero elige entre ellas.

Con `sortingQuiz.questions` en `school.json` decides cuántas preguntas recibe cada personaje nuevo (6 por defecto). Se eligen al azar del archivo, así que es raro que a dos jugadores les toque el mismo cuestionario. Escribe tantas como quieras.

Hay algunos detalles que conviene tener en cuenta.

- El servidor calcula los puntos. La página solo recibe las preguntas y las respuestas, nunca la casa a la que favorece cada respuesta. Al personaje se le asigna la casa que anunció el Sombrero.
- Si ninguna respuesta del archivo da puntos a una casa, sb-school no arranca y te dice de qué casa se trata. Así no se queda vacía sin que te des cuenta.
- Las preguntas incluidas están en los doce idiomas. Si reescribes una, se muestra tal como la has escrito.
- Los graduados que crees con `allowMatureStudents` también responden a las preguntas. Así recuerda el Sombrero a qué casa pertenecían.
- Si creas un personaje sin pasar por el creador (con `/newchar` en el chat), se omiten las preguntas y el Sombrero decide por su cuenta.

## La jornada escolar

Una jornada escolar es un ciclo de bloques que se repite a todas horas, así que entre quien entre siempre hay una clase a punto de empezar. Por defecto el día dura 4 horas:

| Bloque | Tiempo real | Reloj del juego | Gran Comedor |
| --- | --- | --- | --- |
| 5 clases de 15 min | 75 min | de 08:00 a 12:00 | desayuno |
| Comida | 30 min | de 12:00 a 13:00 | comida |
| 5 clases de 15 min | 75 min | de 13:00 a 17:00 | platos puestos |
| Tiempo libre | 30 min | de 17:00 a 21:00 | cena |
| Toque de queda | 30 min | de 21:00 a 08:00 | recogido |

El reloj propio del juego va a la par. ArcaneMP deja que el servidor mueva el sol, así que las clases de la mañana son de día y el toque de queda es de noche de verdad, para todos. Las mesas del Gran Comedor se ponen a juego. Como el día dura 4 horas, cuadra con el reloj real: un día nuevo empieza a medianoche, a las 4, a las 8 y así sucesivamente (muévelo con `day.startsAt`).

::: warning El reloj del juego es para todo el servidor
Los adultos que andan por Hogsmeade ven el mismo sol que los alumnos. Si prefieres llevar tu propio día y noche, pon `day.syncGameClock` a `false`.
:::

Bajo el monedero del HUD, los alumnos ven la actividad con una cuenta atrás. Primero la clase y el aula («empieza en», luego «quedan»), después Almuerzo, Tiempo libre o Toque de queda. La tarjeta indica «Ve a el aula de Encantamientos» y, al llegar, «En tu sitio» junto al tema. En horas libres indica la próxima clase según el reloj del castillo («Después: Pociones a las 14:00»). Todos ven el reloj junto a su ubicación. Ambos datos vienen de `sb-school` mediante [`player.ui.track`](/api/player#player-ui-track) y el reloj de sb-ui.

### Grupos

Cientos de alumnos no caben todos en un aula de Encantamientos, así que cada curso se divide en **grupos** según las parejas de casas de siempre: Gryffindor con Slytherin, Hufflepuff con Ravenclaw. Son 14 grupos en los siete cursos. Cambia las parejas en `day.pairings`; una casa que no esté en ninguna pareja tiene su propio grupo.

En cada franja de clase, el horario va rotando cada curso por sus asignaturas. Un aula acoge un curso a la vez, y por defecto las dos mitades de un curso la comparten (`day.sectionsPerRoom: 2`), igual que en los libros. Si a un curso no le queda nada libre, ese grupo tiene hora libre: buen momento para ir a la biblioteca.

`/timetable` muestra al alumno su grupo, la hora del juego y las próximas clases. » marca la franja actual.

### Las clases funcionan solas

Cuando suena la campana, a cada alumno con clase se le dice dónde es y se le enseña el camino. Los primeros 3 minutos son para llegar andando (`day.walkMinutes`). Luego empieza la clase, las frases del profesor van saliendo según avanza (`theory` en `subjects.json`), y al final todos los que se han quedado reciben sus puntos de casa y la lección.

No hace falta que haya nadie conectado para dar clase. Cuando un profesor *sí* está conectado, puede encargarse de cualquier clase (mira [Profesores](#professors)).

Desactiva las clases automáticas con `day.autoLessons: false` si solo quieres clases cuando las da el staff. Desactiva la jornada escolar entera con `day.enabled: false` y vuelves a las clases que da el staff más los extras fijos de `timetable`.

### Estar en el aula

Cada asignatura tiene un **lugar**: un aula, el Invernadero Tres, el campo de quidditch para Vuelo, lo alto de la Torre de Astronomía. Un alumno que está dentro de ese lugar mientras tiene clase queda marcado como presente automáticamente. No hay que escribir nada.

- **Tarde:** si llegas más de 2 minutos después de que empiece la clase (`classes.lateAfterMinutes`), se te marca como tarde. Por defecto, sin puntos de asistencia (`classes.latePoints`).
- **Irse antes:** un alumno tiene que pasar la mayor parte de la clase en el aula (`classes.minPresence`, un 60 %), o no cuenta.
- **Clases llenas:** en una clase caben 40 alumnos (`classes.seats`). A los que lleguen después se les manda a la biblioteca a ponerse al día.

`/attend` también sigue funcionando. Tienes que estar en el aula para usarlo (`classes.attendInRoom`).

### Comida y toque de queda

A la hora de comer, a los alumnos se les manda al Gran Comedor. En el toque de queda se les manda de vuelta a su sala común. A los cinco minutos (`curfew.graceMinutes`), quien siga paseando por los pasillos está **fuera de la cama**. Los prefectos y el staff pueden ver quién con `/outofbed`, y lo que pase después es cosa suya. Configura `curfew.autoPoints` si prefieres que el castillo quite puntos por su cuenta.

Astronomía se imparte de noche al empezar el toque de queda, un curso distinto cada noche por turnos. Al terminar, los alumnos reciben el margen de cortesía y la ruta a su sala común antes de contar como fuera de la cama.

## Encontrar el camino a clase

Con cada campana, el alumno recibe la propia **ruta dorada de misión** del juego hasta su próxima aula, en el mapa y en el minimapa, con un marcador y la distancia en la brújula. Desaparece en cuanto llega.

- `/nextclass` dice qué toca y pone la ruta.
- `/nextclass library`, `/nextclass great_hall` o `/nextclass common` llevan a esos sitios.
- `/nextclass off` desactiva las rutas automáticas para ese alumno; `/nextclass on` las vuelve a activar.
- `/pointme` lanza el Encantamiento Brújula: la varita dice hacia dónde girar, a qué distancia está y cuántas plantas hay que subir o bajar.

Si alguna vez el juego se niega a dibujar una ruta, el alumno recibe las indicaciones del Encantamiento Brújula en su lugar.

## Configurar las aulas

Casi nunca hace falta. Cada aula y las cuatro salas comunes vienen ya colocadas en `config/places.json`, usando los datos de salas del propio juego: un punto en cada sala al que lleva la ruta, y la forma real de la sala, así que "en clase" y "en la cama" significan dentro de las paredes, no cerca de un punto en el mapa.

Hay dos lugares que no están en esos datos: el **Gran Comedor** y la **Biblioteca**. Ponte en el centro de cada uno en el juego y escribe

```
/place set great_hall
/place set library 25
```

Eso guarda tu posición en `config/places.json` al momento. El número es un radio en metros. Si el juego tiene su propio nombre para el sitio en el que estás, también se guarda, y cualquiera que el juego ponga en esa sala cuenta como dentro, sea cual sea el radio.

| Id del lugar | Dónde | Viene colocado |
| --- | --- | --- |
| un id de asignatura (`charms`, `defence`, `transfiguration`, `potions`, `herbology`, `history_of_magic`, `flying`, `astronomy`, `care_of_magical_creatures`, `arithmancy`, `divination`) | el aula de esa asignatura | sí |
| `great_hall` | comida | no, usa `/place set` |
| `library` | `/study`, y práctica | no, usa `/place set` |
| `common_gryffindor`, `common_hufflepuff`, `common_ravenclaw`, `common_slytherin` | toque de queda | sí |

### Llevar una clase a otro sitio

- `/place set <id> [radius]` la pone donde estás.
- `/place use <id> <game room>` la apunta a otra de las salas del juego, como `/place use arithmancy HOG_Class_MuggleStudies`.
- `/place rooms [filter]` lista las salas del juego: cada aula (incluidas Alquimia, Estudios Muggles, Música, Apreciación del Arte y la de castigos), sus puertas, dónde se pone cada profesor y las salas comunes. `/place rooms class` acota la lista.
- `/place clear <id>` la devuelve a la sala propia del juego (o quita el Gran Comedor y la Biblioteca).
- `/place list` muestra cada lugar y lo que usa.
- `/place here` te dice en qué lugares estás.

Necesitas el permiso `school.places`. Los admins y los directores lo tienen a través de `school.*`.

¿Ya tienes un servidor en marcha con un `places.json` de una versión anterior? sb-school rellena las salas del juego en cada lugar que nadie había configurado, y deja en paz los que configuraste tú. No hay que borrar nada.

### Usar /getloc en su lugar

¿Prefieres editar el archivo? `/getloc` (de [`sb-admin`](/modules/sb-admin)) copia tu posición al portapapeles exactamente en el formato que usa `places.json`. Pégala en la entrada del lugar, y quítale el `volume` si lo tiene (un lugar con `volume` cuenta a cualquiera que esté dentro de esa caja, no alrededor de la posición):

```json
"charms": {
  "label": "the Charms Classroom",
  "position": { "x": 123456, "y": -98765, "z": -4321 }, "yaw": 90,
  "radius": 12,
  "region": ""
}
```

Reinicia `sb-school` para que lea el archivo.

## Aprender hechizos

Cada hechizo pertenece a la asignatura en la que se enseña, en el curso en que se suele aprender. Lumos y Wingardium Leviosa son de Encantamientos de primero, Expelliarmus es de Defensa de segundo y Evanesco es de Transformaciones de quinto. Spell-Box se niega a arrancar si un hechizo se enseña en dos asignaturas.

Aprender uno lleva dos pasos:

1. **Teoría.** Quédate a la clase. Al final ya tienes la teoría.
2. **Práctica.** Aparece la propia lección de trazado de varita del juego. Trázalo bien y ya sabes el hechizo. Si te sale mal, prueba otra vez más tarde con `/practice`, en esa aula o en la biblioteca.

Las lecciones sin hechizo (la mayoría de Pociones y Herbología, por ejemplo) se aprueban solo con la teoría. Para los hechizos que no tienen lección de varita en el juego, la práctica es una barra corta de "practicando".

¿Te has perdido una clase? `/study <subject>` en la biblioteca repasa tu próxima lección de esa asignatura. Tarda 3 minutos, no da puntos de casa y tiene un tiempo de espera (`learning.studyMinutes`, `learning.studyCooldownMinutes`). Después, practica como siempre.

Una clase automática siempre le enseña a cada alumno *su* próxima lección, incluidas las de cursos anteriores. Nadie se queda atrás.

Desactiva la práctica con `learning.practice: false` y la teoría sola enseña el hechizo.

## Pasar de curso

Con `progression.mode: "auto"` (predeterminado) pasas de curso tras asistir a 4 clases de ese año (`progression.classesPerYear`). Tras cada clase y con `/school` ves el progreso («2 de 4 clases hechas en 3.º curso.»). Luego ocurre lo siguiente.

- Al final de **quinto** se presenta a sus **TIMOS**, y al final de **séptimo** a sus **ÉXTASIS**, en todas las asignaturas que cursa. La nota sale de cuánto domina esa asignatura: el 90 % de sus lecciones es una O, el 70 % una E, el 50 % una A, y así hasta la T. Una nota que un profesor ya haya puesto con `/exam` se mantiene. Los resultados llegan por lechuza. (`progression.autoExams`)
- Después de séptimo se **gradúa** automáticamente, siempre que cumpla las reglas de `graduation` (`progression.autoGraduate`).
- A partir de quinto, un alumno que ya ha tenido bastante puede escribir `/leaveschool` y pasar directamente a la vida adulta, sin ÉXTASIS (`progression.leaveFromYear`, `0` para desactivarlo).

Pon `progression.mode` a `"staff"` y solo `/advanceyear` hace pasar de curso a los alumnos, a la antigua.

## Profesores

Un profesor es cualquiera con el rol `professor` (desde la consola del servidor: `sbadmin role add <SB-id> professor`). Eso le da `/class`, `/points`, `/passlesson` y `/exam`.

Un profesor puede dar una clase cuando quiera:

1. `/class start charms lumos` abre Encantamientos, con la lección de Lumos. Si la clase automática de Encantamientos del horario está en marcha en ese momento, el profesor se encarga de ella y los alumnos que ya estaban sentados siguen sentados. A todos los alumnos que cursan Encantamientos se les avisa y se les enseña el camino.
2. Los alumnos que están en el aula se sientan según llegan, o escriben `/attend`.
3. `/class end charms pass` termina la clase. Todos los que se han quedado reciben puntos de asistencia. Con `pass`, ya tienen la teoría, así que las lecciones de hechizos pasan a la práctica y el resto quedan aprobadas. Quita el `pass` en una clase en la que nadie acabó de pillarlo.

`/class list` muestra lo que está en marcha, incluidas las clases automáticas. Si el profesor se desconecta a mitad de clase, la clase simplemente se cierra.

En las clases de Defensa que enseñan un hechizo, la mesa de duelo sale del suelo del aula (`day.duelingTable`).

## Expedientes de Hogwarts

Cada personaje lleva su expediente de Hogwarts toda la vida: casa, hasta dónde llegó, TIMOS, ÉXTASIS, hechizos dominados y clases a las que asistió. Se guarda en la base de datos, así que también se puede consultar cuando no está conectado.

- `/transcript <id>` saca el expediente de alguien. Funciona para el staff, el jefe de cualquier trabajo y cualquiera de servicio en un trabajo de `transcripts.readers` (la Oficina de Aurores, la Patrulla de Seguridad Mágica y el Ministerio por defecto). El expediente sale en una tarjeta y en el chat, y al personaje se le avisa de que alguien lo ha pedido (`transcripts.notify`).
- `/showrecord <id>` le entrega tu propio expediente a alguien, para una entrevista de trabajo.

`<id>` es un número de sesión, un id de Spell-Box o un id de ciudadano (para alguien que no está conectado).

## Los relojes de arena

Los cuatro relojes de arena gigantes del Vestíbulo muestran a todos los puntos de las casas del servidor. Muchas puntuaciones simultáneas (cuarenta alumnos al salir de clase) mueven los relojes una vez y generan una escritura por casa. Por defecto solo cuentan los puntos de Spell-Box. Pon `hourglasses.gameAwards` en `"count"` para incluir también los del juego, por ejemplo de misiones individuales.

Cuando un trimestre termina con un ganador claro, sus estandartes se cuelgan en el Gran Comedor.

## La Copa de las Casas

Los puntos se van sumando durante un trimestre. Cuando el trimestre se acaba, alguien con `school.housecup` (el director o un admin) escribe `/housecup end`. El ganador se anuncia a todos los conectados, el resultado se guarda, los relojes de arena se vacían y todas las casas vuelven a empezar de cero.

`/housecup` muestra la clasificación de este trimestre y los últimos ganadores.

## Prefectos

Dale a un alumno el cargo escolar `prefect`:

```
/schoolrole <id> add prefect
```

Los prefectos pueden dar o quitar unos pocos puntos con `/prefect` (nunca a sí mismos, buen intento), poner castigos y revisar `/outofbed` en el toque de queda. Solo el staff puede levantarle un castigo a alguien.

## Asignaturas y lecciones

`config/subjects.json` tiene las clases: en qué cursos se dan, si son obligatorias (todo el mundo está matriculado), si solo se dan de noche, y las lecciones de cada una.

```json
"charms": {
  "label": "Charms",
  "years": [1, 2, 3, 4, 5, 6, 7],
  "core": true,
  "lessons": [
    {
      "id": "lumos", "label": "Wand-Lighting Charm", "year": 1, "grantsSpell": "Lumos",
      "theory": ["Wands up, everyone. A clear, steady voice: Lumos.", "And to put it out again, Nox. Lovely."]
    }
  ]
}
```

- `grantsSpell` es el hechizo que enseña la lección, a través de [`sb-spells`](/modules/sb-spells), con el nombre que le da el propio juego.
- `theory` es lo que dice el profesor durante una clase automática, una frase cada vez (hasta tres).
- `"night": true` en una asignatura significa que solo se da durante el toque de queda (Astronomía).

De serie tienes Encantamientos, Defensa Contra las Artes Oscuras, Transformaciones, Pociones, Herbología, Historia de la Magia, Vuelo, Astronomía, y las optativas Cuidado de Criaturas Mágicas, Aritmancia y Adivinación. Las optativas se abren en tercero y los alumnos las eligen con `/enroll`. Añade una asignatura y dale un lugar en `places.json` (o usa `/place set` o `/place use` con ella).

Los ids de asignatura son los que usan los trabajos en sus requisitos, así que `"newts": { "defence": "E" }` se refiere a la asignatura `defence`.

## Config

`config/school.json`:

| Ajuste | Por defecto | Qué hace |
| --- | --- | --- |
| `sorting` | `"random"` | `random`: el Sombrero decide al crear el personaje. `quiz`: el Sombrero hace [sus preguntas](#the-sorting-hat-s-questions) en el creador y decide según las respuestas. `choice`: los jugadores eligen en el creador. `staff`: un profesor los selecciona con `/sortplayer`. |
| `sortingQuiz.questions` | `6` | Con `quiz`, indica cuántas preguntas se eligen al azar de `sorting.json` para cada personaje nuevo. Con `0` se hacen todas. |
| `sortingQuiz.shuffle` | `true` | Con `quiz`, se cambia el orden de las preguntas y las respuestas cada vez. |
| `allowMatureStudents` | `false` | Deja que los personajes nuevos se salten el colegio y empiecen como graduados. |
| `studentAllowance` | `"5s"` | Paga para los alumnos... |
| `allowanceMinutes` | `15` | ...que se cobra con esta frecuencia. |
| `graduation.minYear` | `7` | Curso al que tienen que llegar para graduarse. |
| `graduation.minNewtPasses` | `0` | ÉXTASIS aprobados que hacen falta para graduarse. |
| `progression.mode` | `"auto"` | `auto`: los alumnos pasan de curso solos. `staff`: solo con `/advanceyear`. |
| `progression.classesPerYear` | `4` | Clases a las que asiste un alumno antes de pasar de curso. |
| `progression.autoExams` | `true` | Pone las notas de los TIMOS y los ÉXTASIS según las lecciones dominadas. |
| `progression.autoGraduate` | `true` | Gradúa automáticamente después de séptimo. |
| `progression.leaveFromYear` | `5` | Curso a partir del que funciona `/leaveschool`. `0` lo desactiva. |
| `maxPointsPerAward` | `50` | Máximo de puntos que puede dar o quitar un solo `/points`. |
| `day.enabled` | `true` | El ciclo de la jornada escolar. Desactivado: clases solo cuando las da el staff. |
| `day.classMinutes` | `15` | Una franja de clase, de campana a campana. |
| `day.walkMinutes` | `3` | Tiempo para llegar andando después de la campana, antes de que empiece la clase. |
| `day.blocks` | ver arriba | Los bloques del día, en orden. `{ "type": "classes", "count": 5, "from": "08:00", "meal": "breakfast" }` o `{ "type": "lunch" \| "free" \| "curfew", "minutes": 30, "from": "12:00" }`. `from` es la hora del juego a la que empieza el bloque. |
| `day.startsAt` | `"00:00"` | Hora real del día a la que empieza un ciclo. |
| `day.syncGameClock` | `true` | Lleva el reloj del juego y las mesas del Gran Comedor según la jornada escolar. |
| `day.pairings` | G+S, H+R | Casas que comparten clases. |
| `day.sectionsPerRoom` | `2` | Grupos (del mismo curso) que caben a la vez en un aula. |
| `day.autoLessons` | `true` | Las clases funcionan solas cuando ningún profesor las da. |
| `day.duelingTable` | `true` | Saca la mesa de duelo en las clases de hechizos de Defensa. |
| `timetable` | `[]` | Clases extra a horas fijas, en la hora local del servidor. |
| `classes.attendancePoints` | `5` | Puntos de casa para cada alumno que se queda hasta el final. |
| `classes.latePoints` | `0` | Puntos por llegar tarde en su lugar. Un valor negativo quita puntos. |
| `classes.lateAfterMinutes` | `2` | Minutos de clase tras los que una llegada cuenta como tarde. |
| `classes.minPresence` | `0.6` | Parte de la clase que un alumno tiene que pasar en el aula. |
| `classes.seats` | `40` | Alumnos por clase. `0` es sin límite. |
| `classes.attendInRoom` | `true` | `/attend` solo funciona en el aula (una vez configurada). |
| `classes.reminderMinutes` | `5` | Aviso previo antes de una clase fija de `timetable`. `0` lo desactiva. |
| `learning.practice` | `true` | Los hechizos necesitan práctica después de la teoría. |
| `learning.practiceCooldownSeconds` | `60` | Tiempo entre intentos de práctica. |
| `learning.studyMinutes` | `3` | Cuánto tarda `/study`. |
| `learning.studyCooldownMinutes` | `20` | Tiempo entre dos sesiones de `/study`. |
| `guidance.auto` | `true` | Los alumnos reciben la ruta dorada con cada campana, la comida y el toque de queda. |
| `curfew.graceMinutes` | `5` | Minutos de toque de queda antes de que alguien esté fuera de la cama. |
| `curfew.autoPoints` | `0` | Puntos que quita el castillo por estar fuera de la cama, una vez por noche. `0` lo deja en manos de los prefectos. |
| `hourglasses.enabled` | `true` | Los relojes de arena del Vestíbulo siguen los puntos del servidor. |
| `hourglasses.gameAwards` | `"refuse"` | `refuse` (rechazar) o `count` (contar) los puntos que reparte el propio juego. |
| `transcripts.readers` | `["auror", "mlep", "ministry"]` | Trabajos que pueden hacer `/transcript` a cualquiera estando de servicio. Los jefes de cualquier trabajo también pueden. |
| `transcripts.notify` | `true` | Avisa al personaje cuando alguien saca su expediente. |
| `prefects.roles` | `["prefect", "head_student"]` | Cargos escolares que cuentan como prefectos. |
| `prefects.maxPoints` | `5` | Máximo de puntos que un prefecto puede dar o quitar de una vez. |

Un extra fijo del horario se ve así. Añade `years` para una clase que solo tienen algunos cursos:

```json
{ "day": "saturday", "time": "18:00", "subject": "flying", "room": "the Quidditch pitch", "years": [1] }
```

`config/places.json` tiene los [lugares](#setting-up-the-classrooms): `label`, `position` (o `null`), `yaw`, `radius` en metros, `region`, el nombre propio de la sala en el juego, y `volume`, la forma de la sala (las aulas y las salas comunes vienen con las dos cosas).

## Comandos

| Comando | Quién |
| --- | --- |
| `/school` | Alumnos: tu expediente, lo que tienes listo para practicar y las clases a las que has asistido. |
| `/timetable` | La hora en Hogwarts, tu grupo y tus próximas clases. |
| `/nextclass [off\|on\|<place>]` | Alumnos: la ruta dorada a tu próxima clase (o a un lugar). |
| `/pointme` | Alumnos: hacia dónde queda tu próxima clase. |
| `/attend [subject]` | Alumnos: ocupa tu sitio en una clase que está en marcha. |
| `/practice [spell]` | Alumnos: practica un hechizo del que ya tienes la teoría. |
| `/study <subject>` | Alumnos: ponte al día con una lección en la biblioteca. |
| `/leaveschool confirm` | Alumnos, a partir de quinto: deja Hogwarts antes de tiempo. |
| `/subjects`, `/enroll <subject>` | Alumnos: ver asignaturas y apuntarse. |
| `/sort <house>` | Alumnos, solo con `"sorting": "choice"`. |
| `/showrecord <id>` | Cualquiera: entrega a alguien tu expediente de Hogwarts. |
| `/transcript <id>` | Staff, jefes de trabajos y quien esté de servicio en `transcripts.readers`. |
| `/outofbed` | Prefectos y `school.teach`: quién anda fuera tras el toque de queda. |
| `/housepoints` | Cualquiera: la clasificación. |
| `/housecup` | Cualquiera: la clasificación de este trimestre y los ganadores anteriores. |
| `/prefect <id> <+/-n> <reason>` | Prefectos. |
| `/detention <id> <reason>` | Prefectos y `school.teach`. |
| `/detention clear <id>` | `school.teach` |
| `/class start <subject> [lesson]`, `/class end <subject> [pass]`, `/class list` | `school.teach` |
| `/points <id> <+/-n> <reason>` | `school.points` |
| `/passlesson <id> <subject> <lesson>` | `school.teach` |
| `/exam <id> owl\|newt <subject> <grade>` | `school.exam` |
| `/advanceyear <id>`, `/graduate <id>` | `school.teach` |
| `/sortplayer <id> <house>` | `school.teach` |
| `/schoolrole <id> add\|remove <role>` | `school.teach` |
| `/place set <id> [radius]`, `/place clear <id>`, `/place list`, `/place here` | `school.places` |
| `/housecup end` | `school.housecup` |

`<id>` es un número de sesión (de `/id`) o un id de Spell-Box.

## Para desarrolladores

```ts
import { getSchool } from '@spellbox/sdk';

const school = getSchool();
school?.awardPoints(player, 10, 'won the duelling club');
school?.guide(player, 'next');            // the gold route to their next class
const record = await school?.transcript(citizenId);
```

Dispara `player:sorted`, `player:lessonPassed`, `player:examRecorded`, `player:yearAdvanced`, `player:graduated`, `school:classStarted`, `school:classEnded` y `school:houseCupWon` en el bus compartido.

La jornada escolar, las próximas clases, las rutas, los lugares y los expedientes también están en la API, así que podrías montar encima una pantalla de horario como es debido, una oficina de registros del Ministerio o una sala de trofeos. Todo está en la [página de la API del colegio](/api/school).

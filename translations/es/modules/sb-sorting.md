---
source: 07bf43cde6
---

# sb-sorting

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

El Sombrero Seleccionador asigna casa al azar, con preguntas o por elección. Puedes exigir la compra de material escolar.

[sb-school](/modules/sb-school) conserva la casa. Sin este módulo opcional los alumnos llegan sin casa y el equipo organiza la ceremonia.

Necesitas `sb-core`, `sb-ui` y `sb-school`. Añade `sb-sorting` después de `sb-school`.

## La Selección

- `"random"` — Al azar por defecto.
- `"quiz"` — El Sombrero revela la casa al terminar las preguntas.
- `"choice"` — Cada alumno elige.
- `"off"` — Desactiva la Selección sin quitar la carpeta.

- `"creation"` — En el [creador de personajes](/modules/sb-characters) por defecto.
- `"arrival"` — Al llegar, con un aviso y `/sort`.

Con `/newchar` el Sombrero decide sin preguntas. También recuerda la casa de los graduados de `allowMatureStudents`. Toda asignación pasa por `sb-school` y genera `player:sorted`.

## Selección en el juego

Si aún no tienes casa, usa `/sort`. El servidor decide. Si puedes elegir, también vale `/sort ravenclaw`.

### La pantalla del Sombrero

La marca indica que ya tienes suficiente. Compra lo que falte y vuelve con `/sort`. Ponte el Sombrero o selecciona un estandarte, lee los rasgos y confirma. Responde con el ratón o **1–6**. Puedes volver atrás antes de la última respuesta. Usa **Tab** y **Enter** o cierra con **Esc**. El resultado se conserva.

<figure>
  <img src="/img/sitting-supplies.webp" alt="Material escolar" loading="lazy">
  <figcaption>Material escolar</figcaption>
</figure>

<figure>
  <img src="/img/sitting-choice.webp" alt="Elige tu casa" loading="lazy">
  <figcaption>Elige tu casa</figcaption>
</figure>

<figure>
  <img src="/img/sitting-question.webp" alt="Responde a las preguntas del Sombrero para descubrir tu casa." loading="lazy">
  <figcaption>Responde a las preguntas del Sombrero para descubrir tu casa.</figcaption>
</figure>

## Preguntas del Sombrero

El primer inicio crea ocho preguntas en `config/questions.json`.

```json
{
  "id": "table",
  "question": "Hay cuatro cosas sobre una mesa. ¿Cuál coges?",
  "answers": [
    { "text": "Una espada con la hoja mellada", "houses": { "Gryffindor": 1 } },
    { "text": "Una hogaza caliente, suficiente para compartir", "houses": { "Hufflepuff": 1 } },
    { "text": "Un libro sin título", "houses": { "Ravenclaw": 1 } },
    { "text": "Un anillo de plata que encaja a la perfección", "houses": { "Slytherin": 1 } }
  ]
}
```

Cada `id` es único y admite minúsculas, números y guion bajo. Ofrece entre 2 y 6 respuestas. Una puede puntuar para varias casas, como `{"Gryffindor":2,"Slytherin":1}`. Gana la mayor puntuación. Los empates se sortean.

Solo el servidor conoce los puntos. Si ninguna respuesta puntúa para una casa, el inicio falla y señala cuál. Añade tantas preguntas como quieras. Las originales están en doce idiomas. Las tuyas se muestran tal cual.

## Primero el material escolar

Activa `supplies.required` para exigir una compra previa.

```json
"supplies": {
  "required": true,
  "items": [
    { "item": "quill", "count": 1 },
    { "item": "parchment", "count": 3 },
    { "item": "ink_bottle", "count": 1 }
  ]
}
```

Siempre se aplica `arrival` y se indica al arrancar porque aún no hay morral en el creador. Al entrar sin casa se avisa de lo que falta. El Sombrero comprueba el contenido sin retirar nada.

Usa [objetos registrados](/reference/config#items-json). El registro avisa de nombres desconocidos. [sb-shops](/modules/sb-shops) incluye pluma, pergamino y tinta en papelería. [Coloca](/guide/setting-up-locations) la tienda cerca del punto de aparición porque aún no hay sala común.

## Configuración

`config/sorting.json` · `config/questions.json`

- `mode = "random"` — Azar, preguntas, elección o desactivado.
- `when = "creation"` — Creación o llegada.
- `quiz.questions = 6` — Preguntas al azar por sesión, 0 para todas.
- `quiz.shuffle = true` — Mezcla preguntas y respuestas.
- `supplies.required = false` — Exige todo el material al llegar.
- `supplies.items` (`quill`, `parchment`, `ink_bottle`) — Una pluma, un pergamino y un tintero. Se ignora si no se exige.

## Comandos

- `/sort` — Abre la Selección para quienes no tengan casa. Con elección admite `/sort <house>`.
- `/supplies` — Todos pueden consultar la lista y sus existencias.
- `/sortplayer <id> <house>` — El equipo puede asignar o cambiar la casa.

## Actualizar desde 0.2.38 o anterior

Copia `sb-sorting` a `resources` después de `sb-school` en la lista. Al arrancar importa `sorting` y `sortingQuiz` de `sb-school/config/school.json` y las preguntas de `sb-school/config/sorting.json`. Convierte `staff` en `off`. Revisa el registro.

Después solo cuentan los dos archivos nuevos. Puedes borrar los ajustes y preguntas anteriores. Sin el módulo, los alumnos llegan sin casa. Quita los ajustes antiguos para evitar este aviso.

```
[sb-school] school.json still has "sorting": "random", but the Sorting Hat is its own resource now: sb-sorting. It isn't running, so new students arrive unsorted and staff sort them with /sortplayer <id> <house>. ...
```

## Tu propia ceremonia

Omite el módulo o usa `off`. Cada carga sin casa genera `player:needsSorting`. `getSchool().sort(player, house)` también cambia la casa del juego y genera `player:sorted`.

```ts
import { getSchool, waitForSpellBox } from '@spellbox/sdk';

waitForSpellBox().then((sb) => {
  sb.on('player:needsSorting', (player) => {
    player.notify('Primer curso, acudid al Gran Comedor a las ocho para la Selección.', 'info');
  });

  sb.commands.register('sorthat', { help: '/sorthat <id> <house>', permission: 'school.teach' }, (_staff, args, source) => {
    const student = sb.getPlayer(Number(args[0]));
    const house = ['Gryffindor', 'Hufflepuff', 'Ravenclaw', 'Slytherin'].find((h) => h.toLowerCase() === args[1]?.toLowerCase());
    if (!student || !house) return sb.sendChat(source, '/sorthat <id> <house>');
    const result = getSchool()?.sort(student, house as 'Gryffindor');
    if (result && !result.ok) sb.sendChat(source, result.reason);
  });
});
```

El creador anuncia que te asignará un profesor. Con `sb.characters.setOption('sorting', 'arrival')` anuncia al Sombrero.

## Para desarrolladores

`getSorting()` devuelve la interfaz o `undefined` si falta el módulo.

```ts
import { getSorting } from '@spellbox/sdk';

const sorting = getSorting();
sorting?.mode();                // 'random' | 'quiz' | 'choice' | 'off'
sorting?.when();                // 'creation' | 'arrival'
sorting?.supplies(player);      // [{ item, label, need, have }] | []
sorting?.hasSupplies(player);   // boolean
sorting?.open(player);          // /sort → Result
```

Usa `hasSupplies` en una tienda y `open` en un taburete con [sb-3rdeye](/modules/sb-3rdeye). No hay eventos propios. Escucha [player:sorted](/reference/events#school).

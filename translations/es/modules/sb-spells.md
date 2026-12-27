---
source: b723fe07b2
---

# sb-spells

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Lleva la cuenta de qué hechizos conoce cada personaje. Los alumnos aprenden hechizos en [`sb-school`](/modules/sb-school#learning-spells): la teoría en clase y luego la práctica con la lección de trazar con la varita del propio juego. Aprueba la práctica y el hechizo es tuyo. Los hechizos que se conceden de otra forma (`/teachspell`, tu propio código) reproducen la lección del juego al aprenderse, en los hechizos para los que ArcaneMP tiene una.

Cualquier otra cosa puede enseñar hechizos también: un libro, una misión, un tutor turbio en Hogsmeade.

```ts
import { getSpells } from '@spellbox/sdk';

getSpells()?.grant(player, 'Accio');
```

## Bloqueo de hechizos

Por defecto, los personajes solo pueden lanzar lo que de verdad han aprendido. `sb-spells` usa para esto los bloqueos de hechizos del propio juego, así que un hechizo que no conoces simplemente no está, igual que al principio del juego para un jugador.

Al retirar un hechizo, se bloquea de nuevo, desaparece de los conjuntos del personaje y se avisa al jugador («Accio se ha borrado de tu memoria.»). Al cambiar de personaje se bloquean los hechizos que solo conocía el anterior. Si el juego sigue cargando, se bloquean en cuanto esté listo.

Al aprender un hechizo se reproduce la lección del juego. Tres hechizos de un libro se reproducen en orden. Si hay una cinemática o un menú abierto, la lección espera a que termine.

Esto es lo que hace que el colegio *importe*. Un alumno de primero de verdad no puede lanzar Stupefy hasta que alguien se lo enseñe.

## Nombres de los hechizos

Los hechizos se llaman como los llama el juego: `Lumos`, `Accio`, `Levioso`, `WingardiumLeviosa`, `Reparo`, `Protego`, `Stupefy`, `Expelliarmus`, `PetrificusTotalus`, `Incendio`, `Evanesco`, etc. Usa los mismos nombres en `subjects.json`, en `starterSpells` y en el código.

Los comandos del staff ignoran las mayúsculas. `/teachspell 3 accio` enseña el mismo Accio que Encantamientos, así que nadie aprende un hechizo dos veces.

## Configuración

`config/spells.json`:

| Ajuste | Por defecto | Qué hace |
| --- | --- | --- |
| `lockSpells` | `true` | Desactívalo para que todo el mundo pueda lanzarlo todo. Los hechizos se siguen registrando. |
| `starterSpells` | `[]` | Hechizos que ya conoce cada personaje nuevo, como `["Lumos"]`. |

## Comandos

| Comando | Quién |
| --- | --- |
| `/spells` | Cualquiera: los hechizos que conoces. |
| `/teachspell <id> <spell>` | `school.teach` |
| `/forgetspell <id> <spell>` | `school.teach` |

## Para desarrolladores

```ts
const spells = getSpells();

spells?.list(player);               // ['Lumos', 'Levioso']
spells?.has(player, 'Accio');       // false
spells?.grant(player, 'Accio');     // true (false if they already knew it)
spells?.grant(player, 'Accio', { lesson: false });  // skip the game's lesson
spells?.revoke(player, 'Accio');
```

Dispara `player:spellLearned` y `player:spellForgotten`:

```ts
sb.on('player:spellLearned', (player, spell) => {
  if (spell === 'Expelliarmus') player.notify('The duelling club would like a word.');
});
```

Más en la [página de la API de hechizos](/api/spells).

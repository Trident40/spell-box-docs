---
source: b01ca2cf27
---

# sb-leveling

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Cada personaje tiene un nivel, del 1 al 100, y la única forma de subir es jugar de verdad. No quedarse ahí plantado. Jugar.

Una vez por minuto Spell-Box comprueba si de verdad estabas presente, y si lo estabas, ese minuto da PX. Con la config por defecto son unas 4 horas de juego hasta el nivel 10, un día y pico hasta el 25, unas 120 horas hasta el 50 y 500 horas hasta arriba del todo. Los primeros niveles llegan rápido para que los jugadores nuevos lo noten enseguida. Los últimos son para la gente que prácticamente vive en tu servidor.

## La subida de nivel

Subir de nivel tiene su momento como es debido. Un sello dorado se dibuja por la pantalla, el número aterriza con una explosión de chispas y un tintineo de campanita de cristal, la cámara brilla en dorado un segundo y todo el que esté cerca ve estallar la magia a tu alrededor. Un título nuevo tiene su propio sello, y las recompensas aparecen debajo.

<figure>
  <img src="/img/level-up.jpg" alt="La pantalla de subida de nivel" loading="lazy">
  <figcaption>Nivel 24. Las chispas toman los colores de tu casa.</figcaption>
</figure>

Cada diez niveles hay un hito y la cosa va a más: un anillo extra, más luz, los colores de tu casa en el brillo y un tintineo más grave y más lleno. Las subidas de nivel pasan estés donde estés y nunca te quitan el ratón ni el teclado, así que nadie se queda atascado en un menú en mitad de un duelo.

<figure>
  <img src="/img/level-up-milestone.jpg" alt="Una subida de nivel de hito con un título nuevo" loading="lazy">
  <figcaption>Nivel 30, un hito y un título nuevo.</figcaption>
</figure>

A lo largo del borde inferior de la pantalla hay una fina barra dorada de PX con tu nivel a la izquierda. Se aparta cuando el morral u otra pantalla de Spell-Box está abierta, y se vuelve gris con una nota de **Ausente** cuando tu tiempo no cuenta.

## /level

`/level` abre tu página: tu nivel y tu título, el próximo título y cuándo llega, cuánto falta para el siguiente nivel, los PX totales, el tiempo jugado, lo que has ganado en esta visita, la escalera de títulos y un Salón de la Fama con los diez mejores del servidor.

La página se actualiza mientras está abierta. Cambia de pestaña con `1` `2` `3` o las flechas y ciérrala con `Esc`. El Salón de la Fama muestra los títulos de todos, corona a los tres primeros y, si quedas fuera de los diez primeros, indica tu puesto debajo. La lista de XP reciente indica cuándo la ganaste («hace 2 min»). Al volver de una ausencia aparece «Bienvenido de nuevo». Los avisos de XP seguidos se agrupan.

<figure>
  <img src="/img/level-page.jpg" alt="La página de /level" loading="lazy">
  <figcaption>La página de /level.</figcaption>
</figure>

<figure>
  <img src="/img/level-titles.jpg" alt="La escalera de títulos" loading="lazy">
  <figcaption>Los títulos, de Polluelo a Legendario.</figcaption>
</figure>

## Por qué no sirve farmear AFK

Cada minuto se juzga por dos tipos de señales:

- **Acciones reales.** Hablar por voz, escribir en el chat, usar comandos, lanzar hechizos, usar objetos, abrir puertas o cofres, recoger botín, hacer gestos, preparar pociones, cuidar plantas, leer cartas, asistir a clase, luchar y escribir o hacer clic en cualquier pantalla de Spell-Box (morral, tienda, menú). Un dispositivo que mueve el ratón no puede simularlas.
- **Las ligeras.** Andar por ahí (el servidor comprueba tu posición por su cuenta) y mirar alrededor (la cámara girando).

Un minuto con una señal de verdad siempre cuenta. Un minuto con solo señales ligeras cuenta siempre que hayas hecho algo de verdad en los últimos 15 minutos (`afk.proofMinutes`). Alguien que va volando por ahí explorando sigue ganando. Andar solo contra una pared, correr en círculos, una tecla con peso encima o un mueve-ratones dejan de dar nada a los pocos minutos.

Tres minutos tranquilos (`afk.awayAfterMinutes`) y se te marca como **ausente**. Haz cualquier cosa de verdad y vuelves al instante.

Hay una excepción para la voz. Un micrófono abierto junto a música o un televisor transmite sin parar. Tras `afk.proofMinutes` minutos seguidos sin otra actividad, la voz deja de contar hasta que hagas otra cosa. Las conversaciones normales con pausas no se ven afectadas.

::: details ¿Qué impide que alguien lo falsee desde su cliente?
El cliente manda un pequeño informe por minuto (cuánto giró la cámara, cuánto te moviste, voz, acciones). El movimiento solo cuenta si el servidor también te vio moverte, cada número está acotado, los informes tienen límite de frecuencia y solo se usa el más reciente. Los comandos, el uso de objetos, las clases y los eventos propios del juego (puertas, botín, hechizos, peleas) los ve el servidor directamente, así que no se pueden inventar.
:::

## El nivel propio del juego

El juego tiene su propio nivel y su barra de PX, que salen en el menú de pausa y deciden cuánta salud tienes. Con `native.mirror` activado (por defecto), Spell-Box pone también tu nivel ahí, repartido sobre la escalera más corta del juego. Un personaje de nivel 100 está en el nivel máximo del juego, y la salud crece a medida que subes. El aviso de subida de nivel propio del juego se silencia para que el que veas sea el nuestro.

## Recompensas

Da algo en ciertos niveles desde la config:

```json
"rewards": {
  "10": { "purse": "5g", "message": "The Ministry has heard of you." },
  "25": { "items": { "chocolate_frog": 3 } },
  "50": { "gringotts": "100g" }
}
```

Cada recompensa se da una sola vez, al alcanzar el nivel, y aparece en la pantalla de subida de nivel. Los alumnos reciben las recompensas `gringotts` en el monedero, porque todavía no tienen cámara. Otros recursos pueden añadir las suyas con [`onLevelUp`](/api/leveling#onlevelup).

## Trabajos que piden nivel

Cualquier trabajo o banda puede pedir un nivel con `requires.level`. Mira [trabajos y bandas](/core/jobs-and-gangs#requirements).

```json
"curse_breaker": {
  "label": "Curse-Breaker",
  "open": true,
  "requires": { "stage": "graduate", "level": 20 },
  "grades": { "0": { "label": "Trainee", "pay": "30g" } }
}
```

## Config

`config/leveling.json`. Todos los campos están en la [referencia de config](/reference/config#leveling-json).

| Ajuste | Por defecto | Qué hace |
| --- | --- | --- |
| `maxLevel` | `100` | El nivel máximo. |
| `hoursToMax` | `500` | Horas de juego activo del nivel 1 hasta arriba. |
| `curve` | `2` | Lo empinada que es la subida. `1` hace que todos los niveles tarden lo mismo. Un valor más alto acelera los primeros niveles y alarga los últimos. |
| `xpPerMinute` | `10` | PX por cada minuto activo. |
| `titles` | Polluelo ... Legendario | Títulos según el nivel en el que empiezan. |
| `afk` | | Qué cuenta como estar al teclado. |
| `native.mirror` | `true` | Muestra el nivel en la barra de nivel propia del juego. |
| `celebration` | | La explosión, el sonido, el tintineo, el brillo y los anuncios para todo el servidor. |
| `bar` | `true` | La fina barra de PX de abajo. |
| `rewards` | `{}` | Recompensas por nivel. |

## Comandos

| Comando | Quién | Qué hace |
| --- | --- | --- |
| `/level` | Todo el mundo | Tu página de nivel. |
| `/leveltop` | Todo el mundo | Los diez mejores en el chat. |
| `/givexp <id> <amount> [reason]` | `admin.leveling` | Da PX. Una cantidad negativa los quita. |
| `/setlevel <id> <level>` | `admin.leveling` | Pone a alguien al principio de un nivel. |
| `/levelfx [list \| <number> \| <path>]` | `admin.leveling` | Reproduce la subida de nivel en ti mismo, con cualquier efecto del catálogo del juego. |

::: tip Elegir la explosión
`celebration.effect` viene como `"auto"`, que elige un efecto mágico del propio catálogo del juego. Escribe `/levelfx list` para ver los demás, `/levelfx 4` para probar uno en ti mismo, y pon en la config la ruta que te guste.
:::

## Para desarrolladores

La [API de niveles](/api/leveling) da PX, modifica los PX al entrar, engancha las subidas de nivel y lee el nivel de cualquiera, esté conectado o no. Eventos: `player:xpGained`, `player:levelChanged` y `player:awayChanged`.

El nivel se guarda en el personaje, en los metadatos (`leveling`: `{ level, xp, minutes }`), y la tabla `sb_leveling` guarda una copia para consultas y para el Salón de la Fama.

Para aligerar la comprobación de cada minuto, la XP por tiempo se suma al personaje cada cinco minutos. Los cambios de nivel, la XP de `addXp` y los ajustes del staff se aplican al instante para que `level` en los metadatos esté al día para los empleos. Al salir se guarda tu fila de clasificación y al volver se carga la copia más avanzada, así que no pierdes nada entre lotes. El Salón de la Fama se guarda en caché 30 segundos. Consulta la XP con `getLeveling().get(player)`, nunca directamente en los metadatos.

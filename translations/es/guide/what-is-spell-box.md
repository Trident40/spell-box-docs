---
source: 71355b862c
---

# ¿Qué es Spell-Box?

Spell-Box es un framework de rol para [ArcaneMP](https://github.com/arcane-mp), el mod multijugador de Hogwarts Legacy. Lo sueltas en la carpeta `resources` de tu servidor y ya tienes la base para un servidor de rol de verdad: cuentas, personajes, dinero, objetos, trabajos, un colegio, un banco y una API sobre la que construir el resto de tu servidor.

Quería algo que de verdad se *sintiera* como Hogwarts. Así que en Spell-Box todos los personajes empiezan como alumnos. Pasas por la Selección, vas a clase, aprendes hechizos al aprobar lecciones, ganas (o pierdes...) puntos para tu casa y te presentas a los TIMOS y los ÉXTASIS. Cuando te gradúas dejas Hogwarts atrás y empieza la vida adulta: un trabajo, un sueldo, una cámara en Gringotts.

Y tus notas te acompañan. ¿Quieres ser Auror? Más te vale tener buenos ÉXTASIS en Defensa, Encantamientos, Pociones y Transformaciones.

## Qué trae la caja

- **Cuentas propias.** Cada jugador recibe un id de Spell-Box permanente (como `SB-7KQ2MX`) y, si quieres, un inicio de sesión a pantalla completa con contraseña y PIN antes de elegir personaje. Si pierdes el PC, sigues teniendo tus personajes.
- **Personajes.** Varios por cuenta, cada uno con su propio aspecto, creados en un editor de personajes en directo.
- **Vida escolar.** Selección, una jornada escolar que funciona sola, una ruta dorada hasta cada clase, lecciones que enseñan hechizos, puntos de casa, la Copa de las Casas, exámenes y graduación. Los siete cursos caben en uno o dos días de juego.
- **Vida adulta.** Trabajos con rangos, sueldo y servicio, una bolsa de trabajo, jefes que llevan su lugar de trabajo, bandas, una cámara en Gringotts y objetos en un morral.
- **Niveles.** Cada personaje sube del 1 al 100 jugando de verdad (el tiempo AFK no cuenta), con un momento de subida de nivel que merece la espera.
- **Dinero mágico de verdad.** Galeones, sickles y knuts (17 sickles hacen un galeón, 29 knuts un sickle). Todo se guarda en knuts para que nada se redondee de forma rara, y cada movimiento de dinero queda registrado.
- **Habla el idioma de tus jugadores.** Inglés, alemán, neerlandés, español, francés, italiano, húngaro, polaco, portugués, tailandés, turco y noruego, a elegir por jugador. Mira [Idiomas](/core/languages).
- **Una API para devs que da gusto usar.** Coge un jugador, dale dinero, ponle un trabajo, escucha eventos. Todo está tipado.
- **Hecho para servidores grandes.** MySQL / MariaDB con pool de conexiones, guardados por lotes y migraciones como es debido. 300 personajes se guardan en mucho menos de una décima de segundo en un MariaDB de serie.

## Es un montón de recursos, no un mazacote

Hay un núcleo que guarda lo importante, y todo lo demás es su propio recurso encima de él. ¿No te gusta cómo se ve la pantalla de personajes? Cambia `sb-characters`. ¿Tu servidor es solo para adultos? Deja fuera `sb-school`. ¿Quieres tu propio sistema de trabajos? Tira `sb-jobs` y escribe el tuyo contra la misma API.

| Recurso | Qué hace |
| --- | --- |
| [`sb-core`](/modules/sb-core) | El corazón: cuentas, personajes, dinero, objetos, datos de trabajos, permisos, la base de datos y la API. Todo lo demás necesita este. |
| [`sb-ui`](/modules/sb-ui) | El HUD (salud, aliento, monedero, ubicación, reloj y la clase en curso), notificaciones, menús, entrada de texto y barra de progreso. |
| [`sb-login`](/modules/sb-login) | La pantalla completa de inicio de sesión, registro y PIN. |
| [`sb-characters`](/modules/sb-characters) | La selección de personaje y el creador del espejo. |
| [`sb-school`](/modules/sb-school) | Hogwarts: la Selección, las clases, los exámenes, los puntos de casa y la graduación. |
| [`sb-spells`](/modules/sb-spells) | Qué hechizos conoce cada personaje, y el bloqueo de los que no. |
| [`sb-jobs`](/modules/sb-jobs) | Servicio y sueldo, la bolsa de trabajo del Ministerio y jefes que llevan su lugar de trabajo. |
| [`sb-gringotts`](/modules/sb-gringotts) | El banco: ingresos, retiradas, transferencias entre cámaras y extractos. |
| [`sb-inventory`](/modules/sb-inventory) | El morral (**I**): objetos, la ropa que llevas, una barra rápida, baúles, cofres y el suelo. |
| [`sb-leveling`](/modules/sb-leveling) | Niveles del 1 al 100, ganados con el tiempo que de verdad pasas jugando. |
| [`sb-billboards`](/modules/sb-billboards) | Letreros, carteles, avisos y tablones en vivo en cualquier parte del mundo, puestos por el staff. |
| [`sb-shops`](/modules/sb-shops) | Mostradores de tienda: tiendas del Ministerio, tiendas que lleva un trabajo y locales que los jugadores compran con una escritura y llevan ellos mismos, con caja, empleados y una lista de "compramos". |
| [`sb-3rdeye`](/modules/sb-3rdeye) | Mantén Alt izquierdo y mira a alguien o algo para ver qué puedes hacer: presentarte, enseñar tus papeles, dar monedas u objetos, ofrecer un trabajo, dar puntos de casa. |
| [`sb-auror`](/modules/sb-auror) | Aurores y la Patrulla de Seguridad Mágica: Incarcerous, escoltar, registros, varitas, celdas, Azkaban, multas, órdenes de arresto, antecedentes penales y carteles de "se busca", todo desde la Oficina de Aurores. |
| [`sb-admin`](/modules/sb-admin) | El menú de staff (F7) y un panel web: baneos, avisos, reportes, espectar, noclip, una consola en directo y roles de staff. |

Ninguno se mete en el código de otro. Solo hablan con `sb-core` a través de su API pública y sus eventos, que es exactamente la misma API que reciben tus propios recursos.

## Cómo leer esta documentación

Depende de quién seas:

- **Tienes un servidor.** Empieza por [Instalación](/guide/installation) y luego [La primera hora en tu servidor](/guide/first-hour). La [referencia de config](/reference/config) y los [comandos](/reference/commands) son las dos páginas a las que volverás una y otra vez.
- **Quieres saber cómo funciona.** [La visión general](/core/overview) y el resto de esa sección recorren el núcleo pieza a pieza.
- **Estás creando un recurso.** Ve directo a [Tu primer recurso](/build/your-first-resource). La [sección de la API](/api/) es la lista completa de todo lo que puedes llamar.

::: tip Lo que necesitas
Un servidor de ArcaneMP en la versión 1.18.2 o más nueva, Node 22.5 o más nuevo para los scripts del servidor, y MySQL 8+ o MariaDB 10.6+. Y ya está.
:::

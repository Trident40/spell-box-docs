---
source: 926e16cca2
---

# sb-admin

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span><span class="tag staff">Staff</span></div>

Todo lo que necesita tu equipo de staff, en dos sitios: un menú en el juego (**F7**) y un panel web en tu navegador. Baneos, advertencias, expulsiones, notas, reportes de jugadores, edición de personajes (curso, casa, exámenes, trabajo, nombre y más), espectar, noclip, una consola en directo, roles de staff y reinicios del servidor. Todo acaba en un único historial por jugador, así quien entre de turno después ve qué pasó antes.

## El menú de staff

Pulsa **F7** o escribe `/admin`. Se abre un panel a la izquierda con seis pestañas (el lado del staff está en inglés, así que te las dejamos con su nombre original):

| Pestaña | Qué hay |
| --- | --- |
| **Inicio** | Activa o desactiva Noclip, Invisible, Modo dios y los números de sesión sobre las cabezas. Cúrate, teletranspórtate al marcador del mapa o copia tu posición. **Reportes pendientes** muestra los tres abiertos más recientes, cada uno con el botón *Encargarme*. |
| **Players** | Todos los conectados con su ping y su trabajo. Haz clic en uno para abrir su ficha. |
| **Reportes** | Lo que envían los jugadores con `/report`. Encárgate de uno para que lo sepan el equipo y el jugador. Ciérralo con una nota y el jugador recibirá otro aviso. |
| **History** | Cada baneo, advertencia, expulsión, nota y edición de personaje, con buscador. Hay un filtro para los baneos que siguen en vigor. |
| **Log** | Lo que hace el resto del staff, en directo. |
| **Server** | Anuncios, reinicios programados, hora del juego y clima. |

Las teclas del `1` al `6` cambian de pestaña y `/` salta a la búsqueda de jugadores. **Esc** sale primero del cuadro de texto activo y, al pulsarlo otra vez, cierra el menú. El menú se adapta bien a pantallas de 1440p y 4K.

La ficha del jugador se abre junto al menú. Arriba están los botones: mensaje, ir a, traer, devolver, espectar, congelar y curar, luego todo lo de [editar su personaje](#editing-a-character), y después advertir, expulsar, banear y nota. Debajo están sus datos (id de Spell-Box, ping, mapa, personaje, dinero, expediente escolar, nivel, hechizos, IP y posición) y su historial completo.

Los botones solo aparecen para lo que tu rol permite. Un moderador no ve Ban, por ejemplo.

### Lo que ve el jugador

- **Las advertencias** no son solo una línea en el chat. Aparece un cuadro en el centro de su pantalla, y tiene que quedarse delante unos segundos (`warns.holdSeconds`) y hacer clic en *Entendido*. Si estaba desconectado, le espera la próxima vez que entre. El historial muestra si la ha visto.
- **Congelar** le impide moverse y pone una barrita arriba en su pantalla para que sepa por qué.
- **Los anuncios** y **los mensajes del staff** aparecen arriba en la pantalla y van al chat.
- **Las expulsiones** y **los baneos** muestran el motivo en la pantalla de desconexión del juego. Un baneo también muestra su id, cuándo termina y tu enlace de apelación si pusiste uno.

Todo eso está traducido al [idioma](/core/languages) del jugador. La parte del staff está en inglés.

### Espectar

Tu cámara se desliza detrás del jugador, vaya donde vaya. **Retroceso** (o `/spectate` otra vez) lo para y te devuelve a donde estabas. Mientras espectas, nadie te ve.

### Noclip

**F8** o `/noclip`. Vuela a través de las paredes:

| Tecla | Qué hace |
| --- | --- |
| W A S D | Moverte hacia donde mira la cámara |
| Espacio | Subir |
| Ctrl | Bajar |
| Shift | Rápido |
| Alt | Lento |

Mientras está activo, nadie más te ve, nadie choca contigo y nada te hace daño. Desactívalo y te deja en el suelo debajo de donde estés.

F7 y F8 se pueden cambiar en los Controles del juego (bajo el nombre de tu servidor).

## El panel web

El panel web funciona dentro del propio sb-admin. No hay nada más que instalar.

**Entrar:** escribe `/panel` en el juego. Te llega un enlace de un solo uso al chat (y al portapapeles). Ábrelo en tu navegador y ya estás dentro, sin contraseñas que cuidar. La primera vez de todas, antes de que nadie tenga un rol, escribe `sbadmin web` en la consola del servidor. Eso te da un código con acceso completo.

**Abrirlo al exterior:** escucha en el puerto **40125**. Abre ese puerto en tu máquina (TCP), o ponlo detrás de un proxy inverso y configura `web.publicUrl` para que los enlaces apunten a la dirección correcta.

| Página | Qué hay |
| --- | --- |
| **Dashboard** | Jugadores conectados, una gráfica de jugadores de 24 horas, el pico, memoria, CPU, reportes abiertos, baneos en vigor y las últimas acciones del staff. |
| **Players** | Todos los conectados. Haz clic en uno para ver la misma ficha que en el juego. El buscador también encuentra cuentas desconectadas, así puedes banear o poner una nota a alguien que no está. |
| **Reports** | Lo mismo que en el juego, con un contador en vivo en la barra lateral. |
| **History** | Cada baneo, advertencia, expulsión, nota y edición de personaje. |
| **Live console** | El log del servidor según va pasando, y un cuadro para ejecutar comandos de consola (necesita `admin.console`). |
| **Staff activity** | Quién hizo qué, desde el juego, el panel o la consola. |
| **Staff roles** | Quién tiene qué rol. Reparte roles o quítalos (necesita `admin.roles`). |
| **Server** | Anunciar, reiniciar en unos minutos, expulsar a todos, hora del juego y clima. |

El navegador recibe directamente los cambios del panel principal, el contador de reportes y la consola en directo. Las cifras del panel llegan cada 10 segundos. No hace falta consultar continuamente.

La **consola en directo** filtra por nivel y texto, completa comandos con **Tab** y conserva el historial al recargar. Si subes, aparece un botón de líneas nuevas en vez de devolverte al final. En todo el panel, `/` salta al buscador y **Alt+1** a **Alt+8** cambian de página.

La sesión dura `web.sessionHours` horas (12). Cada 15 segundos el panel comprueba `admin.panel`. Si retiras ese rol, la persona pierde el acceso en la siguiente comprobación y sus transmisiones se cierran al instante, igual que al cerrar sesión. Los intentos de inicio tienen un límite por IP. Solo quienes tienen `admin.ban` ven las IP y los identificadores de hardware.

### Cómo se protege el panel

- El panel comprueba `Origin` y `Sec-Fetch-Site` y rechaza peticiones de otros sitios para que no puedan usar la sesión de un miembro del equipo.
- Envía los cambios en JSON o recibirás `415`. Los cuerpos de más de 64 KB reciben `413`. Cada sesión admite 120 cambios por minuto y después devuelve `429` con `Retry-After`.
- Cada respuesta lleva cabeceras de seguridad más estrictas. Si `web.publicUrl` empieza por `https://`, la cookie de sesión se marca como `Secure` y el panel envía HSTS.
- El panel solo confía en `X-Forwarded-For` si se ha configurado `web.publicUrl` y la petición viene del mismo equipo (tu proxy inverso). En caso contrario usa la dirección que ve directamente.
- Los archivos del panel se guardan en caché con una ETag y se envían comprimidos con Brotli o gzip para que se abra rápido incluso con una conexión lenta.

::: details Si trabajas con la API del panel
El flujo en directo envía `hello` al conectar, `logs` (un lote de líneas de consola en lugar de una sola con `log`), `stats` (cifras del panel cada 10 segundos) y `counts` (reportes abiertos). `GET /api/counts` devuelve las mismas cifras y `GET /api/dashboard?points=N` añade los últimos `N` puntos de la gráfica de jugadores. En el juego, los callbacks `sb-admin:open` y `sb-admin:refresh` ahora incluyen `latestReports`.
:::

## Editar un personaje

Abre la ficha de alguien y toda la parte central va de su personaje. Funciona con cualquiera que tenga un personaje en juego, desde el menú F7 o desde el panel web.

| Grupo | Botones | Permiso |
| --- | --- | --- |
| **Personaje** | Nombre y datos (nombre y apellido, bruja o mago, fecha de nacimiento, nacionalidad). La selección de personaje los guarda y le devuelve a su lista de personajes. | `admin.character` |
| **Hogwarts** | Curso (del 1 al 7), Casa (o sin seleccionar), Graduar / Volver a Hogwarts, Exámenes (poner o quitar cualquier TIMO o ÉXTASIS), Puntos de casa, Cargo escolar (prefecto, delegado, capitán de quidditch o uno que escribas tú) | `admin.school` |
| **Magia** | Hechizos (enseñar uno o quitarlo), Nivel (poner un nivel, o dar o quitar PX) | `admin.spells`, `admin.level` |
| **Trabajo** | Trabajo (cualquier trabajo de `jobs.json`, cualquier rango), Quitar trabajo, De servicio / Fuera de servicio, Grupo (aparece cuando has configurado bandas) | `admin.jobs` |
| **Dinero y objetos** | Dinero (dar, quitar o poner una cuenta en una cantidad), Objeto (dar o quitar) | `admin.money`, `admin.items` |

Son anulaciones del staff, así que las reglas del colegio y de los trabajos no se meten por medio. Puedes pasar a alguien de segundo a sexto, anotar un ÉXTASIS a alguien que nunca se presentó, devolver a un graduado al colegio o hacer auror a uno de primero. Algunas cosas siguen aplicándose: el rango de un trabajo tiene que existir, los nombres siguen las mismas reglas que en el creador de personajes, y los puntos de casa solo van a alumnos ya seleccionados (cuentan para la Copa de las Casas).

Lo que hace cada cambio por debajo:

- **Curso** pasa sus clases a las asignaturas del nuevo curso y reinicia la cuenta de clases para el siguiente. En un graduado solo cambia el último curso de su expediente.
- **Graduar** termina sus clases y sus cargos escolares, igual que al salir a través de sb-school. **Volver a Hogwarts** le hace alumno otra vez en el curso de su expediente. Su trabajo y su dinero se quedan como están.
- **Casa** pasa por la Selección, así que cualquier cosa que escuche `player:sorted` se entera. Los puntos que ganó se quedan con su casa anterior.
- **Quitar trabajo** le devuelve al trabajo por defecto (`jobs.default` en core.json, `unemployed` de serie).
- **Poner un nivel** se salta las recompensas de subida de nivel. Dar PX reproduce la subida de nivel como siempre.

El jugador recibe una pequeña nota en pantalla para la mayoría de los cambios ("Un miembro del staff te pasó al curso 4"), en su propio idioma. Los hechizos, los puntos de casa y los PX ya se lo dicen por su cuenta.

Cada cambio se apunta dos veces. Aparece en directo en la pestaña **Log**, y se guarda en el historial del jugador como una **edición** con un id `E-`, diciendo lo que había antes y después (`year 2 → 6`, `Unemployed → Auror · Head Auror`). Así sigue ahí después de un reinicio, aparece en su ficha junto a sus advertencias y baneos, y la pestaña History puede filtrar solo las ediciones.

## Baneos

```
/ban 4 3d Duping Galleons through the satchel
/ban SB-7KQ2MX perm Hacking
/unban B-7KQ2MX Appeal accepted
```

Los tiempos son `30m`, `6h`, `3d`, `2w`, `1mo` o `perm`. Puedes banear a alguien desconectado por su id de Spell-Box, desde el chat o desde el buscador del panel web.

Cada baneo, advertencia, expulsión, nota y edición de personaje recibe un id corto: `B-` para baneos, `W-` advertencias, `K-` expulsiones, `N-` notas, `E-` ediciones. Los jugadores lo citan cuando apelan, y `/unban` lo acepta.

Los baneos van pegados a la cuenta de Spell-Box. Con `bans.matchHardware` activado (por defecto) también se pegan al id de hardware del PC, así que una cuenta nueva no sirve para saltárselos. Si un jugador baneado aparece con una cuenta nueva, esa cuenta se añade al baneo. `bans.matchIp` hace lo mismo con las direcciones IP. Viene desactivado, porque la gente comparte casa, redes de la universidad y operadoras de móvil.

Nadie más puede expulsar, banear ni congelar al dueño del servidor.

## Reportes

Cualquier jugador puede escribir:

```
/report someone is flying a broom through the library
/report 4 keeps casting Depulso at people in Hogsmeade
```

Un número al principio identifica al jugador. El equipo conectado lo recibe al instante en ambos paneles. Si no hay nadie, queda guardado en Reportes y en **Reportes pendientes** de Inicio. El jugador recibe un aviso cuando alguien se encarga. No se puede volver a cerrar un reporte cerrado, aunque intervengan dos personas. El tiempo de espera (`reports.cooldownSeconds`) evita el envío masivo.

## Reinicios

`/restartin 15` (o la pestaña Server) hace una cuenta atrás y avisa a todos en pantalla en los minutos de `restarts.warnAt`. Al llegar a cero se guarda a todo el mundo y, con `restarts.exit` activado, el proceso del servidor se para, así tu host o tu gestor de procesos lo vuelve a levantar. `/restartin cancel` lo anula.

Para reinicios diarios, pon horas en `restarts.times`, como `["06:00", "18:00"]` (con el reloj del servidor).

## Roles

Los roles viven en el `core.json` de sb-core ([Permisos](/core/permissions)). De serie:

- `owner` y `admin` pueden hacer todo lo de aquí.
- `moderator` cubre el día a día: el menú, jugadores, expulsar, advertir, notas, historial, reportes, mensajes, espectar, congelar, teletransportar, curar, noclip e ids. Nada de baneos, dinero, objetos, edición de personajes ni controles del servidor.

Todos los permisos que usa sb-admin están en la [página de permisos](/reference/permissions).

## Comandos

`<id>` es el número de sesión del jugador (lo ve con `/id`). La mayoría de los comandos también aceptan un id de Spell-Box. Las cantidades se escriben así: `5g 3s`.

| Comando | Permiso |
| --- | --- |
| `/admin` | `admin.panel` |
| `/panel` | `admin.web` |
| `/kick <id> <reason>` | `admin.kick` |
| `/warn <id> <reason>` | `admin.warn` |
| `/ban <id> <time> <reason>` | `admin.ban` |
| `/unban <ban id> [reason]` | `admin.ban` |
| `/note <id> <text>` | `admin.notes` |
| `/dm <id> <message>` | `admin.dm` |
| `/announce <message>` | `admin.announce` |
| `/goto <id>`, `/bring <id>`, `/sendback <id>` | `admin.teleport` |
| `/tp <x> <y> <z>`, `/tpm` (tu marcador del mapa) | `admin.teleport` |
| `/spectate [id]` | `admin.spectate` |
| `/freeze <id>` | `admin.freeze` |
| `/heal [id]` | `admin.heal` |
| `/invisible`, `/god` | `admin.ghost` |
| `/ids` | `admin.ids` |
| `/settime <hour> [minute]`, `/setweather <name>` | `admin.world` |
| `/restartin <minutes> [reason]`, `/restartin cancel` | `admin.server` |
| `/givemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/takemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/setmoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/giveitem <id> <item> [count]` | `admin.items` |
| `/takeitem <id> <item> [count]` | `admin.items` |
| `/setyear <id> <1-7>` | `admin.school` |
| `/sethouse <id> <house or none>` | `admin.school` |
| `/setstage <id> student\|graduate` | `admin.school` |
| `/setexam <id> owl\|newt <subject> <O\|E\|A\|P\|D\|T\|none>` | `admin.school` |
| `/removejob <id>` | `admin.jobs` |
| `/setname <id> <first name> <last name>` | `admin.character` |
| `/charselect <id>` | `admin.character` |
| `/getloc [note]` | `admin.getloc` |
| `/noclip` | `admin.noclip` |
| `/report [id] <what happened>` | todo el mundo |

El dinero que el staff da, quita o fija va al registro de dinero marcado como concesión, retirada o ajuste de admin, así se distingue fácilmente de lo que han ganado los jugadores.

Para poner un trabajo, un grupo o un nivel desde el chat siguen estando `/setjob`, `/setgang` (sb-jobs) y `/setlevel`, `/givexp` (sb-leveling). `/setjob` desde el chat comprueba los requisitos del trabajo; la ficha del jugador no.

Si sb-school lleva la jornada escolar, su reloj recupera la hora en su siguiente tic después de un `/settime`.

### `/getloc`

Escribe dónde estás y hacia dónde miras, tal como las configs de Spell-Box esperan un sitio:

```json
"position": { "x": 1200, "y": -340, "z": 85 }, "yaw": 90
```

Va directo a tu portapapeles, y también sale en la consola del servidor, con tu nota si pusiste una. Así puedes ir marcando sitios por ahí (`/getloc owlery door`, `/getloc three broomsticks bar`) y copiarlos del log más tarde.

## Consola del servidor

```
sbadmin players
sbadmin kick <who> <reason>
sbadmin warn <who> <reason>
sbadmin ban <who> <time> <reason>
sbadmin unban <ban id>
sbadmin bans
sbadmin announce <text>
sbadmin restart <minutes>|cancel
sbadmin web
sbadmin role add <who> <role>
sbadmin role remove <who> <role>
```

`<who>` es un id de Spell-Box, un nombre de cuenta o un número de sesión.

## Config

`config/admin.json` se escribe la primera vez que arranca el servidor. Todos los ajustes están en la [página de config](/reference/config#sb-admin).

## Para tus propios recursos

Un anticheat, un bot de Discord o cualquier otra cosa puede banear, advertir y leer el historial a través de la [API de admin](/api/admin). Cada acción del staff dispara además [`admin:action`](/reference/events#admin), y cada reporte dispara `admin:report`.

## Dónde están los demás comandos de staff

Los comandos de staff van con el módulo al que pertenecen, así que solo tienes los de lo que tienes en marcha:

| Para | Mira en |
| --- | --- |
| Cuentas: desbloquear, restablecer, desvincular | [sb-core](/modules/sb-core#commands) |
| Colegio: clases, puntos, exámenes, Selección | [sb-school](/modules/sb-school#commands) |
| Hechizos: enseñar y olvidar | [sb-spells](/modules/sb-spells#commands) |
| Trabajos y bandas: `/setjob`, `/setgang` | [sb-jobs](/modules/sb-jobs#commands) |
| La pantalla de personajes: `/creatorspot` | [sb-characters](/modules/sb-characters#commands) |

O míralos todos en una sola página: [Comandos](/reference/commands).

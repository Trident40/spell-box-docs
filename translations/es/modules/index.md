---
source: 4abad7a456
---

# Los módulos

Spell-Box consta de dieciséis recursos. Uno es el núcleo y los otros quince funcionan sobre él. Usa todos para la experiencia completa, o elige los que quieras.

<div class="cards">
  <a class="card" href="./sb-core"><b>sb-core</b><span>El corazón de todo. Cuentas, personajes, dinero, la base de datos y la API. Obligatorio.</span></a>
  <a class="card" href="./sb-ui"><b>sb-ui</b><span>El HUD (salud, aliento, monedero, reloj, la clase que toca), notificaciones, menús, cuadros de texto y barra de progreso.</span></a>
  <a class="card" href="./sb-login"><b>sb-login</b><span>La puerta del castillo: inicio de sesión, registro y el teclado del PIN.</span></a>
  <a class="card" href="./sb-characters"><b>sb-characters</b><span>La selección de personaje y el creador del espejo.</span></a>
  <a class="card" href="./sb-school"><b>sb-school</b><span>La Selección, las clases, los puntos de casa, los exámenes y la graduación.</span></a>
  <a class="card" href="./sb-sorting"><b>sb-sorting</b><span>El Sombrero Seleccionador asigna casa al azar, con preguntas o por elección. Puedes exigir la compra de material escolar.</span></a>
  <a class="card" href="./sb-spells"><b>sb-spells</b><span>Qué hechizos conoce cada personaje, y el bloqueo del resto.</span></a>
  <a class="card" href="./sb-jobs"><b>sb-jobs</b><span>Servicio, sueldos, el tablón de empleo del Ministerio y los jefes.</span></a>
  <a class="card" href="./sb-gringotts"><b>sb-gringotts</b><span>El banco: ingresos, retiradas, transferencias, extractos.</span></a>
  <a class="card" href="./sb-inventory"><b>sb-inventory</b><span>El morral: objetos, ropa, una barra rápida, baúles y cofres.</span></a>
  <a class="card" href="./sb-leveling"><b>sb-leveling</b><span>Niveles del 1 al 100 según el tiempo que de verdad pasas jugando, con un buen momento de subida de nivel.</span></a>
  <a class="card" href="./sb-billboards"><b>sb-billboards</b><span>Carteles, pósteres y tablones en directo en cualquier parte del mundo, colocados por el staff con un contorno fantasma.</span></a>
  <a class="card" href="./sb-owlpost"><b>sb-owlpost</b><span>Escribe cartas desde cualquier lugar y envía paquetes desde una oficina de correos por lechuza.</span></a>
  <a class="card" href="./sb-mirrors"><b>sb-mirrors</b><span>Intercambia nombres, deja mensajes y responde llamadas por escrito.</span></a>
  <a class="card" href="./sb-ministry"><b>sb-ministry</b><span>Expide y comprueba licencias de aparición y escoba y permisos comerciales.</span></a>
  <a class="card" href="./sb-shops"><b>sb-shops</b><span>Mostradores para comprar y vender: tiendas del Ministerio, tiendas llevadas por un trabajo y locales que los jugadores compran con una escritura.</span></a>
  <a class="card" href="./sb-3rdeye"><b>sb-3rdeye</b><span>Mantén Alt izquierdo, mira a alguien o algo y elige qué hacer. Con interacciones entre jugadores incluidas.</span></a>
  <a class="card" href="./sb-auror"><b>sb-auror</b><span>Aurores y la Patrulla: Incarcerous, registros, celdas, Azkaban, multas, órdenes de busca y antecedentes penales.</span></a>
  <a class="card" href="./sb-admin"><b>sb-admin</b><span>El menú de staff (F7) y un panel web: baneos, avisos, reportes, espectar, noclip, una consola en directo y roles de staff.</span></a>
</div>

## ¿Qué pasa si dejo uno fuera?

Todo excepto `sb-core` es opcional, y los demás están escritos para apañárselas cuando falta un vecino.

| Sin | Pierdes | Conviene saber |
| --- | --- | --- |
| `sb-ui` | El HUD (salud, aire, monedero, reloj, seguimiento), avisos, menús, campos de entrada y barras de progreso. | Al abrir un menú se recibe `null` tras dos minutos. `sb-jobs`, `sb-gringotts` y `sb-shops` dependen de un recurso llamado `sb-ui` y no arrancan sin él. Si usas tu propia interfaz, conserva el nombre y la exportación. |
| `sb-login` | La página de inicio de sesión. | Pon también `accounts.login` a `false` en `core.json`, o los jugadores no tendrán dónde iniciar sesión. |
| `sb-characters` | La selección de personaje y el creador. | Necesitas *algo* para elegir personaje. Escribe el tuyo con `sb.characters`. |
| `sb-school` | Todo lo de Hogwarts. | Pon `characters.startingStage` a `"graduate"` para un servidor solo de adultos. |
| `sb-sorting` | El Sombrero Seleccionador, `/sort`, `/supplies` | Los alumnos llegan sin casa. Usa `/sortplayer` o una ceremonia propia. |
| `sb-spells` | El seguimiento y los bloqueos de hechizos. | Todo el mundo puede lanzarlo todo, y las lecciones dejan de enseñar hechizos. |
| `sb-jobs` | El servicio, los sueldos, el tablón de empleo, las herramientas de jefe. | Los trabajos siguen existiendo como datos en el núcleo, así que `player.setJob` sigue funcionando. |
| `sb-gringotts` | Los comandos del banco y la página del mostrador. | Los saldos de las cámaras siguen ahí, pero no hay mostrador al que acudir. |
| `sb-inventory` | La pantalla del morral, la ropa, los alijos y `/give`. | Los objetos siguen existiendo y se pueden usar a través de la API. |
| `sb-leveling` | Los niveles, la barra de XP, `/level` y el momento de subir de nivel. | Todo el mundo cuenta como nivel 1, así que los trabajos que piden un `requires.level` más alto quedan fuera de alcance. |
| `sb-billboards` | Los tablones en el mundo y `/billboard`. | Nada más lo usa. Los tablones ya colocados se quedan guardados para cuando vuelva. |
| `sb-owlpost` | Cartas y recogida de paquetes. | Las cartas y los paquetes guardados esperan hasta que vuelva a arrancar el módulo. |
| `sb-mirrors` | Intercambia nombres, deja mensajes y responde llamadas por escrito. | Las llamadas terminan. Los contactos y mensajes se conservan. |
| `sb-ministry` | Expide y comprueba licencias de aparición y escoba y permisos comerciales. | Los registros se conservan sin acceso al módulo. |
| `sb-shops` | Los mostradores de tienda, las cajas, las escrituras y `/shop`. | Nada más lo necesita. Las tiendas, el género y las cajas se quedan guardados para cuando vuelva. |
| `sb-3rdeye` | El ojo, y las opciones de jugador incluidas (presentarse, documentos, monedas, objetos, ofertas de trabajo, puntos de casa). | `/give`, `/hire`, `/prefect` y los demás comandos siguen haciendo lo mismo. Los recursos que añaden opciones al ojo se las saltan cuando `getThirdEye()` es `undefined`. |
| `sb-auror` | El orden público: inmovilizar, la Oficina de Aurores, las celdas, Azkaban, las multas, las órdenes de busca y los antecedentes. | Los trabajos de Auror y de la Patrulla siguen existiendo y cobrando, solo que no pueden arrestar a nadie. Los demás recursos comprueban `getAuror()` primero. |
| `sb-admin` | El menú de staff, el panel web, los baneos, avisos, reportes y los comandos de staff de esa página. | Tendrás que poner tu id de Spell-Box en `permissions.owners` a mano, y los roles solo se podrán repartir editando la base de datos. |

## Quién necesita a quién

Todos los módulos dependen de `sb-core`. Aparte de eso:

- Todo lo que abre un menú o una barra de progreso quiere que `sb-ui` lo dibuje.
- `sb-jobs`, `sb-gringotts` y `sb-shops` tienen páginas propias con el estilo de Spell-Box y necesitan `sb-ui` en marcha. Arrancan automáticamente después.
- `sb-school` enseña hechizos a través de `sb-spells` cuando está.
- Las opciones de jugador de `sb-3rdeye` se apoyan en `sb-inventory`, `sb-jobs` y `sb-school`, y cada una solo aparece cuando el módulo que necesita está en marcha.
- `sb-jobs` paga los sueldos en la cámara esté o no `sb-gringotts` en marcha.
- `sb-shops` llena las estanterías desde el morral de `sb-inventory`, cobra de la cámara a través de las cuentas de `sb-gringotts`, lleva las tiendas de oficio con trabajos de `sb-jobs` y pone sus mostradores en el ojo de `sb-3rdeye` (`/shop` funciona sin él).
- `sb-billboards` rellena los tablones de la Copa de las Casas con datos de `sb-school` cuando está.
- `sb-auror` pone sus opciones en `sb-3rdeye`, registra a través de `sb-inventory`, cobra las multas de la cámara a través de `sb-gringotts`, cuelga carteles de busca y captura en los tablones de `sb-billboards` y escribe en el registro de `sb-admin`, cada cosa solo cuando ese módulo está en marcha.

Ninguno importa código de otro. Cuando uno usa a otro, lo hace a través de la API pública y comprueba antes que esté, igual que [deberían hacer tus recursos](/build/your-first-resource#using-the-other-modules).

## Cada módulo tiene su propia configuración

Los módulos que tienen ajustes crean una carpeta `config/` dentro de su propia carpeta de recurso la primera vez que se ejecutan. Todos los archivos y todos los campos están en la [referencia de configuración](/reference/config).

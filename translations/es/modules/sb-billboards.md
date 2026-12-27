---
source: 602e1ce5ce
---

# sb-billboards

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Pon tus propios letreros, carteles, avisos y tablones en vivo en cualquier parte del mundo. Solo para el staff.

Colocar uno se siente como construir en un juego de supervivencia: abre el panel, elige qué va en el tablón, dale a **Place in the world** y un contorno dorado brillante sigue tu punto de mira. Se queda plano en las paredes, de pie en el suelo y colgando del techo. Gíralo con la rueda del ratón, cámbiale el tamaño, súbelo o bájalo un poco, haz clic y ya está puesto para todos. Mientras apuntas también ves la malla de verdad con la imagen ya puesta (esa solo la ves tú).

Por debajo, cada tablón es una malla que el servidor genera para todos, y el juego de cada jugador le pinta la imagen encima con la API `Billboards` de ArcaneMP (1.18.2+). El material conserva la iluminación del propio juego, así que parece que siempre ha estado ahí.

<figure>
  <img src="/img/billboard-placing.jpg" alt="Colocando un tablón: la barra de controles" loading="lazy">
  <figcaption>Colocando un tablón. La barra dice a qué está pegado y qué tamaño tiene.</figcaption>
</figure>

## Qué puede mostrar un tablón

| Tipo | Qué es | Formatos |
| --- | --- | --- |
| **Diseño** | Uno de los tablones incluidos, rellenado desde el panel: Aviso, cartel de Se busca, letrero de tienda, portada de El Profeta, clasificación de la Copa de las Casas (en vivo). Están animados (luz de vela sobre pergamino, pan de oro que pilla la luz, fotos que se mueven, arena cayendo en los relojes de las casas). Desmarca *Animated* para uno fijo. | - |
| **Enlace a imagen** | Tu propia imagen de la web, por enlace. Los enlaces a páginas de Imgur también funcionan (en un álbum, abre la imagen y copia su propio enlace). | PNG, JPEG, **GIF (animado)**, WebP, SVG, AVIF, BMP. Los `.gifv` de Imgur y los clips cortos `mp4`/`webm` se reproducen en bucle y sin sonido. |
| **Imagen del servidor** | Un archivo en `sb-billboards/images/` de tu servidor. Reinicia el recurso después de añadir uno. | PNG, JPEG, BMP (es lo que el juego carga como textura normal, así que aquí no hay GIF animados: usa un enlace a imagen para eso) |
| **Página web** | Cualquier página `https://`, dibujada en vivo. Nadie puede hacer clic en ella. | Lo que haga la página |

<figure>
  <img src="/img/billboard-designs.jpg" alt="Los cinco diseños de tablón incluidos" loading="lazy">
  <figcaption>Los diseños incluidos: Aviso, cartel de Se busca, El Profeta, letrero de tienda y la Copa de las Casas en vivo.</figcaption>
</figure>

La forma de la imagen importa: una imagen 2:1 en un letrero 2:1 queda bien, una cuadrada se recorta (o se le ponen franjas si eliges *Whole picture*).

## Modelos de tablón (lee esto primero)

Un tablón necesita una malla del juego que pueda llevar una imagen: un letrero, un cuadro, un cartel. Spell-Box no trae rutas de mallas, porque prefiero que elijas unas que existan de verdad en tu build a que te fíes de una suposición. Lleva diez segundos:

1. `/billboard` → **Models** → **Pick from the world**.
2. Apunta a un letrero o un cuadro que forme parte del mundo (una caja azul muestra lo que has pillado) y haz clic.
3. Ponle un nombre y dale a **Save model**.

Spell-Box lee la malla y su tamaño del juego y adivina hacia dónde mira. Si un tablón colocado sale del revés, dale a **Flip** en el modelo; si la imagen no aparece, prueba los otros nombres de textura (`Diffuse Map` en letreros, `Diffuse` en cuadros) o la ranura 1. Arreglar un modelo mueve todos los tablones que lo usan, así que nunca tienes que rehacerlos.

<figure>
  <img src="/img/billboard-model.jpg" alt="Editando un modelo de tablón" loading="lazy">
  <figcaption>Un modelo elegido del mundo. Flip arregla uno que sale del revés.</figcaption>
</figure>

También puedes poner los modelos en `config/billboards.json` si los quieres bajo control de versiones.

## Controles al colocar

| Tecla | Qué hace |
| --- | --- |
| Clic izquierdo / Enter | Ponerlo |
| Shift + clic izquierdo | Ponerlo y colocar otro igual |
| Rueda del ratón, Q / E | Girar (mantén Shift para 1°) |
| Z / X | Más pequeño / más grande |
| R / F | Subir / bajar (Shift para 1 cm) |
| G | Ajustar a superficies sí/no (con no, se queda en el aire delante de ti) |
| T | Restablecer giro y altura |
| Mantener Alt | Andar por ahí sin salir de la herramienta |
| Clic derecho / Retroceso | Cancelar |

Tu personaje no se mueve ni lanza hechizos mientras colocas (la cámara sí), así que los clics no disparan hechizos contra la pared.

El contorno es dorado en un buen sitio, rojo si no hay dónde fijarlo y violeta si has desactivado el ajuste. Al mover un cartel, una línea tenue señala la posición actual.

## El panel

`/billboard` abre el panel. **Boards** lista los carteles por cercanía con Edit, Move, Copy y Take down. Busca con `/` por nombre, contenido, modelo, ID y mapa. En **New board** rellenas los datos y ves el resultado en directo antes de colocarlo. **Models** lista las mallas disponibles.

<figure>
  <img src="/img/billboard-panel.jpg" alt="El panel de tablones" loading="lazy">
  <figcaption>/billboard: todos los tablones, del más cercano al más lejano.</figcaption>
</figure>

<figure>
  <img src="/img/billboard-edit.jpg" alt="Editando un tablón con una vista previa en vivo" loading="lazy">
  <figcaption>Editando un tablón, con una vista previa en vivo a la derecha.</figcaption>
</figure>

### Modificar carteles ya colocados

- **Edit** (o mira el cartel y escribe `/billboard`) cambia contenido, nombre y tamaño. **Adjust where it hangs** permite girarlo 15° en ambos sentidos, darle la vuelta o subirlo y bajarlo 10 cm sin descolgarlo.
- **Move** lo recoge con la herramienta de colocación. **Copy** coloca una copia.
- **Undo** (arriba o Ctrl+Z en el panel) deshace tus cambios sucesivos, ya sea colocar, editar, mover o quitar. Un cartel recuperado conserva su ID. Cada miembro del equipo tiene su historial de `undoSteps` pasos, que se borra al salir o reiniciar el servidor.
- El formulario valida mientras escribes y conserva el borrador al redibujar el panel o cambiar de pestaña.
- Al pegar un enlace, el panel carga la imagen, indica si funciona y cuánto mide y elige el formato adecuado. Avisa de enlaces temporales (Discord) o indirectos (resultados de Google, Pinterest, Drive).

## Comandos

| Comando | Quién | Qué |
| --- | --- | --- |
| `/billboard` (también `/billboards`, `/bb`) | `admin.billboards` | Abre el panel. Si antes miras un tablón, se abre directamente en ese tablón. |
| `sbbillboards list` | consola del servidor | Todos los tablones con su id |
| `sbbillboards remove <id>` | consola del servidor | Quita uno |

El rol `admin` ya tiene `admin.*`, así que los admins lo tienen.

## Cómo llegan los carteles a los jugadores

Al entrar, el juego recibe todos los carteles y luego solo los cambios. Dibuja primero los más cercanos en grupos pequeños para evitar tirones en calles concurridas. Las imágenes del servidor llegan hasta `drawDistance` y los carteles en vivo hasta `webRange`. Los límites simultáneos son `clientBudget` carteles y `maxLivePages` páginas activas. Los ya visibles tienen un pequeño margen para evitar parpadeos en el límite.

Al mover o redimensionar un cartel se desplaza la malla sin perder la imagen. Solo se vuelve a crear al girarla o cambiar de mapa.

## Config

`config/billboards.json` (se escribe con los valores por defecto en el primer arranque):

| Ajuste | Por defecto | Qué hace |
| --- | --- | --- |
| `maxBoards` | `200` | Máximo de tablones en el servidor. El juego de cada jugador dibuja como mucho 256 texturas personalizadas, sumando todos los recursos. |
| `allowImageLinks` | `true` | El staff puede usar imágenes por enlace. |
| `allowUrls` | `true` | El staff puede poner páginas web externas en los tablones. |
| `streamRange` | `30000` | Los jugadores a esta distancia (cm) reciben la malla de un tablón. |
| `drawDistance` | `20000` | Más allá de esto (cm) los jugadores dejan de dibujar un tablón. `0` no deja de dibujarlo nunca. |
| `webRange` | `3000` | Los tablones en vivo (diseños, enlaces a imagen, páginas web) solo funcionan para los jugadores a esta distancia (cm). Cada tablón en vivo es un pequeño navegador en segundo plano, así que no te pases. Las imágenes del servidor no hacen caso de esto. |
| `collision` | `true` | Los jugadores chocan con los tablones. |
| `ghostMesh` | `true` | Muestra a quien coloca la malla de verdad mientras apunta, no solo el contorno. |
| `houseCupSeconds` | `60` | Cada cuánto miran la clasificación los tablones de la Copa de las Casas. `0` lo desactiva. |
| `clientBudget` | `200` | Máximo de carteles visibles por jugador, empezando por los más cercanos. Deja margen para otros recursos, pues entre todos disponen de 256 texturas propias por jugador. |
| `maxLivePages` | `24` | Máximo de carteles en vivo simultáneos (diseños, enlaces a imágenes, páginas web) por jugador, los más cercanos primero. |
| `undoSteps` | `20` | Cuántos cambios propios puede deshacer cada miembro del equipo. `0` desactiva la opción. |
| `models` | `{}` | Modelos de tablón por nombre: `{ "mesh", "slot", "parameter", "size": { "width", "height", "depth" }, "pivotUp", "faceYaw", "material"? }` |

Los tablones y los modelos elegidos en el juego viven en la base de datos (`sb_billboards`, `sb_billboard_models`). La referencia de config completa está en [la página de config](/reference/config#billboards-json).

## Para desarrolladores

Otros recursos también pueden poner tablones, cambiarlos y quitarlos. Mira [la API de Billboards](/api/billboards).

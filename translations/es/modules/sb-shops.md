---
source: 6bc6db8e11
---

# sb-shops

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Mostradores a los que los jugadores se acercan para gastarse sus galeones. Hay tres tipos:

- **Tiendas del Ministerio.** Las pone el staff y llena los estantes a partir de una lista de precios. El género nunca se agota y las monedas salen de la economía, así que van bien para lo básico: dulces, pergamino, alguna que otra Wiggenweld.
- **Tiendas de oficio.** Las lleva un trabajo de `jobs.json` (el Boticario, Las Tres Escobas, el Fabricante de varitas). Cualquiera con ese trabajo llena los estantes desde su morral, los rangos altos ponen los precios y el jefe se queda la recaudación. Desde la pestaña **Personal** del mostrador, el jefe contrata, asciende, degrada y despide con las mismas reglas que en `/boss` de sb-jobs.
- **Tiendas con escritura.** Locales vacíos con una escritura a la venta. Quien la compra pasa a ser el **Propietario**: llena los estantes, pone los precios, contrata a su propio personal y se queda la caja. Puede traspasar la escritura a otra persona por un precio o revendérsela al Ministerio.

Cada venta en una tienda de oficio o con escritura va a la caja de la propia tienda, menos la tasa comercial del Ministerio (un 5 % por defecto). La caja tiene un libro de cuentas, así el dueño ve quién vendió qué y quién sacó dinero.

## En el mostrador

Mantén Alt izquierdo y mira el mostrador (sb-3rdeye), o quédate allí y escribe `/shop`.

| Opción | Quién la ve |
| --- | --- |
| Mirar los estantes | Todo el mundo (no en locales vacíos) |
| Vender a la tienda | Todo el mundo, cuando la tienda compra algo |
| Trastienda | El personal de la tienda, y el staff con `admin.shops` |
| Leer la escritura | Todo el mundo, en locales que están en venta |

La página del mostrador tiene pestañas para todo lo que se te permite hacer: **Estantes** (una cesta, pagando desde tu monedero o tu cámara de Gringotts), **Compramos**, **Trastienda** (género desde tu morral, precios, la lista de "compramos", el cartel de Abierto/Cerrado), **Caja**, **Personal** y **Escritura**.

Los precios se ven en galeones de oro, sickles de plata y knuts de bronce. El campo muestra lo que has escrito («5 galeones, 3 sickles») antes de guardar.

Haz clic en un artículo para añadir uno a la cesta, Mayús y clic para cinco o clic derecho para quitar uno. Cada fila tiene **−** / **+** y un campo de cantidad. Ves cuánto te quedará o te falta. **Compramos** ofrece el mismo selector con **Todo** y el botón de venta indica cuánto cobrarás.

Con `1` a `6` cambias de pestaña, con `/` buscas en los estantes y con `Esc` cierras el mostrador. Todos los que lo tengan abierto ven al instante las compras, ventas y reposiciones.

<figure>
  <img src="/img/shop-shelves.jpg" alt="El mostrador: estantes y una cesta" loading="lazy">
  <figcaption>El mostrador. Llena una cesta y paga desde tu monedero o tu cámara.</figcaption>
</figure>

<figure>
  <img src="/img/shop-stock.jpg" alt="La trastienda: género desde tu morral" loading="lazy">
  <figcaption>La trastienda. Saca cosas de tu morral y ponles precio.</figcaption>
</figure>

## Quién puede hacer qué

| | Dependiente | Tendero | Encargado | Propietario / jefe |
| --- | --- | --- | --- | --- |
| Poner género en los estantes y retirarlo | ✓ | ✓ | ✓ | ✓ |
| Poner precios y la lista de "compramos", girar el cartel | | ✓ | ✓ | ✓ |
| Ver la caja y su libro de cuentas, ingresar dinero | | | ✓ | ✓ |
| Contratar, ascender, degradar y despedir (rangos inferiores) | | | ✓ | ✓ (jefes de oficio mediante sb-jobs) |
| Sacar dinero de la caja, traspasar o vender la escritura | | | | ✓ |

En las tiendas de oficio los rangos salen del trabajo: el rango 0 es dependiente, los rangos superiores son tenderos y el rango `isBoss` del trabajo es el jefe. El staff con `admin.shops` puede llevar los estantes y el personal de cualquier tienda, pero no puede vaciar la caja de nadie.

El personal nuevo empieza como Dependiente y debe aceptar la oferta. Todos pueden dimitir en Personal. En las tiendas de oficio los dependientes solo pueden consultar la lista y usar su propio botón de dimisión.

Cada venta, pago y cambio de escritura se guarda junto a su apunte en una sola transacción. Así cuadran la caja y su historial. Solo puede haber una oferta abierta por escritura.

<figure>
  <img src="/img/shop-till.jpg" alt="La caja y su libro de cuentas" loading="lazy">
  <figcaption>La caja. Cada venta, la tasa y quién sacó dinero.</figcaption>
</figure>

## Vender a una tienda

La lista de "compramos" es por donde se enchufan la artesanía y las pociones: alguien prepara diez Pociones Edurus, se las vende al Boticario al precio que ofrece y el Boticario las pone a la venta. La tienda paga de su caja (las tiendas del Ministerio pagan de la nada), y cada línea puede tener un límite ("quiere 10") o aceptar cualquier cantidad.

<figure>
  <img src="/img/shop-deed.jpg" alt="La escritura de una tienda en venta" loading="lazy">
  <figcaption>Un local vacío. Lee la escritura y es tuyo por el precio que pone.</figcaption>
</figure>

## Comandos

| Comando | Quién |
| --- | --- |
| `/shop` | Abre el mostrador en el que estás |
| `/myshops` | Las tiendas en las que trabajas. Los encargados para arriba tienen la caja y el personal desde cualquier sitio |
| `/shopadmin create` | Pone una tienda donde estás (pregunta el tipo, la lista de precios, el trabajo o el precio de la escritura, y el nombre) |
| `/shopadmin list`, `open <id>` | Todas las tiendas; abre la trastienda de cualquier tienda desde cualquier sitio |
| `/shopadmin move <id>`, `rename <id> <name>`, `reach <id> <cm>`, `price <id> <amount>` | Cambia una tienda puesta en el juego |
| `/shopadmin setowner <id> <player>`, `evict <id>` | Da una escritura a alguien, o se la quita (recibe la caja y el precio completo de la escritura, y los estantes se vacían) |
| `/shopadmin remove <id>` | Quita una tienda (primero desaloja a su Propietario) |

Todos los comandos `/shopadmin` necesitan el permiso `admin.shops`.

## Config

`config/shops.json`. Todos los campos están en la [referencia de config](/reference/config#shops-json).

| Ajuste | Por defecto | Qué hace |
| --- | --- | --- |
| `levy` | `0.05` | La parte del Ministerio en cada venta de las tiendas de oficio y con escritura (de 0 a 0.5). `0` la desactiva. |
| `deedRefund` | `0.5` | Cuánto del precio de la escritura devuelve el Ministerio cuando un Propietario vende el local. |
| `maxDeeds` | `1` | Cuántas escrituras puede tener un personaje. |
| `reach` | `300` | A qué distancia del mostrador tienes que estar, en cm. |
| `maxPrice` | `"10000g"` | Lo máximo que puede costar cualquier cosa. |
| `maxListings` | `40` | Líneas en los estantes de una tienda (y en su lista de "compramos"). |
| `defaultDeedPrice` | `"500g"` | Lo que cuesta una escritura nueva cuando el staff no dice nada. |
| `catalogues` | Honeydukes, Las Tres Escobas, Scrivenshaft, Pociones J. Pippin | Listas de precios para las tiendas del Ministerio: `{ "label": "...", "items": { "chocolate_frog": "7s" } }`. |
| `shops` | `[]` | Tiendas escritas en la config en vez de puestas en el juego: `{ "id", "label", "kind", "spot": { "area", "x", "y", "z" }, "catalogue" \| "job" \| "deedPrice", "reach" }`. Usa `/getloc` en el mostrador para el sitio. |

Los precios aceptan galeones, sickles y knuts: `"1g 2s 10k"`, `"7s"`, o un número a secas de galeones.

Las listas de precios iniciales venden algunas cosas que no están en el `items.json` de sb-core, así que sb-shops las añade: Grageas Bertie Bott de todos los sabores, Diablillos de pimienta, Pirulís ácidos, Agua de branquialgas, un Frasco de tinta, y las Pociones Edurus y Máxima. Un objeto con el mismo nombre en tu `items.json` siempre gana.

## Para desarrolladores

Otros recursos pueden llenar estantes, ingresar en cajas, frenar una venta o cambiar un precio. Mira la [API de tiendas](/api/shops) para el export `shops`, y la [referencia de eventos](/reference/events#shops) para `shop:purchased`, `shop:sold` y `shop:deedChanged`.

Si creas tu propio mostrador, el servidor envía `shops:refresh` con la vista actualizada a quienes tengan la tienda abierta cada vez que cambian los estantes, la caja o el personal.

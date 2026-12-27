---
source: f9ae81db8f
---

# sb-inventory

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Tu morral, tu ropa y cada baúl y cofre del mundo, todo en una sola pantalla. Pulsa **I** (cámbiala en Controles, en la sección con el nombre de tu servidor) o escribe `/inventory`. Como el inventario propio del juego está bloqueado, la I abre el nuestro.

<figure>
  <img src="/img/satchel.jpg" alt="El morral, el espejo y un baúl escolar" loading="lazy">
  <figcaption>El morral, el espejo y un baúl escolar al lado.</figcaption>
</figure>

La pantalla tiene tres partes:

- **El morral**, a la izquierda. 40 huecos, una barra de peso, tu monedero, un buscador y pestañas para filtrar por tipo (comida, pociones, libros, ropa...).
- **El espejo**, en el centro. Un reflejo en vivo de tu personaje con un hueco para cada cosa que te puedes poner: sombrero, cara, cuello, guantes, túnica, atuendo y varita. Arrastra el espejo para girar, y cambia entre cuerpo entero, cintura y cara.
- **El panel lateral**, a la derecha. Lo que tengas cerca: un baúl, un cofre compartido o lo que alguien haya dejado tirado en el suelo. Suelta cosas en el espacio vacío para dejarlas ahí.

Debajo del espejo está la **barra rápida**: los cinco primeros huecos del morral, asignados por defecto a **5 6 7 8 9** (del 1 al 4 ya lanzan tus hechizos). Pulsa una tecla para usar lo que haya en ese hueco sin abrir nada.

## Mover cosas

| Haz esto | Y |
| --- | --- |
| Arrastrar | Mover, apilar o intercambiar. Funciona entre morral, huecos de ropa, alijo y suelo. |
| Shift + arrastrar | Mueve la mitad del montón. |
| Ctrl + clic | Movimiento rápido al otro lado (morral ↔ alijo, o ponértelo). |
| Doble clic | Usarlo, ponértelo, quitártelo o cogerlo. |
| Clic derecho | Todo lo demás: usar, ponerse, dividir, dar, soltar o desvanecerlo para siempre (*Evanesco*). |
| Tecla rápida (5 a 9) | Con la bolsa abierta, apunta a un objeto para asignarlo a esa casilla. En otro lugar usa lo que contiene. |
| `/` o Ctrl + F | Busca por nombre, tipo o descripción. Esc borra la búsqueda. |

**Ordenar**, junto al buscador, combina pilas iguales y ordena la bolsa por tipo y nombre sin alterar la barra rápida. El panel lateral ofrece **Cogerlo todo** para llevarte lo que quepa, incluso parte de una pila demasiado pesada, y **Ordenar**. En baúles y cofres, **Guardar iguales** añade tus objetos a las pilas correspondientes ya guardadas.

Al arrastrar, la barra de peso anticipa el resultado («Caben 2 kg más» o «Sobran 300 g» en rojo). Las ranuras incompatibles y los destinos con exceso de peso se iluminan en rojo antes de soltar. Al dividir o dar, elige la cantidad con **1**, **Mitad** o **Todo**.

Quien mire el mismo cofre o los mismos objetos del suelo verá los cambios al instante. Lo que te den aparecerá enseguida en la bolsa abierta.

<figure>
  <img src="/img/satchel-menu.jpg" alt="Clic derecho sobre una capa en el morral" loading="lazy">
  <figcaption>Haz clic derecho en cualquier cosa para ver la lista completa.</figcaption>
</figure>

Todo se comprueba en el servidor. La página solo pide; sb-core decide. Nada se duplica, por muy rápido que haga clic quien sea, y al dar algo el objeto sale de tu morral antes de llegar al suyo (si tiene los bolsillos llenos, vuelve directamente a ti).

Alguien a quien han atado con Incarcerous ([sb-auror](/modules/sb-auror)) puede mirar en su morral, pero no puede mover, usar, soltar, dar ni ponerse nada hasta que le desaten. Tus propios recursos pueden comprobar lo mismo con `player.metadata.get('restrained')`.

## La ropa ahora son objetos

Las páginas de Inventario y Equipo propias del juego están en gris (`blockGameMenus`), así que el morral es la única forma de vestirse. Túnicas, sombreros, bufandas, todo, son objetos de verdad: los puedes llevar, cambiar, vender y perder.

La primera vez que un personaje juega con esto, lo que lleve puesto se convierte en objetos y se le pone (`takeWornClothes`), para que nadie entre desnudo. A partir de ahí, lo que llevas es lo que hay en tus huecos y nada más. Si el juego te cambia la ropa a nuestras espaldas, se te vuelve a poner la tuya.

Por defecto la ropa puesta es **solo estética** (`gearStats: false`): un sombrero bonito no da defensa ni rasgos extra. Cámbialo a `true` si quieres recuperar las estadísticas de equipo del juego.

### wardrobe.json

`config/wardrobe.json` es la lista de cosas que se pueden poner. Se escribe la primera vez que arranca el servidor, con un conjunto inicial (túnicas escolares, bufandas de las casas, unos cuantos sombreros, gafas, guantes de Herbología y demás). Cada entrada apunta a un GearID del juego:

```json
{
  "robe_traditional": { "label": "Traditional School Robe", "slot": "back", "id": "Back_001", "weight": 900 },
  "scarf_house": { "label": "Striped House Scarf", "slot": "neck", "id": "Neck_001", "weight": 200 }
}
```

Los huecos son `head`, `face`, `neck`, `hands`, `back` (túnicas y capas), `outfit` (el uniforme o atuendo de debajo) y `wand` (un *estilo* de varita).

¿No sabes el id? Póntelo en el juego y escribe `/wardrobe worn`, o búscalo con `/gearids scarf`. Luego `/wardrobe add neck Neck_014 Woollen Scarf` lo añade al archivo por ti.

A veces el juego añade algo al final de un id (`/wardrobe worn` puede decir `Outfit_002_Basic`). Es la misma pieza que `Outfit_002`, y las dos formas funcionan en todas partes. Cualquier cosa que alguien lleve puesta y que aún no esté en el archivo se añade sola, con su nombre propio del juego ("Common Victorian Garb"), así que pocas veces tendrás que poner nombres tú.

También puedes darle a cualquier objeto del `items.json` de sb-core un campo `gear` (`{ "slot": "head", "id": "Head_015" }`) y pasa a poder ponerse. Lo que se puede poner no se apila.

## Alijos y el suelo

Ponte donde quieras uno y escribe:

```
/stash add gryffindor_trunks 30 personal Your school trunk house=gryffindor stage=student
/stash add ministry_chest 50 shared Evidence locker job=auror
/stash add flat_wardrobe 40 personal Wardrobe stage=adult
```

`personal` quiere decir que cada uno tiene su propio baúl privado en ese sitio. `shared` es un cofre en el que todos pueden meter la mano. `job=` y `house=` lo limitan a un trabajo o a una casa, y `stage=student` o `stage=adult` a alumnos o a quienes ya han dejado Hogwarts (así los baúles del dormitorio se quedan en el colegio y el almacén de adultos es para adultos). Combínalos como quieras. El nombre es lo que escribas al final, no se añade nada por tu cuenta. `/stash list` los muestra y `/stash remove <id>` quita uno (lo que hay dentro se conserva, así que si lo vuelves a poner con el mismo id vuelve todo).

Los depósitos se guardan en la base de datos (`sb_stashes` y `sb_stash_items`). El primer cambio en un baúl se escribe al instante. Los siguientes se agrupan unos 750 ms después para evitar una escritura por casilla. Al detenerse el recurso guarda todo lo pendiente. Al desconectarte guarda tus baúles y los libera de la memoria. Los objetos del suelo desaparecen tras `ground.minutes` minutos sin tocarlos o al reiniciar el servidor.

## Imágenes de los objetos {#item-pictures}

Para cada objeto, el morral prueba en este orden:

1. `images/<item>.png` en la carpeta de este recurso (mete ahí las tuyas, git las ignora)
2. el `image` del objeto en `items.json`. `cdn:items/drinks/wy_bottle_of_butterbeer.webp` quiere decir "del CDN de iconos"
3. para la ropa, la imagen que le toca en el CDN de iconos, elegida por GearID, género y casa
4. nuestro propio iconito de línea para ese hueco o tipo de objeto

Las imágenes vienen de **[hogwarts-icons](https://github.com/denizwp/hogwarts-icons) de [denizwp](https://github.com/denizwp)**. Mil gracias por reunirlas y dejarnos usarlas. Se cargan directamente desde su CDN cuando se abre el morral y no se copia nada a este repo. Pon `icons.cdn` a `""` si prefieres no usarlas (o apúntalo a tu propio espejo).

## Config

`config/inventory.json`:

| Ajuste | Por defecto | Qué hace |
| --- | --- | --- |
| `maxWeight` | `25000` | Cuánto puede llevar un personaje, en gramos. `0` es sin límite. La ropa puesta no cuenta. |
| `hotbar` | `5` | Cuántos de los primeros huecos del morral forman la barra rápida (de 0 a 10). |
| `gearStats` | `false` | `false`: la ropa es solo estética. `true`: conserva las estadísticas y rasgos del juego. |
| `blockGameMenus` | `true` | Pone en gris las páginas de Inventario y Equipo propias del juego. |
| `mirrorLight` | `1.8` | Lo iluminado que se ve tu personaje en el espejo. `1` es la luz de estudio propia del juego. |
| `takeWornClothes` | `true` | En la primera carga de un personaje, convierte en objetos lo que lleva puesto. |
| `giveReach` | `400` | A qué distancia tienes que estar para darle algo a alguien, en cm. |
| `stashReach` | `250` | Alcance por defecto de los alijos colocados con `/stash`, en cm. |
| `icons.cdn` | `"https://cdn.tools.deniz.cyou/icons/"` | De dónde se cargan las imágenes de los objetos. `""` lo desactiva. |
| `ground.enabled` | `true` | Deja que la gente suelte cosas en el suelo. |
| `ground.reach` | `250` | A qué distancia tiene que estar un montón para verlo, en cm. |
| `ground.minutes` | `30` | Los montones que nadie toca desaparecen pasado este tiempo. |
| `ground.slots` | `30` | Cuánto cabe en un montón. |

## Comandos

| Comando | Quién | Qué hace |
| --- | --- | --- |
| `/inventory` | todo el mundo | Abre el morral (la I también). |
| `/give <id> <slot> [count]` | todo el mundo | Le da algo a alguien que esté cerca. |
| `/stash add\|remove\|list` | `admin.stashes` | Coloca, quita y lista baúles y cofres. |
| `/gearids [filter]` | `admin.items` | Los ids de ropa del juego. |
| `/wardrobe add <slot> <GearID> <label>` | `admin.items` | Hace que algo se pueda poner. |
| `/wardrobe worn` | `admin.items` | Lo que llevas puesto ahora mismo, como GearIDs. |
| `/wardrobe check` | `admin.items` | Te vuelve a poner la ropa del morral y dice en el chat exactamente qué ha rechazado el juego. |

## Para desarrolladores

Todo lo que añades con `player.items.add` o `sb.items.define` aparece solo en el morral. Los movimientos por hueco también están en el jugador: `player.items.at(slot)`, `take(slot, count)`, `put(item, slot)` y `move(from, to, count)` (mira [la API del jugador](/api/player#items)).

Si necesitas el propio morral, exporta esto:

```ts
const inv = Imports('sb-inventory');

inv.equipment(player);              // { back: 'robe_traditional', neck: 'scarf_house' }
inv.equip(player, 12);              // put on what's in satchel slot 12
inv.unequip(player, 'head');        // back into the satchel
inv.weight(player);                 // grams

// A stash your resource opens itself, like a Gringotts vault or a shop's back room
inv.defineStash({ id: 'vault_713', label: 'Vault 713', personal: true, slots: 20 });
await inv.openStash(player, 'vault_713');
inv.closeStash(player, 'vault_713'); // when they walk away from the counter

inv.refresh(player);                // your resource changed their satchel: show it if it's open
await inv.flush();                  // write every trunk that's waiting to be saved
```

`refresh(player)` actualiza la bolsa abierta si tu recurso modifica su contenido sin que lo detecte. `flush()` escribe los cambios pendientes antes de que consultes `sb_stash_items` directamente.

### Si creas tu propia pantalla de bolsa

La página usa estas llamadas al servidor, `sb-inventory:open`, `move`, `quick`, `use`, `unequip`, `give`, `drop`, `destroy`, `side`, `sort`, `takeAll`, `stow`, `close`. Al abrir con `{ diff: true }` recibes solo los cambios (`delta`) tras cada acción. Mientras esté abierta, el servidor envía `inventory:delta` si alguien toca el mismo cofre o recibes dinero. Sin esa opción llega la `view` completa para mantener la compatibilidad. Envía `close` al cerrar para detener las actualizaciones.

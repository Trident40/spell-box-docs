---
source: 1c34a8f97f
---

# Objetos

Los objetos son las cosas que lleva un personaje en su morral. `sb-core` es el dueño de la lista y de las ranuras; [`sb-inventory`](/modules/sb-inventory) es la pantalla que ven los jugadores.

## Qué es un objeto

Cada objeto tiene una definición:

| Campo | Significa |
| --- | --- |
| `label` | El nombre que ven los jugadores: `"Chocolate Frog"`. |
| `weight` | En gramos. |
| `stack` | Si caben varios en una ranura. |
| `usable` | Si se puede usar. |
| `consume` | Si se gasta uno después de usarlo con éxito. |
| `description` | Opcional. Se muestra en el morral. |
| `image` | Opcional. Una imagen para el morral: una URL, o `cdn:<path>` para una del [CDN de iconos](/modules/sb-inventory#item-pictures). |
| `category` | Opcional. En qué pestaña del morral aparece: `food`, `potion`, `ingredient`, `book`, `document`, `tool`, `clothing`, `wand`, `valuable` o `misc`. |
| `gear` | Opcional. Hace que se pueda [llevar puesto](#wearables): `{ "slot": "head", "id": "Head_015" }`. |

## De dónde salen los objetos

De dos sitios, y el orden importa.

**1. `items.json`.** La lista del dueño del servidor, en `sb-core/config/items.json`:

```json
{
  "chocolate_frog": {
    "label": "Chocolate Frog", "weight": 50, "stack": true,
    "usable": true, "consume": true,
    "description": "Comes with a collectable card."
  }
}
```

**2. Los recursos.** Tu recurso puede añadir los suyos, así nadie tiene que editar un archivo para instalarlo:

```ts
sb.items.define('sugar_quill', {
  label: 'Sugar Quill', weight: 10, stack: true, usable: true, consume: true,
  description: 'Looks like a quill. Tastes much better.',
});
```

Si un dueño ya tiene un objeto con ese nombre en `items.json`, **gana el suyo** y `define` devuelve `false`. Es a propósito. El dueño tiene la última palabra en su servidor, y así puede renombrar o reequilibrar tu objeto sin tocar tu código.

## Ropa y accesorios

Dale a un objeto un campo `gear` y se podrá poner desde el [morral](/modules/sb-inventory). `slot` es uno de `head`, `face`, `neck`, `hands`, `back` (túnicas y capas), `outfit` (el uniforme o la vestimenta) o `wand` (un estilo de varita), e `id` es el GearID del juego para esa pieza:

```json
{
  "hat_first_year": {
    "label": "First-Year Hat", "weight": 300, "stack": false, "category": "clothing",
    "gear": { "slot": "head", "id": "Head_015" }
  }
}
```

La ropa no se apila, porque cada pieza es una prenda distinta. Casi nunca tendrás que escribirlas a mano: sb-inventory guarda su propia lista en `wardrobe.json`, y `/wardrobe add` la rellena por ti.

## Dar y quitar

```ts
player.items.add('butterbeer', 2);       // false if it won't fit
player.items.remove('butterbeer', 1);    // false if they haven't got one
player.items.count('butterbeer');        // 1
player.items.list();                     // every slot: [{ slot, name, count, metadata }]
```

Si necesitas trabajar con ranuras concretas (un banco de fabricación, la recompra de una tienda):

```ts
player.items.at(4);                      // what's in slot 4, or null
player.items.take(4, 2);                 // takes 2 out of slot 4 and hands them back to you
player.items.put(item, 9);               // into slot 9 (merges if it's the same thing), or the first free slot
player.items.move(4, 9, 1);              // move, merge or swap, like dragging in the satchel
```

`add` también acepta metadatos, para cuando dos objetos iguales no son realmente lo mismo:

```ts
player.items.add('wand_holly', 1, { core: 'phoenix feather', length: '11"' });
```

Comprueba siempre lo que devuelve `add` antes de quedarte con el dinero de alguien. Si lleva los bolsillos llenos, devuélvele las monedas:

```ts
if (!player.items.add('sugar_quill', 1)) {
  player.money.add('purse', price, 'Honeydukes refund: pockets full');
  return player.notify('Your pockets are full.', 'error');
}
```

## Hacer que un objeto haga algo

Registra lo que pasa cuando se usa:

```ts
sb.items.useable('sugar_quill', (player, slot) => {
  player.notify('Sweet. Nobody noticed you chewing it in class.');
});
```

Devuelve `false` y el uso se cancela, así que el objeto no se gasta:

```ts
sb.items.useable('wiggenweld_potion', (player) => {
  if (isAtFullHealth(player)) {
    player.notify("You're feeling fine already.");
    return false;
  }
  heal(player);
});
```

Cuando se usa un objeto con `consume: true` y tu handler no lo cancela, se quita uno por ti. Después se dispara `player:itemUsed` para quien más quiera enterarse.

También puedes usar un objeto en nombre de un jugador, como si lo hubiera hecho él:

```ts
await sb.items.use(player, 4);   // slot 4
```

## Consultar objetos

```ts
sb.items.get('butterbeer');   // the definition, or undefined
sb.items.all();               // everything, from items.json and from resources
```

## Lo que viene de serie

Ranas de chocolate, zumo de calabaza, cerveza de mantequilla, poción Wiggenweld, *El libro reglamentario de hechizos*, plumas, pergamino, un permiso para visitar Hogsmeade y una licencia de Aparición, casi todos con una imagen de [hogwarts-icons](https://github.com/denizwp/hogwarts-icons) de denizwp. La ropa sale del `wardrobe.json` de sb-inventory. Son un punto de partida. Bórralos, renómbralos, añade doscientos más.

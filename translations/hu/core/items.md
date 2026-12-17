---
source: 1c34a8f97f
---

# Tárgyak

A tárgyak azok a dolgok, amelyek egy karakter táskájában vannak. A listát és a helyeket a `sb-core` birtokolja, a [`sb-inventory`](/modules/sb-inventory) pedig az a képernyő, amit a játékosok látnak.

## Mi az a tárgy

Minden tárgynak van egy definíciója:

| Mező | Jelentése |
| --- | --- |
| `label` | A név, amit a játékosok látnak: `"Chocolate Frog"`. |
| `weight` | Grammban. |
| `stack` | Elfér-e több egy helyen. |
| `usable` | Használható-e egyáltalán. |
| `consume` | Elfogy-e egy darab egy sikeres használat után. |
| `description` | Opcionális. A táskában jelenik meg. |
| `image` | Opcionális. Egy kép a táskához: egy URL, vagy `cdn:<path>` az [ikon-CDN](/modules/sb-inventory#item-pictures) egyik képéhez. |
| `category` | Opcionális. Melyik táskafül alatt van: `food`, `potion`, `ingredient`, `book`, `document`, `tool`, `clothing`, `wand`, `valuable` vagy `misc`. |
| `gear` | Opcionális. [Viselhetővé](#wearables) teszi: `{ "slot": "head", "id": "Head_015" }`. |

## Honnan jönnek a tárgyak

Két helyről, és a sorrend számít.

**1. `items.json`.** A szervertulajdonos listája, a `sb-core/config/items.json` fájlban:

```json
{
  "chocolate_frog": {
    "label": "Chocolate Frog", "weight": 50, "stack": true,
    "usable": true, "consume": true,
    "description": "Comes with a collectable card."
  }
}
```

**2. Erőforrások.** Az erőforrásod felvehet saját tárgyakat, így senkinek sem kell fájlt szerkesztenie a telepítéséhez:

```ts
sb.items.define('sugar_quill', {
  label: 'Sugar Quill', weight: 10, stack: true, usable: true, consume: true,
  description: 'Looks like a quill. Tastes much better.',
});
```

Ha a tulajdonosnak már van ilyen nevű tárgya az `items.json`-ban, **az övé nyer**, és a `define` `false`-t ad vissza. Ez szándékos. A saját szerverükön a tulajdonosoké az utolsó szó, és így át tudják nevezni vagy hangolni a tárgyadat anélkül, hogy a kódodhoz nyúlnának.

## Viselhető tárgyak

Adj egy tárgynak `gear` mezőt, és viselhető lesz a [táskából](/modules/sb-inventory). A `slot` értéke `head`, `face`, `neck`, `hands`, `back` (talárok és köpenyek), `outfit` (az egyenruha vagy öltözet) vagy `wand` (egy pálcastílus) lehet, az `id` pedig a hozzá tartozó GearID a játékban:

```json
{
  "hat_first_year": {
    "label": "First-Year Hat", "weight": 300, "stack": false, "category": "clothing",
    "gear": { "slot": "head", "id": "Head_015" }
  }
}
```

A viselhető tárgyak nem halmozhatók, mert mindegyik egy önálló ruhadarab. Legtöbbször nem kézzel írod ezeket: az sb-inventory a saját listáját a `wardrobe.json`-ban tartja, és a `/wardrobe add` kitölti helyetted.

## Adás és elvétel

```ts
player.items.add('butterbeer', 2);       // false if it won't fit
player.items.remove('butterbeer', 1);    // false if they haven't got one
player.items.count('butterbeer');        // 1
player.items.list();                     // every slot: [{ slot, name, count, metadata }]
```

Ha pontos helyekkel kell dolgoznod (egy barkácsasztal, egy bolti visszavásárlás):

```ts
player.items.at(4);                      // what's in slot 4, or null
player.items.take(4, 2);                 // takes 2 out of slot 4 and hands them back to you
player.items.put(item, 9);               // into slot 9 (merges if it's the same thing), or the first free slot
player.items.move(4, 9, 1);              // move, merge or swap, like dragging in the satchel
```

Az `add` metadatát is kaphat, arra az esetre, ha ugyanannak a tárgynak két darabja valójában nem ugyanaz:

```ts
player.items.add('wand_holly', 1, { core: 'phoenix feather', length: '11"' });
```

Mindig nézd meg, mit ad vissza az `add`, mielőtt elveszed valakinek a pénzét. Ha tele vannak a zsebei, add vissza az érméket:

```ts
if (!player.items.add('sugar_quill', 1)) {
  player.money.add('purse', price, 'Honeydukes refund: pockets full');
  return player.notify('Your pockets are full.', 'error');
}
```

## Hogy egy tárgy csináljon is valamit

Regisztráld, mi történjen, amikor használják:

```ts
sb.items.useable('sugar_quill', (player, slot) => {
  player.notify('Sweet. Nobody noticed you chewing it in class.');
});
```

Ha `false`-t adsz vissza, a használat megszakad, így a tárgy nem fogy el:

```ts
sb.items.useable('wiggenweld_potion', (player) => {
  if (isAtFullHealth(player)) {
    player.notify("You're feeling fine already.");
    return false;
  }
  heal(player);
});
```

Ha egy `consume: true` tárgyat használnak, és a kezelőd nem szakítja meg, egy darab automatikusan levonódik. Utána lefut a `player:itemUsed`, mindenkinek, aki tudni szeretne róla.

Egy tárgyat a játékos nevében is használhatsz, mintha ő maga tette volna:

```ts
await sb.items.use(player, 4);   // slot 4
```

## Keresés

```ts
sb.items.get('butterbeer');   // the definition, or undefined
sb.items.all();               // everything, from items.json and from resources
```

## Ami alapból jön

Csokibéka, töklé, vajsör, Wiggenweld-főzet, a *Varázslástan alapfokon*, penna, pergamen, roxmortsi kimenőengedély és hoppanálási engedély, a legtöbb egy képpel a [hogwarts-icons](https://github.com/denizwp/hogwarts-icons) gyűjteményből, denizwp munkája. A ruhák az sb-inventory `wardrobe.json` fájljából jönnek. Ezek csak kiindulópontok. Töröld őket, nevezd át őket, adj hozzá még kétszázat.

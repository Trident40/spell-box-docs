---
source: 1c34a8f97f
---

# Przedmioty

Przedmioty to rzeczy w torbie postaci. `sb-core` zarządza listą i slotami; [`sb-inventory`](/modules/sb-inventory) to ekran, który widzą gracze.

## Czym jest przedmiot

Każdy przedmiot ma definicję:

| Pole | Znaczy |
| --- | --- |
| `label` | Nazwa, którą widzą gracze: `"Chocolate Frog"`. |
| `weight` | W gramach. |
| `stack` | Czy kilka sztuk mieści się w jednym slocie. |
| `usable` | Czy w ogóle da się go użyć. |
| `consume` | Czy jedna sztuka znika po udanym użyciu. |
| `description` | Opcjonalne. Pokazywane w torbie. |
| `image` | Opcjonalne. Obrazek do torby: URL albo `cdn:<path>` dla obrazka z [CDN-u ikon](/modules/sb-inventory#item-pictures). |
| `category` | Opcjonalne. Pod którą zakładką torby leży: `food`, `potion`, `ingredient`, `book`, `document`, `tool`, `clothing`, `wand`, `valuable` albo `misc`. |
| `gear` | Opcjonalne. Sprawia, że da się go [nosić](#wearables): `{ "slot": "head", "id": "Head_015" }`. |

## Skąd biorą się przedmioty

Z dwóch miejsc, a kolejność ma znaczenie.

**1. `items.json`.** Lista właściciela serwera, w `sb-core/config/items.json`:

```json
{
  "chocolate_frog": {
    "label": "Chocolate Frog", "weight": 50, "stack": true,
    "usable": true, "consume": true,
    "description": "Comes with a collectable card."
  }
}
```

**2. Zasoby.** Twój zasób może dodać własne, więc nikt nie musi edytować pliku, żeby go zainstalować:

```ts
sb.items.define('sugar_quill', {
  label: 'Sugar Quill', weight: 10, stack: true, usable: true, consume: true,
  description: 'Looks like a quill. Tastes much better.',
});
```

Jeśli właściciel ma już w `items.json` przedmiot o tej nazwie, **wygrywa jego wersja**, a `define` zwraca `false`. To celowe. Właściciel ma ostatnie słowo na własnym serwerze i dzięki temu może zmienić nazwę albo balans twojego przedmiotu bez dotykania twojego kodu.

## Rzeczy do noszenia

Daj przedmiotowi pole `gear`, a będzie go można założyć z [torby](/modules/sb-inventory). `slot` to jedno z: `head`, `face`, `neck`, `hands`, `back` (szaty i peleryny), `outfit` (mundurek albo strój) lub `wand` (styl różdżki), a `id` to GearID z gry:

```json
{
  "hat_first_year": {
    "label": "First-Year Hat", "weight": 300, "stack": false, "category": "clothing",
    "gear": { "slot": "head", "id": "Head_015" }
  }
}
```

Rzeczy do noszenia się nie stackują, bo każda to osobna część garderoby. Zwykle nie będziesz ich pisać ręcznie: sb-inventory trzyma własną listę w `wardrobe.json`, a `/wardrobe add` wypełnia ją za ciebie.

## Dawanie i zabieranie

```ts
player.items.add('butterbeer', 2);       // false if it won't fit
player.items.remove('butterbeer', 1);    // false if they haven't got one
player.items.count('butterbeer');        // 1
player.items.list();                     // every slot: [{ slot, name, count, metadata }]
```

Jeśli musisz pracować na konkretnych slotach (warsztat, odkup w sklepie):

```ts
player.items.at(4);                      // what's in slot 4, or null
player.items.take(4, 2);                 // takes 2 out of slot 4 and hands them back to you
player.items.put(item, 9);               // into slot 9 (merges if it's the same thing), or the first free slot
player.items.move(4, 9, 1);              // move, merge or swap, like dragging in the satchel
```

`add` przyjmuje też metadata, na wypadek gdy dwa takie same przedmioty nie są tak naprawdę takie same:

```ts
player.items.add('wand_holly', 1, { core: 'phoenix feather', length: '11"' });
```

Zawsze sprawdź, co zwraca `add`, zanim zabierzesz komuś pieniądze. Jeśli ma pełne kieszenie, oddaj monety:

```ts
if (!player.items.add('sugar_quill', 1)) {
  player.money.add('purse', price, 'Honeydukes refund: pockets full');
  return player.notify('Your pockets are full.', 'error');
}
```

## Jak sprawić, żeby przedmiot coś robił

Zarejestruj, co się dzieje, gdy ktoś go użyje:

```ts
sb.items.useable('sugar_quill', (player, slot) => {
  player.notify('Sweet. Nobody noticed you chewing it in class.');
});
```

Zwróć `false`, a użycie zostanie anulowane, więc przedmiot nie zniknie:

```ts
sb.items.useable('wiggenweld_potion', (player) => {
  if (isAtFullHealth(player)) {
    player.notify("You're feeling fine already.");
    return false;
  }
  heal(player);
});
```

Gdy ktoś użyje przedmiotu z `consume: true`, a twój handler tego nie anuluje, jedna sztuka zostaje zabrana za ciebie. Potem odpala `player:itemUsed` dla każdego, kto chce o tym wiedzieć.

Możesz też użyć przedmiotu w imieniu gracza, tak jakby zrobił to sam:

```ts
await sb.items.use(player, 4);   // slot 4
```

## Wyszukiwanie

```ts
sb.items.get('butterbeer');   // the definition, or undefined
sb.items.all();               // everything, from items.json and from resources
```

## Co jest w zestawie

Czekoladowe żaby, sok dyniowy, kremowe piwo, Eliksir Wiggenweld, *Standardowa księga zaklęć*, pióra, pergamin, zgoda na wyjście do Hogsmeade i licencja na teleportację, większość z obrazkiem z [hogwarts-icons](https://github.com/denizwp/hogwarts-icons) od denizwp. Ubrania pochodzą z `wardrobe.json` w sb-inventory. To punkt wyjścia. Usuń je, zmień nazwy, dodaj kolejne dwieście.

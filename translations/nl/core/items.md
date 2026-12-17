---
source: 1c34a8f97f
---

# Voorwerpen

Voorwerpen zijn de dingen in de tas van een personage. `sb-core` is eigenaar van de lijst en de vakjes; [`sb-inventory`](/modules/sb-inventory) is het scherm dat spelers zien.

## Wat een voorwerp is

Elk voorwerp heeft een definitie:

| Veld | Betekent |
| --- | --- |
| `label` | De naam die spelers zien: `"Chocolate Frog"`. |
| `weight` | In grammen. |
| `stack` | Of er meerdere in één vakje passen. |
| `usable` | Of het überhaupt gebruikt kan worden. |
| `consume` | Of er na een geslaagd gebruik eentje op is. |
| `description` | Optioneel. Wordt getoond in de tas. |
| `image` | Optioneel. Een plaatje voor de tas: een URL, of `cdn:<path>` voor een plaatje van de [icoon-CDN](/modules/sb-inventory#item-pictures). |
| `category` | Optioneel. Onder welk tabblad van de tas het staat: `food`, `potion`, `ingredient`, `book`, `document`, `tool`, `clothing`, `wand`, `valuable` of `misc`. |
| `gear` | Optioneel. Maakt het [draagbaar](#wearables): `{ "slot": "head", "id": "Head_015" }`. |

## Waar voorwerpen vandaan komen

Van twee plekken, en de volgorde doet ertoe.

**1. `items.json`.** De lijst van de servereigenaar, in `sb-core/config/items.json`:

```json
{
  "chocolate_frog": {
    "label": "Chocolate Frog", "weight": 50, "stack": true,
    "usable": true, "consume": true,
    "description": "Comes with a collectable card."
  }
}
```

**2. Resources.** Je resource kan zijn eigen voorwerpen toevoegen, zodat niemand een bestand hoeft aan te passen om hem te installeren:

```ts
sb.items.define('sugar_quill', {
  label: 'Sugar Quill', weight: 10, stack: true, usable: true, consume: true,
  description: 'Looks like a quill. Tastes much better.',
});
```

Heeft een eigenaar al een voorwerp met die naam in `items.json`, dan **wint dat van hem** en geeft `define` `false` terug. Dat is expres. Eigenaren hebben het laatste woord over hun eigen server, en zo kunnen ze jouw voorwerp hernoemen of anders afstellen zonder aan je code te komen.

## Draagbare voorwerpen

Geef een voorwerp een `gear`-veld en het kan vanuit de [tas](/modules/sb-inventory) gedragen worden. `slot` is een van `head`, `face`, `neck`, `hands`, `back` (gewaden en mantels), `outfit` (het uniform of de kleding) of `wand` (een toverstokstijl), en `id` is de GearID die het spel ervoor gebruikt:

```json
{
  "hat_first_year": {
    "label": "First-Year Hat", "weight": 300, "stack": false, "category": "clothing",
    "gear": { "slot": "head", "id": "Head_015" }
  }
}
```

Draagbare voorwerpen stapelen niet, want elk is een eigen kledingstuk. Meestal schrijf je ze niet met de hand: sb-inventory houdt zijn eigen lijst bij in `wardrobe.json`, en `/wardrobe add` vult die voor je in.

## Geven en afpakken

```ts
player.items.add('butterbeer', 2);       // false if it won't fit
player.items.remove('butterbeer', 1);    // false if they haven't got one
player.items.count('butterbeer');        // 1
player.items.list();                     // every slot: [{ slot, name, count, metadata }]
```

Moet je met precieze vakjes werken (een werkbank, een winkel die dingen terugkoopt):

```ts
player.items.at(4);                      // what's in slot 4, or null
player.items.take(4, 2);                 // takes 2 out of slot 4 and hands them back to you
player.items.put(item, 9);               // into slot 9 (merges if it's the same thing), or the first free slot
player.items.move(4, 9, 1);              // move, merge or swap, like dragging in the satchel
```

`add` kan ook metadata meekrijgen, voor als twee exemplaren van hetzelfde voorwerp niet echt hetzelfde zijn:

```ts
player.items.add('wand_holly', 1, { core: 'phoenix feather', length: '11"' });
```

Check altijd wat `add` teruggeeft voordat je iemands geld aanneemt. Zitten zijn zakken vol, geef dan de munten terug:

```ts
if (!player.items.add('sugar_quill', 1)) {
  player.money.add('purse', price, 'Honeydukes refund: pockets full');
  return player.notify('Your pockets are full.', 'error');
}
```

## Een voorwerp iets laten doen

Leg vast wat er gebeurt als het gebruikt wordt:

```ts
sb.items.useable('sugar_quill', (player, slot) => {
  player.notify('Sweet. Nobody noticed you chewing it in class.');
});
```

Geef `false` terug en het gebruik wordt geannuleerd, dus het voorwerp raakt niet op:

```ts
sb.items.useable('wiggenweld_potion', (player) => {
  if (isAtFullHealth(player)) {
    player.notify("You're feeling fine already.");
    return false;
  }
  heal(player);
});
```

Wordt een voorwerp met `consume: true` gebruikt en annuleert je handler het niet, dan wordt er eentje voor je weggehaald. Daarna gaat `player:itemUsed` af voor iedereen die het ook wil weten.

Je kunt ook namens een speler een voorwerp gebruiken, alsof hij het zelf deed:

```ts
await sb.items.use(player, 4);   // slot 4
```

## Dingen opzoeken

```ts
sb.items.get('butterbeer');   // the definition, or undefined
sb.items.all();               // everything, from items.json and from resources
```

## Wat er standaard bij zit

Chocokikkers, Pompoensap, Boterbier, Wiggenweld-drank, het *Standaard Spreukenboek*, ganzenveren, perkament, een toestemmingsformulier voor Zweinsveld en een Verschijnselvergunning, de meeste met een plaatje uit [hogwarts-icons](https://github.com/denizwp/hogwarts-icons) van denizwp. Kleding komt uit `wardrobe.json` van sb-inventory. Het is een beginpunt. Gooi ze weg, hernoem ze, voeg er tweehonderd aan toe.

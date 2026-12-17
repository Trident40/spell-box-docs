---
source: 1c34a8f97f
---

# Gegenstände

Gegenstände sind die Dinge im Ranzen eines Charakters. `sb-core` gehören die Liste und die Plätze; [`sb-inventory`](/modules/sb-inventory) ist der Bildschirm, den Spieler sehen.

## Was ein Gegenstand ist

Jeder Gegenstand hat eine Definition:

| Feld | Bedeutet |
| --- | --- |
| `label` | Der Name, den Spieler sehen: `"Chocolate Frog"`. |
| `weight` | In Gramm. |
| `stack` | Ob mehrere auf einen Platz passen. |
| `usable` | Ob er überhaupt benutzt werden kann. |
| `consume` | Ob nach erfolgreicher Benutzung einer verbraucht wird. |
| `description` | Optional. Wird im Ranzen angezeigt. |
| `image` | Optional. Ein Bild für den Ranzen: eine URL oder `cdn:<path>` für eins aus dem [Icon-CDN](/modules/sb-inventory#item-pictures). |
| `category` | Optional. Unter welchem Reiter im Ranzen er liegt: `food`, `potion`, `ingredient`, `book`, `document`, `tool`, `clothing`, `wand`, `valuable` oder `misc`. |
| `gear` | Optional. Macht ihn [tragbar](#wearables): `{ "slot": "head", "id": "Head_015" }`. |

## Woher Gegenstände kommen

Von zwei Stellen, und die Reihenfolge ist wichtig.

**1. `items.json`.** Die Liste des Serverbetreibers, in `sb-core/config/items.json`:

```json
{
  "chocolate_frog": {
    "label": "Chocolate Frog", "weight": 50, "stack": true,
    "usable": true, "consume": true,
    "description": "Comes with a collectable card."
  }
}
```

**2. Ressourcen.** Deine Ressource kann eigene hinzufügen, damit niemand zum Installieren eine Datei bearbeiten muss:

```ts
sb.items.define('sugar_quill', {
  label: 'Sugar Quill', weight: 10, stack: true, usable: true, consume: true,
  description: 'Looks like a quill. Tastes much better.',
});
```

Hat ein Betreiber in `items.json` schon einen Gegenstand mit diesem Namen, **gewinnt seiner** und `define` gibt `false` zurück. Das ist Absicht. Betreiber haben auf ihrem eigenen Server das letzte Wort, und so können sie deinen Gegenstand umbenennen oder neu ausbalancieren, ohne deinen Code anzufassen.

## Tragbares

Gib einem Gegenstand ein `gear`-Feld, und er lässt sich aus dem [Ranzen](/modules/sb-inventory) heraus tragen. `slot` ist einer von `head`, `face`, `neck`, `hands`, `back` (Roben und Umhänge), `outfit` (die Uniform oder Kleidung) oder `wand` (ein Zauberstab-Stil), und `id` ist die GearID des Spiels dafür:

```json
{
  "hat_first_year": {
    "label": "First-Year Hat", "weight": 300, "stack": false, "category": "clothing",
    "gear": { "slot": "head", "id": "Head_015" }
  }
}
```

Tragbares lässt sich nicht stapeln, weil jedes Stück ein eigenes Kleidungsstück ist. Meistens schreibst du die nicht von Hand: sb-inventory führt in `wardrobe.json` eine eigene Liste, und `/wardrobe add` füllt sie für dich aus.

## Geben und nehmen

```ts
player.items.add('butterbeer', 2);       // false if it won't fit
player.items.remove('butterbeer', 1);    // false if they haven't got one
player.items.count('butterbeer');        // 1
player.items.list();                     // every slot: [{ slot, name, count, metadata }]
```

Wenn du mit genauen Plätzen arbeiten musst (eine Werkbank, der Ankauf eines Ladens):

```ts
player.items.at(4);                      // what's in slot 4, or null
player.items.take(4, 2);                 // takes 2 out of slot 4 and hands them back to you
player.items.put(item, 9);               // into slot 9 (merges if it's the same thing), or the first free slot
player.items.move(4, 9, 1);              // move, merge or swap, like dragging in the satchel
```

`add` nimmt auch Metadaten, für den Fall, dass zwei gleiche Gegenstände nicht wirklich gleich sind:

```ts
player.items.add('wand_holly', 1, { core: 'phoenix feather', length: '11"' });
```

Prüf immer, was `add` zurückgibt, bevor du jemandem Geld abnimmst. Sind seine Taschen voll, gib ihm die Münzen zurück:

```ts
if (!player.items.add('sugar_quill', 1)) {
  player.money.add('purse', price, 'Honeydukes refund: pockets full');
  return player.notify('Your pockets are full.', 'error');
}
```

## Einem Gegenstand eine Wirkung geben

Registriere, was beim Benutzen passiert:

```ts
sb.items.useable('sugar_quill', (player, slot) => {
  player.notify('Sweet. Nobody noticed you chewing it in class.');
});
```

Gib `false` zurück, und die Benutzung wird abgebrochen, der Gegenstand wird also nicht verbraucht:

```ts
sb.items.useable('wiggenweld_potion', (player) => {
  if (isAtFullHealth(player)) {
    player.notify("You're feeling fine already.");
    return false;
  }
  heal(player);
});
```

Wird ein Gegenstand mit `consume: true` benutzt und dein Handler bricht nicht ab, wird einer für dich entfernt. Danach feuert `player:itemUsed` für alle anderen, die es wissen wollen.

Du kannst einen Gegenstand auch im Namen eines Spielers benutzen, als hätte er es selbst getan:

```ts
await sb.items.use(player, 4);   // slot 4
```

## Nachschlagen

```ts
sb.items.get('butterbeer');   // the definition, or undefined
sb.items.all();               // everything, from items.json and from resources
```

## Was standardmäßig dabei ist

Schokofrösche, Kürbissaft, Butterbier, Wiggenweld-Trank, das *Lehrbuch der Zaubersprüche*, Federn, Pergament, ein Hogsmeade-Erlaubnisschein und eine Apparierlizenz, die meisten mit einem Bild aus [hogwarts-icons](https://github.com/denizwp/hogwarts-icons) von denizwp. Kleidung kommt aus der `wardrobe.json` von sb-inventory. Das alles ist nur ein Anfang. Lösch sie, benenn sie um, füg zweihundert weitere hinzu.

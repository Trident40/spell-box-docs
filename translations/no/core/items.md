---
source: 1c34a8f97f
---

# Gjenstander

Gjenstander er tingene i vesken til en karakter. `sb-core` eier listen og plassene; [`sb-inventory`](/modules/sb-inventory) er skjermen spillerne ser.

## Hva en gjenstand er

Hver gjenstand har en definisjon:

| Felt | Betyr |
| --- | --- |
| `label` | Navnet spillerne ser: `"Chocolate Frog"`. |
| `weight` | I gram. |
| `stack` | Om flere får plass på én plass. |
| `usable` | Om den kan brukes i det hele tatt. |
| `consume` | Om én blir brukt opp etter at den er brukt. |
| `description` | Valgfritt. Vises i vesken. |
| `image` | Valgfritt. Et bilde til vesken: en URL, eller `cdn:<path>` for et bilde fra [ikon-CDN-en](/modules/sb-inventory#item-pictures). |
| `category` | Valgfritt. Hvilken fane i vesken den ligger under: `food`, `potion`, `ingredient`, `book`, `document`, `tool`, `clothing`, `wand`, `valuable` eller `misc`. |
| `gear` | Valgfritt. Gjør den [til noe du kan ha på deg](#wearables): `{ "slot": "head", "id": "Head_015" }`. |

## Hvor gjenstander kommer fra

To steder, og rekkefølgen betyr noe.

**1. `items.json`.** Listen til servereieren, i `sb-core/config/items.json`:

```json
{
  "chocolate_frog": {
    "label": "Chocolate Frog", "weight": 50, "stack": true,
    "usable": true, "consume": true,
    "description": "Comes with a collectable card."
  }
}
```

**2. Ressurser.** Ressursen din kan legge til sine egne, så ingen trenger å redigere en fil for å installere den:

```ts
sb.items.define('sugar_quill', {
  label: 'Sugar Quill', weight: 10, stack: true, usable: true, consume: true,
  description: 'Looks like a quill. Tastes much better.',
});
```

Har en eier allerede en gjenstand med det navnet i `items.json`, **vinner deres**, og `define` returnerer `false`. Det er med vilje. Eiere har siste ord på sin egen server, og det betyr at de kan gi gjenstanden din nytt navn eller justere den uten å røre koden din.

## Ting du kan ha på deg

Gi en gjenstand et `gear`-felt, så kan den brukes som klær fra [vesken](/modules/sb-inventory). `slot` er en av `head`, `face`, `neck`, `hands`, `back` (kapper og slag), `outfit` (uniformen eller antrekket) eller `wand` (en tryllestavstil), og `id` er spillets GearID for den:

```json
{
  "hat_first_year": {
    "label": "First-Year Hat", "weight": 300, "stack": false, "category": "clothing",
    "gear": { "slot": "head", "id": "Head_015" }
  }
}
```

Klær kan ikke stables, siden hvert plagg er sitt eget. Som regel skriver du ikke disse for hånd: sb-inventory har sin egen liste i `wardrobe.json`, og `/wardrobe add` fyller den ut for deg.

## Gi og ta

```ts
player.items.add('butterbeer', 2);       // false if it won't fit
player.items.remove('butterbeer', 1);    // false if they haven't got one
player.items.count('butterbeer');        // 1
player.items.list();                     // every slot: [{ slot, name, count, metadata }]
```

Trenger du å jobbe med nøyaktige plasser (en arbeidsbenk, en butikk som kjøper tilbake):

```ts
player.items.at(4);                      // what's in slot 4, or null
player.items.take(4, 2);                 // takes 2 out of slot 4 and hands them back to you
player.items.put(item, 9);               // into slot 9 (merges if it's the same thing), or the first free slot
player.items.move(4, 9, 1);              // move, merge or swap, like dragging in the satchel
```

`add` kan også ta metadata, for når to av samme gjenstand egentlig ikke er like:

```ts
player.items.add('wand_holly', 1, { core: 'phoenix feather', length: '11"' });
```

Sjekk alltid hva `add` returnerer før du tar pengene til noen. Er lommene fulle, gi myntene tilbake:

```ts
if (!player.items.add('sugar_quill', 1)) {
  player.money.add('purse', price, 'Honeydukes refund: pockets full');
  return player.notify('Your pockets are full.', 'error');
}
```

## Få en gjenstand til å gjøre noe

Registrer hva som skjer når den brukes:

```ts
sb.items.useable('sugar_quill', (player, slot) => {
  player.notify('Sweet. Nobody noticed you chewing it in class.');
});
```

Returner `false`, så avbrytes bruken, og gjenstanden blir ikke brukt opp:

```ts
sb.items.useable('wiggenweld_potion', (player) => {
  if (isAtFullHealth(player)) {
    player.notify("You're feeling fine already.");
    return false;
  }
  heal(player);
});
```

Når en gjenstand med `consume: true` brukes og handleren din ikke avbryter, fjernes én for deg. `player:itemUsed` utløses etterpå for alle andre som vil vite det.

Du kan også bruke en gjenstand på vegne av en spiller, som om de hadde gjort det selv:

```ts
await sb.items.use(player, 4);   // slot 4
```

## Slå opp ting

```ts
sb.items.get('butterbeer');   // the definition, or undefined
sb.items.all();               // everything, from items.json and from resources
```

## Hva som følger med som standard

Sjokoladefrosker, gresskarjus, smørøl, Wiggenweld-eliksir, *Standardboken i formler*, fjærpenner, pergament, en tillatelse til Galtvang og en transfereringslisens, de fleste med et bilde fra [hogwarts-icons](https://github.com/denizwp/hogwarts-icons) av denizwp. Klær kommer fra `wardrobe.json` i sb-inventory. De er et utgangspunkt. Slett dem, gi dem nye navn, legg til to hundre til.

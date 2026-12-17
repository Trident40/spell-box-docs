---
source: 1c34a8f97f
---

# Oggetti

Gli oggetti sono le cose nella bisaccia di un personaggio. `sb-core` possiede l’elenco e gli slot; [`sb-inventory`](/modules/sb-inventory) è la schermata che vedono i giocatori.

## Cos’è un oggetto

Ogni oggetto ha una definizione:

| Campo | Significa |
| --- | --- |
| `label` | Il nome che vedono i giocatori: `"Chocolate Frog"`. |
| `weight` | In grammi. |
| `stack` | Se ce ne stanno più di uno in uno slot. |
| `usable` | Se si può usare. |
| `consume` | Se uno viene consumato dopo un uso riuscito. |
| `description` | Facoltativo. Si vede nella bisaccia. |
| `image` | Facoltativo. Un’immagine per la bisaccia: un URL, oppure `cdn:<path>` per una dalla [CDN delle icone](/modules/sb-inventory#item-pictures). |
| `category` | Facoltativo. In quale scheda della bisaccia sta: `food`, `potion`, `ingredient`, `book`, `document`, `tool`, `clothing`, `wand`, `valuable` o `misc`. |
| `gear` | Facoltativo. Lo rende [indossabile](#wearables): `{ "slot": "head", "id": "Head_015" }`. |

## Da dove arrivano gli oggetti

Da due posti, e l’ordine conta.

**1. `items.json`.** L’elenco del proprietario del server, in `sb-core/config/items.json`:

```json
{
  "chocolate_frog": {
    "label": "Chocolate Frog", "weight": 50, "stack": true,
    "usable": true, "consume": true,
    "description": "Comes with a collectable card."
  }
}
```

**2. Le risorse.** La tua risorsa può aggiungere i suoi, così nessuno deve modificare un file per installarla:

```ts
sb.items.define('sugar_quill', {
  label: 'Sugar Quill', weight: 10, stack: true, usable: true, consume: true,
  description: 'Looks like a quill. Tastes much better.',
});
```

Se un proprietario ha già un oggetto con quel nome in `items.json`, **vince il suo** e `define` restituisce `false`. È voluto. Sul proprio server l’ultima parola ce l’hanno i proprietari, e così possono rinominare o ribilanciare il tuo oggetto senza toccare il tuo codice.

## Oggetti indossabili

Dai a un oggetto un campo `gear` e si potrà indossare dalla [bisaccia](/modules/sb-inventory). `slot` è uno tra `head`, `face`, `neck`, `hands`, `back` (vesti e mantelli), `outfit` (la divisa o l’abito) o `wand` (uno stile di bacchetta), e `id` è il suo GearID nel gioco:

```json
{
  "hat_first_year": {
    "label": "First-Year Hat", "weight": 300, "stack": false, "category": "clothing",
    "gear": { "slot": "head", "id": "Head_015" }
  }
}
```

Gli oggetti indossabili non si impilano, perché ognuno è un capo a sé. Quasi sempre non li scriverai a mano: sb-inventory tiene un suo elenco in `wardrobe.json`, e `/wardrobe add` lo compila per te.

## Dare e togliere

```ts
player.items.add('butterbeer', 2);       // false if it won't fit
player.items.remove('butterbeer', 1);    // false if they haven't got one
player.items.count('butterbeer');        // 1
player.items.list();                     // every slot: [{ slot, name, count, metadata }]
```

Se ti serve lavorare con slot precisi (un banco da lavoro, il riacquisto di un negozio):

```ts
player.items.at(4);                      // what's in slot 4, or null
player.items.take(4, 2);                 // takes 2 out of slot 4 and hands them back to you
player.items.put(item, 9);               // into slot 9 (merges if it's the same thing), or the first free slot
player.items.move(4, 9, 1);              // move, merge or swap, like dragging in the satchel
```

`add` accetta anche dei metadata, per quando due copie dello stesso oggetto non sono proprio uguali:

```ts
player.items.add('wand_holly', 1, { core: 'phoenix feather', length: '11"' });
```

Controlla sempre cosa restituisce `add` prima di prendere i soldi di qualcuno. Se ha le tasche piene, ridagli le monete:

```ts
if (!player.items.add('sugar_quill', 1)) {
  player.money.add('purse', price, 'Honeydukes refund: pockets full');
  return player.notify('Your pockets are full.', 'error');
}
```

## Far fare qualcosa a un oggetto

Registra cosa succede quando viene usato:

```ts
sb.items.useable('sugar_quill', (player, slot) => {
  player.notify('Sweet. Nobody noticed you chewing it in class.');
});
```

Restituisci `false` e l’uso viene annullato, quindi l’oggetto non viene consumato:

```ts
sb.items.useable('wiggenweld_potion', (player) => {
  if (isAtFullHealth(player)) {
    player.notify("You're feeling fine already.");
    return false;
  }
  heal(player);
});
```

Quando si usa un oggetto con `consume: true` e il tuo handler non annulla l’uso, ne viene tolto uno per te. Dopo parte `player:itemUsed`, per chiunque altro voglia saperlo.

Puoi anche usare un oggetto al posto di un giocatore, come se l’avesse fatto lui:

```ts
await sb.items.use(player, 4);   // slot 4
```

## Cercare le definizioni

```ts
sb.items.get('butterbeer');   // the definition, or undefined
sb.items.all();               // everything, from items.json and from resources
```

## Cosa c’è di default

Cioccorane, Succo di zucca, Burrobirra, Pozione Wiggenweld, *Manuale degli incantesimi*, piume, pergamena, un permesso per Hogsmeade e una licenza di Materializzazione, quasi tutti con un’immagine da [hogwarts-icons](https://github.com/denizwp/hogwarts-icons) di denizwp. I vestiti arrivano dal `wardrobe.json` di sb-inventory. Sono un punto di partenza. Cancellali, rinominali, aggiungine altri duecento.

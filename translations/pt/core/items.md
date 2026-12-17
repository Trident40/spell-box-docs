---
source: 1c34a8f97f
---

# Itens

Itens são as coisas na bolsa de um personagem. O `sb-core` é dono da lista e dos slots; o [`sb-inventory`](/modules/sb-inventory) é a tela que os jogadores veem.

## O que é um item

Todo item tem uma definição:

| Campo | Significa |
| --- | --- |
| `label` | O nome que os jogadores veem: `"Chocolate Frog"`. |
| `weight` | Em gramas. |
| `stack` | Se vários cabem num slot só. |
| `usable` | Se dá para usar de algum jeito. |
| `consume` | Se um é gasto depois de um uso bem-sucedido. |
| `description` | Opcional. Aparece na bolsa. |
| `image` | Opcional. Uma imagem para a bolsa: uma URL, ou `cdn:<path>` para uma do [CDN de ícones](/modules/sb-inventory#item-pictures). |
| `category` | Opcional. Em qual aba da bolsa ele fica: `food`, `potion`, `ingredient`, `book`, `document`, `tool`, `clothing`, `wand`, `valuable` ou `misc`. |
| `gear` | Opcional. Deixa o item [vestível](#wearables): `{ "slot": "head", "id": "Head_015" }`. |

## De onde vêm os itens

De dois lugares, e a ordem importa.

**1. `items.json`.** A lista do dono do servidor, em `sb-core/config/items.json`:

```json
{
  "chocolate_frog": {
    "label": "Chocolate Frog", "weight": 50, "stack": true,
    "usable": true, "consume": true,
    "description": "Comes with a collectable card."
  }
}
```

**2. Resources.** Seu resource pode adicionar os próprios itens, então ninguém precisa editar um arquivo para instalar:

```ts
sb.items.define('sugar_quill', {
  label: 'Sugar Quill', weight: 10, stack: true, usable: true, consume: true,
  description: 'Looks like a quill. Tastes much better.',
});
```

Se o dono já tiver um item com esse nome no `items.json`, **o dele ganha** e o `define` retorna `false`. É de propósito. O dono tem a palavra final sobre o próprio servidor, e assim ele pode renomear ou rebalancear seu item sem mexer no seu código.

## Vestíveis

Dê a um item um campo `gear` e ele pode ser vestido pela [bolsa](/modules/sb-inventory). `slot` é um de `head`, `face`, `neck`, `hands`, `back` (vestes e capas), `outfit` (o uniforme ou traje) ou `wand` (um estilo de varinha), e `id` é o GearID do jogo para ele:

```json
{
  "hat_first_year": {
    "label": "First-Year Hat", "weight": 300, "stack": false, "category": "clothing",
    "gear": { "slot": "head", "id": "Head_015" }
  }
}
```

Vestíveis não empilham, já que cada um é uma peça de roupa própria. Na maior parte do tempo você não vai escrever isso na mão: o sb-inventory mantém a própria lista em `wardrobe.json`, e o `/wardrobe add` preenche para você.

## Dando e tirando

```ts
player.items.add('butterbeer', 2);       // false if it won't fit
player.items.remove('butterbeer', 1);    // false if they haven't got one
player.items.count('butterbeer');        // 1
player.items.list();                     // every slot: [{ slot, name, count, metadata }]
```

Se você precisa trabalhar com slots exatos (uma bancada de criação, a recompra de uma loja):

```ts
player.items.at(4);                      // what's in slot 4, or null
player.items.take(4, 2);                 // takes 2 out of slot 4 and hands them back to you
player.items.put(item, 9);               // into slot 9 (merges if it's the same thing), or the first free slot
player.items.move(4, 9, 1);              // move, merge or swap, like dragging in the satchel
```

O `add` também aceita metadata, para quando dois do mesmo item não são bem iguais:

```ts
player.items.add('wand_holly', 1, { core: 'phoenix feather', length: '11"' });
```

Sempre confira o que o `add` retorna antes de tirar o dinheiro de alguém. Se os bolsos estiverem cheios, devolva as moedas:

```ts
if (!player.items.add('sugar_quill', 1)) {
  player.money.add('purse', price, 'Honeydukes refund: pockets full');
  return player.notify('Your pockets are full.', 'error');
}
```

## Fazendo um item fazer algo

Registre o que acontece quando ele é usado:

```ts
sb.items.useable('sugar_quill', (player, slot) => {
  player.notify('Sweet. Nobody noticed you chewing it in class.');
});
```

Retorne `false` e o uso é cancelado, então o item não é gasto:

```ts
sb.items.useable('wiggenweld_potion', (player) => {
  if (isAtFullHealth(player)) {
    player.notify("You're feeling fine already.");
    return false;
  }
  heal(player);
});
```

Quando um item com `consume: true` é usado e seu handler não cancela, um é removido por você. O `player:itemUsed` dispara depois para quem mais quiser saber.

Você também pode usar um item no lugar do jogador, como se ele mesmo tivesse usado:

```ts
await sb.items.use(player, 4);   // slot 4
```

## Consultando

```ts
sb.items.get('butterbeer');   // the definition, or undefined
sb.items.all();               // everything, from items.json and from resources
```

## O que vem de fábrica

Sapos de Chocolate, Suco de Abóbora, Cerveja Amanteigada, Poção Wiggenweld, o *Livro Padrão de Feitiços*, penas, pergaminho, uma autorização para Hogsmeade e uma licença de Aparatação, a maioria com uma imagem do [hogwarts-icons](https://github.com/denizwp/hogwarts-icons), do denizwp. As roupas vêm do `wardrobe.json` do sb-inventory. É só um ponto de partida. Apague, renomeie, adicione mais duzentos.

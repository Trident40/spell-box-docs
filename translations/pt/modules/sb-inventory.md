---
source: f9ae81db8f
---

# sb-inventory

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Sua bolsa, seu guarda-roupa e cada baú e arca do mundo, tudo numa tela só. Aperte **I** (dá para mudar nos Controles, na seção com o nome do seu servidor) ou digite `/inventory`. Como o inventário do próprio jogo fica bloqueado, o I abre o nosso no lugar.

<figure>
  <img src="/img/satchel.jpg" alt="A bolsa, o Espelho e um baú escolar" loading="lazy">
  <figcaption>A bolsa, o Espelho e um baú escolar ao lado.</figcaption>
</figure>

A tela tem três partes:

- **A bolsa**, à esquerda. 40 espaços, uma barra de peso, sua bolsa de moedas, uma caixa de busca e abas para filtrar por tipo (comida, poções, livros, roupas...).
- **O Espelho**, no meio. Um reflexo ao vivo do seu personagem com um encaixe para cada coisa que você pode vestir: chapéu, rosto, pescoço, luvas, vestes, traje e varinha. Arraste o espelho para girar e alterne entre corpo inteiro, cintura e rosto.
- **O painel lateral**, à direita. O que estiver perto de você: um baú, uma arca compartilhada ou as coisas que alguém largou no chão. Solte itens no espaço vazio para deixá-los ali.

Embaixo do espelho fica a **barra rápida**: os cinco primeiros espaços da bolsa, ligados a **5 6 7 8 9** por padrão (de 1 a 4 já lançam seus feitiços). Toque numa tecla para usar o que estiver naquele espaço sem abrir nada.

## Mexendo nas coisas

| Faça isto | E |
| --- | --- |
| Arrastar | Move, empilha ou troca. Funciona entre bolsa, encaixes, baú e chão. |
| Shift + arrastar | Move metade da pilha. |
| Ctrl + clique | Movimento rápido para o outro lado (bolsa ↔ baú, ou vestir). |
| Clique duplo | Usa, veste, tira ou pega. |
| Clique direito | Todo o resto: usar, vestir, dividir, dar, largar ou sumir com o item para sempre (*Evanesco*). |
| Tecla da barra rápida (5 a 9) | Com a bolsa aberta, aponte para um item para atribuí-lo a esse espaço. Fora dele, use o item que já está lá. |
| `/` ou Ctrl + F | Busca por nome, tipo ou descrição. Esc limpa o campo. |

**Arrumar**, ao lado da busca, junta pilhas iguais e organiza a bolsa por tipo e nome sem alterar a barra rápida. O painel lateral tem **Pegar tudo** para pegar tudo que couber, até parte de uma pilha pesada demais, e **Arrumar**. Em baús e arcas, **Guardar iguais** acrescenta seus itens às pilhas correspondentes já guardadas.

Ao arrastar, a barra de peso antecipa o resultado (“Cabem mais 2 kg” ou “Pesado demais em 300 g” em vermelho). Encaixes incompatíveis e destinos com excesso de peso ficam vermelhos antes de soltar. Ao dividir ou dar, escolha a quantidade com **1**, **Metade** e **Tudo**.

Quem olha a mesma arca ou os mesmos objetos no chão vê as alterações na hora. O que você recebe aparece imediatamente na bolsa aberta.

<figure>
  <img src="/img/satchel-menu.jpg" alt="Clique direito numa capa na bolsa" loading="lazy">
  <figcaption>Clique direito em qualquer coisa para ver a lista completa.</figcaption>
</figure>

Tudo é conferido no servidor. A página só pede; quem decide é o sb-core. Nada é duplicado, por mais rápido que alguém clique, e dar um item tira ele da sua bolsa antes de chegar na do outro (se os bolsos da pessoa estiverem cheios, ele volta direto).

Quem foi amarrado com Incarcerous ([sb-auror](/modules/sb-auror)) pode olhar a própria bolsa, mas não consegue mover, usar, largar, dar nem vestir nada até ser desamarrado. Seus próprios resources podem conferir a mesma coisa com `player.metadata.get('restrained')`.

## Roupas agora são itens

As páginas de Inventário e Equipamento do próprio jogo ficam acinzentadas (`blockGameMenus`), então a bolsa é o único jeito de se vestir. Vestes, chapéus, cachecóis, tudo isso são itens de verdade: dá para carregar, trocar, vender, perder.

Na primeira vez que um personagem joga com isso, o que ele estiver vestindo vira item e fica vestido nele (`takeWornClothes`), então ninguém entra pelado. Depois disso, o que você veste é o que está nos seus encaixes e nada mais. Se o jogo trocar suas roupas pelas nossas costas, você volta a usar as suas.

As roupas vestidas são **só visual** por padrão (`gearStats: false`): nada de defesa extra ou atributos por causa de um chapéu bonito. Coloque como `true` se quiser os atributos de equipamento do jogo de volta.

### wardrobe.json

O `config/wardrobe.json` é a lista de coisas que podem ser vestidas. Ele é escrito na primeira vez que o servidor inicia, com um conjunto inicial (vestes escolares, cachecóis das casas, alguns chapéus, óculos, luvas de Herbologia e por aí vai). Cada entrada aponta para um GearID do jogo:

```json
{
  "robe_traditional": { "label": "Traditional School Robe", "slot": "back", "id": "Back_001", "weight": 900 },
  "scarf_house": { "label": "Striped House Scarf", "slot": "neck", "id": "Neck_001", "weight": 200 }
}
```

Os encaixes são `head`, `face`, `neck`, `hands`, `back` (vestes e capas), `outfit` (o uniforme ou o traje por baixo) e `wand` (um *estilo* de varinha).

Não sabe o id? Vista a peça no jogo e digite `/wardrobe worn`, ou procure com `/gearids scarf`. Depois `/wardrobe add neck Neck_014 Woollen Scarf` adiciona ao arquivo para você.

Às vezes o jogo coloca um pedaço a mais no fim de um id (`/wardrobe worn` pode dizer `Outfit_002_Basic`). É a mesma peça que `Outfit_002`, e qualquer um dos dois funciona em todo lugar. Tudo que alguém vestir e ainda não estiver no arquivo é adicionado sozinho, com o nome certo vindo do jogo ("Common Victorian Garb"), então você raramente vai precisar dar nome às coisas.

Você também pode dar a qualquer item do `items.json` do sb-core um campo `gear` (`{ "slot": "head", "id": "Head_015" }`) e ele passa a ser vestível. Itens vestíveis não empilham.

## Baús e o chão

Fique onde quer um e digite:

```
/stash add gryffindor_trunks 30 personal Your school trunk house=gryffindor stage=student
/stash add ministry_chest 50 shared Evidence locker job=auror
/stash add flat_wardrobe 40 personal Wardrobe stage=adult
```

`personal` quer dizer que cada um ganha o próprio baú privado naquele lugar. `shared` é uma arca só em que todo mundo pode mexer. `job=` e `house=` restringem a um emprego ou a uma casa, e `stage=student` ou `stage=adult` a alunos ou a quem já saiu de Hogwarts (assim os baús do dormitório ficam na escola e o armazenamento de adulto é para adultos). Combine como quiser. O nome é o que você digitar no fim, nada é acrescentado por você. `/stash list` mostra todos, `/stash remove <id>` tira um (o que está dentro é guardado, então colocar de volta com o mesmo id traz tudo de volta).

Os depósitos ficam no banco de dados (`sb_stashes` e `sb_stash_items`). A primeira alteração no baú é gravada na hora. As seguintes são agrupadas cerca de 750 ms depois para evitar uma gravação por espaço. Ao parar, o recurso grava tudo que falta. Quando você sai, seus baús são salvos e liberados da memória. Objetos no chão somem após `ground.minutes` minutos sem interação ou ao reiniciar o servidor.

## Imagens dos itens {#item-pictures}

Para cada item, a bolsa tenta nesta ordem:

1. `images/<item>.png` na pasta deste resource (coloque as suas aí, elas ficam no git-ignore)
2. o `image` do item no `items.json`. `cdn:items/drinks/wy_bottle_of_butterbeer.webp` quer dizer "do CDN de ícones"
3. para roupas, a imagem correspondente no CDN de ícones, escolhida pelo GearID, gênero e casa
4. nosso próprio iconezinho de traço para aquele encaixe ou tipo de item

As imagens vêm do **[hogwarts-icons](https://github.com/denizwp/hogwarts-icons) por [denizwp](https://github.com/denizwp)**. Muito obrigado por montar isso e deixar a gente usar. Elas são carregadas direto do CDN deles quando a bolsa abre, e nada é copiado para este repositório. Coloque `icons.cdn` como `""` se preferir não usar (ou aponte para o seu próprio espelho).

## Config

`config/inventory.json`:

| Configuração | Padrão | O que faz |
| --- | --- | --- |
| `maxWeight` | `25000` | Quanto um personagem consegue carregar, em gramas. `0` quer dizer sem limite. Roupas vestidas não contam. |
| `hotbar` | `5` | Quantos dos primeiros espaços da bolsa formam a barra rápida (0 a 10). |
| `gearStats` | `false` | `false`: roupas são só visual. `true`: elas mantêm os atributos e características do jogo. |
| `blockGameMenus` | `true` | Deixa acinzentadas as páginas de Inventário e Equipamento do próprio jogo. |
| `mirrorLight` | `1.8` | O quanto seu personagem fica iluminado no Espelho. `1` é a luz de estúdio do próprio jogo. |
| `takeWornClothes` | `true` | No primeiro carregamento de um personagem, transforma o que ele está vestindo em itens. |
| `giveReach` | `400` | Quão perto você precisa estar para entregar algo, em cm. |
| `stashReach` | `250` | Alcance padrão dos baús colocados com `/stash`, em cm. |
| `icons.cdn` | `"https://cdn.tools.deniz.cyou/icons/"` | De onde as imagens dos itens são carregadas. `""` desliga. |
| `ground.enabled` | `true` | Deixa as pessoas largarem coisas no chão. |
| `ground.reach` | `250` | Quão perto um monte precisa estar para você ver, em cm. |
| `ground.minutes` | `30` | Montes que ninguém mexe somem depois desse tempo. |
| `ground.slots` | `30` | Quanto cabe num monte. |

## Comandos

| Comando | Quem | Faz |
| --- | --- | --- |
| `/inventory` | todo mundo | Abre a bolsa (o I também abre). |
| `/give <id> <slot> [count]` | todo mundo | Entrega algo para alguém por perto. |
| `/stash add\|remove\|list` | `admin.stashes` | Coloca, remove e lista baús e arcas. |
| `/gearids [filter]` | `admin.items` | Os ids de roupas do jogo. |
| `/wardrobe add <slot> <GearID> <label>` | `admin.items` | Torna algo vestível. |
| `/wardrobe worn` | `admin.items` | O que você está vestindo agora, em GearIDs. |
| `/wardrobe check` | `admin.items` | Veste de novo em você as roupas da bolsa e diz no chat exatamente o que o jogo recusou. |

## Para desenvolvedores

Tudo que você adiciona com `player.items.add` ou `sb.items.define` aparece na bolsa sozinho. Os movimentos por espaço também ficam no jogador: `player.items.at(slot)`, `take(slot, count)`, `put(item, slot)` e `move(from, to, count)` (veja [a API do jogador](/api/player#items)).

Se você precisa da própria bolsa, ela exporta isto:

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

`refresh(player)` atualiza a bolsa aberta quando seu recurso muda o conteúdo sem que ela perceba. `flush()` grava as alterações pendentes antes que você leia `sb_stash_items` diretamente.

### Se você criar sua própria tela de bolsa

A página usa os callbacks `sb-inventory:open`, `move`, `quick`, `use`, `unequip`, `give`, `drop`, `destroy`, `side`, `sort`, `takeAll`, `stow`, `close`. Se abrir com `{ diff: true }`, cada ação retorna só as mudanças (`delta`). Enquanto a tela estiver aberta, o servidor também envia `inventory:delta` quando alguém mexe na mesma arca ou chega dinheiro. Sem essa opção, cada resposta traz a `view` completa para manter as telas antigas funcionando. Envie `close` ao fechar para parar as atualizações.

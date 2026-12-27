---
source: 6bc6db8e11
---

# sb-shops

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Balcões onde os jogadores chegam e gastam seus galeões. São três tipos:

- **Lojas abastecidas pelo Ministério.** A staff monta e enche as prateleiras a partir de uma lista de preços. O estoque nunca acaba e o dinheiro sai da economia, então servem bem para o básico: doces, pergaminho, uma ou duas Wiggenweld.
- **Lojas de ofício.** Tocadas por um emprego do `jobs.json` (o Boticário, o Três Vassouras, o Fabricante de varinhas). Qualquer um nesse emprego abastece as prateleiras com o que tem na bolsa, os cargos mais altos definem os preços e o chefe fica com o faturamento. Pela aba **Equipe** do balcão, o chefe contrata, promove, rebaixa e demite pelas mesmas regras da página `/boss` do sb-jobs.
- **Lojas com escritura.** Pontos vazios com uma escritura à venda. Quem compra vira o **Proprietário**: abastece, define os preços, contrata a própria equipe e fica com o caixa. Pode passar a escritura adiante para outra pessoa por um preço, ou vender de volta para o Ministério.

Toda venda numa loja de ofício ou com escritura vai para o caixa da própria loja, descontada a taxa comercial do Ministério (5% por padrão). O caixa tem um livro de registros, então o dono vê quem vendeu o quê e quem tirou dinheiro.

## No balcão

Segure Alt esquerdo e olhe para o balcão (sb-3rdeye), ou fique ali e digite `/shop`.

| Opção | Quem vê |
| --- | --- |
| Ver as prateleiras | Todo mundo (menos em pontos vazios) |
| Vender para a loja | Todo mundo, quando a loja está comprando algo |
| Fundos da loja | A equipe da loja e a staff com `admin.shops` |
| Ler a escritura | Todo mundo, em pontos que estão à venda |

A página do balcão tem abas para tudo que você pode fazer: **Prateleiras** (uma cesta, pagando com a bolsa de moedas ou com o seu cofre no Gringotes), **Compramos**, **Fundos** (mercadoria da sua bolsa, preços, a lista do "compramos", a placa de Aberto/Fechado), **Caixa**, **Equipe** e **Escritura**.

Os preços aparecem em galeões de ouro, sicles de prata e nuques de bronze. O campo mostra o valor digitado (“5 galeões, 3 sicles”) antes de salvar.

Clique num produto para pôr um no carrinho, use Shift e clique para cinco ou clique com o botão direito para devolver um. Cada linha tem **−** / **+** e um campo de quantidade. O carrinho indica quanto vai sobrar ou faltar. A aba **Compramos** tem o mesmo seletor com **Tudo** e o botão de venda mostra quanto você vai receber.

De `1` a `6` você troca de aba, `/` pesquisa nas prateleiras e `Esc` fecha o balcão. Todos com o balcão aberto veem na hora as mudanças de compras, vendas e reposições.

<figure>
  <img src="/img/shop-shelves.jpg" alt="O balcão: prateleiras e uma cesta" loading="lazy">
  <figcaption>O balcão. Encha a cesta e pague com a bolsa de moedas ou com o cofre.</figcaption>
</figure>

<figure>
  <img src="/img/shop-stock.jpg" alt="Os fundos da loja: mercadoria da sua bolsa" loading="lazy">
  <figcaption>Os fundos da loja. Coloque coisas da sua bolsa à venda e defina os preços.</figcaption>
</figure>

## Quem pode fazer o quê

| | Ajudante | Lojista | Gerente | Proprietário / chefe |
| --- | --- | --- | --- | --- |
| Colocar mercadoria nas prateleiras e tirar de volta | ✓ | ✓ | ✓ | ✓ |
| Definir preços e a lista do "compramos", virar a placa | | ✓ | ✓ | ✓ |
| Ver o caixa e o livro de registros, colocar dinheiro | | | ✓ | ✓ |
| Contratar, promover, rebaixar e demitir (cargos inferiores) | | | ✓ | ✓ (chefes de ofício pelo sb-jobs) |
| Tirar dinheiro do caixa, passar adiante ou vender a escritura | | | | ✓ |

Nas lojas de ofício os cargos vêm do emprego: o cargo 0 é ajudante, os cargos mais altos são lojistas e o cargo `isBoss` do emprego é o chefe. A staff com `admin.shops` pode cuidar das prateleiras e da equipe de qualquer loja, mas não pode esvaziar o caixa de ninguém.

Novos funcionários começam como Ajudante e precisam aceitar a oferta. Todos podem pedir demissão na aba Equipe. Nas lojas de ofício, ajudantes podem apenas consultar a lista e usar o próprio botão de demissão.

Cada venda, pagamento e alteração de escritura fica no banco junto com seu lançamento em uma única transação. Assim o caixa sempre bate com o histórico. Só pode haver uma oferta aberta por escritura.

<figure>
  <img src="/img/shop-till.jpg" alt="O caixa e o livro de registros" loading="lazy">
  <figcaption>O caixa. Cada venda, a taxa e quem tirou dinheiro.</figcaption>
</figure>

## Vendendo para uma loja

A lista do "compramos" é onde o crafting e as poções se encaixam: alguém prepara dez Poções Edurus, vende para o Boticário pelo preço que ele está oferecendo, e o Boticário coloca à venda. A loja paga com o caixa (as lojas do Ministério tiram o dinheiro do nada), e cada linha pode ter um limite ("quer 10") ou aceitar qualquer quantidade.

<figure>
  <img src="/img/shop-deed.jpg" alt="A escritura de uma loja à venda" loading="lazy">
  <figcaption>Um ponto vazio. Leia a escritura e ele é seu pelo preço que está nela.</figcaption>
</figure>

## Comandos

| Comando | Faz |
| --- | --- |
| `/shop` | Abre o balcão onde você está |
| `/myshops` | As lojas onde você trabalha. Gerentes para cima acessam o caixa e a equipe de qualquer lugar |
| `/shopadmin create` | Monta uma loja onde você está (pergunta o tipo, a lista de preços, o emprego ou o preço da escritura, e o nome) |
| `/shopadmin list`, `open <id>` | Todas as lojas; abre os fundos de qualquer loja de qualquer lugar |
| `/shopadmin move <id>`, `rename <id> <name>`, `reach <id> <cm>`, `price <id> <amount>` | Muda uma loja montada no jogo |
| `/shopadmin setowner <id> <player>`, `evict <id>` | Dá uma escritura para alguém, ou toma de volta (a pessoa recebe o caixa e o preço cheio da escritura, as prateleiras são esvaziadas) |
| `/shopadmin remove <id>` | Desmonta uma loja (despeje o Proprietário antes) |

Todos os comandos `/shopadmin` precisam da permissão `admin.shops`.

## Config

`config/shops.json`. Todos os campos estão na [referência de config](/reference/config#shops-json).

| Configuração | Padrão | O que faz |
| --- | --- | --- |
| `levy` | `0.05` | A parte do Ministério em cada venda nas lojas de ofício e com escritura (0 a 0.5). `0` desliga. |
| `deedRefund` | `0.5` | Quanto do preço da escritura o Ministério devolve quando um Proprietário vende o ponto. |
| `maxDeeds` | `1` | Quantas escrituras um personagem pode ter. |
| `reach` | `300` | Quão perto do balcão você precisa estar, em cm. |
| `maxPrice` | `"10000g"` | O máximo que qualquer coisa pode custar. |
| `maxListings` | `40` | Linhas nas prateleiras de uma loja (e na lista do "compramos"). |
| `defaultDeedPrice` | `"500g"` | Quanto custa uma escritura nova quando a staff não define. |
| `catalogues` | Dedosdemel, o Três Vassouras, Scrivenshaft's, Poções do J. Pippin | Listas de preços das lojas do Ministério: `{ "label": "...", "items": { "chocolate_frog": "7s" } }`. |
| `shops` | `[]` | Lojas escritas na config em vez de montadas no jogo: `{ "id", "label", "kind", "spot": { "area", "x", "y", "z" }, "catalogue" \| "job" \| "deedPrice", "reach" }`. Use `/getloc` no balcão para pegar o ponto. |

Os preços aceitam galeões, sicles e nuques: `"1g 2s 10k"`, `"7s"` ou um número simples de galeões.

As listas de preços iniciais vendem algumas coisas que o `items.json` do sb-core não tem, então o sb-shops adiciona: Feijõezinhos de Todos os Sabores Bertie Bott, Diabinhos de Pimenta, Pirulitos Ácidos, Água de Guelricho, um Frasco de Tinta e as Poções Edurus e Maxima. Um item com o mesmo nome no seu `items.json` sempre tem prioridade.

## Para desenvolvedores

Outros resources podem abastecer prateleiras, colocar dinheiro no caixa, impedir uma venda ou mudar um preço. Veja a [API de lojas](/api/shops) para o export `shops` e a [referência de eventos](/reference/events#shops) para `shop:purchased`, `shop:sold` e `shop:deedChanged`.

Se criar seu próprio balcão, o servidor envia `shops:refresh` com a vista atualizada a todos com a loja aberta sempre que mudam as prateleiras, o caixa ou a equipe.

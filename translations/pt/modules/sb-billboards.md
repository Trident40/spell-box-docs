---
source: 602e1ce5ce
---

# sb-billboards

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Coloque suas próprias placas, cartazes, avisos e painéis ao vivo em qualquer lugar do mundo. Só para a staff.

Posicionar um é como construir num jogo de sobrevivência: abra o painel, escolha o que vai no quadro, clique em **Colocar no mundo** e um contorno dourado brilhante segue a sua mira. Ele fica rente nas paredes, em pé no chão e pendurado no teto. Gire com a roda do mouse, mude o tamanho, ajuste para cima ou para baixo, clique e pronto, está lá para todo mundo. Enquanto você mira, também vê a malha de verdade já com a imagem (só você vê essa).

Por baixo dos panos, cada quadro é uma malha que o servidor spawna para todos, e o jogo de cada jogador pinta a imagem nela com a API `Billboards` do ArcaneMP (1.18.2+). O material mantém a iluminação do próprio jogo, então parece que sempre esteve ali.

<figure>
  <img src="/img/billboard-placing.jpg" alt="Posicionando um quadro: a faixa de controles" loading="lazy">
  <figcaption>Posicionando um quadro. A faixa diz onde ele está preso e qual o tamanho.</figcaption>
</figure>

## O que um quadro pode mostrar

| Tipo | O que é | Formatos |
| --- | --- | --- |
| **Design** | Um dos quadros embutidos, preenchido pelo painel: Aviso, Cartaz de procurado, Placa de loja, Primeira página do Profeta Diário, Placar da Taça das Casas (ao vivo). Eles são animados (luz de vela no pergaminho, folha de ouro que pega a luz, fotos que se mexem, areia caindo nas ampulhetas das casas). Desmarque *Animado* para um estático. | - |
| **Link de imagem** | Sua própria imagem da web, por link. Links de página do Imgur também funcionam (num álbum, abra a imagem e copie o link dela). | PNG, JPEG, **GIF (animado)**, WebP, SVG, AVIF, BMP. `.gifv` do Imgur e clipes curtos em `mp4`/`webm` tocam sem som, em loop. |
| **Imagem do servidor** | Um arquivo em `sb-billboards/images/` no seu servidor. Reinicie o resource depois de adicionar um. | PNG, JPEG, BMP (é o que o jogo carrega como textura simples, então nada de GIF animado aqui: use um link de imagem para isso) |
| **Página web** | Qualquer página `https://`, desenhada ao vivo. Ninguém consegue clicar nela. | O que a página fizer |

<figure>
  <img src="/img/billboard-designs.jpg" alt="Os cinco designs de quadro embutidos" loading="lazy">
  <figcaption>Os designs embutidos: Aviso, Cartaz de procurado, Profeta Diário, Placa de loja e a Taça das Casas ao vivo.</figcaption>
</figure>

O formato da imagem importa: uma imagem 2:1 numa placa 2:1 fica certinha, uma quadrada é cortada (ou ganha faixas nas bordas se você escolher *Imagem inteira*).

## Modelos de quadro (leia isto primeiro)

Um quadro precisa de uma malha do jogo que aceite uma imagem: uma placa, uma pintura, um cartaz. O Spell-Box não vem com nenhum caminho de malha, porque prefiro que você escolha malhas que existem de verdade na sua build do que confiar num chute. Leva dez segundos:

1. `/billboard` → **Modelos** → **Escolher do mundo**.
2. Mire numa placa ou pintura que faça parte do mundo (uma caixa azul mostra o que você pegou) e clique.
3. Dê um nome e clique em **Salvar modelo**.

O Spell-Box lê a malha e o tamanho dela pelo jogo e tenta adivinhar para que lado ela fica virada. Se um quadro posicionado sair ao contrário, clique em **Inverter** no modelo; se a imagem não aparecer, tente os outros nomes de textura (`Diffuse Map` em placas, `Diffuse` em pinturas) ou o slot 1. Corrigir um modelo move todos os quadros que usam ele, então você nunca precisa refazer nenhum.

<figure>
  <img src="/img/billboard-model.jpg" alt="Editando um modelo de quadro" loading="lazy">
  <figcaption>Um modelo escolhido do mundo. Inverter corrige um que sai ao contrário.</figcaption>
</figure>

Você também pode colocar modelos no `config/billboards.json` se quiser que fiquem no controle de versão.

## Controles ao posicionar

| Tecla | Faz |
| --- | --- |
| Botão esquerdo / Enter | Coloca |
| Shift + botão esquerdo | Coloca e já posiciona outro igual |
| Roda do mouse, Q / E | Gira (segure Shift para 1°) |
| Z / X | Menor / maior |
| R / F | Sobe / desce (Shift para 1 cm) |
| G | Grudar nas superfícies liga/desliga (desligado, ele fica no ar na sua frente) |
| T | Zera o giro e a altura |
| Segurar Alt | Andar por aí sem sair da ferramenta |
| Botão direito / Backspace | Cancela |

Seu personagem não anda nem lança feitiços enquanto você posiciona (a câmera continua se mexendo), então os cliques não disparam feitiços na parede.

O contorno fica dourado num bom lugar, vermelho sem apoio e violeta se você desligou o encaixe de propósito. Ao mover uma placa, uma linha discreta aponta para a posição atual.

## O painel

`/billboard` abre o painel. **Boards** lista as placas por proximidade, com Edit, Move, Copy e Take down. A busca (`/`) verifica nome, conteúdo, modelo, ID e mapa. Em **New board** você preenche os dados e vê o resultado ao vivo antes de colocar a placa. **Models** lista as malhas disponíveis.

<figure>
  <img src="/img/billboard-panel.jpg" alt="O painel de quadros" loading="lazy">
  <figcaption>/billboard: todos os quadros, do mais perto para o mais longe.</figcaption>
</figure>

<figure>
  <img src="/img/billboard-edit.jpg" alt="Editando um quadro com prévia ao vivo" loading="lazy">
  <figcaption>Editando um quadro, com prévia ao vivo à direita.</figcaption>
</figure>

### Alterar placas já instaladas

- **Edit** (ou olhe para a placa e digite `/billboard`) muda o conteúdo, o nome e o tamanho. **Adjust where it hangs** gira a placa 15° para cada lado, vira de costas ou sobe e desce 10 cm sem tirar do lugar.
- **Move** pega a placa com a ferramenta de posicionamento. **Copy** coloca outra igual.
- **Undo** (no topo ou Ctrl+Z no painel) desfaz suas últimas ações uma a uma, incluindo colocar, editar, mover e retirar. A placa recuperada mantém o ID. Cada membro da equipe tem seu histórico de `undoSteps` ações, apagado ao sair ou reiniciar o servidor.
- O formulário valida enquanto você digita e mantém o rascunho quando o painel é redesenhado ou você troca de aba.
- Ao colar um link, o painel carrega a imagem, informa se funciona e quais são as dimensões e escolhe o formato ideal. Ele avisa sobre links temporários (Discord) ou indiretos (resultados do Google, Pinterest, Drive).

## Comandos

| Comando | Quem | O quê |
| --- | --- | --- |
| `/billboard` (também `/billboards`, `/bb`) | `admin.billboards` | Abre o painel. Olhe para um quadro antes e ele abre direto nesse quadro. |
| `sbbillboards list` | console do servidor | Todos os quadros com seus ids |
| `sbbillboards remove <id>` | console do servidor | Retira um |

O cargo `admin` já tem `admin.*`, então os admins têm essa permissão.

## Como as placas chegam aos jogadores

Ao entrar, o jogo recebe todas as placas e depois só as alteradas. Desenha primeiro as mais próximas, em pequenos grupos, para evitar travadas nas ruas movimentadas. As imagens do servidor chegam até `drawDistance` e as placas ao vivo até `webRange`. Os limites simultâneos são `clientBudget` placas e `maxLivePages` páginas ativas. As placas visíveis ganham uma margem extra para não piscar no limite do alcance.

Ao mover ou redimensionar uma placa, a malha se desloca sem perder a imagem. Só uma rotação ou mudança de mapa recria a malha.

## Config

`config/billboards.json` (escrito com os padrões na primeira inicialização):

| Configuração | Padrão | O que faz |
| --- | --- | --- |
| `maxBoards` | `200` | Máximo de quadros no servidor. O jogo de cada jogador desenha no máximo 256 texturas personalizadas, somando todos os resources. |
| `allowImageLinks` | `true` | A staff pode usar imagens por link. |
| `allowUrls` | `true` | A staff pode colocar páginas web de fora nos quadros. |
| `streamRange` | `30000` | Jogadores a essa distância (cm) recebem a malha do quadro. |
| `drawDistance` | `20000` | Os jogadores param de desenhar um quadro além disso (cm). `0` nunca para. |
| `webRange` | `3000` | Quadros ao vivo (designs, links de imagem, páginas web) só rodam para jogadores a essa distância (cm). Cada quadro ao vivo é um pequeno navegador em segundo plano, então não exagere. Imagens do servidor ignoram isso. |
| `collision` | `true` | Os jogadores esbarram nos quadros. |
| `ghostMesh` | `true` | Mostra a malha de verdade para quem está posicionando enquanto mira, não só o contorno. |
| `houseCupSeconds` | `60` | De quanto em quanto tempo os quadros da Taça das Casas conferem o placar. `0` desliga. |
| `clientBudget` | `200` | Máximo de placas visíveis por jogador, das mais próximas em diante. Reserve espaço para outros recursos, pois todos compartilham o limite de 256 texturas próprias por jogador. |
| `maxLivePages` | `24` | Máximo de placas ao vivo simultâneas (artes, links de imagens, páginas web) por jogador, começando pelas mais próximas. |
| `undoSteps` | `20` | Quantas alterações próprias cada membro da equipe pode desfazer. `0` desativa a opção. |
| `models` | `{}` | Modelos de quadro por nome: `{ "mesh", "slot", "parameter", "size": { "width", "height", "depth" }, "pivotUp", "faceYaw", "material"? }` |

Os quadros e modelos escolhidos no jogo ficam no banco de dados (`sb_billboards`, `sb_billboard_models`). A referência completa da config está na [página de config](/reference/config#billboards-json).

## Para desenvolvedores

Outros resources também podem colocar, mudar e retirar quadros. Veja a [API de Billboards](/api/billboards).

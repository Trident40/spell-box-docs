---
source: 5fa2de6493
---

# sb-characters

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Seleção e criação de personagem. Ao entrar ou digitar `/logout`, você vê os cartões dos personagens em tela cheia com o último já selecionado. Escolha com as setas, números, Home/End ou mouse. Para excluir, pressione ✕ ou `Delete` e repita em até quatro segundos. A criação tem quatro etapas. Depois da identidade, aparência e Seleção, chega a carta de Hogwarts ou do Ministério se o servidor permite que alunos mais velhos pulem a escola.

<figure>
  <img src="/img/character-select.jpg" alt="Seleção de personagem" loading="lazy">
  <figcaption>Seleção de personagem.</figcaption>
</figure>

## O espelho

Em **Sua aparência**, o centro da tela vira um espelho de corpo inteiro. A câmera mostra cada mudança no personagem ao vivo. Arraste ou segure `Q` / `E` para girar, use a roda do mouse para aproximar do rosto ou escolha *Me surpreenda*. Com *Desfazer* (ou `Ctrl+Z`) você desfaz até 40 etapas. *Começar de novo* restaura a aparência inicial.

<figure>
  <img src="/img/looking-glass.jpg" alt="O espelho, escolhendo um penteado" loading="lazy">
  <figcaption>Escolhendo o cabelo no espelho.</figcaption>
</figure>

O que dá para mudar vem do criador do próprio jogo, então opções novas aparecem sozinhas quando o ArcaneMP adiciona:

- **Corpo**: o corpo e o preset inicial
- **Rosto**, **Pele**, **Olhos**, **Sobrancelhas**, **Marcas**
- **Cabelo**: estilo e cor, dos presets do jogo ou qualquer cor que você quiser
- **Barba** e **Óculos**
- **Voz**: voz um ou dois e o tom, com uma fala de exemplo
- **Toques finais**: tudo mais que o jogo oferece

A aparência final é enviada junto com o personagem novo e salva pelo `sb-core`. Veja [aparência](/core/characters#looks) para saber como ela é guardada e como mudar depois.

## A Seleção e a carta

<figure>
  <img src="/img/sorting.jpg" alt="O passo da Seleção" loading="lazy">
  <figcaption>A Seleção.</figcaption>
</figure>

Conforme `sorting` em [`school.json`](/reference/config#school-json), **A Seleção** mostra a decisão do Chapéu Seletor, as perguntas dele, quatro casas para escolher ou um aviso de que um professor fará a seleção pessoalmente. Depois chega a carta. *Aceitar e começar* leva direto à escolha do local de despertar, sem outro clique no cartão.

Com `"sorting": "quiz"`, o Chapéu faz uma pergunta por vez. Clique na resposta ou pressione o número dela. *Voltar* leva à pergunta anterior. Depois da última, o Chapéu pensa um pouco e anuncia a casa. Se quiser tentar outra vez antes de receber a carta, escolha *Colocar o Chapéu de novo*.

<figure>
  <img src="/img/sorting-quiz.jpg" alt="Uma das perguntas do Chapéu Seletor" loading="lazy">
  <figcaption>O Chapéu tem algumas perguntas.</figcaption>
</figure>

<figure>
  <img src="/img/sorting-verdict.jpg" alt="O Chapéu Seletor anuncia uma casa" loading="lazy">
  <figcaption>Melhor que seja…</figcaption>
</figure>

Em [`sorting.json`](/modules/sb-school#the-sorting-hat-s-questions), você define as perguntas e as casas que recebem pontos por cada resposta.

<figure>
  <img src="/img/letter.jpg" alt="A carta de Hogwarts" loading="lazy">
  <figcaption>Temos o prazer de informar...</figcaption>
</figure>

## O cenário

Enquanto alguém escolhe ou cria um personagem, ele é levado para um lugar bonito: por padrão, a primeira Chama de Flu do Vale de Hogwarts que o jogo conhece (o Castelo Falbarton, depois algumas outras), na hora dourada. Depois de escolher o personagem, ele vai para onde escolheu [acordar](#waking-up).

Quer um lugar seu? Vá até lá com qualquer personagem e digite `/creatorspot` (precisa da permissão `admin.creator`, que os admins têm). Ele salva o lugar exato e a direção para onde você está olhando em `config/creator.json`.

## Acordando

Depois de escolher um personagem, os jogadores escolhem onde acordar.

<figure>
  <img src="/img/wake-up.jpg" alt="Escolhendo onde acordar" loading="lazy">
  <figcaption>Onde você quer acordar?</figcaption>
</figure>

- **Onde você parou.** O Spell-Box lembra onde cada personagem estava no mundo aberto. Ele anota a posição a cada poucos segundos e grava a cada minuto e quando a pessoa sai. Masmorras e outros mapas não são lembrados, então quem desloga dentro de um acorda no último lugar onde esteve do lado de fora.
- **Seu salão comunal**, para alunos que já passaram pela Seleção.
- **Qualquer ponto que você configurar**: uma Chama de Flu pelo nome, ou um lugar exato. De fábrica é Hogsmeade para todo mundo e o Salão Principal para alunos.

O último local de despertar fica pré-selecionado por personagem. Os números escolhem na hora e Backspace ou Esc volta aos personagens. Com uma só opção, a tela é pulada. Quem está preso pelo [sb-auror](/modules/sb-auror) em uma cela ou em Azkaban volta direto à cela. Só aparecem as Chamas de Flu que o jogo encontra no mapa.

O jogo coloca cada personagem no piso logo abaixo do ponto escolhido e o mantém ali até o ambiente carregar. Isso vale até no alto do castelo, como em dormitórios, torres e salões comunais. Quem saiu do jogo numa vassoura cai até o chão sem sofrer dano de queda.

Pelo chat, `/play <slot>` acorda o personagem onde ele parou, e `/play <slot> <where>` escolhe outro ponto pelo id: `last`, `common_room` ou um dos seus que não seja de Flu.

### Configurando os pontos

Vá até o ponto e digite `/spawnspot add <id> <name>`, por exemplo `/spawnspot add leaky_cauldron The Leaky Cauldron`. Ele salva o lugar e a direção para onde você está olhando em `config/spawns.json`. `/spawnspot list` mostra os pontos e `/spawnspot remove <id>` tira um. Precisa da permissão `admin.spawns`, que os admins têm.

Um ponto pode ser só para alunos ou formados, para certos empregos (um ponto na Seção de Aurores para `auror`), ou para contas com uma permissão. Está tudo no [`spawns.json`](/reference/config#spawns-json).

As últimas posições ficam numa tabela própria, `sb_character_spawns`, uma linha por personagem.

## Ajustando a câmera

O espelho fica no meio da tela e a câmera enquadra o personagem ali. Se tem uma parede atrás da câmera, ela chega mais perto e abre a lente sozinha.

Se o seu personagem parece fora do lugar, abra o criador no jogo e aperte `F7`. Arraste os controles até ele ficar bem posicionado no espelho, tanto em *Corpo inteiro* quanto em *Close*, depois clique em *Copiar para creator.json* e cole o resultado em `config/creator.json`. Ele é lido quando o resource inicia.

| Campo | Significa |
| --- | --- |
| `dist` | A distância da câmera na frente do personagem, em cm. |
| `height` | A altura da câmera, em cm acima da origem do jogador. |
| `pitch` | Inclinação, em graus. Negativo olha para baixo. |
| `fov` | Campo de visão horizontal, em graus. Menor é mais zoom. |
| `shift` | Move o personagem para a esquerda (negativo) ou para a direita na tela, em cm. |

O arquivo inteiro está na [referência de config](/reference/config#creator-json).

## Comandos

Todos funcionam antes de você escolher um personagem, menos `/logout` e `/spawnspot`.

| Comando | Faz |
| --- | --- |
| `/characters` | Lista seus personagens (e abre a tela). |
| `/newchar <first> <last> [male\|female] [mature] [house]` | Cria um personagem pelo chat. |
| `/play <slot> [where]` | Joga com um personagem, podendo acordar em outro lugar (`last`, `common_room` ou o id de um ponto). |
| `/deletechar <slot> confirm` | Exclui um, para sempre. |
| `/logout` | Volta para a seleção de personagem. |
| `/creatorspot` | Staff: usa o lugar onde você está como cenário da tela de personagens. |
| `/spawnspot add <id> <name>`, `remove <id>`, `list` | Staff: configura os pontos onde os jogadores podem acordar. |
| `/sbcheck` | Diz no chat qual tela (se alguma) está com seu mouse e teclado. |

## Trocando por outro

`sb-core` e `sb-school` cuidam das vagas, da validação de nomes, da casa e do salvamento. Este recurso só mostra as telas e repassa as escolhas, então é fácil reescrevê-lo se quiser outro visual.

Se mantiver o script do cliente e trocar só a página, o espelho tem mais três mensagens. A página envia `creatorUndo` e `creatorReset`. O cliente responde com `creatorHistory` (`{ undo, changed }` indica quantas etapas podem ser desfeitas e se a aparência mudou) para você ativar os botões.

A lista de personagens fica em cache por 30 segundos nessa tela e é descartada assim que muda. Os locais de despertar são consultados uma vez, evitando ler três vezes as mesmas linhas ao escolher. Consulte [Substituir um módulo integrado](/build/replacing-a-module).

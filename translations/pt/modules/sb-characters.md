---
source: 6717b21bf6
---

# sb-characters

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Seleção e criação de personagem. Quando alguém entra (ou digita `/logout`), aparece uma página em tela cheia com os personagens dele em cartões. Dá para escolher um, excluir um (ele pergunta duas vezes) ou criar um novo em quatro passos: quem você é, sua aparência, a Seleção e sua carta de Hogwarts. Ou uma carta do Ministério, se o seu servidor deixa personagens adultos pularem a escola.

<figure>
  <img src="/img/character-select.jpg" alt="Seleção de personagem" loading="lazy">
  <figcaption>Seleção de personagem.</figcaption>
</figure>

## O espelho

O passo da aparência transforma o meio da tela num espelho de pé e aponta a câmera do jogo para o próprio personagem do jogador, então cada escolha aparece nele na hora. Arraste (ou segure `Q` / `E`) para girar, use a rolagem para ir do corpo inteiro até um close do rosto, ou clique em *Me surpreenda*.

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

O que o passo da Seleção mostra depende de `sorting` no [`school.json`](/reference/config#school-json): a decisão do Chapéu, a escolha entre as quatro casas, ou um aviso de que um professor vai fazer a seleção pessoalmente. Depois a carta chega, e pronto, a pessoa está dentro.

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

Se só existe uma opção, a tela é pulada. Quem está preso numa cela ou em Azkaban pelo [sb-auror](/modules/sb-auror) também pula, porque volta para a cela. Um ponto de Flu só aparece quando o jogo do jogador consegue achar aquela Chama de Flu no mapa.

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

As regras (slots, checagem de nome, a casa, salvar) ficam todas no `sb-core` e no `sb-school`. Este resource só mostra as telas e repassa as escolhas, então é ótimo para reescrever se você quiser outro visual. Tem um passo a passo em [Substituindo um módulo embutido](/build/replacing-a-module).

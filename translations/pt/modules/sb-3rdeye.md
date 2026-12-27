---
source: 8c5af1fc6c
---

# sb-3rdeye

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Segure **Alt esquerdo** e um olhinho se abre no meio da tela. Olhe para alguma coisa e, se der para fazer algo com ela, o olho acorda (íris dourada, um anel de runas girando devagar) e as opções deslizam ao lado dele. **Clique** para abrir o menu e depois clique numa opção, ou aperte o número dela.

Funciona em outros jogadores, NPCs, criaturas, props, objetos que o próprio mapa já posiciona (bancos, baús, portas) e pontos quaisquer do mundo. As opções vêm de outros resources. O sb-3rdeye cuida do olho, do raio, do menu, das checagens de distância e da segurança.

<figure>
  <img src="/img/eye-on-player.jpg" alt="O terceiro olho sobre outro jogador, com as opções ao lado" loading="lazy">
  <figcaption>Segurando Alt olhando para outro aluno. O olho fica dourado quando tem algo para fazer.</figcaption>
</figure>

## O que dá para fazer com outros jogadores

De fábrica ele já faz bastante coisa, então o servidor tem algo desde o primeiro dia. Olhe para alguém a um ou dois metros:

| Opção | Quem vê | O que acontece |
| --- | --- | --- |
| **Apresente-se** | Todo mundo | A pessoa fica sabendo seu nome. É educado, e é assim que os nomes circulam no RP. |
| **Mostre seus documentos** | Todo mundo | Aparece um cartão na tela da pessoa: seu nome, de onde você é, sua casa e ano (alunos) ou seu emprego (formados), e seu nível quando o sb-leveling está rodando. |
| **Dar moedas** | Quem tem moedas na bolsa de moedas | Digite um valor (`2g 5s`) e ele vai de bolsa para bolsa. No máximo 100 galeões por vez por padrão, e se a pessoa for embora enquanto você conta o dinheiro, ele fica com você. |
| **Entregar algo** | Quem tem algo na bolsa | Escolha um item e quantos. Passa pela própria função de dar da bolsa, então o peso conta e nada pode ser duplicado. Precisa do sb-inventory. |
| **Oferecer um emprego** | Chefes | A pessoa recebe a oferta de emprego e pode aceitar ou recusar. Precisa do sb-jobs. |
| **Gerenciar funcionário** | Chefes, olhando para a própria equipe | Promover, rebaixar ou dispensar. Precisa do sb-jobs. |
| **Dar / Tirar pontos da casa** | Monitores (até 5) e staff com `school.points` (até 50) | Escolha quantos, diga o motivo, pronto. Vai para o registro da Taça das Casas. Precisa do sb-school. |
| **Quem é? (equipe)** | Staff com `admin.lookup` | Número de sessão, id do Spell-Box, citizen id, ano ou emprego, bolsa de moedas. Funciona de mais longe. |

Apresentações e documentos têm um pequeno intervalo por dupla para ninguém lotar a tela do outro. A opção fica cinza com a mensagem “Espere um pouco” embaixo. Você pode desativar cada opção nas configurações ou todas de uma vez se preferir usar as suas.

<figure>
  <img src="/img/eye-menu.jpg" alt="O menu do terceiro olho aberto, com opções numeradas" loading="lazy">
  <figcaption>Clique e o menu abre. Escolha com o mouse ou de 1 a 9.</figcaption>
</figure>

## Controles

| Ação | Padrão |
| --- | --- |
| Abrir o olho | Segure **Alt esquerdo**. Os jogadores podem mudar a tecla nos Controles do jogo, com o nome do seu servidor. |
| Abrir o menu | **Clique esquerdo** |
| Escolher | Clique, pressione de **1 a 9** ou use **↑/↓** (também W/S, Tab e Shift+Tab) e depois **Enter**. **Home** e **End** levam à primeira e à última opção. As setas percorrem a lista em ciclo e pulam as opções em cinza. |
| Fechar | Solte o Alt, **Esc**, **clique direito** ou clique em qualquer outro lugar |

Se você olhar para algo com opções, mas longe demais, o olho se abre pela metade e mostra **Chegue mais perto** com a distância aproximada em metros. Uma legenda abaixo indica o alvo. Se você se afastar de alguém com o menu aberto, as opções fora de alcance ficam cinza até você voltar.

Algumas opções ficam cinza com o motivo embaixo (“Espere um pouco”, “Dinheiro insuficiente”). Só dá para escolher quando o motivo desaparecer.

Com o olho aberto só o lançamento de feitiços fica bloqueado, para o clique não soltar um feitiço junto. Você ainda pode andar e olhar em volta. O olho fica fechado enquanto a bolsa, um menu ou o chat estão com o teclado, e antes de um personagem entrar no jogo.

## Config

`config/3rdeye.json`. Todos os campos estão na [referência de config](/reference/config#_3rdeye-json).

| Configuração | Padrão | O que faz |
| --- | --- | --- |
| `key` | `"lalt"` | A tecla padrão do olho. |
| `mode` | `"hold"` | `"hold"` ou `"toggle"`. |
| `selectKey` | `"mouse1"` | Abre o menu. |
| `rayLength` | `1500` | Até onde o olho enxerga, em cm. |
| `defaultDistance` | `300` | Quão perto você precisa estar para uma opção que não define a distância, em cm. |
| `traceIntervalMs` | `50` | Intervalo em ms entre as verificações do olho com a câmera em movimento. |
| `idleTraceMs` | `250` | Intervalo em ms entre as verificações com a câmera parada. |
| `freezeMovement` | `false` | Impede o jogador de andar enquanto o olho está aberto. |
| `interactions` | | As opções de jogador embutidas: cada uma ligada ou desligada, alcance, limite de moedas, limites de pontos, cooldown. |

## Comandos

| Comando | Quem | Faz |
| --- | --- | --- |
| `/3rdeye list` | `admin.3rdeye` | Tudo que está registrado: id, tipo, resource, opções. |
| `/3rdeye debug` | `admin.3rdeye` | Registra no console do servidor o que as pessoas olham e escolhem. Mostra também as chaves dos objetos do próprio mapa. |

Os dois funcionam no console do servidor como `3rdeye list` e `3rdeye debug`.

## Se o olho não aparece

- O console do servidor deve dizer `[sb-3rdeye] ready`.
- Confira se nada mais no PC do jogador usa o Alt esquerdo. Ou mude `key` para outra coisa (`"g"`, `"mouse4"`), ou `mode` para `"toggle"`.
- O olho fica fechado enquanto o chat, a bolsa ou qualquer menu do Spell-Box está com o teclado.
- O olho só consulta o servidor sobre tipos de alvo com opções registradas (jogadores, NPCs, objetos do cenário, zonas...). É normal não enviar nada ao passar pelo chão sem opções registradas.
- Nada aparece em alguém? Ligue o `/3rdeye debug`, olhe para a pessoa e acompanhe o console. `0 option(s)` quer dizer que nada bateu: longe demais, ou todo `canInteract` disse não.

## Para desenvolvedores

A [API do terceiro olho](/api/thirdeye) permite adicionar opções a jogadores, NPCs, criaturas, elementos de cenário, objetos do mapa e zonas. Cada opção pode rodar no servidor, disparar um evento ou pedir ao cliente para abrir sua tela. Passe `{ resource: 'your-resource' }` para remover as opções automaticamente quando o recurso parar. Também dá para [mostrar a opção em cinza com o motivo](/api/thirdeye#greyed-out-options) em vez de escondê-la.

Evento: `3rdeye:selected`.

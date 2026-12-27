---
source: 124a6b6adf
---

# sb-ui

<div class="api-meta"><span class="tag client">Cliente</span><span class="tag">Servidor</span></div>

Tudo que você vê enquanto joga: o HUD, as notificações, o menu lateral, a caixa de texto e a barra de progresso. Uma web view só, no visual meia-noite e ouro do Spell-Box. O `sb-core` diz o que mostrar e ela devolve as respostas. O servidor envia a cada jogador as configurações do seu HUD e filtra a lista de pessoas que estão falando por perto.

<figure>
  <img src="/img/hud.jpg" alt="O HUD do Spell-Box numa aluna: local, relógio, cartão com nome, bolsa de moedas, a aula atual, vida e fôlego" loading="lazy">
  <figcaption>Uma aluna do terceiro ano a caminho de Feitiços.</figcaption>
</figure>

## O HUD

**Canto superior direito**

- **Local e hora.** O minimapa indica o castelo de Hogwarts e o andar, Hogsmeade ou as Terras Altas. Quando [`sb-school`](/modules/sb-school#the-school-day) controla o tempo, o relógio do castelo aparece ao lado com sol ou lua, que se alternam ao amanhecer e ao anoitecer.
- **O cartão com nome.** Abaixo do nome e do número da sessão (aquele que você digita nos comandos), aparece uma linha discreta. Para os alunos, ela mostra a casa e o ano (“Corvinal · 3º ano”). Para os adultos, mostra o emprego e a etiqueta **Em serviço**. Quer o brasão de volta? Com [`house.style`](#the-house-line), você pode colocar um brasão pequeno ao lado dessa linha.
- **Bolsa de moedas.** Galeões, Sicles e Nuques. Ao receber, o contador sobe e a diferença flutua como “+ 3S”. Ao gastar, ele desce e a diferença aparece em vermelho. Adultos veem abaixo o cofre de Gringotes.
- **Rastreador.** Outros recursos exibem linhas com contagem regressiva. `sb-school` mostra aula, almoço, tempo livre e toque de recolher. As linhas deslizam ao entrar e sair. Veja [abaixo](#putting-things-on-the-tracker) como incluir as suas.

**Embaixo, no meio**, longe do minimapa do jogo

- **Seus feitiços.** Os quatro feitiços equipados aparecem em uma fileira compacta acima da barra de vida, com o número do conjunto ao lado (de I a IV). Enquanto um feitiço recarrega, o ícone fica mais escuro e uma barra fina abaixo dele volta a se encher. Essa fileira substitui o losango de feitiços do jogo, que fica [oculto por padrão](#the-game-s-own-hud).
- **Vida**, direto do jogo. Um golpe deixa um rastro claro que se esvazia logo depois, a cura brilha, e com um quarto ou menos o coração bate e as bordas da tela pulsam em vermelho.
- **Fôlego** (stamina). É do próprio Spell-Box: correr, pular e esquivar gastam fôlego, e ele volta quando você para. Se zerar, você fica **sem fôlego** e não corre até recuperar mais ou menos um terço. Ele se esconde quando está cheio.
- **Vassoura e montaria.** O medidor de impulso da vassoura enquanto você voa, e a vida do seu hipogrifo ou testrálio enquanto você monta.
- Uma pequena marca do Spell-Box embaixo dos medidores, ou o nome do seu servidor.

<figure>
  <img src="/img/hud-adult.jpg" alt="O HUD de um auror em serviço, voando de vassoura" loading="lazy">
  <figcaption>Um auror de patrulha, numa vassoura.</figcaption>
</figure>

Ao cair, a tela escurece e mostra **Gravemente ferido** até você se levantar. O cartão perde destaque e só a vida fica visível. Fôlego, vassoura e montaria somem. O HUD desaparece na pausa, na seleção de personagem ou quando outra tela, como a bolsa ou uma loja, usa `createManagedView`. O menu lateral desloca o cartão e o campo de texto escurece o HUD. A escala acompanha a altura da tela e, em telas estreitas, a largura também.

A pé, com vida e fôlego cheios e sem novidades na bolsa de moedas ou no rastreador, os medidores e o cartão ficam discretos após `fadeWhenIdle` segundos. Voltam ao primeiro sinal de mudança.

A barra de progresso fica acima dos medidores e sobe junto com eles na montaria. Uma notificação idêntica ainda visível ganha um contador (×3).

<figure>
  <img src="/img/hud-low.jpg" alt="Pouca vida, sem fôlego, montando um testrálio" loading="lazy">
  <figcaption>Com pouca vida e sem fôlego, num testrálio.</figcaption>
</figure>

## Chat de voz

Quando você fala, uma onda sonora dourada aparece abaixo do cartão do seu personagem. Se o jogo informar o alcance da sua voz, você também verá a indicação Sussurro, Voz normal ou Grito. A lista logo abaixo mostra até quatro pessoas que estão falando por perto, começando pela mais próxima. Só aparecem personagens da mesma área e do mesmo mundo virtual que você. Você também precisa estar no alcance da voz deles e conseguir ouvi-los. Quem você silenciou fica fora da lista.

As duas opções vêm ativadas por padrão, mesmo com uma versão antiga de `config/hud.json`. Defina `voice.nearby` como `false` para ocultar os nomes ou `voice.show` como `false` para ocultar o indicador inteiro. Essas configurações afetam apenas o HUD.

## Config

`config/hud.json`, escrito com os padrões na primeira inicialização. Todas as configurações estão na [referência de config](/reference/config#hud-json).

```json
{
  "health": { "show": true, "numbers": true, "lowAt": 25 },
  "stamina": { "enabled": true, "max": 100, "sprintPerSecond": 12, "jumpCost": 6, "dodgeCost": 10, "regenPerSecond": 18, "regenDelay": 1.2, "windedBelow": 30 },
  "mounts": true,
  "location": true,
  "clock": true,
  "tracker": true,
  "session": true,
  "brand": { "show": true, "text": "" },
  "scale": 1,
  "vitals": "bottom-centre",
  "crests": "crests/{house}.webp",
  "house": { "style": "text" },
  "spells": "auto",
  "voice": { "show": true, "nearby": true },
  "hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false },
  "fadeWhenIdle": 12
}
```

Algumas que vale conhecer:

- `brand.text` é onde vai o nome do seu servidor.
- `stamina.enabled: false` tira o medidor de fôlego e devolve a corrida para o jogo.
- `vitals: "bottom-left"` leva os medidores para o canto, caso seus jogadores desliguem o minimapa.
- `house.style` define como a casa do aluno aparece. Escolha entre `"text"`, `"crest"` e `"off"`. Veja [a linha da casa](#the-house-line).
- `crests` indica o caminho dos brasões das casas quando você usa `house.style: "crest"`. O caminho deve incluir `{house}`. Por padrão, o sb-ui usa os quatro brasões da pasta `dist/ui/crests/`, os mesmos da seleção e da criação de personagem. Substitua os arquivos pelos seus ou indique um endereço. Se uma imagem não carregar, aparece o desenho de um escudo.
- `hideGameHud` oculta a barra de vida e o losango de feitiços do jogo porque o Spell-Box já os substitui. Veja [o HUD original do jogo](#the-game-s-own-hud).
- `spells` controla a fileira de feitiços equipados. Com `"auto"`, ela aparece sempre que o losango de feitiços do jogo estiver oculto. Com `true`, ela fica sempre visível e, com `false`, sempre oculta.
- `fadeWhenIdle` define quantos segundos de calma antecedem a redução de intensidade (0 a 600). Com `0`, medidores e cartão ficam sempre nítidos.

### A linha da casa

Quem testou achou que o brasão grande chamava atenção demais no cartão. Agora a casa ocupa uma única linha abaixo do nome.

| `house.style` | O que o aluno vê |
| --- | --- |
| `"text"` (padrão) | `Ravenclaw · Year 3` e uma faixa fina na cor da casa ao longo da borda do cartão. |
| `"crest"` | A mesma linha com um brasão pequeno ao lado. |
| `"off"` | Apenas `Year 3`, sem nenhuma indicação da casa. |

Antes da Seleção, aparece `Year 1 · awaiting the Sorting`. Os adultos já saíram da escola. Para eles, a linha mostra o emprego ou “Entre empregos”, nunca a casa, seja qual for o estilo.

<figure>
  <img src="/img/hud-house.png" alt="Cartão com a casa em uma linha abaixo do nome e a versão com um brasão pequeno ao lado da linha" loading="lazy">
  <figcaption>"text" à esquerda, "crest" à direita.</figcaption>
</figure>

### O HUD original do jogo

Os medidores e a fileira de feitiços do Spell-Box substituem a barra de vida e o losango de feitiços do jogo. Por isso, os elementos originais ficam ocultos por padrão.

```json
"hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false }
```

- `health` e `spells` são opções independentes. Desative `spells` para trazer de volta o losango do jogo. Com `"spells": "auto"`, a fileira do Spell-Box desaparece nesse caso, para que você nunca veja os dois ao mesmo tempo.
- `groups` oculta outros elementos se você informar os nomes exatos que o jogo usa.
- `useGameSettings` é uma alternativa para quando os grupos não funcionam. Vem desativada por padrão. Veja os detalhes abaixo.

O jogo desenha o HUD em grupos com nomes próprios e define quais grupos existem. O sb-ui pede a lista ao jogo e oculta os grupos cujos nomes indicam a barra de vida ou o losango de feitiços. Deixa intactos os que parecem corresponder à barra de um inimigo, à aula de feitiços, à roda de ferramentas ou ao minimapa. O próprio sb-ui oculta os grupos sem alterar as opções do HUD do jogador. Quando o jogador se desconecta, o jogo desfaz essa alteração.

Quando o personagem carrega, o console do cliente informa quais grupos encontrou e quais ocultou.

```
[sb-ui] the game's HUD groups: Minimap, PlayerHealth, SpellLoadout, ... Hidden: PlayerHealth, SpellLoadout.
```

Se nenhum nome da lista parecer corresponder à barra de vida ou aos feitiços, o aviso aparece nessa mesma linha. Escolha os nomes certos na lista e coloque-os em `groups`. Se o jogo realmente não tiver grupos para esses elementos, `"useGameSettings": true` os desativa nas próprias opções do HUD do jogador e restaura as opções quando o personagem sai. Esse recurso vem desativado por padrão porque o jogo pode salvar as opções enquanto elas estão alteradas.

::: tip Atualização a partir da versão 0.2.36 ou anterior
Seu arquivo `hud.json` contém `"hideGameHud": []`. A lista vazia era o padrão antigo e agora equivale ao novo padrão. A barra de vida e os feitiços do jogo ficam ocultos. Se você colocou nomes de grupos na lista, só esses grupos continuam ocultos. Para manter o HUD do jogo como está, use `"hideGameHud": { "health": false, "spells": false }`.
:::

### Como manter o HUD leve

O HUD consulta o jogo dez vezes por segundo ao correr, recuperar o fôlego, montar ou logo após um golpe. Fora disso, cinco vezes e ainda menos na pausa. O fôlego segue o tempo real entre leituras, independentemente da taxa de quadros.

A página recebe só as mudanças e atualiza os elementos existentes. As animações alteram posição e opacidade, sem desfocar o fundo do cartão. Se a página for recriada, recebe de imediato medidores, ajustes e rastreador.

## Como usar

Na maior parte do tempo você nem chama o `sb-ui`. Você chama o jogador pelo servidor, e o `sb-ui` é quem desenha:

```ts
player.notify('The owl post has arrived.', 'info');

const pick = await player.ui.menu('Honeydukes', [
  { label: 'Sugar Quill', description: '3 Sickles', value: 'sugar_quill' },
  { label: 'Chocolate Frog', description: '5 Sickles', value: 'chocolate_frog' },
], 'Sweets for every occasion');

const name = await player.ui.input('Name your owl', 'Name', 'Hedwig');
const done = await player.ui.progress('Wrapping it up...', 3000);
```

No código do cliente, use o export dele direto:

```ts
import { getSpellBoxUi } from '@spellbox/sdk';

getSpellBoxUi()?.notify('Sweets!', 'success');
```

Tudo que o export tem está na [página da API de UI](/api/ui).

### Colocando coisas no rastreador

```ts
player.ui.track('honeydukes:shift', {
  title: 'Shift at Honeydukes',
  detail: 'Restock the shelves',
  icon: 'briefcase',
  endsInMs: 20 * 60_000,
});

player.ui.track('honeydukes:shift', null); // take it off
```

Mesma chave, mesma linha: mandar de novo substitui. Com `startsInMs` ele conta até o começo, depois até o fim, e some um instante depois de acabar. O ícone pode ser qualquer um dos [glifos](/build/glyphs) do Spell-Box pelo nome (`bell`, `book`, `goblet`, `hourglass`, `case`, `potion`...); um nome que ele não conhece mostra a estrela. Até quatro linhas aparecem ao mesmo tempo.

## As peças

| Peça | Para que serve |
| --- | --- |
| HUD | Quem você é, sua bolsa de moedas, vida, fôlego, onde você está, a hora e o que está rolando. Se atualiza sozinho. |
| Notificações | Quatro tipos, `info`, `success`, `warning` (ou `warn`) e `error`. Mensagens repetidas enquanto visíveis mostram ×2, ×3. |
| Menu | Lista com título. Escolha com mouse, setas, Home/End e Enter ou feche a lista. |
| Input | Uma linha de texto com um rótulo. |
| Barra de progresso | Uma barra com tempo que o jogador pode cancelar. |

## Deixando do seu jeito

Você pode mudar o estilo, ou jogar fora e escrever o seu. Se for substituir, mantenha o export `ui` (`notify`, `menu`, `input`, `progress`, `cancelProgress`, `track`) para todo o resto continuar funcionando, e escute estes envios do cliente do `sb-core`:

| Envio | O que fazer |
| --- | --- |
| `notify` | Mostrar um toast: `{ message, kind }`. |
| `ui` | O servidor está esperando um menu, input ou barra de progresso. Responda com `getSpellBoxClient().respond(id, value)`. |
| `characters` | A seleção de personagem está aberta, então esconda seu HUD. |
| `hud:track` | Uma linha do rastreador: `{ key, title, detail?, icon?, startsInMs?, endsInMs? }`, ou `{ key, off: true }`. |
| `hud:clock` | O horário do jogo: `{ minute, perSecond }`, minutos depois da meia-noite e minutos de jogo por segundo real. |
| `sb-ui:hud` | A config do próprio sb-ui e o número de sessão do jogador. |

Os dados do jogador chegam por `getSpellBoxClient().onPlayerData(...)`.

```ts
const client = getSpellBoxClient();

client.on('notify', ({ message, kind }) => showToast(message, kind));
client.on('ui', async (request) => {
  // request is { id, kind: 'menu' | 'input' | 'progress', ...whatever that kind needs }
  const answer = await drawIt(request);
  client.respond(request.id, answer);
});
client.onPlayerData((data) => drawHud(data));
```

Crie sua view com [`createManagedView`](/build/client-and-ui) para o input ser tratado do jeito certo.

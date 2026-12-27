---
source: 10e220210e
---

# sb-ui

<div class="api-meta"><span class="tag client">Cliente</span><span class="tag">Servidor</span></div>

Tudo que você vê enquanto joga: o HUD, as notificações, o menu lateral, a caixa de texto e a barra de progresso. Uma web view só, no visual meia-noite e ouro do Spell-Box. O `sb-core` diz o que mostrar e ela devolve as respostas. A metade do servidor só lê o `config/hud.json` e entrega para o HUD de cada jogador.

<figure>
  <img src="/img/hud.jpg" alt="O HUD do Spell-Box numa aluna: local, relógio, cartão com nome, bolsa de moedas, a aula atual, vida e fôlego" loading="lazy">
  <figcaption>Uma aluna do terceiro ano a caminho de Feitiços.</figcaption>
</figure>

## O HUD

**Canto superior direito**

- **Local e hora.** O minimapa indica o castelo de Hogwarts e o andar, Hogsmeade ou as Terras Altas. Quando [`sb-school`](/modules/sb-school#the-school-day) controla o tempo, o relógio do castelo aparece ao lado com sol ou lua, que se alternam ao amanhecer e ao anoitecer.
- **O cartão com nome.** O brasão da casa (a arte de brasões do próprio Spell-Box, que você troca com [`crests`](#config)), o nome, o número de sessão (aquele que as pessoas digitam nos comandos), depois casa e ano, ou, para os adultos, o emprego e uma etiqueta **Em serviço**.
- **Bolsa de moedas.** Galeões, Sicles e Nuques. Ao receber, o contador sobe e a diferença flutua como “+ 3S”. Ao gastar, ele desce e a diferença aparece em vermelho. Adultos veem abaixo o cofre de Gringotes.
- **Rastreador.** Outros recursos exibem linhas com contagem regressiva. `sb-school` mostra aula, almoço, tempo livre e toque de recolher. As linhas deslizam ao entrar e sair. Veja [abaixo](#putting-things-on-the-tracker) como incluir as suas.

**Embaixo, no meio**, longe do minimapa do jogo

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
  "hideGameHud": [],
  "fadeWhenIdle": 12
}
```

Algumas que vale conhecer:

- `brand.text` é onde vai o nome do seu servidor.
- `stamina.enabled: false` tira o medidor de fôlego e devolve a corrida para o jogo.
- `vitals: "bottom-left"` leva os medidores para o canto, caso seus jogadores desliguem o minimapa.
- `crests` é de onde vêm os brasões das casas, com `{house}` no meio. O padrão são os quatro brasões que vêm em `dist/ui/crests/` do sb-ui (a seleção e a criação de personagem usam a mesma arte). Coloque seus próprios arquivos por cima, ou aponte para um endereço. Se uma imagem não carregar, aparece um escudo desenhado.
- `hideGameHud` esconde partes do HUD do próprio jogo enquanto você joga. Quando um personagem carrega, o console do cliente lista os nomes que o jogo conhece.
- `fadeWhenIdle` define quantos segundos de calma antecedem a redução de intensidade (0 a 600). Com `0`, medidores e cartão ficam sempre nítidos.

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

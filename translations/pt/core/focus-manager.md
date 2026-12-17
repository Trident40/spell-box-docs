---
source: 29f588f251
---

# O gerenciador de foco

Esta é a parte do núcleo que decide qual tela fica com o mouse e o teclado. Se você nunca for criar sua própria web view, pode pular esta página. Se for, leia antes. Ela vai te poupar uma tarde horrível.

## O problema que ele resolve

O ArcaneMP deixa qualquer resource dar foco a uma web view, o que entrega o cursor e o teclado para aquela página. Pegar o foco é fácil, e esquecer de devolver é mais fácil ainda. Um "unfocus" esquecido num único caminho do código e o jogador fica parado no castelo com um cursor na tela e um personagem que não anda.

Com quinze resources abrindo telas, "todo mundo, por favor, lembre de tirar o foco" não é plano. Então no Spell-Box ninguém dá foco a nada sozinho. Toda tela pede para um gerenciador só, e o gerenciador sempre pega a entrada de volta.

## As regras

**Uma view tem a entrada por vez.** Se duas telas estão abertas, a de `zIndex` mais alto fica com ela. Quando essa fecha, a outra recebe de volta.

**A entrada sempre volta para o jogo.** Quando a última tela fecha, todas as views do Spell-Box perdem o foco, e isso se repete mais algumas vezes nos segundos seguintes, caso o jogo não tenha percebido.

**Um personagem em jogo ganha de uma tela de antes do jogo.** O login e a seleção de personagem são "portões". No momento em que um personagem carrega, todo portão perde a entrada, mesmo um que esqueceu de se fechar.

**Uma página que continua recebendo entrada depois de fechar é pega.** As páginas informam as teclas e cliques que recebem. Se uma página fechada ainda está recebendo, ela perde o foco de novo. Se continuar acontecendo, a view é jogada fora e recriada do zero.

**Nada de bloqueio de controles.** O Spell-Box nunca chama `Game.lockControls`. Uma view com foco já tem a entrada, e um bloqueio é mais uma coisa que pode ficar esquecida para trás.

## Portões e telas

Todo pedido de entrada é de um destes dois tipos:

| Tipo | Para | O que tem de especial |
| --- | --- | --- |
| `'gate'` | Coisas que só existem antes de um personagem entrar em jogo: um login, uma seleção de personagem. | Revogado automaticamente quando um personagem carrega. |
| `'screen'` | Qualquer coisa que um jogador abre enquanto joga: um menu, a bolsa, a sua loja. | Fica até você devolver. |

## Usando: `createManagedView`

Você não conversa com o gerenciador diretamente. Você cria sua view com `createManagedView` do SDK, no lugar de `Web.createView`, e ela cuida da conversa por você.

```ts
import { createManagedView, getSpellBoxClient } from '@spellbox/sdk';

const view = createManagedView(getSpellBoxClient(), {
  resource: 'honeydukes',
  name: 'shop',
  zIndex: 30,
  url: 'fw://resources/honeydukes/dist/ui/index.html',
  onRevoked: () => view.emit('close'),   // the manager took input back, so close your screen
});

view.on('buy', ({ item }) => { /* from the page, payload already parsed */ });
view.emit('stock', stock);               // to the page, held until the page says 'ready'

view.take('screen', 'sweet shop');       // the mouse and keyboard are yours
view.give();                             // ...and back to the game. Calling it twice is fine.
```

A dança inteira é essa: `take` quando abre, `give` quando fecha.

::: danger Duas coisas para não fazer
Não chame `Web.focusView` você mesmo, e não chame `Game.lockControls`. Os dois passam por fora do gerenciador, e os dois são exatamente como os cursores ficam presos.
:::

Tem um passo a passo completo, incluindo o lado da página, em [Scripts de cliente e web views](/build/client-and-ui).

## O que sua página precisa fazer

Duas coisinhas:

1. Mandar `ready` depois de carregar. Até lá, tudo que você der `emit` fica na fila.
2. Usar `send` e `on` do `@spellbox/ui-kit`. O kit faz em silêncio os relatórios de que o gerenciador depende: avisa quando a página recebe uma tecla ou um clique, e solta qualquer caixa de texto com foco quando é avisado de que a tela fechou.

```ts
import { on, send } from '@spellbox/ui-kit';

on('stock', (stock) => render(stock));
send('ready');
```

## Quando um cursor fica preso mesmo: `sbcheck`

Digite `sbcheck` no console do servidor (ou `sbcheck 3` para o jogador com número de sessão 3). Ele pergunta ao jogo do jogador e mostra o que encontrou, em palavras simples:

```
Input: HELD. honeydukes/shop holds the mouse and keyboard (screen: sweet shop).
Movement keys last reached the game: 42s ago | Control lock: no | Chat open: no
  sb-ui/hud (view 1): closed, visible, last key/click never
  honeydukes/shop (view 4): HAS INPUT, visible, last key/click 3s ago
```

Isso já te diz qual resource está com a entrada e por quê. Os jogadores podem digitar `/sbcheck` no chat para o mesmo relatório, o que ajuda muito em relatos de bug.

Quando está tudo bem, ele diz:

```
Input: Spell-Box holds nothing. No screen is open, no page has the keyboard, no control lock.
```

Se ele relatar um bloqueio de controles, é de um resource de fora do Spell-Box.

Os clientes também ficam de olho em si mesmos. Se um personagem carrega e alguma coisa ainda está segurando a entrada alguns segundos depois, o cliente avisa o servidor e um alerta aparece no seu console sem ninguém pedir.

## A API de baixo nível

Se você está escrevendo algo fora do comum e o `createManagedView` não serve, o gerenciador em si está em `getSpellBoxClient().focus`: `register`, `claim`, `release`, `stray`, `unregister` e `report`. Está documentado na página de [views gerenciadas e foco](/api/views-and-focus#the-focus-manager). Em nove de cada dez casos você quer a view gerenciada.

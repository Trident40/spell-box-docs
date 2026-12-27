---
source: 74ae856ccf
---

# A caixa de erros

Quando um script quebra, ninguém deveria ter que adivinhar. O Spell-Box mostra o erro para o jogador na hora, numa caixa vermelha no canto superior esquerdo, e dá um jeito de copiar tudo com um clique e mandar para você.

<img src="/img/error-boxes.jpg" alt="Caixas de erro vermelhas no canto superior esquerdo" loading="lazy">

Cada caixa diz qual resource quebrou, onde (um script de cliente, um script de servidor ou uma página da interface), o erro e uma referência curta tipo `C-7K2M9Q`. O console do seu servidor mostra o mesmo erro com a mesma referência, então um jogador pode colar "C-7K2M9Q" e você encontra.

## Copiando um erro

As caixas nunca pegam o mouse, então não atrapalham o jogo. Para clicar numa, o jogador aperta **F10** (ou digita `/errors`) e o registro de erros abre:

<img src="/img/error-log.jpg" alt="O registro de erros, com um erro copiado e outro mostrando a stack" loading="lazy">

Clicar num erro copia um relatório assim para a área de transferência:

````
```
Spell-Box error report (C-7K2M9Q)
Where:   sb-inventory, client script (satchel)
Error:   TypeError: Cannot read properties of undefined (reading 'slot')
Seen:    4 times, first 2026-12-17 00:58:12, last 2026-12-17 00:59:40
Player:  session 4, SB-7KQ2MX, character CIT10293
Version: Spell-Box 0.2.28, ArcaneMP 1.18.2
Stack:
  at useItem (sb-inventory/dist/client.js:212:18)
  at Object.use (sb-inventory/dist/client.js:240:5)
```
````

O bloco de código facilita a colagem no Discord. **Copiar tudo** copia todos os erros do registro, **Detalhes** mostra a pilha de chamadas e **Esc** ou F10 de novo fecha o registro.

Use **↑** e **↓** para passar pelos erros, **Home** e **End** para ir ao primeiro e ao último, **Enter** para copiar o atual e **→** e **←** para mostrar ou esconder os detalhes. Os jogadores podem trocar a tecla em Controles, na seção com o nome do seu servidor. O menu de pausa fica bloqueado enquanto o registro está aberto, então Esc só fecha o registro.

## O que é capturado

Tudo em todo resource `sb-*`, sem você fazer nada:

| Onde | O quê |
| --- | --- |
| Scripts de cliente | Qualquer coisa registrada com `console.error`, handlers de `Events.on` que lançam erro ou rejeitam, timers que lançam erro. |
| Páginas da interface | Erros de script e promises rejeitadas sem tratamento em qualquer página feita com `@spellbox/ui-kit`. |
| Scripts de servidor | Comandos, callbacks, listeners de `sb.on`, timers de `sb.every`, qualquer coisa registrada com `sb.logger(...).error` e erros que ninguém capturou. |

Um erro de servidor que pertence a um jogador (o comando dele quebrou, o callback dele falhou) vai para esse jogador. Um que não pertence a ninguém, como um timer, vai para a staff que estiver online.

Seus próprios resources podem entrar nisso com uma linha. Veja [capturando seus próprios erros](#your-own-resources) mais abaixo.

## Diminuindo o barulho

- O mesmo erro de novo é a mesma caixa, com um contador (`×20`), não vinte caixas.
- As caixas somem depois de `fadeSeconds` (12 por padrão). Uma linha fina embaixo mostra quanto tempo falta.
- Só `maxOnScreen` caixas (3) aparecem ao mesmo tempo, a mais nova em cima. As mais antigas continuam no registro.
- O console mostra um erro no máximo uma vez por minuto, e depois diz quantas vezes mais ele aconteceu.
- Um cliente só pode mandar um certo número de erros por segundo, e nunca o mesmo mais de duas vezes por minuto.

## O que os jogadores nunca veem

Erros podem carregar coisas que ninguém de fora do seu servidor deveria ler, então existem duas camadas.

**Erros de servidor são resumidos para os jogadores.** Por padrão, um jogador que não é da staff vê "Algo deu errado no servidor" com a referência e o comando que quebrou, nunca o texto do erro ou a stack. A staff, e você, veem o erro de verdade.

**Tudo o que um jogador vê é limpo.** Os caminhos de pasta do servidor são cortados até o resource (`sb-core/dist/server.js:120`), e senhas, tokens, strings de conexão (`mysql://user:pass@...`), hashes guardados e endereços IP são apagados. Isso vale para a staff também.

O erro completo, sem limpeza, só fica no console do seu servidor.

## Configurações

Em `errors`, no `sb-core/config/core.json`:

```json
"errors": {
  "enabled": true,
  "show": "everyone",
  "serverDetail": "staff",
  "serverErrorsToStaff": true,
  "logClientErrors": true,
  "fadeSeconds": 12,
  "maxOnScreen": 3
}
```

| Configuração | Padrão | O que faz |
| --- | --- | --- |
| `enabled` | `true` | Liga ou desliga tudo. |
| `show` | `"everyone"` | Quem vê as caixas e o registro: `everyone`, `staff` (jogadores com `admin.errors`) ou `off`. Seu console continua recebendo todos os erros. |
| `serverDetail` | `"staff"` | Quem vê o texto real dos erros de servidor. `everyone` mostra, limpo, para os jogadores também. |
| `serverErrorsToStaff` | `true` | Erros de servidor que não são de um jogador vão para a staff que estiver online. |
| `logClientErrors` | `true` | Mostra no seu console os erros de cliente e de página dos jogadores, com quem teve cada um. |
| `fadeSeconds` | `12` | Quanto tempo uma caixa fica, até 600. `0` deixa até o registro ser aberto. |
| `maxOnScreen` | `3` | Caixas na tela ao mesmo tempo, de 1 a 8. |

"Staff" quer dizer a permissão `admin.errors`. Os donos e o cargo padrão `admin` têm.

## Comandos

| Comando | Quem | Faz |
| --- | --- | --- |
| `/errors` | Qualquer um | Abre o seu registro de erros. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | Cria um erro de teste inofensivo para você ver tudo funcionando. Sem argumento, faz os três. |
| `sberrors` | Console do servidor | Os últimos 15 erros com as referências. |
| `sberrors <ref>` | Console do servidor | Um erro completo, com stack e tudo. |

## Seus próprios resources

**Scripts de cliente:** uma linha bem no topo.

```ts
import { catchErrors } from '@spellbox/sdk';
catchErrors('honeydukes');
```

Agora seus erros aparecem com o rótulo `honeydukes`. Isso não muda nada em como o seu código roda: os erros continuam sendo lançados exatamente como antes. Ela retorna uma função para erros que você captura e quer mostrar mesmo assim:

```ts
const report = catchErrors('honeydukes');
report({ message: 'The shop had no stock list', context: 'shop' });
```

**Páginas:** se a sua página usa `@spellbox/ui-kit` e você abre com [`createManagedView`](/api/views-and-focus), os erros dela já são capturados.

**Scripts de servidor:** erros nos seus comandos, callbacks e listeners de `sb.on` são relatados por você, e também qualquer coisa que você registrar com `sb.logger('honeydukes').error('restock failed', err)`. Para o resto:

```ts
sb.errors.report(err, { source: player.source, context: 'restock' });
```

Com `source`, aquele jogador vê. Sem, a staff vê. Retorna a referência.

Não está usando a API do Spell-Box nesse arquivo? O `reportServerError('honeydukes', err)` do SDK faz o mesmo, e não faz nada se o `sb-core` não estiver rodando.

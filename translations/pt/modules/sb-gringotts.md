---
source: 147fec7e56
---

# sb-gringotts

<div class="api-meta"><span class="tag server">Servidor</span></div>

O banco. Depois que você sai de Hogwarts, ganha um cofre, e é assim que você usa ele.

Digite `/gringotts` para o balcão (um menu: Depositar, Sacar, Enviar dinheiro, Extrato), ou use os comandos direto.

O dinheiro que você envia cai no cofre da outra pessoa na hora, mesmo se ela estiver offline, e ela recebe uma coruja avisando se estiver por perto. Os duendes ficam com uma pequena parte das transferências, porque é claro que ficam.

## Como as transferências funcionam

Você envia para um **id de cidadão**, o id permanente de um personagem. Cada um acha o seu com `/me`.

```
/transfer AB12CD34 25g
```

- A taxa é cobrada de quem envia, além do valor.
- Os dois lados ganham uma linha no extrato.
- Se o outro personagem não existir, ou ainda for aluno sem cofre, nada sai do seu.

## Config

`config/gringotts.json`:

| Configuração | Padrão | O que faz |
| --- | --- | --- |
| `transferFee` | `0.01` | A parte dos duendes nas transferências. `0.01` é 1%, e é sempre pelo menos um nuque. `0` para transferências de graça. |
| `maxTransfer` | `0` | O máximo que dá para enviar de uma vez, tipo `"5000g"`. `0` quer dizer sem limite. |

## Comandos

Só para formados. Alunos ainda não têm cofre.

| Comando | Faz |
| --- | --- |
| `/gringotts` | O menu do balcão. |
| `/deposit <amount>` | Da carteira para o cofre, tipo `/deposit 5g 3s`. |
| `/withdraw <amount>` | Do cofre para a carteira. |
| `/transfer <citizen id> <amount>` | Envia dinheiro para o cofre de alguém. |
| `/statement` | Suas últimas movimentações no cofre. |

## Para desenvolvedores

```ts
import { coins, getGringotts } from '@spellbox/sdk';

const bank = getGringotts();

bank?.deposit(player, coins(5));
bank?.withdraw(player, coins(2, 8));
await bank?.transfer(player, 'AB12CD34', coins(25), 'rent for the flat above the Leaky Cauldron');
bank?.fee(coins(100));   // what the goblins would take on 100 Galleons
```

Cada um retorna `{ ok: true, message }` ou `{ ok: false, reason }`, os dois prontos para mostrar ao jogador.

Para pagar alguém que pode estar offline *sem* ser uma transferência entre cofres (salário, uma venda na loja, uma multa), use o [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline) do núcleo. Mais na [página da API do Gringotes](/api/gringotts).

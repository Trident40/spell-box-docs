---
source: 8359cc29a9
---

# sb-gringotts

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

O banco. Depois que você sai de Hogwarts, ganha um cofre, e é assim que você usa ele.

Digite `/gringotts` para abrir o balcão ou use os comandos diretamente.

O dinheiro que você envia cai no cofre da outra pessoa na hora, mesmo se ela estiver offline, e ela recebe uma coruja avisando se estiver por perto. Os duendes ficam com uma pequena parte das transferências, porque é claro que ficam.

Inicie este módulo depois de [sb-ui](/modules/sb-ui), necessário para exibir o balcão no estilo do Spell-Box.

## O balcão

`/gringotts` mostra seu cofre e sua bolsa de moedas lado a lado. Salários, vendas e transferências de amigos aparecem na hora. Há três abas.

- **Balcão** permite depositar ou sacar com atalhos (1G, 10G, 50G, 100G, Tudo). Confira o valor por extenso abaixo do campo (“5 Galeões, 3 Sicles”) antes de confirmar.
- **Transferência** pede o número do cofre (ID de cidadão), o valor e uma observação opcional. Confira o destinatário, a taxa dos duendes e o saldo restante na guia. O dinheiro só sai quando você põe o selo. Destinatários recentes ficam a um clique.
- **Extrato** mostra as últimas movimentações com datas e saldo após cada uma.

`/gringotts send` (ou `transfer`) e `/gringotts statement` abrem diretamente a aba correspondente.

## Como as transferências funcionam

Você envia para um **id de cidadão**, o id permanente de um personagem. Cada um acha o seu com `/me`.

```
/transfer AB12CD34 25g
```

- A taxa é cobrada de quem envia, além do valor.
- Os dois lados ganham uma linha no extrato.
- Se o outro personagem não existir, ou ainda for aluno sem cofre, nada sai do seu.
- A transferência só acontece por inteiro. Se o outro cofre não puder receber, você recupera tudo, inclusive a taxa.
- Um clique duplo não repete uma transferência ainda em processamento.
- A observação após o valor aparece nos dois extratos, por exemplo `/transfer AB12CD34 10g rent for May`.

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
| `/gringotts [send\|statement]` | Abre o balcão, se quiser numa aba específica. |
| `/deposit <amount>` | Da carteira para o cofre, tipo `/deposit 5g 3s`. |
| `/withdraw <amount>` | Do cofre para a carteira. |
| `/transfer <citizen id> <amount> [note]` | Envia dinheiro para outro cofre com uma observação opcional. |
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

Cada chamada retorna `{ ok: true, message }` ou `{ ok: false, reason }`, prontos para exibir. Só são aceitos valores inteiros em Nuques.

A exportação também oferece `quote(player, to, amount)` (destino e custo sem mover dinheiro), `statement(player, limit)` (movimentações a partir da mais recente) e `open(player, tab)` (abre o balcão). Veja [a API](/api/gringotts#quote).

Para pagar alguém que pode estar offline *sem* ser uma transferência entre cofres (salário, uma venda na loja, uma multa), use o [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline) do núcleo. Mais na [página da API do Gringotes](/api/gringotts).

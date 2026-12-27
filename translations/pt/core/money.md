---
source: b0177ca0e1
---

# Dinheiro

Aqui é galeão, sicle e nuque. Nada de dólares, nada de casas decimais.

## As moedas

| Moeda | Vale |
| --- | --- |
| 1 galeão | 17 sicles (493 nuques) |
| 1 sicle | 29 nuques |
| 1 nuque | a menor moeda que existe |

Por baixo dos panos, **todo valor é um número inteiro de nuques**. É esse o truque para nada nunca ser arredondado: não existe meio nuque, então 5 galeões divididos por três não perdem uma moeda escondido.

Você nunca faz essa conta sozinho. O SDK tem funções para isso:

```ts
import { coins, formatCoins, parseCoins, splitCoins } from '@spellbox/sdk';

const price = coins(2, 8);        // 2 Galleons, 8 Sickles -> 1218 Knuts
formatCoins(price);               // "2 Galleons, 8 Sickles"
formatCoins(price, 'short');      // "2G 8S"
parseCoins('5g 3s');              // 2552
splitCoins(2500);                 // { galleons: 5, sickles: 1, knuts: 6 }
```

Todas elas estão na [página das funções de dinheiro](/api/money).

## Carteira e cofre

Todo personagem tem duas contas:

- **`purse`** é a carteira, as moedas que ele leva consigo.
- **`gringotts`** é o cofre dele no banco.

```ts
player.money.get('purse');                                   // balance in Knuts
player.money.add('gringotts', coins(50), 'Ministry bonus');  // true
player.money.remove('purse', coins(0, 3), 'Honeydukes: sweets'); // false if they can't afford it
player.money.set('purse', coins(20), 'staff reset');
```

O `remove` nunca deixa um saldo ficar abaixo de zero. Ele retorna `false` e não tira nada, então o padrão de sempre é só isto:

```ts
if (!player.money.remove('purse', price, 'Honeydukes: sugar quill')) {
  return player.notify(`That's ${formatCoins(price)}. Your purse is a little light.`, 'error');
}
player.items.add('sugar_quill', 1);
```

### Alunos ainda não têm cofre

O cofre de um personagem no Gringotes abre quando ele sai de Hogwarts. Até lá, qualquer coisa que você pague em `gringotts` para um aluno cai na carteira dele. Você não precisa conferir a fase, acontece sozinho.

### Mais contas

`purse` e `gringotts` são as padrão. Adicione as suas no `core.json` e elas funcionam em todo lugar na hora:

```json
"economy": { "accounts": ["purse", "gringotts", "house_cup_winnings"] }
```

## Sempre diga o porquê

O último argumento de toda chamada de dinheiro é um motivo, e ele não é opcional.

Cada moeda que se move é escrita no registro de dinheiro (a tabela `sb_money_log`): quem, qual conta, quanto, o saldo depois, quando e o seu motivo. Quando um dono de servidor está caçando uma duplicação às duas da manhã, esse motivo é a diferença entre achar em um minuto e não achar nunca.

Escreva motivos que uma pessoa consiga ler depois: `'Honeydukes: sugar quill'`, não `'purchase'`.

```ts
const recent = await sb.money.history(player.citizenId, 10);
// [{ account: 'purse', delta: -87, balance: 9773, reason: 'Honeydukes: sugar quill', at: '...' }, ...]
```

## Pagando alguém que está offline

Aluguel, uma venda na loja enquanto o dono dorme, uma entrega pelo correio-coruja. O `addOffline` funciona com o personagem em jogo ou não:

```ts
await sb.money.addOffline(citizenId, 'gringotts', coins(5), 'rent: flat above the Leaky Cauldron');
```

Um valor negativo tira dinheiro. Ele retorna `false` se não der para fazer (personagem não existe, conta não existe ou não tem o suficiente lá).

Se o personagem acabou de sair e ainda está sendo salvo, `addOffline` aguarda a conclusão antes de gravar. Assim o pagamento não se perde. Isso costuma levar poucos milissegundos.

Para uma transferência de verdade entre cofres, com a taxa dos duendes e uma nota nos dois extratos, use o [`sb-gringotts`](/modules/sb-gringotts).

## Reagindo a dinheiro

```ts
sb.on('player:moneyChanged', (player, account, balance, delta, reason) => {
  if (account === 'gringotts' && balance > coins(10_000)) {
    // somebody's doing well for themselves
  }
});
```

## Dinheiro nos arquivos de config

Em qualquer lugar que um arquivo de config peça um valor, você pode escrever de dois jeitos:

| Você escreve | Significa |
| --- | --- |
| `25` | 25 galeões |
| `"25g"` | 25 galeões |
| `"5s"` | 5 sicles |
| `"2g 8s 14k"` | 2 galeões, 8 sicles, 14 nuques |

Os comandos da staff leem valores do mesmo jeito: `/givemoney 3 purse 5g 3s`.

## De onde vem o dinheiro de fábrica

| Fonte | Quem | Padrão |
| --- | --- | --- |
| Dinheiro inicial | Personagens novos | 20 galeões na carteira |
| Mesada | Alunos | 5 sicles a cada 15 minutos |
| Salários | Formados com um emprego que paga | Por cargo, no cofre a cada 15 minutos |

---
source: 230a000723
---

# Eventos, callbacks e pushes

Existem quatro jeitos de um código conversar com outro no Spell-Box. Cada um tem uma função só, então escolher o certo é fácil.

| Eu quero... | Use | Direção |
| --- | --- | --- |
| Saber quando algo aconteceu | Um **evento** | Servidor ↔ servidor, entre resources |
| Perguntar algo ao servidor a partir do cliente | Um **callback** | Cliente → servidor → cliente |
| Avisar algo ao cliente de um jogador | Um **push** | Servidor → cliente |
| Deixar jogadores ou staff digitarem algo | Um **comando** | Chat ou console → servidor |

## Eventos

O barramento de eventos compartilhado é como os resources ficam sabendo uns dos outros sem se conhecerem. O núcleo dispara eventos quando algo acontece com contas e personagens, os módulos disparam os deles, e você pode fazer as duas coisas.

```ts
sb.on('player:loaded', (player) => {
  player.notify(`Good to see you, ${player.data.charinfo.firstName}.`);
});

sb.on('player:moneyChanged', (player, account, balance, delta, reason) => { /* ... */ });
sb.on('player:graduated', (player) => { /* sb-school */ });
sb.on('school:houseCupWon', (winners, standings) => { /* sb-school */ });
```

O `sb.on` devolve uma função que para de escutar:

```ts
const stop = sb.on('player:loaded', handler);
stop();
```

Um listener que lança um erro é registrado no log e não quebra o dos outros. Seu editor completa os nomes e tipa os argumentos para você. A lista completa está na [referência de eventos](/reference/events).

### Disparando os seus

É assim que outras pessoas conseguem construir em cima do *seu* resource. Dispare eventos no mesmo barramento e coloque o nome do seu resource como prefixo:

```ts
sb.emit('honeydukes:sold', player, 'sugar_quill', price);

// ...and in someone else's resource
sb.on('honeydukes:sold', (player, item, price) => { /* a loyalty card, maybe */ });
```

## Callbacks

Quando seu script de cliente ou sua página web precisa de algo do servidor, ele pede com um callback e espera a resposta.

No servidor:

```ts
sb.callbacks.register('honeydukes:stock', (player) => {
  return getStock();
});
```

No cliente:

```ts
import { getSpellBoxClient } from '@spellbox/sdk';

const stock = await getSpellBoxClient().callbacks.trigger('honeydukes:stock');
```

### Eles já vêm protegidos

Os clientes podem mandar o que quiserem, na velocidade que quiserem. Por isso todo callback é:

- **Limitado** por jogador e por callback. Cinco por segundo, a não ser que você diga outra coisa.
- **Respondido só para um personagem em jogo.** Seu handler sempre recebe um `player` de verdade.
- **Validado**, se você passar uma função `validate`. Passe. Ela roda antes do seu handler, e o que ela retornar é o que o seu handler recebe.

```ts
sb.callbacks.register('honeydukes:buy', (player, item) => buy(player, item), {
  perSecond: 2,
  validate: (input) => {
    if (typeof input !== 'string' || input.length > 40) throw new Error('bad item');
    return input;
  },
});
```

Se um handler lança um erro, o cliente recebe um simples "algo deu errado" e os detalhes ficam no log do seu servidor, onde os jogadores não conseguem ler.

::: danger Nunca confie no que chega
A entrada de um callback é o que o cliente quis mandar. Mande *o que ele quer* (`'sugar_quill'`) e calcule *quanto custa* no servidor. Nunca aceite um preço, uma quantidade ou o id de outro jogador como verdade.
:::

### Antes de escolher um personagem

Telas que existem antes de um personagem entrar em jogo (uma seleção de personagem sua, por exemplo) usam `registerPreLogin`. O handler recebe o `source` no lugar de um jogador:

```ts
sb.callbacks.registerPreLogin('mychars:list', (source) => sb.characters.list(source));
```

## Pushes

O caminho inverso. Para mandar algo ao cliente de um jogador:

```ts
// server
player.push('honeydukes:restocked', { item: 'sugar_quill' });

// client
getSpellBoxClient().on('honeydukes:restocked', ({ item }) => { /* ... */ });
```

Para um jogador que ainda não escolheu personagem, tem o `sb.push(source, event, payload)`.

A ordem de início no cliente não importa: se um push chega antes de alguém estar escutando, o mais recente daquele evento fica guardado e é entregue assim que alguém se inscrever.

Os dados do próprio personagem não precisam de push. Eles são sincronizados automaticamente:

```ts
const client = getSpellBoxClient();
client.getPlayerData();                    // the latest copy, or undefined before one is picked
client.onPlayerData((data) => redraw(data)); // every time it changes
```

## Comandos

Comandos de chat para jogadores e staff:

```ts
sb.commands.register('owl', { help: '/owl <message>', graduatesOnly: true }, (player, args, source) => {
  player!.notify(`Your owl flies off with: ${args.join(' ')}`);
});
```

| Opção | Faz |
| --- | --- |
| `help` | A linha que aparece no `/help`. |
| `permission` | Só contas com essa permissão podem rodar. |
| `studentsOnly` / `graduatesOnly` | Confere a fase do personagem por você. |
| `preLogin` | Funciona antes de escolher um personagem. Aí o `player` é `undefined`. |

O Spell-Box faz as verificações e manda a mensagem de "você não pode fazer isso" antes de o seu handler rodar. O `/help` lista todos os comandos que um jogador pode usar, de todos os resources.

E para o console do servidor:

```ts
sb.console.register('honeydukes', (args) => {
  if (args[0] === 'restock') restock();
});
```

## Perguntando algo ao jogador

Mais um, porque é a parte mais gostosa da API. Do servidor, você pode abrir um menu, uma caixa de texto ou uma barra de progresso na tela de um jogador e simplesmente dar `await` na resposta:

```ts
const choice = await player.ui.menu('The Leaky Cauldron', [
  { label: 'A room for the night', description: '1 Galleon', value: 'room' },
  { label: 'Butterbeer', description: '2 Sickles', value: 'butterbeer' },
]);

const name = await player.ui.input('Name your owl', 'Name');
const finished = await player.ui.progress('Brewing...', 5000);
```

Dá para confiar no que volta:

- Um menu só te dá um `value` que você ofereceu, ou `null` se ele fechou.
- Só contam respostas do jogador para quem você perguntou.
- Se ele desconectar, tudo resolve para `null` ou `false`.

O [`sb-ui`](/modules/sb-ui) é quem desenha isso. Num servidor sem ele, um menu expira para `null` depois de dois minutos, então sempre trate o caso de "sem resposta".

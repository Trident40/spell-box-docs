---
source: 28c8d38c4b
---

# Personagens

O personagem é quem o jogador realmente joga. Uma conta pode ter vários (três por padrão, até dez se você aumentar `characters.maxCharacters`).

## O id de cidadão

Todo personagem tem um **id de cidadão** permanente, com oito caracteres, tipo `AB12CD34`. Ele nunca muda e nunca é reaproveitado.

É esse o id para colocar nas suas próprias tabelas. Não o número de sessão nem o `source`: os dois pertencem a uma conexão e mais tarde vão ser de outra pessoa.

```ts
const player = sb.getPlayer(source);            // by connection
const same = sb.getPlayerByCitizenId('AB12CD34'); // by character, if they're in play

// Works whether they're online or not
const who = await sb.characters.lookup('AB12CD34');
// -> { citizenId: 'AB12CD34', name: 'Hermione Granger', stage: 'graduate' }
```

## Do que um personagem é feito

`player.data` é tudo sobre ele. É somente leitura; para mudar qualquer coisa você usa os métodos do jogador.

| Campo | O que tem dentro |
| --- | --- |
| `citizenId` | O id permanente do personagem. |
| `accountId` | O id do Spell-Box da conta dona dele. |
| `source` | A conexão dele agora. |
| `charinfo` | Nome e sobrenome, data de nascimento, gênero, nacionalidade. |
| `stage` | `'student'` ou `'graduate'`. Veja abaixo, isso importa muito. |
| `school` | Casa, ano, aulas, lições concluídas, resultados dos N.O.M.s e N.I.E.M.s, pontos da casa, funções na escola. Fica para a vida toda. |
| `job` / `gang` | Nome, rótulo, cargo, salário, em serviço, chefe. |
| `money` | `purse` e `gringotts`, em nuques. |
| `items` | A bolsa dele, slot por slot. |
| `metadata` | Um saco para qualquer coisa que seus resources queiram lembrar. |
| `appearance` | A aparência: rosto, cabelo, pele, voz. |

O formato exato de cada um está na [página de tipos](/api/types#playerdata).

## Aluno ou formado

Essa é a ideia em que o framework inteiro se apoia. Todo personagem está em uma de duas fases:

- **`student`**: em Hogwarts. Tem casa, ano e aulas. Anda com uma carteira, mas ainda não tem cofre.
- **`graduate`**: já saiu. Empregos, salários, o banco e o quadro de empregos se abrem.

Muita coisa confere a fase por você. Comandos podem ser `studentsOnly` ou `graduatesOnly`. Empregos podem exigir `stage: 'graduate'`. Dinheiro pago no cofre de um aluno cai na carteira dele.

```ts
if (player.data.stage === 'student') {
  player.notify(`Shouldn't you be in ${player.data.school.house} tower by now?`);
}
```

A passagem de uma fase para a outra é a formatura, que o [`sb-school`](/modules/sb-school) cuida. A ficha escolar continua no personagem depois, e é assim que um emprego pode pedir N.I.E.M.s anos mais tarde.

## Mudando um personagem

Toda mudança passa por um método. Cada um valida o que você pediu, atualiza o personagem, sincroniza o cliente dele e dispara um evento.

```ts
player.money.add('purse', coins(5), 'found it down the back of a sofa');
player.items.add('chocolate_frog', 3);
player.setJob('auror', 0);     // { ok: false, reason: 'You need at least E in your Defence...' }
player.setDuty(true);
player.metadata.set('quidditch:position', 'seeker');
player.notify('Welcome to the team!', 'success');
```

Métodos que podem ser recusados por um motivo de verdade devolvem um `Result`: ou `{ ok: true }` ou `{ ok: false, reason }`, em que o `reason` já vem escrito para o jogador ler. Então dá para fazer isso:

```ts
const result = player.setJob('healer', 0);
if (!result.ok) player.notify(result.reason, 'error');
```

Tudo o que você pode chamar está na [página da API do jogador](/api/player).

## Metadata: suas próprias anotações num personagem

`metadata` é onde seu resource lembra coisas sobre um personagem sem precisar de uma tabela própria. É salvo junto com o personagem.

```ts
player.metadata.set('ollivanders:wand', 'wand_holly');
const wand = player.metadata.get<string>('ollivanders:wand');
```

Coloque o nome do seu resource como prefixo nas chaves para dois resources nunca brigarem pela mesma. Para qualquer coisa grande, ou qualquer coisa que você precise consultar em vários personagens, crie [sua própria tabela](/build/database).

## Aparência

Cada personagem guarda o próprio rosto, cabelo, pele e voz, feitos no [espelho](/modules/sb-characters#the-looking-glass). O `sb-core` coloca a aparência de volta toda vez que o personagem é jogado.

Roupas não fazem parte da aparência. Elas vêm do equipamento do personagem, então uma aparência nunca dá vestes de graça para ninguém.

A aparência muda pelo código, que é o que você quer para um barbeiro, um espelho ou o efeito de uma Poção Polissuco passando:

```ts
const look = player.appearance.get();
if (look) {
  player.appearance.set({ ...look, presets: { ...look.presets, hairStyle: 'HairFemale040' } });
}
```

O `sb-core` limpa toda aparência antes de salvar, então lixo vindo de um cliente nunca chega ao seu banco de dados.

::: info Mantendo as mudanças que o jogo informa
Por padrão a aparência só muda pelo `appearance.set`. Se você preferir manter as mudanças que o próprio jogo informa, coloque `characters.keepGameLookChanges` como `true` no `core.json`. Vem desligado porque, senão, um cliente adulterado poderia reescrever o próprio rosto de vez.
:::

## O ciclo de vida, e onde você pode se conectar

| Momento | Evento | Bom para |
| --- | --- | --- |
| Entrou, ainda sem personagem | `account:connected` | Mostrar sua própria tela de personagens |
| Um personagem acabou de ser criado | `character:created` | Corujas de boas-vindas, configuração inicial |
| Um personagem entrou em jogo | `player:loaded` | Quase tudo: restaurar estado, cumprimentar |
| Um personagem saiu de jogo | `player:unloaded` | Arrumar qualquer coisa que você estava acompanhando |

Para mudar com o que um personagem novinho começa, ou para recusar um, use um hook de criação. Ele roda antes de o personagem ser salvo:

```ts
sb.characters.onCreate((draft, input) => {
  if (input.lastName.toLowerCase() === 'voldemort') return 'We do not say that name here.';
  draft.items.push({ slot: 1, name: 'chocolate_frog', count: 3, metadata: {} });
  return draft;
});
```

Retorne uma string para recusar o personagem com essa mensagem. Senão, retorne o rascunho. Esse `return draft` importa, porque seu resource recebe uma cópia.

As telas para tudo isso são o [`sb-characters`](/modules/sb-characters). A lógica por baixo (`sb.characters.list / create / select / remove / logout`) fica no núcleo, e é por isso que você pode [trocar as telas](/build/replacing-a-module) sem reescrever as regras.

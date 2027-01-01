---
source: 07bf43cde6
---

# sb-sorting

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

O Chapéu Seletor escolhe a casa por sorteio, por perguntas ou pela preferência do aluno. A compra de material pode ser obrigatória.

[sb-school](/modules/sb-school) registra a casa. Sem este módulo opcional, alunos chegam sem casa e a equipe pode realizar sua própria cerimônia.

Você precisa de `sb-core`, `sb-ui` e `sb-school`. Liste `sb-sorting` depois de `sb-school`.

## Como funciona a Seleção

- `"random"` — Sorteio por padrão.
- `"quiz"` — As respostas determinam a casa, revelada só no final.
- `"choice"` — O aluno escolhe.
- `"off"` — Desativa a Seleção sem remover a pasta.

- `"creation"` — Na [criação do personagem](/modules/sb-characters) por padrão.
- `"arrival"` — Na chegada, após um aviso, com `/sort`.

Com `/newchar` o Chapéu decide sem perguntas. Ele também lembra a casa de formados criados com `allowMatureStudents`. Toda Seleção passa por `sb-school` e dispara `player:sorted`.

## Seleção no jogo

Quem ainda não tem casa pode usar `/sort`. O servidor decide. Com escolha livre, `/sort ravenclaw` também funciona.

### A tela do Chapéu

Uma marca indica que há itens suficientes. Compre o restante e volte com `/sort`. Coloque o Chapéu ou selecione uma bandeira, leia as características e confirme. Clique ou use **1–6**. Você pode voltar antes da última resposta. Use **Tab** e **Enter**. **Esc** fecha sem desfazer o resultado.

<figure>
  <img src="/img/sitting-supplies.webp" alt="Material escolar" loading="lazy">
  <figcaption>Material escolar</figcaption>
</figure>

<figure>
  <img src="/img/sitting-choice.webp" alt="Escolha sua casa" loading="lazy">
  <figcaption>Escolha sua casa</figcaption>
</figure>

<figure>
  <img src="/img/sitting-question.webp" alt="Responda às perguntas do Chapéu para descobrir sua casa." loading="lazy">
  <figcaption>Responda às perguntas do Chapéu para descobrir sua casa.</figcaption>
</figure>

## Perguntas do Chapéu

A primeira inicialização cria oito perguntas em `config/questions.json`.

```json
{
  "id": "table",
  "question": "Há quatro coisas sobre uma mesa. Qual você pega?",
  "answers": [
    { "text": "Uma espada com a lâmina lascada", "houses": { "Gryffindor": 1 } },
    { "text": "Um pão quentinho, o bastante para dividir", "houses": { "Hufflepuff": 1 } },
    { "text": "Um livro sem título", "houses": { "Ravenclaw": 1 } },
    { "text": "Um anel de prata que serve perfeitamente", "houses": { "Slytherin": 1 } }
  ]
}
```

Cada `id` é único (minúsculas, números e sublinhado). Ofereça de 2 a 6 respostas. Uma pode favorecer várias casas, como `{"Gryffindor":2,"Slytherin":1}`. A maior pontuação vence. Empates são resolvidos por sorteio.

Só o servidor conhece os pontos. Se uma casa não puder pontuar, a inicialização falha e indica qual. Adicione quantas perguntas quiser. As originais têm doze idiomas. Seus textos aparecem como escritos.

## Primeiro o material escolar

Ative `supplies.required` para exigir a compra.

```json
"supplies": {
  "required": true,
  "items": [
    { "item": "quill", "count": 1 },
    { "item": "parchment", "count": 3 },
    { "item": "ink_bottle", "count": 1 }
  ]
}
```

O registro informa que vale `arrival` porque não há bolsa na criação. A cada entrada sem casa, o aluno vê o que falta. O Chapéu não retira nada.

Use [itens válidos](/reference/config#items-json). O registro avisa sobre nomes desconhecidos. A papelaria de [sb-shops](/modules/sb-shops) inclui pena, pergaminho e tinta. [Posicione](/guide/setting-up-locations) a loja perto de um ponto de chegada, pois ainda não há sala comunal.

## Configuração

`config/sorting.json` · `config/questions.json`

- `mode = "random"` — Sorteio, perguntas, escolha ou desligado.
- `when = "creation"` — Criação ou chegada.
- `quiz.questions = 6` — Perguntas aleatórias por sessão, 0 para todas.
- `quiz.shuffle = true` — Embaralha perguntas e respostas.
- `supplies.required = false` — Exige material na chegada.
- `supplies.items` (`quill`, `parchment`, `ink_bottle`) — Uma pena, um pergaminho e um tinteiro. Ignorado se opcional.

## Comandos

- `/sort` — Abre a Seleção para quem não tem casa. Com escolha aceita `/sort <house>`.
- `/supplies` — Todos podem conferir a lista e suas quantidades.
- `/sortplayer <id> <house>` — A equipe atribui ou muda a casa.

## Atualização da versão 0.2.38 ou anterior

Copie `sb-sorting` para `resources` e liste depois de `sb-school`. Na primeira inicialização o módulo importa `sorting` e `sortingQuiz` de `sb-school/config/school.json` e as perguntas de `sb-school/config/sorting.json`. O valor `staff` vira `off`. Confira o registro.

Depois só contam os dois arquivos novos. Pode remover as perguntas e opções antigas. Sem o módulo, os alunos chegam sem casa. Remova as opções antigas para evitar o aviso.

```
[sb-school] school.json still has "sorting": "random", but the Sorting Hat is its own resource now: sb-sorting. It isn't running, so new students arrive unsorted and staff sort them with /sortplayer <id> <house>. ...
```

## Sua própria cerimônia

Omita o módulo ou escolha `off`. Cada carregamento sem casa dispara `player:needsSorting`. A chamada `getSchool().sort(player, house)` também define a casa no jogo e dispara `player:sorted`.

```ts
import { getSchool, waitForSpellBox } from '@spellbox/sdk';

waitForSpellBox().then((sb) => {
  sb.on('player:needsSorting', (player) => {
    player.notify('Primeiro ano, venham ao Salão Principal às oito para a Seleção.', 'info');
  });

  sb.commands.register('sorthat', { help: '/sorthat <id> <house>', permission: 'school.teach' }, (_staff, args, source) => {
    const student = sb.getPlayer(Number(args[0]));
    const house = ['Gryffindor', 'Hufflepuff', 'Ravenclaw', 'Slytherin'].find((h) => h.toLowerCase() === args[1]?.toLowerCase());
    if (!student || !house) return sb.sendChat(source, '/sorthat <id> <house>');
    const result = getSchool()?.sort(student, house as 'Gryffindor');
    if (result && !result.ok) sb.sendChat(source, result.reason);
  });
});
```

O criador anuncia um professor. Use `sb.characters.setOption('sorting', 'arrival')` para anunciar o Chapéu.

## Para desenvolvedores

`getSorting()` retorna a interface ou `undefined` na ausência do módulo.

```ts
import { getSorting } from '@spellbox/sdk';

const sorting = getSorting();
sorting?.mode();                // 'random' | 'quiz' | 'choice' | 'off'
sorting?.when();                // 'creation' | 'arrival'
sorting?.supplies(player);      // [{ item, label, need, have }] | []
sorting?.hasSupplies(player);   // boolean
sorting?.open(player);          // /sort → Result
```

Use `hasSupplies` na loja e `open` em um banco via [sb-3rdeye](/modules/sb-3rdeye). Sem eventos próprios. Escute [player:sorted](/reference/events#school).

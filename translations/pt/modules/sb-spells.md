---
source: b723fe07b2
---

# sb-spells

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Acompanha quais feitiços cada personagem conhece. Os alunos aprendem feitiços no [`sb-school`](/modules/sb-school#learning-spells): a teoria na aula, depois a prática com a própria lição de traçar a varinha do jogo. Passou na prática, o feitiço é seu. Feitiços dados de qualquer outro jeito (`/teachspell`, o seu próprio código) tocam a lição do jogo quando são aprendidos, para os feitiços que têm uma no ArcaneMP.

Qualquer outra coisa também pode ensinar feitiços: um livro, uma missão, um professor particular suspeito em Hogsmeade.

```ts
import { getSpells } from '@spellbox/sdk';

getSpells()?.grant(player, 'Accio');
```

## Bloqueio de feitiços

Por padrão, os personagens só conseguem lançar o que realmente aprenderam. O `sb-spells` usa os bloqueios de feitiço do próprio jogo para isso, então um feitiço que você não conhece simplesmente não está lá, igual ao começo do jogo single-player.

Revogar um feitiço volta a bloqueá-lo e o remove dos conjuntos do personagem. O jogador vê “Accio apagou-se da tua memória.” Ao trocar de personagem, os feitiços que só o anterior conhecia ficam bloqueados. Se o jogo ainda estiver carregando, os bloqueios entram assim que ele estiver pronto.

Aprender um feitiço inicia a lição do próprio jogo. Três feitiços de um livro passam em sequência. Durante uma cena ou com um menu aberto, a lição espera até o fim.

É isso que faz a escola *importar*. Um aluno do primeiro ano realmente não consegue lançar um Estupefaça até alguém ensinar.

## Nomes dos feitiços

Os feitiços têm os nomes que o jogo usa: `Lumos`, `Accio`, `Levioso`, `WingardiumLeviosa`, `Reparo`, `Protego`, `Stupefy`, `Expelliarmus`, `PetrificusTotalus`, `Incendio`, `Evanesco` e assim por diante. Use os mesmos nomes no `subjects.json`, no `starterSpells` e no código.

Os comandos da equipe ignoram maiúsculas e minúsculas. `/teachspell 3 accio` ensina o mesmo Accio da aula de Feitiços, sem duplicatas.

## Config

`config/spells.json`:

| Configuração | Padrão | O que faz |
| --- | --- | --- |
| `lockSpells` | `true` | Desligue para todo mundo lançar tudo. Os feitiços continuam sendo acompanhados. |
| `starterSpells` | `[]` | Feitiços que todo personagem novo já conhece, tipo `["Lumos"]`. |

## Comandos

| Comando | Quem |
| --- | --- |
| `/spells` | Qualquer um: os feitiços que você conhece. |
| `/teachspell <id> <spell>` | `school.teach` |
| `/forgetspell <id> <spell>` | `school.teach` |

## Para desenvolvedores

```ts
const spells = getSpells();

spells?.list(player);               // ['Lumos', 'Levioso']
spells?.has(player, 'Accio');       // false
spells?.grant(player, 'Accio');     // true (false if they already knew it)
spells?.grant(player, 'Accio', { lesson: false });  // skip the game's lesson
spells?.revoke(player, 'Accio');
```

Ele dispara `player:spellLearned` e `player:spellForgotten`:

```ts
sb.on('player:spellLearned', (player, spell) => {
  if (spell === 'Expelliarmus') player.notify('The duelling club would like a word.');
});
```

Mais na [página da API de feitiços](/api/spells).

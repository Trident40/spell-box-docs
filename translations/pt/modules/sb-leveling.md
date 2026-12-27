---
source: b01ca2cf27
---

# sb-leveling

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Todo personagem tem um nível, de 1 a 100, e o único jeito de subir é jogar de verdade. Não é ficar parado. É jogar.

Uma vez por minuto o Spell-Box confere se você estava mesmo presente, e se estava, aquele minuto rende XP. Com a config padrão são umas 4 horas de jogo até o nível 10, um dia e pouco até o 25, cerca de 120 horas até o 50 e 500 horas até o topo. Os primeiros níveis vêm rápido para os jogadores novos sentirem logo de cara. Os últimos são para quem praticamente mora no seu servidor.

## Subindo de nível

Subir de nível ganha um momento de verdade. Um sigilo dourado se desenha pela tela, o número aparece com uma explosão de faíscas e um toque de sininho de vidro, a câmera brilha dourada por um segundo, e todo mundo perto de você vê uma explosão de magia ao seu redor. Um título novo ganha o próprio carimbo, e as recompensas aparecem listadas embaixo.

<figure>
  <img src="/img/level-up.jpg" alt="A tela de subir de nível" loading="lazy">
  <figcaption>Nível 24. As faíscas pegam as cores da sua casa.</figcaption>
</figure>

A cada dez níveis tem um marco, e ele é maior: um anel a mais, mais luz, as cores da casa no brilho e um toque mais grave e cheio. Subir de nível acontece onde você estiver e nunca toma o mouse nem o teclado, então ninguém fica preso num menu no meio de um duelo.

<figure>
  <img src="/img/level-up-milestone.jpg" alt="Um marco de nível com um título novo" loading="lazy">
  <figcaption>Nível 30, um marco e um título novo.</figcaption>
</figure>

Na borda de baixo da tela tem uma barrinha dourada de XP com seu nível à esquerda. Ela sai do caminho quando a bolsa ou outra tela do Spell-Box está aberta, e fica cinza com o aviso **Ausente** quando seu tempo não está contando.

## /level

`/level` abre sua página: seu nível e título, o próximo título e quando ele chega, quanto falta para o próximo nível, XP total, tempo jogado, o que você ganhou nesta visita, a escada de títulos e uma Galeria da Fama com os dez melhores do servidor.

A página se atualiza enquanto está aberta. Troque de aba com `1` `2` `3` ou as setas e feche com `Esc`. A Galeria da Fama exibe os títulos de todos, coroa os três primeiros e mostra sua posição abaixo se você estiver fora dos dez primeiros. A lista de XP recente indica quando você ganhou cada parcela (“há 2 min”). Após uma ausência, aparece “Bem-vindo de volta”. Avisos de XP em sequência rápida se juntam.

<figure>
  <img src="/img/level-page.jpg" alt="A página do /level" loading="lazy">
  <figcaption>A página do /level.</figcaption>
</figure>

<figure>
  <img src="/img/level-titles.jpg" alt="A escada de títulos" loading="lazy">
  <figcaption>Os títulos, de Filhote a Lendário.</figcaption>
</figure>

## Por que farmar AFK não funciona

Cada minuto é avaliado por dois tipos de sinal:

- **Ações reais.** Falar por voz, escrever no chat, usar comandos, lançar feitiços, usar itens, abrir portas ou baús, pegar saques, fazer gestos, preparar poções, cuidar de ervas, ler cartas, assistir a aulas, lutar e digitar ou clicar em qualquer tela do Spell-Box (bolsa, loja, menu). Um simulador de movimento do mouse não consegue imitar essas ações.
- **Sinais leves.** Andar por aí (o servidor confere sua posição sozinho) e olhar em volta (a câmera girando).

Um minuto com um sinal real sempre conta. Um minuto só com sinais leves conta desde que você tenha feito algo real nos últimos 15 minutos (`afk.proofMinutes`). Quem está voando por aí explorando continua ganhando. Andar automático contra uma parede, correr em círculos, uma tecla presa com peso ou um jiggler param de render depois de alguns minutos.

Três minutos parado (`afk.awayAfterMinutes`) e você fica marcado como **ausente**. Faça qualquer coisa real e você volta na hora.

A voz tem uma exceção. Um microfone aberto perto de uma TV ou de música transmite sem parar. Após `afk.proofMinutes` minutos seguidos sem outra atividade, a voz deixa de contar até você fazer outra coisa. Conversas normais com pausas sempre contam.

::: details O que impede alguém de fingir pelo cliente?
O cliente manda um pequeno relatório por minuto (quanto tempo a câmera girou, quanto tempo você se moveu, voice, ações). O movimento só conta se o servidor também viu você se mover, todo número tem limite, os relatórios têm limite de frequência e só o mais recente é usado. Comandos, uso de itens, aulas e os eventos do próprio jogo (portas, saques, feitiços, lutas) são vistos direto pelo servidor, então não dá para inventar.
:::

## O nível do próprio jogo

O jogo tem o próprio nível e barra de XP, que aparecem no menu de pausa e decidem quanta vida você tem. Com `native.mirror` ligado (o padrão), o Spell-Box coloca seu nível ali também, distribuído pela escada mais curta do jogo. Um personagem nível 100 fica no nível máximo do jogo, e a vida cresce conforme você sobe. O aviso de subir de nível do próprio jogo fica em silêncio, para que o nosso seja o que você vê.

## Recompensas

Dê algo em certos níveis pela config:

```json
"rewards": {
  "10": { "purse": "5g", "message": "The Ministry has heard of you." },
  "25": { "items": { "chocolate_frog": 3 } },
  "50": { "gringotts": "100g" }
}
```

Cada recompensa é dada uma vez, quando o nível é alcançado, e aparece na tela de subir de nível. Os alunos recebem as recompensas de `gringotts` na bolsa de moedas, já que ainda não têm cofre. Outros resources podem adicionar as próprias com [`onLevelUp`](/api/leveling#onlevelup).

## Empregos que pedem nível

Qualquer emprego ou gangue pode pedir um nível com `requires.level`. Veja [empregos e gangues](/core/jobs-and-gangs#requirements).

```json
"curse_breaker": {
  "label": "Curse-Breaker",
  "open": true,
  "requires": { "stage": "graduate", "level": 20 },
  "grades": { "0": { "label": "Trainee", "pay": "30g" } }
}
```

## Config

`config/leveling.json`. Todos os campos estão na [referência de config](/reference/config#leveling-json).

| Configuração | Padrão | O que faz |
| --- | --- | --- |
| `maxLevel` | `100` | O nível máximo. |
| `hoursToMax` | `500` | Horas de jogo ativo do nível 1 até o topo. |
| `curve` | `2` | O quanto a subida é íngreme. `1` faz todo nível levar o mesmo tempo. Maior deixa os primeiros níveis mais rápidos e os últimos mais longos. |
| `xpPerMinute` | `10` | XP por minuto ativo. |
| `titles` | Filhote ... Lendário | Títulos pelo nível em que começam. |
| `afk` | | O que conta como estar no teclado. |
| `native.mirror` | `true` | Mostra o nível na barra de nível do próprio jogo. |
| `celebration` | | A explosão, o som, o toque, o brilho e os anúncios para o servidor todo. |
| `bar` | `true` | A barrinha de XP embaixo. |
| `rewards` | `{}` | Recompensas por nível. |

## Comandos

| Comando | Quem | Faz |
| --- | --- | --- |
| `/level` | Todo mundo | Sua página de nível. |
| `/leveltop` | Todo mundo | Os dez melhores no chat. |
| `/givexp <id> <amount> [reason]` | `admin.leveling` | Dá XP. Um valor negativo tira. |
| `/setlevel <id> <level>` | `admin.leveling` | Coloca alguém no começo de um nível. |
| `/levelfx [list \| <number> \| <path>]` | `admin.leveling` | Toca a animação de subir de nível em você, com qualquer efeito do catálogo do jogo. |

::: tip Escolhendo a explosão
`celebration.effect` vem como `"auto"`, que escolhe um efeito mágico do próprio catálogo do jogo. Digite `/levelfx list` para ver os outros, `/levelfx 4` para testar um em você, e coloque na config o caminho que você gostar.
:::

## Para desenvolvedores

A [API de níveis](/api/leveling) dá XP, altera o XP no caminho, se conecta às subidas de nível e lê o nível de qualquer um, online ou não. Eventos: `player:xpGained`, `player:levelChanged` e `player:awayChanged`.

O nível fica guardado no personagem, nos metadados (`leveling`: `{ level, xp, minutes }`), e a tabela `sb_leveling` mantém uma cópia para consultas e para a Galeria da Fama.

Para aliviar a verificação a cada minuto, o XP por tempo entra no personagem a cada cinco minutos. Mudanças de nível, XP de `addXp` e alterações da equipe valem na hora, mantendo `level` nos metadados atualizado para os requisitos dos empregos. Ao sair, sua linha no ranking é salva. Ao voltar, vale a cópia mais avançada, sem perdas entre lotes. A Galeria da Fama fica em cache por 30 segundos. Consulte o XP por `getLeveling().get(player)`, nunca diretamente nos metadados.

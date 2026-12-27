---
source: 2a79e5fe18
---

# A primeira hora no seu servidor

Está instalado e você é o dono. Isto é o que eu faria em seguida, mais ou menos nesta ordem.

## Decida como funciona a Seleção

Abra `sb-school/config/school.json`. A configuração `sorting` é a principal:

| Valor | O que acontece |
| --- | --- |
| `"random"` | O Chapéu decide quando o personagem é criado. É o padrão. |
| `"quiz"` | O Chapéu faz algumas perguntas no criador e escolhe a casa conforme as respostas. Você só descobre a casa quando ele anuncia o resultado. |
| `"choice"` | Os jogadores escolhem a própria casa no criador. |
| `"staff"` | Alunos novos chegam sem casa e um professor faz a seleção pessoalmente com `/sortplayer`. Lindo para uma cerimônia de verdade. |

Com `"quiz"`, você pode reescrever as perguntas em `sb-school/config/sorting.json`. Veja [as perguntas do Chapéu Seletor](/modules/sb-school#the-sorting-hat-s-questions).

Já que está aí, `allowMatureStudents` deixa personagens novos pularem a escola e começarem formados. Vem desligado.

Seu servidor não tem escola nenhuma? Deixe o `sb-school` de fora e coloque `characters.startingStage` como `"graduate"` em `sb-core/config/core.json`. Todo mundo começa adulto.

## Dê os cargos para a sua staff

Os cargos ficam no `core.json`. De fábrica você tem estes:

| Cargo | Pode |
| --- | --- |
| `owner` | Tudo. |
| `admin` | Todo comando `admin.*` e `school.*`. |
| `headmaster` | Tudo relacionado à escola, inclusive encerrar a Taça das Casas. |
| `professor` | Dar aulas, dar e tirar pontos, registrar exames. |
| `prefect` | Dar e tirar pontos. |
| `moderator` | A staff do dia a dia: menu da staff, kicks, advertências, notas, denúncias, espectar, congelar, teleportar, curar e noclip. Nada de banimentos, dinheiro ou itens. |

Distribua pelo console do servidor. `<who>` pode ser um id do Spell-Box, um nome de conta ou o número de sessão de alguém online:

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

Você pode mudar o que cada cargo pode fazer, ou inventar os seus. Está tudo na [página de permissões](/core/permissions).

## Escolha um lugar para a tela de personagens

Enquanto alguém escolhe ou cria um personagem, ele fica num lugar bonito (por padrão, lá fora no Vale de Hogwarts na hora dourada). Para usar seu próprio lugar, vá até lá no jogo, vire para onde quer que eles olhem e digite:

```
/creatorspot
```

Feito. Fica salvo em `sb-characters/config/creator.json`.

## Marque o Salão Principal e a Biblioteca

Hogwarts roda sozinha: um dia de sinos, aulas, almoço e toque de recolher se repete a cada 4 horas, e os alunos veem o caminho para cada aula pela rota dourada do jogo. Toda sala de aula e salão comunal já sabe onde fica, pelos dados de salas do próprio jogo, então tem bem pouco para fazer aqui.

Duas salas não estão nesses dados: o Salão Principal (almoço) e a Biblioteca (`/study`). Vá até cada uma (o noclip ajuda), fique no meio e digite:

```
/place set great_hall 30
/place set library 25
```

O número é o raio em metros. `/place list` mostra o que ainda falta, e o console do servidor também lista ao iniciar. Quer uma aula em outra sala? `/place use` e a lista completa estão na [página do sb-school](/modules/sb-school#setting-up-the-classrooms).

Enquanto o Salão Principal e a Biblioteca não estiverem marcados, o almoço e o estudo acontecem do mesmo jeito. Os alunos só não são guiados até lá.

## Dê uma olhada na economia

Alguns números que vale saber antes de os jogadores começarem a ganhar:

| Configuração | Onde | Padrão |
| --- | --- | --- |
| Dinheiro inicial | `core.json` → `characters.startingMoney` | 20 galeões na carteira |
| Mesada dos alunos | `school.json` → `studentAllowance` | 5 sicles a cada 15 minutos |
| Salários | `sb-core/config/jobs.json`, por cargo | 10 a 100 galeões por pagamento |
| De quanto em quanto tempo paga | `sb-jobs/config/jobs.json` → `paycheckMinutes` | 15 |
| Taxa de transferência do Gringotes | `gringotts.json` → `transferFee` | 1% |

Em qualquer lugar que a config peça dinheiro, você pode escrever um número simples (são galeões) ou escrever por extenso: `"25g"`, `"5s"`, `"2g 8s 14k"`.

## Decida sobre o bloqueio de feitiços

Por padrão um personagem só consegue lançar o que realmente aprendeu, do mesmo jeito que os feitiços desbloqueiam no jogo single-player. Se preferir que todo mundo lance tudo desde o primeiro dia, coloque `lockSpells` como `false` em `sb-spells/config/spells.json`. Ou fique no meio-termo e dê alguns para cada personagem novo com `starterSpells`.

## Teste como jogador

Sinceramente, a melhor coisa que você pode fazer agora é jogar tudo uma vez:

1. Crie um personagem e passe pela Seleção.
2. `/timetable` para ver sua turma e o que vem depois, depois `/nextclass` e siga a rota dourada.
3. Entre e você já está sentado. Fique para a lição, depois trace o movimento da varinha quando a prática aparecer.
4. Dê a si mesmo o cargo de professor e assuma uma aula com `/class start charms lumos`, depois `/class end charms pass`.
5. `/graduate <id>` em você mesmo, depois teste `/jobs`, `/gringotts` e a bolsa no **I**.

Todos os comandos estão na [página de comandos](/reference/commands).

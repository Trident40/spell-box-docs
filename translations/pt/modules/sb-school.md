---
source: 2ce8184ddc
---

# sb-school

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Hogwarts. Todo personagem novo chega como aluno do primeiro ano e passa pela Seleção. A partir daí é um dia escolar vivo: sinos, aulas em salas de verdade, almoço no Salão Principal, toque de recolher no seu salão comunal. No caminho os alunos aprendem feitiços, ganham pontos para a casa, fazem os N.O.M.s e os N.I.E.M.s e depois se formam para a vida adulta.

A escola é o capítulo de abertura, não o livro inteiro. De fábrica um aluno passa pelos sete anos em umas 8 a 10 horas de jogo, o que dá um ou dois dias para a maioria das pessoas. Todo esse ritmo está na config.

Os resultados dos exames ficam com o personagem no [histórico de Hogwarts](#hogwarts-records), então os [empregos](/core/jobs-and-gangs#requirements) podem pedir e os empregadores podem consultar. A Seção de Aurores quer N.I.E.M.s decentes.

::: tip Seu servidor não tem escola?
Deixe este resource de fora e coloque `characters.startingStage` como `"graduate"` no `core.json` do `sb-core`. Todo mundo começa adulto.
:::

## As perguntas do Chapéu Seletor

Por padrão, o Chapéu decide sozinho (`"sorting": "random"`). Defina `"sorting": "quiz"` em `school.json` para ele fazer algumas perguntas no criador de personagem. Só depois de ouvir as respostas o Chapéu anuncia a casa. Até lá, ninguém sabe o resultado.

O arquivo `config/sorting.json` é criado na primeira inicialização com oito perguntas. Veja um exemplo.

```json
{
  "id": "table",
  "question": "Four things sit on a table. Which do you reach for?",
  "answers": [
    { "text": "A sword with a nicked blade", "houses": { "Gryffindor": 1 } },
    { "text": "A warm loaf, enough to share", "houses": { "Hufflepuff": 1 } },
    { "text": "A book with no title", "houses": { "Ravenclaw": 1 } },
    { "text": "A silver ring that fits perfectly", "houses": { "Slytherin": 1 } }
  ]
}
```

- `id` é um nome curto e único que você escolhe. Use letras minúsculas, números e `_`.
- `answers` aceita de 2 a 6 respostas. Em `houses`, defina quantos pontos cada casa recebe pela resposta. Uma resposta pode favorecer duas casas, por exemplo `{ "Gryffindor": 2, "Slytherin": 1 }`.
- Vence a casa com mais pontos. Se duas empatarem em primeiro lugar, o Chapéu escolhe entre elas.

`sortingQuiz.questions` em `school.json` define quantas perguntas cada personagem novo recebe (6 por padrão). Com o sorteio padrão, é raro duas pessoas receberem o mesmo conjunto na mesma ordem. Escreva quantas quiser.

Alguns detalhes importantes

- A pontuação fica no servidor. A página só recebe as perguntas e as respostas, sem indicar qual casa cada opção favorece. O personagem entra na casa anunciada pelo Chapéu.
- Se nenhuma resposta der pontos a uma das casas, o sb-school avisa qual é e não inicia. Assim nenhuma casa fica sem alunos por engano.
- As perguntas originais vêm nos doze idiomas. As que você reescrever aparecem como você escreveu.
- Quem começa como formado com `allowMatureStudents` também responde. É assim que o Chapéu se lembra da casa em que a pessoa estudou.
- Se criar o personagem fora do criador (`/newchar` no chat), você pula as perguntas e o Chapéu decide sozinho.

## O dia escolar

Um dia escolar é um ciclo de blocos que se repete o dia todo, então sempre que alguém entra tem uma aula chegando. O dia padrão dura 4 horas:

| Bloco | Tempo real | Relógio do jogo | Salão Principal |
| --- | --- | --- | --- |
| 5 aulas, 15 min cada | 75 min | 08:00 às 12:00 | café da manhã |
| Almoço | 30 min | 12:00 às 13:00 | almoço |
| 5 aulas, 15 min cada | 75 min | 13:00 às 17:00 | pratos na mesa |
| Tempo livre | 30 min | 17:00 às 21:00 | jantar |
| Toque de recolher | 30 min | 21:00 às 08:00 | mesas vazias |

O relógio do próprio jogo acompanha. O ArcaneMP deixa o servidor controlar o sol, então as aulas da manhã são de dia e o toque de recolher é mesmo à noite, para todo mundo. As mesas do Salão Principal são postas de acordo. Como o dia dura 4 horas, ele bate com o relógio real: um dia novo começa à meia-noite, às 4h, às 8h e assim por diante (mude isso com `day.startsAt`).

::: warning O relógio do jogo vale para o servidor todo
Os adultos lá em Hogsmeade veem o mesmo sol que os alunos. Se preferir ter seu próprio dia e noite, coloque `day.syncGameClock` como `false`.
:::

Abaixo da bolsa de moedas no HUD, os alunos veem a atividade com uma contagem regressiva. Primeiro a aula e a sala (“começa em”, depois “faltam”), seguidas de Almoço, Tempo livre ou Toque de recolher. O cartão indica “Vá para Sala de Feitiços” e, na sala, “No seu lugar” com o assunto. Nos horários livres, mostra a próxima aula pelo relógio do castelo (“A seguir: Poções às 14:00”). Todos veem o relógio ao lado da localização. Os dois vêm do `sb-school` por [`player.ui.track`](/api/player#player-ui-track) e pelo relógio do sb-ui.

### Turmas

Centenas de alunos não cabem numa sala de Feitiços só, então cada ano é dividido em **turmas** pelas duplas clássicas de casas: Grifinória com Sonserina, Lufa-Lufa com Corvinal. São 14 turmas nos sete anos. Mude as duplas em `day.pairings`; uma casa que ficar fora de todas as duplas ganha uma turma só dela.

A cada horário de aula, o horário gira as matérias de cada ano. Uma sala recebe um ano por vez, e por padrão as duas metades de um ano dividem a sala (`day.sectionsPerRoom: 2`), igual nos livros. Se não tiver sala livre para um ano, aquela turma ganha um horário livre: uma boa hora para a biblioteca.

`/timetable` mostra sua turma, a hora no jogo e as próximas aulas. O símbolo » marca o período atual.

### As aulas rodam sozinhas

Quando o sino toca, todo aluno que tem aula fica sabendo onde ela é e recebe o caminho. Os primeiros 3 minutos são para chegar (`day.walkMinutes`). Depois a aula começa, as falas do professor aparecem conforme ela anda (`theory` no `subjects.json`), e no final todo mundo que ficou ganha os pontos da casa e a lição.

Ninguém precisa estar online para dar aula. Quando um professor *está* online, ele pode assumir qualquer aula (veja [Professores](#professors)).

Desligue as aulas automáticas com `day.autoLessons: false` se você só quer aulas quando a staff der. Desligue o dia escolar inteiro com `day.enabled: false` e você volta para aulas dadas pela staff mais os extras fixos do `timetable`.

### Estar na sala

Toda matéria tem um **lugar**: uma sala de aula, a Estufa Três, o campo de quadribol para Voo, o alto da Torre de Astronomia. Um aluno que está dentro desse lugar durante a aula dele recebe presença automaticamente. Não precisa digitar nada.

- **Atraso:** chegue mais de 2 minutos depois do início (`classes.lateAfterMinutes`) e você fica marcado como atrasado. Por padrão, sem pontos de presença (`classes.latePoints`).
- **Sair mais cedo:** o aluno precisa passar a maior parte da aula na sala (`classes.minPresence`, 60%), senão não conta.
- **Aulas lotadas:** uma aula comporta 40 alunos (`classes.seats`). Quem chegar depois disso é mandado para a biblioteca para recuperar.

O `/attend` também continua funcionando. Você precisa estar na sala para usar (`classes.attendInRoom`).

### Almoço e toque de recolher

No almoço, os alunos são guiados até o Salão Principal. No toque de recolher, são mandados de volta para o próprio salão comunal. Depois de cinco minutos (`curfew.graceMinutes`), quem ainda estiver andando pelos corredores está **fora da cama**. Monitores e staff veem quem é com `/outofbed`, e o que acontece depois é com eles. Configure `curfew.autoPoints` se preferir que o castelo tire pontos sozinho.

Astronomia acontece à noite, no início do toque de recolher, um ano por noite em rodízio. Ao fim da aula, os alunos recebem o tempo de tolerância e a rota até a sala comunal antes de serem considerados fora da cama.

## Achando o caminho para a aula

A cada sino, o aluno recebe a **rota dourada de missão** do próprio jogo até a próxima sala, no mapa e no minimapa, com um marcador e a distância na bússola. Ela some quando ele chega.

- `/nextclass` diz qual é a próxima aula e mostra a rota.
- `/nextclass library`, `/nextclass great_hall` ou `/nextclass common` mostram a rota para esses lugares.
- `/nextclass off` desliga as rotas automáticas para aquele aluno; `/nextclass on` traz de volta.
- `/pointme` lança o Feitiço dos Quatro Pontos: a varinha diz para que lado virar, a que distância fica e quantos andares para cima ou para baixo.

Se o jogo se recusar a desenhar uma rota, o aluno recebe as direções do Me Oriente no lugar.

## Configurando as salas de aula

Na maior parte, você não precisa. Toda sala de aula e os quatro salões comunais já vêm posicionados em `config/places.json`, usando os dados de salas do próprio jogo: um ponto em cada sala para onde a rota leva, e o formato real da sala, então "na aula" e "na cama" querem dizer dentro das paredes, e não perto de um ponto no mapa.

Dois lugares não estão nesses dados: o **Salão Principal** e a **Biblioteca**. Fique no meio de cada um no jogo e digite

```
/place set great_hall
/place set library 25
```

Isso salva sua posição em `config/places.json` na hora. O número é um raio em metros. Se o jogo tiver um nome próprio para o lugar onde você está, ele também é salvo, e qualquer um que o jogo coloque naquela sala conta como dentro, seja qual for o raio.

| Id do lugar | Onde | Já vem posicionado |
| --- | --- | --- |
| um id de matéria (`charms`, `defence`, `transfiguration`, `potions`, `herbology`, `history_of_magic`, `flying`, `astronomy`, `care_of_magical_creatures`, `arithmancy`, `divination`) | a sala daquela matéria | sim |
| `great_hall` | almoço | não, use `/place set` |
| `library` | `/study` e prática | não, use `/place set` |
| `common_gryffindor`, `common_hufflepuff`, `common_ravenclaw`, `common_slytherin` | toque de recolher | sim |

### Mudando uma aula de lugar

- `/place set <id> [radius]` coloca o lugar onde você está.
- `/place use <id> <game room>` aponta para outra sala do jogo, como `/place use arithmancy HOG_Class_MuggleStudies`.
- `/place rooms [filter]` lista as salas do jogo: toda sala de aula (incluindo Alquimia, Estudo dos Trouxas, Música, Apreciação de Arte e Detenção), as portas delas, onde cada professor fica e os salões comunais. `/place rooms class` filtra a lista.
- `/place clear <id>` devolve o lugar para a sala do próprio jogo (ou desfaz o Salão Principal e a Biblioteca).
- `/place list` mostra todos os lugares e o que cada um usa.
- `/place here` diz em quais lugares você está.

Você precisa da permissão `school.places`. Admins e diretores têm, pelo `school.*`.

Já roda um servidor com um `places.json` de uma versão antiga? O sb-school preenche as salas do jogo para todo lugar que ninguém configurou e deixa em paz os que você configurou. Nada para apagar.

### Usando o /getloc

Prefere editar o arquivo? O `/getloc` (do [`sb-admin`](/modules/sb-admin)) copia sua posição para a área de transferência exatamente no formato que o `places.json` usa. Cole na entrada do lugar e tire o `volume` dela, se tiver (um lugar com `volume` conta quem está dentro daquela caixa, não em volta da posição):

```json
"charms": {
  "label": "the Charms Classroom",
  "position": { "x": 123456, "y": -98765, "z": -4321 }, "yaw": 90,
  "radius": 12,
  "region": ""
}
```

Reinicie o `sb-school` para ele ler o arquivo.

## Aprendendo feitiços

Todo feitiço pertence à matéria em que é ensinado, no ano em que costuma ser aprendido. Lumos e Wingardium Leviosa são Feitiços do primeiro ano, Expelliarmus é Defesa do segundo ano, Evanesco é Transfiguração do quinto ano. O Spell-Box se recusa a iniciar se um feitiço for ensinado em duas matérias.

Aprender um leva dois passos:

1. **Teoria.** Assista à lição na aula. No final você tem a teoria.
2. **Prática.** A lição de traçar a varinha do próprio jogo aparece. Trace direito e você sabe o feitiço. Errou? Tente de novo depois com `/practice`, naquela sala ou na biblioteca.

Lições sem feitiço (a maior parte de Poções e Herbologia, por exemplo) são aprovadas só com a teoria. Para feitiços que o jogo não tem lição de varinha, a prática vira uma barrinha curta de "praticando".

Perdeu uma aula? `/study <subject>` na biblioteca estuda a sua próxima lição naquela matéria. Leva 3 minutos, não dá pontos para a casa e tem cooldown (`learning.studyMinutes`, `learning.studyCooldownMinutes`). Depois disso, pratique normalmente.

Uma aula automática sempre ensina a cada aluno a *própria* próxima lição dele, inclusive de anos anteriores. Ninguém fica para trás.

Desligue a prática com `learning.practice: false` e a teoria sozinha ensina o feitiço.

## Passando de ano

Com `progression.mode: "auto"` (padrão), você passa de ano após assistir a 4 aulas naquele ano (`progression.classesPerYear`). Após cada aula e com `/school`, vê o progresso (“2 de 4 aulas feitas no 3º ano.”). Depois acontece o seguinte.

- No fim do **5º ano** ele faz os **N.O.M.s**, e no fim do **7º ano** os **N.I.E.M.s**, em todas as matérias que cursa. A nota vem de quanto daquela matéria ele dominou: 90% das lições é um O, 70% um E, 50% um A, e assim por diante até o T. Uma nota que um professor já deu com `/exam` é mantida. Os resultados chegam por coruja. (`progression.autoExams`)
- Depois do 7º ano ele **se forma** automaticamente, desde que cumpra as regras de `graduation` (`progression.autoGraduate`).
- A partir do 5º ano, um aluno que já cansou pode digitar `/leaveschool` e ir direto para a vida adulta, sem N.I.E.M.s (`progression.leaveFromYear`, `0` para desligar).

Coloque `progression.mode` como `"staff"` e só o `/advanceyear` passa os alunos de ano, do jeito antigo.

## Professores

Professor é qualquer um com o cargo `professor` (pelo console do servidor: `sbadmin role add <SB-id> professor`). Isso dá acesso a `/class`, `/points`, `/passlesson` e `/exam`.

Um professor pode dar aula quando quiser:

1. `/class start charms lumos` abre Feitiços, ensinando a lição do Lumos. Se a aula automática de Feitiços do horário estiver acontecendo agora, o professor assume e os alunos já sentados continuam sentados. Todo aluno que cursa Feitiços é avisado e recebe o caminho.
2. Os alunos na sala vão sendo sentados conforme chegam, ou digitam `/attend`.
3. `/class end charms pass` encerra a aula. Todo mundo que ficou ganha pontos de presença. Com `pass`, eles tiveram a teoria, então as lições de feitiço seguem para a prática e as outras são aprovadas. Deixe o `pass` de fora numa aula em que ninguém conseguiu direito.

`/class list` mostra o que está rolando, incluindo as aulas automáticas. Se o professor deslogar no meio da aula, a aula dele simplesmente fecha.

Nas aulas de Defesa que ensinam um feitiço, a mesa de duelo sobe do chão da sala (`day.duelingTable`).

## Históricos de Hogwarts

Todo personagem carrega o histórico de Hogwarts para a vida toda: casa, até onde chegou, N.O.M.s, N.I.E.M.s, feitiços dominados e aulas assistidas. Ele fica no banco de dados, então pode ser consultado mesmo com a pessoa offline.

- `/transcript <id>` puxa o histórico de alguém. Funciona para a staff, para o chefe de qualquer emprego e para qualquer um em serviço num emprego listado em `transcripts.readers` (a Seção de Aurores, a Patrulha de Execução das Leis da Magia e o Ministério, por padrão). O histórico aparece num cartão e no chat, e o personagem fica sabendo que alguém pediu (`transcripts.notify`).
- `/showrecord <id>` entrega o seu próprio histórico para alguém, para uma entrevista de emprego.

`<id>` é um número de sessão, um id do Spell-Box ou um citizen id (para alguém que está offline).

## As ampulhetas

As quatro ampulhetas gigantes do Saguão de Entrada mostram a todos os mesmos pontos das casas no servidor. Muitas pontuações juntas (quarenta alunos saindo da aula) movimentam as ampulhetas uma vez e geram uma gravação por casa. Por padrão só contam os pontos do Spell-Box. Defina `hourglasses.gameAwards` como `"count"` para incluir os do próprio jogo, como os de missões individuais.

Quando um período termina com um vencedor claro, os estandartes dele sobem no Salão Principal.

## A Taça das Casas

Os pontos vão somando durante um período. Quando o período acaba, alguém com `school.housecup` (o diretor ou um admin) digita `/housecup end`. O vencedor é anunciado para todo mundo online, o resultado é salvo, as ampulhetas se esvaziam e todas as casas recomeçam do zero.

`/housecup` mostra a classificação deste período e os últimos vencedores.

## Monitores

Dê a um aluno o cargo escolar `prefect`:

```
/schoolrole <id> add prefect
```

Monitores podem dar ou tirar alguns pontos com `/prefect` (nunca para si mesmos, boa tentativa), mandar para a detenção e conferir o `/outofbed` no toque de recolher. Só a staff pode liberar alguém da detenção.

## Matérias e lições

O `config/subjects.json` tem as aulas: quais anos têm cada uma, se é obrigatória (todo mundo matriculado), se só acontece à noite, e as lições de cada uma.

```json
"charms": {
  "label": "Charms",
  "years": [1, 2, 3, 4, 5, 6, 7],
  "core": true,
  "lessons": [
    {
      "id": "lumos", "label": "Wand-Lighting Charm", "year": 1, "grantsSpell": "Lumos",
      "theory": ["Wands up, everyone. A clear, steady voice: Lumos.", "And to put it out again, Nox. Lovely."]
    }
  ]
}
```

- `grantsSpell` é o feitiço que a lição ensina, pelo [`sb-spells`](/modules/sb-spells), pelo nome que o próprio jogo dá a ele.
- `theory` é o que o professor diz durante uma aula automática, uma linha por vez (até três).
- `"night": true` numa matéria quer dizer que ela só é dada durante o toque de recolher (Astronomia).

De fábrica você tem Feitiços, Defesa Contra as Artes das Trevas, Transfiguração, Poções, Herbologia, História da Magia, Voo, Astronomia e as optativas Trato das Criaturas Mágicas, Aritmancia e Adivinhação. As optativas abrem no terceiro ano e os alunos escolhem com `/enroll`. Para adicionar uma matéria, dê a ela um lugar no `places.json` (ou use `/place set` ou `/place use`).

Os ids das matérias são os mesmos que os empregos usam nos requisitos, então `"newts": { "defence": "E" }` quer dizer a matéria `defence`.

## Config

`config/school.json`:

| Configuração | Padrão | O que faz |
| --- | --- | --- |
| `sorting` | `"random"` | `random`: o Chapéu decide na criação. `quiz` faz [as perguntas do Chapéu](#the-sorting-hat-s-questions) no criador e usa as respostas para escolher a casa. `choice`: os jogadores escolhem no criador. `staff`: um professor faz a seleção com `/sortplayer`. |
| `sortingQuiz.questions` | `6` | Com `quiz`, quantas perguntas de `sorting.json` são sorteadas para cada personagem novo. `0` usa todas. |
| `sortingQuiz.shuffle` | `true` | Com `quiz`, embaralha as perguntas e as respostas a cada tentativa. |
| `allowMatureStudents` | `false` | Deixa personagens novos pularem a escola e começarem formados. |
| `studentAllowance` | `"5s"` | Mesada para os alunos... |
| `allowanceMinutes` | `15` | ...paga com esta frequência. |
| `graduation.minYear` | `7` | Ano que precisam alcançar para se formar. |
| `graduation.minNewtPasses` | `0` | N.I.E.M.s aprovados necessários para se formar. |
| `progression.mode` | `"auto"` | `auto`: os alunos passam de ano sozinhos. `staff`: só com `/advanceyear`. |
| `progression.classesPerYear` | `4` | Aulas que um aluno assiste antes de passar de ano. |
| `progression.autoExams` | `true` | Dá as notas dos N.O.M.s e N.I.E.M.s a partir das lições dominadas. |
| `progression.autoGraduate` | `true` | Forma automaticamente depois do 7º ano. |
| `progression.leaveFromYear` | `5` | Ano a partir do qual o `/leaveschool` funciona. `0` desliga. |
| `maxPointsPerAward` | `50` | O máximo de pontos que um `/points` pode dar ou tirar. |
| `day.enabled` | `true` | O ciclo do dia escolar. Desligado: aulas só quando a staff der. |
| `day.classMinutes` | `15` | Um horário de aula, de sino a sino. |
| `day.walkMinutes` | `3` | Tempo para chegar depois do sino, antes de a aula começar. |
| `day.blocks` | veja acima | Os blocos do dia, em ordem. `{ "type": "classes", "count": 5, "from": "08:00", "meal": "breakfast" }` ou `{ "type": "lunch" \| "free" \| "curfew", "minutes": 30, "from": "12:00" }`. `from` é o horário no jogo em que o bloco começa. |
| `day.startsAt` | `"00:00"` | Hora real do dia em que um ciclo começa. |
| `day.syncGameClock` | `true` | Controla o relógio do jogo e as mesas do Salão Principal pelo dia escolar. |
| `day.pairings` | G+S, H+R | Casas que dividem as aulas. |
| `day.sectionsPerRoom` | `2` | Turmas (do mesmo ano) que uma sala recebe ao mesmo tempo. |
| `day.autoLessons` | `true` | As aulas rodam sozinhas quando nenhum professor assume. |
| `day.duelingTable` | `true` | Sobe a mesa de duelo nas aulas de feitiço de Defesa. |
| `timetable` | `[]` | Aulas extras em horários fixos, no horário local do servidor. |
| `classes.attendancePoints` | `5` | Pontos da casa para cada aluno que fica até o fim. |
| `classes.latePoints` | `0` | Pontos para quem chega atrasado, no lugar desses. Negativo tira pontos. |
| `classes.lateAfterMinutes` | `2` | Minutos depois do início da aula para uma chegada contar como atraso. |
| `classes.minPresence` | `0.6` | Parte da aula que o aluno precisa passar na sala. |
| `classes.seats` | `40` | Alunos por aula. `0` é sem limite. |
| `classes.attendInRoom` | `true` | O `/attend` só funciona na sala de aula (depois que ela estiver configurada). |
| `classes.reminderMinutes` | `5` | Aviso antes de uma aula fixa do `timetable`. `0` desliga. |
| `learning.practice` | `true` | Os feitiços precisam de prática depois da teoria. |
| `learning.practiceCooldownSeconds` | `60` | Tempo entre tentativas de prática. |
| `learning.studyMinutes` | `3` | Quanto tempo o `/study` leva. |
| `learning.studyCooldownMinutes` | `20` | Tempo entre duas sessões de `/study`. |
| `guidance.auto` | `true` | Os alunos recebem a rota dourada a cada sino, no almoço e no toque de recolher. |
| `curfew.graceMinutes` | `5` | Minutos depois do toque de recolher até alguém estar fora da cama. |
| `curfew.autoPoints` | `0` | Pontos que o castelo tira por estar fora da cama, uma vez por noite. `0` deixa com os monitores. |
| `hourglasses.enabled` | `true` | As ampulhetas do Salão de Recepção seguem os pontos do servidor. |
| `hourglasses.gameAwards` | `"refuse"` | `refuse` (recusar) ou `count` (contar) os pontos que o próprio jogo dá. |
| `transcripts.readers` | `["auror", "mlep", "ministry"]` | Empregos que podem usar `/transcript` em qualquer um quando em serviço. Chefes de qualquer emprego também podem. |
| `transcripts.notify` | `true` | Avisa o personagem quando o histórico dele é puxado. |
| `prefects.roles` | `["prefect", "head_student"]` | Cargos escolares que contam como monitor. |
| `prefects.maxPoints` | `5` | O máximo de pontos que um monitor pode dar ou tirar de uma vez. |

Uma aula extra fixa fica assim. Adicione `years` para uma aula que só alguns anos têm:

```json
{ "day": "saturday", "time": "18:00", "subject": "flying", "room": "the Quidditch pitch", "years": [1] }
```

O `config/places.json` tem os [lugares](#setting-up-the-classrooms): `label`, `position` (ou `null`), `yaw`, `radius` em metros, `region`, o nome da sala no próprio jogo, e `volume`, o formato da sala (as salas de aula e os salões comunais já vêm com os dois).

## Comandos

| Comando | Quem |
| --- | --- |
| `/school` | Alunos: seu histórico, o que está pronto para praticar e as aulas assistidas. |
| `/timetable` | O horário em Hogwarts, sua turma e suas próximas aulas. |
| `/nextclass [off\|on\|<place>]` | Alunos: a rota dourada até a próxima aula (ou até um lugar). |
| `/pointme` | Alunos: para que lado fica a próxima aula. |
| `/attend [subject]` | Alunos: sentar numa aula que está acontecendo. |
| `/practice [spell]` | Alunos: praticar um feitiço de que você já teve a teoria. |
| `/study <subject>` | Alunos: recuperar uma lição na biblioteca. |
| `/leaveschool confirm` | Alunos, a partir do 5º ano: sair de Hogwarts mais cedo. |
| `/subjects`, `/enroll <subject>` | Alunos: ver e se matricular em matérias. |
| `/sort <house>` | Alunos, só com `"sorting": "choice"`. |
| `/showrecord <id>` | Qualquer um: entregar seu histórico de Hogwarts para alguém. |
| `/transcript <id>` | Staff, chefes de emprego e `transcripts.readers` em serviço. |
| `/outofbed` | Monitores e `school.teach`: quem está fora da cama depois do toque de recolher. |
| `/housepoints` | Qualquer um: a classificação. |
| `/housecup` | Qualquer um: a classificação deste período e os vencedores anteriores. |
| `/prefect <id> <+/-n> <reason>` | Monitores. |
| `/detention <id> <reason>` | Monitores e `school.teach`. |
| `/detention clear <id>` | `school.teach` |
| `/class start <subject> [lesson]`, `/class end <subject> [pass]`, `/class list` | `school.teach` |
| `/points <id> <+/-n> <reason>` | `school.points` |
| `/passlesson <id> <subject> <lesson>` | `school.teach` |
| `/exam <id> owl\|newt <subject> <grade>` | `school.exam` |
| `/advanceyear <id>`, `/graduate <id>` | `school.teach` |
| `/sortplayer <id> <house>` | `school.teach` |
| `/schoolrole <id> add\|remove <role>` | `school.teach` |
| `/place set <id> [radius]`, `/place clear <id>`, `/place list`, `/place here` | `school.places` |
| `/housecup end` | `school.housecup` |

`<id>` é um número de sessão (do `/id`) ou um id do Spell-Box.

## Para desenvolvedores

```ts
import { getSchool } from '@spellbox/sdk';

const school = getSchool();
school?.awardPoints(player, 10, 'won the duelling club');
school?.guide(player, 'next');            // the gold route to their next class
const record = await school?.transcript(citizenId);
```

Ele dispara `player:sorted`, `player:lessonPassed`, `player:examRecorded`, `player:yearAdvanced`, `player:graduated`, `school:classStarted`, `school:classEnded` e `school:houseCupWon` no barramento compartilhado.

O dia escolar, as próximas aulas, as rotas, os lugares e os históricos também estão na API, então dá para construir uma tela de horário de verdade, um arquivo de registros do Ministério ou uma sala de troféus em cima. Está tudo na [página da API da escola](/api/school).

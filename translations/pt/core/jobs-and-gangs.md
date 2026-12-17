---
source: 61d3f1204f
---

# Empregos e gangues

As listas de empregos e gangues ficam no núcleo, então todo resource vê as mesmas. O que você *faz* com um emprego (salário, plantão, contratação) é o [`sb-jobs`](/modules/sb-jobs).

## Um emprego

Os empregos ficam em `sb-core/config/jobs.json`. Esta é a Seção de Aurores:

```json
"auror": {
  "label": "Auror Office",
  "dutyRequired": true,
  "requires": {
    "stage": "graduate",
    "newts": { "defence": "E", "charms": "E", "potions": "E", "transfiguration": "E" }
  },
  "grades": {
    "0": { "label": "Trainee Auror", "pay": "30g" },
    "1": { "label": "Auror", "pay": "50g" },
    "2": { "label": "Senior Auror", "pay": "70g" },
    "3": { "label": "Head of the Auror Office", "pay": "100g", "isBoss": true }
  }
}
```

| Campo | Significa |
| --- | --- |
| `label` | O nome que os jogadores veem. |
| `grades` | Os cargos, numerados a partir de `0`. Cada um tem um `label`, o `pay` por pagamento e, se quiser, `isBoss`. |
| `requires` | O que um personagem precisa para poder ter o emprego. Opcional. |
| `dutyRequired` | Só recebe salário enquanto estiver em serviço. |
| `open` | Aparece no quadro de empregos do Ministério, então qualquer um que cumpra os requisitos pode entrar no cargo 0. |

::: tip O cargo mais alto é sempre chefe
Todo emprego e toda gangue (menos os padrões `unemployed` e `none`) tem um chefe, então sempre tem alguém para contratar, dispensar e promover. Se o cargo mais alto não estiver marcado com `isBoss`, o sb-core marca ao iniciar e avisa no console. Você ainda pode tornar chefes os cargos mais baixos também.
:::

## Requisitos

É aqui que a escola compensa. Um emprego (ou uma gangue) pode pedir qualquer combinação destes:

| Requisito | Exemplo | Significa |
| --- | --- | --- |
| `stage` | `"graduate"` | Alunos nem precisam se candidatar. |
| `newts` | `{ "defence": "E" }` | Pelo menos essa nota de N.I.E.M. em cada matéria listada. |
| `owls` | `{ "potions": "A" }` | O mesmo, para N.O.M.s. |
| `minYear` | `5` | Para funções de alunos: pelo menos esse ano escolar. |
| `house` | `["Slytherin"]` | Só essas casas. |
| `level` | `20` | Pelo menos esse nível, do [sb-leveling](/modules/sb-leveling). Sem ele, todo mundo conta como nível 1. |

As notas vão **O, E, A, P, D, T**, da melhor para a pior (Ótimo, Excede Expectativas, Aceitável, Péssimo, Deplorável, Trasgo). O, E e A são aprovação. "Pelo menos E" quer dizer O ou E.

Quando um personagem não cumpre os requisitos, o `setJob` recusa e diz o porquê com palavras que você pode mostrar para ele:

```ts
const result = player.setJob('auror', 0);
// { ok: false, reason: 'You need at least E in your Defence Against the Dark Arts N.E.W.T.' }
if (!result.ok) player.notify(result.reason, 'error');
```

A verificação fica no núcleo, então vale não importa quem pede: o quadro de empregos, um chefe contratando, um comando da staff ou o seu resource.

## Definindo um emprego

```ts
player.setJob('healer', 1);   // a Result
player.setDuty(true);
player.data.job;
// { name: 'healer', label: "St Mungo's Hospital...", grade: 1, gradeLabel: 'Healer',
//   pay: 22185, onDuty: true, isBoss: false }
```

`player:jobChanged` e `player:dutyChanged` disparam para o resto do servidor poder reagir:

```ts
sb.on('player:jobChanged', (player, job, previous) => {
  if (job.name === 'auror') player.items.add('auror_badge', 1);
  if (previous.name === 'auror') player.items.remove('auror_badge', 1);
});
```

Todo mundo tem um emprego o tempo todo. O padrão é `unemployed`, e é para lá que pedir demissão ou ser demitido te leva. Você pode mudar qual emprego é o padrão com `jobs.default` no `core.json`.

## Os empregos que vêm de fábrica

| Emprego | No quadro? | Precisa de |
| --- | --- | --- |
| Seção de Aurores | Contratado pelo chefe | E nos N.I.E.M.s de Defesa, Feitiços, Poções e Transfiguração |
| Patrulha de Execução das Leis da Magia | Sim | Formado |
| St. Mungus | Contratado pelo chefe | E nos N.I.E.M.s de Poções e Herbologia |
| Ministério da Magia | Sim | Formado |
| Banco Bruxo Gringotes | Contratado pelo chefe | A no N.O.M. de Aritmancia |
| Boticário | Sim | A no N.O.M. de Poções |
| Fabricante de varinhas | Sim | A no N.I.E.M. de Feitiços |
| O Três Vassouras | Sim | Formado |
| Equipe de Hogwarts | Contratado pelo chefe | Formado |

## Gangues

Gangues funcionam exatamente como empregos, só que sem salário. Ficam no `gangs.json`, têm cargos e um chefe e podem ter requisitos. O Spell-Box não vem com nenhuma, porque o que é uma "gangue" depende totalmente do seu servidor: um clube de duelos, uma sociedade de sangue-puro, uma rede de contrabando na Travessa do Tranco.

```json
"knockturn_runners": {
  "label": "The Knockturn Runners",
  "requires": { "stage": "graduate" },
  "grades": {
    "0": { "label": "Lookout" },
    "1": { "label": "Runner" },
    "2": { "label": "Fence", "isBoss": true }
  }
}
```

```ts
player.setGang('knockturn_runners', 0);
sb.on('player:gangChanged', (player, gang, previous) => { /* ... */ });
```

Um personagem pode ter um emprego e uma gangue ao mesmo tempo.

## Lendo as listas

```ts
sb.jobs.get('auror');   // the definition
sb.jobs.all();
sb.jobs.default;        // 'unemployed'
sb.gangs.all();
```

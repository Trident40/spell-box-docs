---
source: a7c2cd8c71
---

# sb-jobs

<div class="api-meta"><span class="tag server">Servidor</span></div>

Entrar em serviço e receber salário. A cada poucos minutos, todo mundo com um emprego que paga recebe o salário no cofre do Gringotes. Empregos com `dutyRequired` só pagam enquanto você estiver em serviço.

Os empregos em si ficam no `jobs.json` do `sb-core`, então todo resource vê a mesma lista. [Empregos e gangues](/core/jobs-and-gangs) explica como eles são definidos. Este módulo é tudo o que você *faz* com um.

O conjunto padrão é bem bruxo: a Seção de Aurores, a Execução das Leis da Magia, o St. Mungus, o Ministério, o Gringotes, um boticário, um fabricante de varinhas, O Três Vassouras e a Equipe de Hogwarts.

## O quadro de empregos

Os empregos marcados com `"open": true` no `jobs.json` vão para o quadro de empregos do Ministério (`/jobs`). Qualquer um que cumpra os requisitos pode entrar no cargo mais baixo com `/applyjob`.

De fábrica, são a Patrulha, o Ministério, o boticário, o fabricante de varinhas e O Três Vassouras. A Seção de Aurores, o St. Mungus e o Gringotes contratam pelos chefes.

## Comandando um local de trabalho

Todo emprego tem um cargo mais alto marcado com `isBoss`: Chefe da Seção de Aurores, o Dono do bar do Três Vassouras e assim por diante. Se o `jobs.json` de um servidor esquecer de marcar um, o cargo mais alto vira o chefe mesmo assim, então todo local de trabalho sempre tem alguém que pode contratar, demitir e promover.

Os chefes ganham o `/boss`, um menu com os funcionários que estão na cidade. Dali eles podem promover ou rebaixar alguém para qualquer cargo abaixo do próprio, dispensar a pessoa ou contratar alguém novo.

Uma oferta de emprego aparece para o outro jogador aceitar ou recusar, então ninguém é contratado de surpresa. E os requisitos do emprego continuam valendo: nem o Chefe da Seção de Aurores consegue contratar alguém sem os N.I.E.M.s.

## Salários

- Pagos a cada `paycheckMinutes` (15 por padrão).
- O valor é o `pay` do cargo do personagem no `jobs.json`.
- Vai para o cofre do Gringotes, com uma linha no extrato.
- Empregos com `dutyRequired` só pagam em serviço. O `/duty` liga e desliga.

Alunos não recebem salário. Eles ganham uma [mesada](/modules/sb-school#config) da escola.

## Config

O `config/jobs.json` (o do `sb-jobs`, não a lista de empregos do `sb-core`) tem uma configuração:

| Configuração | Padrão | O que faz |
| --- | --- | --- |
| `paycheckMinutes` | `15` | De quanto em quanto tempo o salário é pago. |

## Comandos

| Comando | Quem |
| --- | --- |
| `/job` | Seu emprego e salário. |
| `/duty` | Formados: entrar ou sair de serviço. |
| `/jobs` | O quadro de empregos do Ministério. |
| `/applyjob <job>` | Formados: se candidatar a um emprego do quadro. |
| `/quitjob` | Pedir demissão. |
| `/boss` | Chefes: gerenciar seus funcionários. |
| `/hire <id>`, `/promote <id> <grade>`, `/fire <id>` | Chefes. |
| `/setjob <id> <job> <grade>` | `admin.jobs` |
| `/setgang <id> <gang> <grade>` | `admin.jobs` |

## Para desenvolvedores

```ts
import { getJobs } from '@spellbox/sdk';

const jobs = getJobs();

jobs?.apply(player, 'three_broomsticks');   // a Result
jobs?.quit(player);
await jobs?.hire(boss, target);             // resolves once they've answered the offer
jobs?.setGrade(boss, target, 1);
jobs?.fire(boss, target);
jobs?.payday();                             // run one round of wages right now
```

Mudar de emprego dispara o `player:jobChanged` do núcleo, e entrar ou sair de serviço dispara o `player:dutyChanged`. Mais na [página da API de empregos](/api/jobs).

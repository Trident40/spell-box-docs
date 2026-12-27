---
source: e0fb8cf167
---

# sb-jobs

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Entrar em serviço e receber salário. A cada poucos minutos, todo mundo com um emprego que paga recebe o salário no cofre do Gringotes. Empregos com `dutyRequired` só pagam enquanto você estiver em serviço.

Os empregos em si ficam no `jobs.json` do `sb-core`, então todo resource vê a mesma lista. [Empregos e gangues](/core/jobs-and-gangs) explica como eles são definidos. Este módulo é tudo o que você *faz* com um.

O conjunto padrão é bem bruxo: a Seção de Aurores, a Execução das Leis da Magia, o St. Mungus, o Ministério, o Gringotes, um boticário, um fabricante de varinhas, O Três Vassouras e a Equipe de Hogwarts.

As novas páginas no estilo Spell-Box exigem [sb-ui](/modules/sb-ui) em execução. O módulo inicia depois dele.

## Seu cargo

`/job` abre Seu cargo. Você pode entrar ou sair de serviço e ver o salário, a contagem até o próximo pagamento e os cargos do local de trabalho. Durante o serviço, o rastreador do HUD mostra seu estado e quanto falta para receber.

`/duty` continua funcionando pelo chat. Sem cargo (emprego padrão), você recebe um aviso e não entra de serviço.

## O quadro de empregos

Os empregos com `"open": true` em `jobs.json` aparecem no mural do Ministério (`/jobs`) em pergaminhos com o cargo e o salário iniciais. Cada anúncio indica se você atende aos requisitos e o que falta (um N.O.M., um N.I.E.M., um nível). Quem atende pode começar no cargo mais baixo pelo anúncio ou com `/applyjob`.

De fábrica, são a Patrulha, o Ministério, o boticário, o fabricante de varinhas e O Três Vassouras. A Seção de Aurores, o St. Mungus e o Gringotes contratam pelos chefes.

## Comandando um local de trabalho

A chefia inclui os cargos com `isBoss` e sempre o mais alto (Chefe da Seção de Aurores, Dono do bar do Três Vassouras e outros). Mesmo se o `jobs.json` do servidor não marcar nenhum, o cargo mais alto pode contratar, demitir e promover. Ao iniciar, o console indica cada emprego assim uma vez para você poder marcar o cargo.

Com `/boss`, os chefes abrem a página da equipe. Você vê todos, inclusive os ausentes, quem está de serviço e a última vez que os outros apareceram. Pode promover, rebaixar ou demitir subordinados (duas confirmações para demitir) e contratar alguém na cidade.

O outro jogador recebe uma oferta para aceitar ou recusar. Antes de enviar, o sistema confere os requisitos e avisa ao chefe exatamente o que falta. Nem o Chefe da Seção de Aurores contrata alguém sem os N.I.E.M.s. Cada pessoa só pode ter uma oferta pendente.

### Funcionários ausentes

Os chefes também gerenciam os ausentes na página da equipe ou com `/promote` e `/fire` e o ID de cidadão de cada um. A alteração aguarda no **livro de funcionários** e vale na próxima vez que a pessoa jogar. Uma coruja avisa quem fez a mudança. Promoções não interrompem o serviço.

O livro é a tabela `sb_jobs_roster`, criada na primeira inicialização sem precisar de configuração.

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
| `/job` | Abre a página de cargo, salário e serviço. |
| `/duty` | Formados com cargo entram ou saem de serviço. |
| `/jobs` | Abre o mural de empregos do Ministério. |
| `/applyjob <job>` | Formados: se candidatar a um emprego do quadro. |
| `/quitjob` | Pedir demissão. |
| `/boss` | Abre a página da equipe para os chefes. |
| `/hire <id>` | Chefes oferecem emprego a alguém na cidade. |
| `/promote <id or citizen id> <grade>`, `/fire <id or citizen id>` | Chefes podem usar o ID de cidadão para os ausentes. |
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

// New in 0.2.35 (not on the SDK's type yet, see the API page)
jobs?.isBoss(player);                       // runs their workplace?
await jobs?.manage(boss, 'AB12CD34', { grade: 2 });   // in town or not
await jobs?.open(player, 'board');          // 'job', 'board' or 'staff'
jobs?.nextPayday();                         // ms until the next wages
```

Mudar de emprego dispara o `player:jobChanged` do núcleo, e entrar ou sair de serviço dispara o `player:dutyChanged`. Mais na [página da API de empregos](/api/jobs).

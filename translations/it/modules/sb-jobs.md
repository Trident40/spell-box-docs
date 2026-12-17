---
source: a7c2cd8c71
---

# sb-jobs

<div class="api-meta"><span class="tag server">Server</span></div>

Entrare in servizio e farsi pagare. Ogni pochi minuti chiunque abbia un lavoro pagato riceve lo stipendio nella sua camera blindata alla Gringott. I lavori con `dutyRequired` pagano solo mentre sei in servizio.

I lavori veri e propri stanno nel `jobs.json` di `sb-core`, così ogni risorsa vede lo stesso elenco. [Lavori e bande](/core/jobs-and-gangs) spiega come si definiscono. Questo modulo è tutto quello che ci *fai*.

Il set predefinito è magico fino in fondo: l’Ufficio Auror, la Squadra Speciale Magica, il San Mungo, il Ministero, la Gringott, uno speziale, un fabbricante di bacchette, I Tre Manici di Scopa e il personale di Hogwarts.

## La bacheca dei lavori

I lavori segnati con `"open": true` in `jobs.json` finiscono nella bacheca del lavoro del Ministero (`/jobs`). Chiunque abbia i requisiti può iscriversi al grado più basso con `/applyjob`.

Di base sono la Pattuglia, il Ministero, lo speziale, il fabbricante di bacchette e I Tre Manici di Scopa. L’Ufficio Auror, il San Mungo e la Gringott assumono tramite i loro capi.

## Gestire un luogo di lavoro

Ogni lavoro ha un grado più alto segnato `isBoss`: il Capo dell’Ufficio Auror, l’Oste dei Tre Manici di Scopa e così via. Se il `jobs.json` di un server si dimentica di segnarne uno, il grado più alto diventa comunque il capo, così ogni luogo di lavoro ha sempre qualcuno che può assumere, licenziare e promuovere.

I capi hanno `/boss`, un menu con i loro dipendenti che sono in città. Da lì possono promuovere o retrocedere qualcuno a qualsiasi grado sotto il proprio, licenziarlo o assumere qualcuno di nuovo.

All’altro giocatore compare un’offerta di lavoro da accettare o rifiutare, così nessuno viene assunto a sorpresa. E i requisiti del lavoro valgono comunque: nemmeno il Capo dell’Ufficio Auror può assumere qualcuno senza i M.A.G.O.

## Stipendi

- Pagati ogni `paycheckMinutes` (15 di default).
- L’importo è la `pay` del grado del personaggio in `jobs.json`.
- Finiscono nella camera blindata alla Gringott, con una riga sull’estratto conto.
- I lavori con `dutyRequired` pagano solo in servizio. `/duty` lo attiva e disattiva.

Gli studenti non ricevono stipendi. Ricevono invece una [paghetta](/modules/sb-school#config) dalla scuola.

## Config

`config/jobs.json` (quello in `sb-jobs`, non l’elenco dei lavori in `sb-core`) ha un’impostazione sola:

| Impostazione | Predefinito | Cosa fa |
| --- | --- | --- |
| `paycheckMinutes` | `15` | Ogni quanto vengono pagati gli stipendi. |

## Comandi

| Comando | Chi |
| --- | --- |
| `/job` | Il tuo lavoro e lo stipendio. |
| `/duty` | Diplomati: in servizio o fuori servizio. |
| `/jobs` | La bacheca del lavoro del Ministero. |
| `/applyjob <job>` | Diplomati: candidati a un lavoro della bacheca. |
| `/quitjob` | Rassegna le dimissioni. |
| `/boss` | Capi: gestisci i tuoi dipendenti. |
| `/hire <id>`, `/promote <id> <grade>`, `/fire <id>` | Capi. |
| `/setjob <id> <job> <grade>` | `admin.jobs` |
| `/setgang <id> <gang> <grade>` | `admin.jobs` |

## Per gli sviluppatori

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

Cambiare lavoro lancia `player:jobChanged` del nucleo, ed entrare o uscire di servizio lancia `player:dutyChanged`. Altro nella [pagina dell’API dei lavori](/api/jobs).

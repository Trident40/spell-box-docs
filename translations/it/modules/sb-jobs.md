---
source: e0fb8cf167
---

# sb-jobs

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Entrare in servizio e farsi pagare. Ogni pochi minuti chiunque abbia un lavoro pagato riceve lo stipendio nella sua camera blindata alla Gringott. I lavori con `dutyRequired` pagano solo mentre sei in servizio.

I lavori veri e propri stanno nel `jobs.json` di `sb-core`, così ogni risorsa vede lo stesso elenco. [Lavori e bande](/core/jobs-and-gangs) spiega come si definiscono. Questo modulo è tutto quello che ci *fai*.

Il set predefinito è magico fino in fondo: l’Ufficio Auror, la Squadra Speciale Magica, il San Mungo, il Ministero, la Gringott, uno speziale, un fabbricante di bacchette, I Tre Manici di Scopa e il personale di Hogwarts.

Le nuove pagine in stile Spell-Box richiedono [sb-ui](/modules/sb-ui). Il modulo si avvia dopo di lui.

## Il tuo posto

`/job` apre Il tuo posto. Puoi entrare o uscire dal servizio e vedere lo stipendio, il conto alla rovescia alla prossima paga e i gradi del tuo lavoro. In servizio, il HUD mostra il tuo stato e quanto manca alla paga.

`/duty` funziona ancora dalla chat. Senza posto (lavoro predefinito) ricevi un avviso e non entri in servizio.

## La bacheca dei lavori

I lavori con `"open": true` in `jobs.json` appaiono sulla bacheca del Ministero (`/jobs`) su pergamene con grado e paga iniziali. Ogni avviso indica se hai i requisiti e cosa ti manca (un G.U.F.O., un M.A.G.O., un livello). Chi li soddisfa può iniziare dal grado più basso tramite l’avviso o `/applyjob`.

Di base sono la Pattuglia, il Ministero, lo speziale, il fabbricante di bacchette e I Tre Manici di Scopa. L’Ufficio Auror, il San Mungo e la Gringott assumono tramite i loro capi.

## Gestire un luogo di lavoro

Comandano i gradi con `isBoss` e sempre il grado massimo (Capo dell’Ufficio Auror, Oste dei Tre Manici di Scopa e così via). Anche se il `jobs.json` del server non ne indica nessuno, il grado massimo può assumere, licenziare e promuovere. All’avvio la console segnala una volta ogni lavoro senza indicazione per permetterti di aggiungerla.

Con `/boss` i capi aprono la pagina del personale. Vedi tutta la squadra, anche gli assenti, chi è in servizio e l’ultima presenza degli altri. Puoi promuovere, retrocedere o licenziare i subordinati (doppia conferma per il licenziamento) e assumere chi è in città.

All’altro giocatore appare un’offerta da accettare o rifiutare. Prima dell’invio il sistema verifica i requisiti e dice al capo esattamente cosa manca. Nemmeno il Capo dell’Ufficio Auror può assumere senza i M.A.G.O. Ogni persona può avere una sola offerta in sospeso.

### Personale assente

I capi gestiscono anche gli assenti dalla pagina del personale o con `/promote` e `/fire` e il loro ID cittadino. La modifica resta nel **registro del personale** e si applica al prossimo accesso. Un gufo indica chi l’ha effettuata. Le promozioni non interrompono il servizio.

Il registro è la tabella `sb_jobs_roster`, creata al primo avvio senza configurazione.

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
| `/job` | Apre la pagina di posto, paga e servizio. |
| `/duty` | I diplomati con un posto entrano o escono dal servizio. |
| `/jobs` | Apre la bacheca del Ministero. |
| `/applyjob <job>` | Diplomati: candidati a un lavoro della bacheca. |
| `/quitjob` | Rassegna le dimissioni. |
| `/boss` | Apre la pagina del personale per i capi. |
| `/hire <id>` | I capi offrono un posto a qualcuno in città. |
| `/promote <id or citizen id> <grade>`, `/fire <id or citizen id>` | I capi possono usare l’ID cittadino per gli assenti. |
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

// New in 0.2.35 (not on the SDK's type yet, see the API page)
jobs?.isBoss(player);                       // runs their workplace?
await jobs?.manage(boss, 'AB12CD34', { grade: 2 });   // in town or not
await jobs?.open(player, 'board');          // 'job', 'board' or 'staff'
jobs?.nextPayday();                         // ms until the next wages
```

Cambiare lavoro lancia `player:jobChanged` del nucleo, ed entrare o uscire di servizio lancia `player:dutyChanged`. Altro nella [pagina dell’API dei lavori](/api/jobs).

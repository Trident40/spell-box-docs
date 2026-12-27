---
source: e0fb8cf167
---

# sb-jobs

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Klient</span></div>

Gå på vakt og få betalt. Med noen minutters mellomrom får alle med en betalt jobb lønnen sin inn i hvelvet i Flirgots. Jobber med `dutyRequired` betaler bare mens du er på vakt.

Selve jobbene ligger i `jobs.json` i `sb-core`, så hver ressurs ser den samme listen. [Jobber og gjenger](/core/jobs-and-gangs) forklarer hvordan de defineres. Denne modulen er alt du *gjør* med en.

Standardutvalget er skikkelig trollmannsaktig: Aurorkontoret, Magisk lovhåndhevelse, St. Mungos, Departementet, Flirgots, et apotek, en tryllestavmaker, De tre sopelimer og staben på Galtvort.

Modulen har fått egne sider i Spell-Box-stil og trenger [sb-ui](/modules/sb-ui) i gang. Den starter etter sb-ui.

## Din stilling

`/job` åpner Din stilling. Her kan du gå på eller av vakt og se lønna, nedtellingen til neste utbetaling og gradene på arbeidsplassen. Når du er på vakt, viser sporingen på HUD-en vaktstatusen og tiden til neste lønn.

`/duty` virker fortsatt i chatten. Uten stilling (standardjobben) får du beskjed om det og kan ikke gå på vakt.

## Jobbtavlen

Jobber merket `"open": true` i `jobs.json` henger som pergamentoppslag på departementets jobbtavle (`/jobs`) med startgrad og lønn. Hvert oppslag viser om du oppfyller kravene og hva du eventuelt mangler (en O.W.L., en N.E.W.T. eller et nivå). Oppfyller du kravene, kan du begynne på laveste grad via oppslaget eller `/applyjob`.

Rett ut av boksen er det Patruljen, Departementet, apoteket, tryllestavmakeren og De tre sopelimer. Aurorkontoret, St. Mungos og Flirgots ansetter gjennom sjefene sine.

## Styre en arbeidsplass

Gradene merket `isBoss` og alltid den øverste graden (Leder for Aurorkontoret, Vertshusholderen på De tre sopelimer osv.) har ansvaret. Selv om serverens egen `jobs.json` mangler merking, kan øverste grad ansette, si opp og forfremme. Konsollen nevner hver slik jobb én gang ved oppstart så du kan legge til merket.

Som sjef åpner du personalsiden med `/boss`. Du ser hele laget, også de som er borte, hvem som er på vakt og når de andre sist ble sett. Du kan forfremme, degradere eller si opp underordnede (to bekreftelser ved oppsigelse) og ansette noen i byen.

Den andre spilleren får opp et jobbtilbud som kan godtas eller avslås. Før tilbudet sendes, sjekkes kravene og sjefen får vite nøyaktig hva som mangler. Selv lederen for Aurorkontoret kan ikke ansette noen uten N.E.W.T.-ene. Hver person kan bare ha ett åpent tilbud om gangen.

### Ansatte som er borte

Sjefer kan også administrere fraværende ansatte fra personalsiden eller med `/promote` og `/fire` og innbygger-ID-en deres. Endringen venter i **personalboka** og trer i kraft neste gang de spiller. En ugle forteller hvem som gjorde det. Forfremmelser avbryter ikke vakta.

Personalboka er tabellen `sb_jobs_roster`, som opprettes ved første oppstart. Du trenger ikke sette opp noe.

## Lønn

- Betales hvert `paycheckMinutes` (15 som standard).
- Beløpet er `pay` for karakterens grad i `jobs.json`.
- Den går inn i hvelvet i Flirgots, med en linje på kontoutskriften.
- Jobber med `dutyRequired` betaler bare mens de er på vakt. `/duty` slår det av og på.

Elever får ikke lønn. De får [lommepenger](/modules/sb-school#config) fra skolen i stedet.

## Config

`config/jobs.json` (den i `sb-jobs`, ikke jobblisten i `sb-core`) har én innstilling:

| Innstilling | Standard | Hva den gjør |
| --- | --- | --- |
| `paycheckMinutes` | `15` | Hvor ofte lønn betales. |

## Kommandoer

| Kommando | Hvem |
| --- | --- |
| `/job` | Åpner siden for stilling, lønn og vakt. |
| `/duty` | Ferdigutdannede med stilling går på eller av vakt. |
| `/jobs` | Åpner departementets jobbtavle. |
| `/applyjob <job>` | Uteksaminerte: meld deg på en jobb fra tavlen. |
| `/quitjob` | Lever oppsigelse. |
| `/boss` | Åpner personalsiden for sjefer. |
| `/hire <id>` | Sjefer tilbyr noen i byen en jobb. |
| `/promote <id or citizen id> <grade>`, `/fire <id or citizen id>` | Sjefer når fraværende ansatte med innbygger-ID. |
| `/setjob <id> <job> <grade>` | `admin.jobs` |
| `/setgang <id> <gang> <grade>` | `admin.jobs` |

## For utviklere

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

Å endre en jobb utløser kjernens `player:jobChanged`, og å gå på eller av vakt utløser `player:dutyChanged`. Mer på [siden om jobb-API-et](/api/jobs).

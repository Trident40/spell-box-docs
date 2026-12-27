---
source: e0fb8cf167
---

# sb-jobs

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

In dienst gaan en betaald worden. Om de paar minuten krijgt iedereen met een betaalde baan zijn loon in zijn kluis bij Goudgrijp. Banen met `dutyRequired` betalen alleen als je in dienst bent.

De banen zelf staan in `jobs.json` van `sb-core`, zodat elke resource dezelfde lijst ziet. [Banen & bendes](/core/jobs-and-gangs) legt uit hoe ze gedefinieerd worden. Deze module is alles wat je ermee *doet*.

De standaardset is echt tovenaarswerk: het Schouwersbureau, de Magische Wetshandhaving, Sint-Holisto, het Ministerie, Goudgrijp, een apotheker, een toverstokmaker, De Drie Bezemstelen en het personeel van Zweinstein.

De eigen pagina’s in Spell-Box-stijl hebben [sb-ui](/modules/sb-ui) nodig. Deze module start erna.

## Je baan

Met `/job` open je Je baan. Ga in of uit dienst, bekijk je loon, de tijd tot je volgende betaling en alle rangen op je werk. Tijdens je dienst toont de HUD-tracker je status en de tijd tot je loon.

`/duty` werkt ook via de chat. Zonder baan (standaard) krijg je een melding en kun je geen dienst beginnen.

## Het vacaturebord

Banen met `"open": true` in `jobs.json` hangen als perkament aan het prikbord van het Ministerie (`/jobs`), met beginrang en loon. Je ziet of je voldoet en wat er eventueel ontbreekt (een SLIJMBAL, een PUIST, een niveau). Wie voldoet, begint op de laagste rang via het briefje of `/applyjob`.

Standaard zijn dat de Patrouille, het Ministerie, de apotheker, de toverstokmaker en De Drie Bezemstelen. Het Schouwersbureau, Sint-Holisto en Goudgrijp nemen mensen aan via hun bazen.

## Een werkplek runnen

Elke rang met `isBoss` heeft de leiding, net als de hoogste rang (Hoofd van het Schouwersbureau, waard van De Drie Bezemstelen enz.). Zelfs zonder markering in de eigen `jobs.json` kan de hoogste rang aannemen, ontslaan en bevorderen. De console meldt elke vergeten markering eenmaal bij het opstarten zodat je die kunt toevoegen.

Als baas open je met `/boss` de personeelspagina. Je ziet het hele team, ook wie weg is, wie dienst heeft en wanneer de rest er voor het laatst was. Je kunt ondergeschikten bevorderen, terugzetten of ontslaan (twee keer bevestigen) en iemand in de stad aannemen.

De andere speler krijgt een aanbod om te aanvaarden of af te slaan. Voor verzending worden de eisen gecontroleerd en hoort de baas precies wat ontbreekt. Zelfs het Hoofd van het Schouwersbureau kan niemand zonder PUISTen aannemen. Per persoon kan één aanbod openstaan.

### Afwezig personeel

Ook afwezige medewerkers beheer je via de personeelspagina of met `/promote` en `/fire` en hun burger-ID. De wijziging wacht in het **personeelsboek** en gaat bij de volgende speelsessie in. Een uil vertelt van wie ze komt. Bij promotie blijft je dienst doorlopen.

De tabel `sb_jobs_roster` voor het personeelsboek ontstaat bij de eerste start. Je hoeft niets in te stellen.

## Loon

- Wordt elke `paycheckMinutes` uitbetaald (standaard 15).
- Het bedrag is de `pay` van de rang van het personage in `jobs.json`.
- Het gaat naar de kluis bij Goudgrijp, met een regel op zijn afschrift.
- Banen met `dutyRequired` betalen alleen in dienst. `/duty` zet het aan of uit.

Leerlingen krijgen geen loon. Ze krijgen in plaats daarvan [zakgeld](/modules/sb-school#config) van de school.

## Config

`config/jobs.json` (die in `sb-jobs`, niet de banenlijst in `sb-core`) heeft één instelling:

| Instelling | Standaard | Wat het doet |
| --- | --- | --- |
| `paycheckMinutes` | `15` | Hoe vaak het loon wordt uitbetaald. |

## Commando's

| Commando | Wie |
| --- | --- |
| `/job` | Opent je baan, loon en dienst. |
| `/duty` | Afgestudeerden met een baan gaan in of uit dienst. |
| `/jobs` | Opent het prikbord van het Ministerie. |
| `/applyjob <job>` | Afgestudeerden: schrijf je in voor een baan op het bord. |
| `/quitjob` | Ontslag nemen. |
| `/boss` | Opent de personeelspagina voor bazen. |
| `/hire <id>` | Bazen bieden iemand in de stad werk aan. |
| `/promote <id or citizen id> <grade>`, `/fire <id or citizen id>` | Bazen bereiken afwezigen via hun burger-ID. |
| `/setjob <id> <job> <grade>` | `admin.jobs` |
| `/setgang <id> <gang> <grade>` | `admin.jobs` |

## Voor ontwikkelaars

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

Een baan veranderen vuurt `player:jobChanged` uit de kern af, en in of uit dienst gaan vuurt `player:dutyChanged` af. Meer op de [API-pagina over banen](/api/jobs).

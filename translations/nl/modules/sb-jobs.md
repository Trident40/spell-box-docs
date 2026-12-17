---
source: a7c2cd8c71
---

# sb-jobs

<div class="api-meta"><span class="tag server">Server</span></div>

In dienst gaan en betaald worden. Om de paar minuten krijgt iedereen met een betaalde baan zijn loon in zijn kluis bij Goudgrijp. Banen met `dutyRequired` betalen alleen als je in dienst bent.

De banen zelf staan in `jobs.json` van `sb-core`, zodat elke resource dezelfde lijst ziet. [Banen & bendes](/core/jobs-and-gangs) legt uit hoe ze gedefinieerd worden. Deze module is alles wat je ermee *doet*.

De standaardset is echt tovenaarswerk: het Schouwersbureau, de Magische Wetshandhaving, Sint-Holisto, het Ministerie, Goudgrijp, een apotheker, een toverstokmaker, De Drie Bezemstelen en het personeel van Zweinstein.

## Het vacaturebord

Banen met `"open": true` in `jobs.json` komen op het vacaturebord van het Ministerie (`/jobs`). Iedereen die aan de eisen voldoet, kan zich met `/applyjob` inschrijven op de laagste rang.

Standaard zijn dat de Patrouille, het Ministerie, de apotheker, de toverstokmaker en De Drie Bezemstelen. Het Schouwersbureau, Sint-Holisto en Goudgrijp nemen mensen aan via hun bazen.

## Een werkplek runnen

Elke baan heeft een hoogste rang die als `isBoss` gemarkeerd is: Hoofd van het Schouwersbureau, de waard van De Drie Bezemstelen, enzovoort. Vergeet de eigen `jobs.json` van een server er een te markeren, dan wordt de hoogste rang toch de baas, zodat elke werkplek altijd iemand heeft die kan aannemen, ontslaan en promoveren.

Bazen krijgen `/boss`, een menu met hun personeel dat in de stad is. Van daaruit kunnen ze iemand promoveren of degraderen naar elke rang onder hun eigen, iemand ontslaan of iemand nieuw aannemen.

Een baanaanbod verschijnt bij de andere speler, die het kan accepteren of afslaan, dus niemand wordt bij verrassing aangenomen. En de eisen van de baan gelden nog steeds: zelfs het Hoofd van het Schouwersbureau kan niemand aannemen die de PUISTen niet heeft.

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
| `/job` | Je baan en loon. |
| `/duty` | Afgestudeerden: in of uit dienst. |
| `/jobs` | Het vacaturebord van het Ministerie. |
| `/applyjob <job>` | Afgestudeerden: schrijf je in voor een baan op het bord. |
| `/quitjob` | Ontslag nemen. |
| `/boss` | Bazen: beheer je personeel. |
| `/hire <id>`, `/promote <id> <grade>`, `/fire <id>` | Bazen. |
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
```

Een baan veranderen vuurt `player:jobChanged` uit de kern af, en in of uit dienst gaan vuurt `player:dutyChanged` af. Meer op de [API-pagina over banen](/api/jobs).

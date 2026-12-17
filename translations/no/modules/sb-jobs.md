---
source: a7c2cd8c71
---

# sb-jobs

<div class="api-meta"><span class="tag server">Server</span></div>

Gå på vakt og få betalt. Med noen minutters mellomrom får alle med en betalt jobb lønnen sin inn i hvelvet i Flirgots. Jobber med `dutyRequired` betaler bare mens du er på vakt.

Selve jobbene ligger i `jobs.json` i `sb-core`, så hver ressurs ser den samme listen. [Jobber og gjenger](/core/jobs-and-gangs) forklarer hvordan de defineres. Denne modulen er alt du *gjør* med en.

Standardutvalget er skikkelig trollmannsaktig: Aurorkontoret, Magisk lovhåndhevelse, St. Mungos, Departementet, Flirgots, et apotek, en tryllestavmaker, De tre sopelimer og staben på Galtvort.

## Jobbtavlen

Jobber merket `"open": true` i `jobs.json` havner på Departementets jobbtavle (`/jobs`). Alle som oppfyller kravene kan melde seg på i den laveste graden med `/applyjob`.

Rett ut av boksen er det Patruljen, Departementet, apoteket, tryllestavmakeren og De tre sopelimer. Aurorkontoret, St. Mungos og Flirgots ansetter gjennom sjefene sine.

## Styre en arbeidsplass

Hver jobb har en øverste grad merket `isBoss`: Leder for Aurorkontoret, Vertshusholderen på De tre sopelimer, og så videre. Glemmer en servers egen `jobs.json` å merke en, blir den øverste graden sjef uansett, så hver arbeidsplass har alltid noen som kan ansette, sparke og forfremme.

Sjefer får `/boss`, en meny med de ansatte sine som er i byen. Derfra kan de forfremme eller degradere noen til en hvilken som helst grad under sin egen, si dem opp, eller ansette noen nye.

Et jobbtilbud dukker opp for den andre spilleren, som kan godta eller takke nei, så ingen blir ansatt som en overraskelse. Og kravene til jobben gjelder fortsatt: selv Lederen for Aurorkontoret kan ikke ansette noen uten N.E.W.T.-ene.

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
| `/job` | Jobben og lønnen din. |
| `/duty` | Uteksaminerte: på eller av vakt. |
| `/jobs` | Departementets jobbtavle. |
| `/applyjob <job>` | Uteksaminerte: meld deg på en jobb fra tavlen. |
| `/quitjob` | Lever oppsigelse. |
| `/boss` | Sjefer: styr de ansatte dine. |
| `/hire <id>`, `/promote <id> <grade>`, `/fire <id>` | Sjefer. |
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
```

Å endre en jobb utløser kjernens `player:jobChanged`, og å gå på eller av vakt utløser `player:dutyChanged`. Mer på [siden om jobb-API-et](/api/jobs).

---
source: a7c2cd8c71
---

# sb-jobs

<div class="api-meta"><span class="tag server">Server</span></div>

In den Dienst gehen und bezahlt werden. Alle paar Minuten bekommt jeder mit einem bezahlten Job seinen Lohn in sein Gringotts-Verlies. Jobs mit `dutyRequired` zahlen nur, solange du im Dienst bist.

Die Jobs selbst stehen in der `jobs.json` von `sb-core`, damit jede Ressource dieselbe Liste sieht. [Jobs & Gangs](/core/jobs-and-gangs) erklärt, wie sie definiert werden. Dieses Modul ist alles, was du mit einem *machst*.

Die Standardauswahl ist richtig zauberisch: die Aurorenzentrale, die Magische Strafverfolgung, St. Mungo, das Ministerium, Gringotts, eine Apotheke, ein Zauberstabmacher, die Drei Besen und das Hogwarts-Kollegium.

## Die Jobbörse

Jobs, die in `jobs.json` mit `"open": true` markiert sind, kommen auf die Jobbörse des Ministeriums (`/jobs`). Wer die Voraussetzungen erfüllt, kann sich mit `/applyjob` auf dem niedrigsten Rang eintragen.

Ab Werk sind das die Polizeibrigade, das Ministerium, die Apotheke, der Zauberstabmacher und die Drei Besen. Die Aurorenzentrale, St. Mungo und Gringotts stellen über ihre Chefs ein.

## Einen Arbeitsplatz führen

Jeder Job hat einen höchsten Rang, der mit `isBoss` markiert ist: die Leitung der Aurorenzentrale, der Wirt der Drei Besen und so weiter. Vergisst die eigene `jobs.json` eines Servers, einen zu markieren, wird der höchste Rang trotzdem Chef, damit es an jedem Arbeitsplatz immer jemanden gibt, der einstellen, feuern und befördern kann.

Chefs bekommen `/boss`, ein Menü mit ihren Leuten, die gerade in der Stadt sind. Von dort können sie jemanden auf jeden Rang unter ihrem eigenen befördern oder zurückstufen, entlassen oder jemand Neues einstellen.

Ein Jobangebot ploppt beim anderen Spieler auf, und er kann annehmen oder ablehnen, niemand wird also aus heiterem Himmel eingestellt. Und die Voraussetzungen des Jobs gelten trotzdem: Selbst die Leitung der Aurorenzentrale kann niemanden ohne die UTZ einstellen.

## Lohn

- Wird alle `paycheckMinutes` gezahlt (standardmäßig 15).
- Der Betrag ist der `pay` des Rangs, den der Charakter in `jobs.json` hat.
- Er geht ins Gringotts-Verlies, mit einer Zeile auf dem Kontoauszug.
- Jobs mit `dutyRequired` zahlen nur im Dienst. `/duty` schaltet um.

Schüler bekommen keinen Lohn. Sie bekommen stattdessen [Taschengeld](/modules/sb-school#config) von der Schule.

## Config

`config/jobs.json` (die in `sb-jobs`, nicht die Jobliste in `sb-core`) hat eine Einstellung:

| Einstellung | Standard | Was sie macht |
| --- | --- | --- |
| `paycheckMinutes` | `15` | Wie oft Lohn gezahlt wird. |

## Befehle

| Befehl | Wer |
| --- | --- |
| `/job` | Dein Job und Lohn. |
| `/duty` | Absolventen: in den Dienst oder raus. |
| `/jobs` | Die Jobbörse des Ministeriums. |
| `/applyjob <job>` | Absolventen: für einen Job auf der Jobbörse eintragen. |
| `/quitjob` | Kündigen. |
| `/boss` | Chefs: deine Leute verwalten. |
| `/hire <id>`, `/promote <id> <grade>`, `/fire <id>` | Chefs. |
| `/setjob <id> <job> <grade>` | `admin.jobs` |
| `/setgang <id> <gang> <grade>` | `admin.jobs` |

## Für Entwickler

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

Einen Job zu ändern feuert `player:jobChanged` aus dem Kern, und in den Dienst gehen oder ihn verlassen feuert `player:dutyChanged`. Mehr auf der [Seite zur Jobs-API](/api/jobs).

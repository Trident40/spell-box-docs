---
source: e0fb8cf167
---

# sb-jobs

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

In den Dienst gehen und bezahlt werden. Alle paar Minuten bekommt jeder mit einem bezahlten Job seinen Lohn in sein Gringotts-Verlies. Jobs mit `dutyRequired` zahlen nur, solange du im Dienst bist.

Die Jobs selbst stehen in der `jobs.json` von `sb-core`, damit jede Ressource dieselbe Liste sieht. [Jobs & Gangs](/core/jobs-and-gangs) erklärt, wie sie definiert werden. Dieses Modul ist alles, was du mit einem *machst*.

Die Standardauswahl ist richtig zauberisch: die Aurorenzentrale, die Magische Strafverfolgung, St. Mungo, das Ministerium, Gringotts, eine Apotheke, ein Zauberstabmacher, die Drei Besen und das Hogwarts-Kollegium.

Das Modul hat jetzt eigene Seiten im Spell-Box-Stil. Dafür braucht es [sb-ui](/modules/sb-ui) und startet danach.

## Deine Stelle

Mit `/job` öffnest du „Deine Stelle“. Hier trittst du den Dienst an oder beendest ihn und siehst deinen Lohn, die Zeit bis zur nächsten Zahlung und alle Ränge im Betrieb. Im Dienst zeigt der HUD-Tracker auch deinen Dienststatus und den Countdown zum nächsten Lohn.

`/duty` funktioniert weiter im Chat. Ohne Stelle (Standardjob) bekommst du einen Hinweis und kannst keinen Dienst antreten.

## Die Jobbörse

Stellen mit `"open": true` in `jobs.json` erscheinen an der Jobbörse des Ministeriums (`/jobs`) als Pergamentaushänge mit Einstiegsrang und Lohn. Du siehst, ob du die Voraussetzungen erfüllst und was dir gegebenenfalls fehlt (ein ZAG, ein UTZ, eine Stufe). Wer alles mitbringt, steigt über den Aushang oder mit `/applyjob` im niedrigsten Rang ein.

Ab Werk sind das die Polizeibrigade, das Ministerium, die Apotheke, der Zauberstabmacher und die Drei Besen. Die Aurorenzentrale, St. Mungo und Gringotts stellen über ihre Chefs ein.

## Einen Arbeitsplatz führen

Jeder Betrieb hat eine Leitung. Dazu gehören die Ränge mit `isBoss` und immer der höchste Rang (Leitung der Aurorenzentrale, Wirt der Drei Besen usw.). Auch wenn die eigene `jobs.json` des Servers keinen Rang kennzeichnet, kann der höchste Rang einstellen, entlassen und befördern. Beim Start nennt die Konsole jeden solchen Job einmal, damit du die Markierung ergänzen kannst.

Mit `/boss` öffnest du als Chef die Personalseite. Dort siehst du das ganze Team, auch Abwesende, wer Dienst hat und wann die anderen zuletzt da waren. Du kannst Untergebene befördern, zurückstufen oder entlassen (mit doppelter Bestätigung) und Leute in der Stadt einstellen.

Die andere Person kann das eingeblendete Angebot annehmen oder ablehnen. Vor dem Versand prüft das System die Voraussetzungen und meldet der Leitung genau, was fehlt. Selbst die Leitung der Aurorenzentrale kann niemanden ohne die UTZ einstellen. Pro Person kann nur ein Angebot offen sein.

### Abwesendes Personal

Auch Abwesende verwaltest du über die Personalseite oder mit `/promote` und `/fire` samt Bürger-ID. Die Änderung wartet im **Personalbuch** und gilt beim nächsten Spiel. Eine Eule verrät, von wem sie stammt. Beförderungen unterbrechen den Dienst nicht.

Die Tabelle `sb_jobs_roster` dient als Personalbuch. Sie entsteht beim ersten Start ganz ohne Einrichtung.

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
| `/job` | Öffnet die Seite für Stelle, Lohn und Dienst. |
| `/duty` | Absolventen mit Stelle treten den Dienst an oder beenden ihn. |
| `/jobs` | Öffnet die Jobbörse des Ministeriums. |
| `/applyjob <job>` | Absolventen: für einen Job auf der Jobbörse eintragen. |
| `/quitjob` | Kündigen. |
| `/boss` | Öffnet die Personalseite für Chefs. |
| `/hire <id>` | Chefs bieten jemandem in der Stadt eine Stelle an. |
| `/promote <id or citizen id> <grade>`, `/fire <id or citizen id>` | Chefs erreichen mit der Bürger-ID auch Abwesende. |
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

// New in 0.2.35 (not on the SDK's type yet, see the API page)
jobs?.isBoss(player);                       // runs their workplace?
await jobs?.manage(boss, 'AB12CD34', { grade: 2 });   // in town or not
await jobs?.open(player, 'board');          // 'job', 'board' or 'staff'
jobs?.nextPayday();                         // ms until the next wages
```

Einen Job zu ändern feuert `player:jobChanged` aus dem Kern, und in den Dienst gehen oder ihn verlassen feuert `player:dutyChanged`. Mehr auf der [Seite zur Jobs-API](/api/jobs).

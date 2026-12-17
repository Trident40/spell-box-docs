---
source: a7c2cd8c71
---

# sb-jobs

<div class="api-meta"><span class="tag server">Serwer</span></div>

Wchodzenie na służbę i dostawanie pensji. Co kilka minut każdy z płatną pracą dostaje pensję do swojej skrytki u Gringotta. Prace z `dutyRequired` płacą tylko wtedy, gdy jesteś na służbie.

Same prace mieszkają w `jobs.json` w `sb-core`, więc każdy zasób widzi tę samą listę. [Prace i gangi](/core/jobs-and-gangs) wyjaśniają, jak się je definiuje. Ten moduł to wszystko, co z pracą *robisz*.

Domyślny zestaw jest porządnie czarodziejski: Biuro Aurorów, Magiczny Patrol Porządku Publicznego, Szpital św. Munga, Ministerstwo, Gringott, apteka, wytwórca różdżek, Pod Trzema Miotłami i personel Hogwartu.

## Tablica ogłoszeń

Prace oznaczone w `jobs.json` jako `"open": true` trafiają na tablicę ogłoszeń Ministerstwa (`/jobs`). Każdy, kto spełnia wymagania, może się zapisać na najniższy stopień przez `/applyjob`.

Od razu po instalacji to Patrol, Ministerstwo, apteka, wytwórca różdżek i Pod Trzema Miotłami. Biuro Aurorów, Szpital św. Munga i Gringott zatrudniają przez swoich szefów.

## Prowadzenie miejsca pracy

Każda praca ma najwyższy stopień oznaczony `isBoss`: Szef Biura Aurorów, Właściciel gospody Pod Trzema Miotłami i tak dalej. Jeśli własny `jobs.json` serwera zapomni któryś oznaczyć, najwyższy stopień i tak zostaje szefem, więc w każdym miejscu pracy zawsze jest ktoś, kto może zatrudniać, zwalniać i awansować.

Szefowie dostają `/boss`, menu z tymi pracownikami, którzy są w mieście. Stamtąd mogą awansować albo zdegradować kogoś na dowolny stopień poniżej własnego, zwolnić go albo zatrudnić kogoś nowego.

Oferta pracy wyskakuje drugiemu graczowi do przyjęcia albo odrzucenia, więc nikt nie zostaje zatrudniony z zaskoczenia. A wymagania pracy dalej obowiązują: nawet Szef Biura Aurorów nie zatrudni nikogo bez OWUTEM-ów.

## Pensje

- Wypłacane co `paycheckMinutes` (domyślnie 15).
- Kwota to `pay` ze stopnia postaci w `jobs.json`.
- Trafia do skrytki u Gringotta, z linijką na wyciągu.
- Prace z `dutyRequired` płacą tylko na służbie. `/duty` to przełącza.

Uczniowie nie dostają pensji. Zamiast tego dostają od szkoły [kieszonkowe](/modules/sb-school#config).

## Config

`config/jobs.json` (ten w `sb-jobs`, a nie lista prac w `sb-core`) ma jedno ustawienie:

| Ustawienie | Domyślnie | Co robi |
| --- | --- | --- |
| `paycheckMinutes` | `15` | Jak często wypłacane są pensje. |

## Komendy

| Komenda | Kto |
| --- | --- |
| `/job` | Twoja praca i pensja. |
| `/duty` | Absolwenci: wejście na służbę lub zejście z niej. |
| `/jobs` | Tablica ogłoszeń Ministerstwa. |
| `/applyjob <job>` | Absolwenci: zapisanie się do pracy z tablicy. |
| `/quitjob` | Złożenie wypowiedzenia. |
| `/boss` | Szefowie: zarządzanie pracownikami. |
| `/hire <id>`, `/promote <id> <grade>`, `/fire <id>` | Szefowie. |
| `/setjob <id> <job> <grade>` | `admin.jobs` |
| `/setgang <id> <gang> <grade>` | `admin.jobs` |

## Dla twórców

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

Zmiana pracy odpala `player:jobChanged` z rdzenia, a wejście na służbę lub zejście z niej odpala `player:dutyChanged`. Więcej na [stronie API prac](/api/jobs).

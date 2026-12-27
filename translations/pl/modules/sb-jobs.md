---
source: e0fb8cf167
---

# sb-jobs

<div class="api-meta"><span class="tag server">Serwer</span><span class="tag client">Klient</span></div>

Wchodzenie na służbę i dostawanie pensji. Co kilka minut każdy z płatną pracą dostaje pensję do swojej skrytki u Gringotta. Prace z `dutyRequired` płacą tylko wtedy, gdy jesteś na służbie.

Same prace mieszkają w `jobs.json` w `sb-core`, więc każdy zasób widzi tę samą listę. [Prace i gangi](/core/jobs-and-gangs) wyjaśniają, jak się je definiuje. Ten moduł to wszystko, co z pracą *robisz*.

Domyślny zestaw jest porządnie czarodziejski: Biuro Aurorów, Magiczny Patrol Porządku Publicznego, Szpital św. Munga, Ministerstwo, Gringott, apteka, wytwórca różdżek, Pod Trzema Miotłami i personel Hogwartu.

Własne strony w stylu Spell-Box wymagają działającego [sb-ui](/modules/sb-ui). Moduł uruchamia się po nim.

## Twoja posada

`/job` otwiera stronę Twoja posada. Możesz zacząć lub zakończyć służbę, sprawdzić pensję, czas do wypłaty i stopnie w pracy. Na służbie panel HUD pokazuje twój status i czas do kolejnej wypłaty.

`/duty` nadal działa na czacie. Bez posady (stan domyślny) dostaniesz powiadomienie i nie rozpoczniesz służby.

## Tablica ogłoszeń

Posady z `"open": true` w `jobs.json` trafiają na tablicę Ministerstwa (`/jobs`) jako pergaminy z początkowym stopniem i płacą. Ogłoszenie mówi, czy spełniasz wymagania i czego ci brakuje (SUM-a, OWUTEM-u, poziomu). Jeśli je spełniasz, zaczniesz od najniższego stopnia przez ogłoszenie lub `/applyjob`.

Od razu po instalacji to Patrol, Ministerstwo, apteka, wytwórca różdżek i Pod Trzema Miotłami. Biuro Aurorów, Szpital św. Munga i Gringott zatrudniają przez swoich szefów.

## Prowadzenie miejsca pracy

Kierują osoby ze stopniem oznaczonym `isBoss` i zawsze z najwyższym stopniem (Szef Biura Aurorów, Właściciel gospody Pod Trzema Miotłami itd.). Nawet jeśli w `jobs.json` serwera brak oznaczeń, najwyższy stopień pozwala zatrudniać, zwalniać i awansować. Przy starcie konsola raz wymienia każdą taką pracę, żeby można było uzupełnić oznaczenie.

Jako szef otworzysz stronę personelu przez `/boss`. Widzisz cały zespół, także nieobecnych, kto pełni służbę i kiedy ostatnio widziano pozostałych. Możesz awansować, zdegradować lub zwolnić podwładnego (zwolnienie potwierdzasz dwa razy) i zatrudnić kogoś w mieście.

Drugi gracz widzi ofertę do przyjęcia lub odrzucenia. Przed wysłaniem system sprawdza wymagania i mówi szefowi dokładnie, czego brakuje. Nawet Szef Biura Aurorów nie zatrudni nikogo bez OWUTEM-ów. Na osobę może czekać tylko jedna oferta.

### Nieobecni pracownicy

Szefowie zarządzają też nieobecnymi przez stronę personelu lub `/promote` i `/fire` z identyfikatorem obywatela. Zmiana czeka w **księdze personelu** i obowiązuje od następnej gry. Sowa informuje, kto jej dokonał. Awans nie przerywa służby.

Księga to tabela `sb_jobs_roster`, tworzona przy pierwszym starcie bez konfiguracji.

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
| `/job` | Otwiera stronę posady, pensji i służby. |
| `/duty` | Absolwenci z posadą zaczynają lub kończą służbę. |
| `/jobs` | Otwiera tablicę ofert Ministerstwa. |
| `/applyjob <job>` | Absolwenci: zapisanie się do pracy z tablicy. |
| `/quitjob` | Złożenie wypowiedzenia. |
| `/boss` | Otwiera stronę personelu dla szefów. |
| `/hire <id>` | Szef proponuje pracę komuś w mieście. |
| `/promote <id or citizen id> <grade>`, `/fire <id or citizen id>` | Szef może wskazać nieobecnego identyfikatorem obywatela. |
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

// New in 0.2.35 (not on the SDK's type yet, see the API page)
jobs?.isBoss(player);                       // runs their workplace?
await jobs?.manage(boss, 'AB12CD34', { grade: 2 });   // in town or not
await jobs?.open(player, 'board');          // 'job', 'board' or 'staff'
jobs?.nextPayday();                         // ms until the next wages
```

Zmiana pracy odpala `player:jobChanged` z rdzenia, a wejście na służbę lub zejście z niej odpala `player:dutyChanged`. Więcej na [stronie API prac](/api/jobs).

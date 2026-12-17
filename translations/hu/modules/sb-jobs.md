---
source: a7c2cd8c71
---

# sb-jobs

<div class="api-meta"><span class="tag server">Szerver</span></div>

Szolgálatba lépés és fizetés. Pár percenként mindenki, akinek fizetős munkája van, megkapja a bérét a Gringotts-széfjébe. A `dutyRequired` jelzésű munkák csak szolgálat közben fizetnek.

Maguk a munkák a `sb-core` `jobs.json` fájljában élnek, így minden erőforrás ugyanazt a listát látja. A [Munkák és bandák](/core/jobs-and-gangs) oldal elmagyarázza, hogyan vannak definiálva. Ez a modul minden, amit egy munkával *csinálsz*.

Az alapkészlet igazán varázslós: az Auror Parancsnokság, a Varázsbűn-üldözési Járőrszolgálat, a Szent Mungo, a Minisztérium, a Gringotts, egy patika, egy pálcakészítő, A Három Seprű és a roxforti személyzet.

## Az állásbörze

A `jobs.json`-ban `"open": true` jelzésű munkák felkerülnek a Minisztérium állásbörzéjére (`/jobs`). Bárki, aki megfelel a követelményeknek, a legalacsonyabb fokozatra jelentkezhet az `/applyjob` paranccsal.

Alapból ez a Járőrszolgálat, a Minisztérium, a patika, a pálcakészítő és A Három Seprű. Az Auror Parancsnokság, a Szent Mungo és a Gringotts a főnökeiken keresztül vesz fel embereket.

## Egy munkahely vezetése

Minden munkának van egy `isBoss` jelzésű legfelső fokozata: Az Auror Parancsnokság vezetője, A Három Seprű fogadósa, és így tovább. Ha egy szerver saját `jobs.json` fájljából kimarad ez a jelzés, a legfelső fokozat akkor is főnök lesz, így minden munkahelyen mindig van valaki, aki felvehet, kirúghat és előléptethet.

A főnökök megkapják a `/boss` parancsot, egy menüt a városban lévő munkatársaikkal. Innen bárkit előléptethetnek vagy lefokozhatnak bármelyik, a sajátjuknál alacsonyabb fokozatra, elbocsáthatják, vagy felvehetnek valaki újat.

Az állásajánlat felugrik a másik játékosnál, aki elfogadhatja vagy visszautasíthatja, így senkit sem vesznek fel meglepetésszerűen. A munka követelményei pedig továbbra is érvényesek: még az Auror Parancsnokság vezetője sem vehet fel senkit a szükséges RAVASZ-ok nélkül.

## Bér

- `paycheckMinutes` percenként fizetik (alapból 15).
- Az összeg a karakter fokozatához tartozó `pay` érték a `jobs.json`-ban.
- A Gringotts-széfbe kerül, egy sorral a kivonatán.
- A `dutyRequired` jelzésű munkák csak szolgálat közben fizetnek. A `/duty` ki-be kapcsolja.

A diákok nem kapnak bért. Helyette [zsebpénzt](/modules/sb-school#config) kapnak az iskolától.

## Config

A `config/jobs.json` (az, ami a `sb-jobs`-ban van, nem a `sb-core` munkalistája) egyetlen beállítást tartalmaz:

| Beállítás | Alapérték | Mit csinál |
| --- | --- | --- |
| `paycheckMinutes` | `15` | Milyen gyakran fizetik a bért. |

## Parancsok

| Parancs | Ki |
| --- | --- |
| `/job` | A munkád és a béred. |
| `/duty` | Végzettek: szolgálatba lépés vagy kilépés. |
| `/jobs` | A Minisztérium állásbörzéje. |
| `/applyjob <job>` | Végzettek: jelentkezés egy munkára a tábláról. |
| `/quitjob` | Felmondás. |
| `/boss` | Főnökök: a munkatársaid kezelése. |
| `/hire <id>`, `/promote <id> <grade>`, `/fire <id>` | Főnökök. |
| `/setjob <id> <job> <grade>` | `admin.jobs` |
| `/setgang <id> <gang> <grade>` | `admin.jobs` |

## Fejlesztőknek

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

Egy munka megváltozása kiváltja a mag `player:jobChanged` eseményét, a szolgálatba lépés vagy kilépés pedig a `player:dutyChanged` eseményt. Bővebben a [munkák API oldalán](/api/jobs).

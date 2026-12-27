---
source: e0fb8cf167
---

# sb-jobs

<div class="api-meta"><span class="tag server">Szerver</span><span class="tag client">Kliens</span></div>

Szolgálatba lépés és fizetés. Pár percenként mindenki, akinek fizetős munkája van, megkapja a bérét a Gringotts-széfjébe. A `dutyRequired` jelzésű munkák csak szolgálat közben fizetnek.

Maguk a munkák a `sb-core` `jobs.json` fájljában élnek, így minden erőforrás ugyanazt a listát látja. A [Munkák és bandák](/core/jobs-and-gangs) oldal elmagyarázza, hogyan vannak definiálva. Ez a modul minden, amit egy munkával *csinálsz*.

Az alapkészlet igazán varázslós: az Auror Parancsnokság, a Varázsbűn-üldözési Járőrszolgálat, a Szent Mungo, a Minisztérium, a Gringotts, egy patika, egy pálcakészítő, A Három Seprű és a roxforti személyzet.

Az új, Spell-Box stílusú oldalakhoz futnia kell az [sb-ui](/modules/sb-ui) modulnak. Ez a modul utána indul.

## Az állásod

A `/job` megnyitja az állásod oldalát. Szolgálatba léphetsz vagy kiléphetsz, látod a béredet, a következő fizetésig hátralévő időt és a munkahelyi fokozatokat. Szolgálat közben a HUD követője is mutatja az állapotod és a fizetésig hátralévő időt.

A `/duty` a csevegésből is működik. Ha nincs állásod (alapállapot), üzenetet kapsz, és nem lépsz szolgálatba.

## Az állásbörze

A `jobs.json` fájlban `"open": true` jelzésű állások a Minisztérium álláshirdető táblájára (`/jobs`) kerülnek. A pergamenen látod a kezdő fokozatot és bért, hogy megfelelsz-e, és pontosan mi hiányzik (RBF, RAVASZ vagy szint). Ha megfelelsz, a hirdetésből vagy az `/applyjob` paranccsal kezdhetsz a legalsó fokozatban.

Alapból ez a Járőrszolgálat, a Minisztérium, a patika, a pálcakészítő és A Három Seprű. Az Auror Parancsnokság, a Szent Mungo és a Gringotts a főnökeiken keresztül vesz fel embereket.

## Egy munkahely vezetése

Az `isBoss` jelzésű fokozatok és mindig a legfelső fokozat (az Auror Parancsnokság vezetője, a Három Seprű fogadósa stb.) irányítanak. Ha a szerver saját `jobs.json` fájljából kimarad a jelzés, a legfelső fokozat akkor is felvehet, elbocsáthat és előléptethet. Induláskor a konzol egyszer jelzi az ilyen állásokat, hogy pótolhasd a jelzést.

Főnökként a `/boss` nyitja a személyzeti oldalt. Látod a teljes csapatot, a szolgálatban lévőket és a többiek utolsó jelenlétét. Beosztottat előléptethetsz, lefokozhatsz vagy két megerősítéssel elbocsáthatsz, a városban lévőket pedig felveheted.

A másik játékos elfogadhatja vagy elutasíthatja a felugró ajánlatot. Küldés előtt a rendszer ellenőrzi a feltételeket, és a főnök megtudja, pontosan mi hiányzik. Még az Auror Parancsnokság vezetője sem vehet fel senkit a szükséges RAVASZ-ok nélkül. Fejenként egy ajánlat lehet függőben.

### Távol lévő munkatársak

A főnök a távol lévőket is kezelheti a személyzeti oldalon vagy a `/promote` és `/fire` paranccsal, az állampolgári azonosítójuk alapján. A változás a **személyzeti könyvben** vár a következő belépésig. Bagoly jelzi, ki módosított. Előléptetéskor folytatódik a szolgálat.

A személyzeti könyv az első indításkor létrejövő `sb_jobs_roster` tábla. Nincs mit beállítanod.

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
| `/job` | Megnyitja az állás, a bér és a szolgálat oldalát. |
| `/duty` | Állással rendelkező végzettek szolgálatba léphetnek vagy kiléphetnek. |
| `/jobs` | Megnyitja a Minisztérium álláshirdető tábláját. |
| `/applyjob <job>` | Végzettek: jelentkezés egy munkára a tábláról. |
| `/quitjob` | Felmondás. |
| `/boss` | Megnyitja a főnökök személyzeti oldalát. |
| `/hire <id>` | A főnök állást ajánlhat valakinek a városban. |
| `/promote <id or citizen id> <grade>`, `/fire <id or citizen id>` | A főnök állampolgári azonosítóval a távol lévőket is eléri. |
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

// New in 0.2.35 (not on the SDK's type yet, see the API page)
jobs?.isBoss(player);                       // runs their workplace?
await jobs?.manage(boss, 'AB12CD34', { grade: 2 });   // in town or not
await jobs?.open(player, 'board');          // 'job', 'board' or 'staff'
jobs?.nextPayday();                         // ms until the next wages
```

Egy munka megváltozása kiváltja a mag `player:jobChanged` eseményét, a szolgálatba lépés vagy kilépés pedig a `player:dutyChanged` eseményt. Bővebben a [munkák API oldalán](/api/jobs).

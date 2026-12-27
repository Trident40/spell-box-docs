---
source: 2a79e5fe18
---

# Az első óra a szervereden

Telepítve van, és te vagy a tulajdonos. Én nagyjából ebben a sorrendben csinálnám a következőket.

## Döntsd el, hogyan működjön a beosztás

Nyisd meg a `sb-school/config/school.json` fájlt. A `sorting` beállítás a legfontosabb:

| Érték | Mi történik |
| --- | --- |
| `"random"` | A Süveg dönt, amikor a karakter elkészül. Ez az alapértelmezés. |
| `"quiz"` | A Süveg feltesz néhány kérdést a karakterszerkesztőben, és a válaszok alapján osztja be a karaktert. Senki sem tudja, melyik házba kerül, amíg a Süveg ki nem mondja a nevét. |
| `"choice"` | A játékosok maguk választanak házat a szerkesztőben. |
| `"staff"` | Az új diákok beosztás nélkül érkeznek, és egy professzor személyesen osztja be őket a `/sortplayer` paranccsal. Gyönyörű egy igazi ceremóniához. |

A `"quiz"` beállításnál a `sb-school/config/sorting.json` fájlban átírhatod a kérdéseket. Lásd [A Teszlek Süveg kérdései](/modules/sb-school#the-sorting-hat-s-questions).

Ha már ott vagy: az `allowMatureStudents` engedi, hogy az új karakterek kihagyják az iskolát, és végzettként kezdjenek. Alapból ki van kapcsolva.

Egyáltalán nincs iskola a szervereden? Hagyd ki a `sb-school`-t, és állítsd a `characters.startingStage` értékét `"graduate"`-re a `sb-core/config/core.json` fájlban. Mindenki felnőttként kezd.

## Add ki a szerepeket a stábodnak

A szerepek a `core.json`-ban vannak. Alapból ezek vannak:

| Szerep | Mit tehet |
| --- | --- |
| `owner` | Mindent. |
| `admin` | Minden `admin.*` és `school.*` parancsot. |
| `headmaster` | Mindent, ami az iskolához tartozik, a Házkupa lezárását is beleértve. |
| `professor` | Órát tarthat, pontot adhat és vonhat le, vizsgát rögzíthet. |
| `prefect` | Pontot adhat és vonhat le. |
| `moderator` | A mindennapi stáb: a stábmenü, kirúgás, figyelmeztetés, jegyzetek, bejelentések, megfigyelés, lefagyasztás, teleport, gyógyítás és noclip. Kitiltás, pénz és tárgyak nélkül. |

A szerverkonzolból oszthatod ki őket. A `<who>` lehet Spell-Box azonosító, fióknév, vagy egy online játékos munkamenet-száma:

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

Megváltoztathatod, mit tehet az egyes szerep, vagy kitalálhatsz saját szerepeket. Mindez a [jogosultságok oldalán](/core/permissions) van.

## Válassz helyet a karakterképernyőnek

Amíg valaki karaktert választ vagy készít, valahol festői helyen áll (alapból kint a Roxforti-völgyben, aranyórában). Ha saját helyet szeretnél, menj oda a játékban, fordulj arra, amerre nézniük kell, és írd be:

```
/creatorspot
```

Kész. A `sb-characters/config/creator.json` fájlba mentődik.

## Jelöld be a Nagytermet és a Könyvtárat

Roxfort magától működik: a csengők, órák, ebéd és takarodó napja 4 óránként ismétlődik, és a diákok a játék arany útvonalával látják az utat minden órához. Minden tanterem és klubhelyiség már tudja, hol van, a játék saját helyiségadataiból, így itt nagyon kevés dolgod van.

Két helyiség nincs benne ezekben az adatokban: a Nagyterem (ebéd) és a Könyvtár (`/study`). Menj el mindkettőbe (a noclip segít), állj a közepére, és írd be:

```
/place set great_hall 30
/place set library 25
```

A szám a sugár méterben. A `/place list` megmutatja, mi hiányzik még, és a szerverkonzol is kilistázza indításkor. Másik teremben szeretnél órát? A `/place use` és a teljes lista az [sb-school oldalán](/modules/sb-school#setting-up-the-classrooms) található.

Amíg a Nagyterem és a Könyvtár nincs beállítva, az ebéd és a tanulás attól még megtörténik. A diákokat csak nem vezeti oda semmi.

## Nézz rá a gazdaságra

Pár szám, amit érdemes tudni, mielőtt a játékosok elkezdenek keresni:

| Beállítás | Hol | Alapérték |
| --- | --- | --- |
| Kezdőpénz | `core.json` → `characters.startingMoney` | 20 galleon az erszényben |
| Diák zsebpénz | `school.json` → `studentAllowance` | 5 sarló 15 percenként |
| Fizetések | `sb-core/config/jobs.json`, rangonként | 10-től 100 galleonig fizetésenként |
| Milyen gyakran van fizetés | `sb-jobs/config/jobs.json` → `paycheckMinutes` | 15 |
| Gringotts átutalási díj | `gringotts.json` → `transferFee` | 1% |

Ahol a config pénzt vár, írhatsz egyszerű számot (az galleon) vagy kiírhatod: `"25g"`, `"5s"`, `"2g 8s 14k"`.

## Dönts a varázslatzárról

Alapból egy karakter csak azt tudja használni, amit tényleg megtanult, ugyanúgy, ahogy az egyjátékos játékban nyílnak meg a varázslatok. Ha inkább azt szeretnéd, hogy mindenki az első naptól mindent tudjon, állítsd a `lockSpells`-t `false`-ra a `sb-spells/config/spells.json` fájlban. Vagy menj középre, és adj minden új karakternek párat a `starterSpells` segítségével.

## Próbáld ki játékosként

Őszintén, a legjobb, amit most tehetsz, hogy egyszer végigjátszod:

1. Készíts egy karaktert, és menj végig a beosztáson.
2. `/timetable`, hogy lásd a csoportodat és a következő órát, aztán `/nextclass`, és kövesd az arany útvonalat.
3. Sétálj be, és már ülsz is. Maradj az órán, aztán rajzold le a pálcamozdulatot, amikor feljön a gyakorlás.
4. Add meg magadnak a professzor szerepet, és vegyél át egy órát a `/class start charms lumos` paranccsal, aztán `/class end charms pass`.
5. `/graduate <id>` magadra, aztán próbáld ki a `/jobs`, a `/gringotts` parancsot és a táskát az **I** gombon.

Minden parancs megtalálható a [parancsok oldalán](/reference/commands).

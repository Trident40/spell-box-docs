---
source: 2ce8184ddc
---

# sb-school

<div class="api-meta"><span class="tag server">Szerver</span><span class="tag client">Kliens</span></div>

Roxfort. Minden új karakter elsőévesként érkezik, és átesik a beosztáson. Innentől egy élő iskolai nap vár rá: csengők, órák igazi tantermekben, ebéd a Nagyteremben, takarodó a klubhelyiségedben. Közben a diákok varázslatokat tanulnak, házpontokat szereznek, leteszik az RBF-et és a RAVASZ-t, aztán végeznek, és kilépnek a felnőtt életbe.

Az iskola a nyitófejezet, nem az egész könyv. Alapból egy diák nagyjából 8-10 óra játék alatt végez mind a hét évvel, ami a legtöbb embernek egy-két nap. Ennek a tempónak minden része a configban van.

A vizsgaeredmények a karakternél maradnak a [roxforti nyilvántartásában](#hogwarts-records), így a [munkák](/core/jobs-and-gangs#requirements) megkövetelhetik őket, a munkáltatók pedig megnézhetik. Az Auror Parancsnokság tisztességes RAVASZ-okat vár.

::: tip Nincs iskola a szervereden?
Hagyd ki ezt az erőforrást, és állítsd a `characters.startingStage` értékét `"graduate"`-re a `sb-core` `core.json` fájljában. Mindenki felnőttként kezd.
:::

## A Teszlek Süveg kérdései

Alapból a Süveg maga dönt (`"sorting": "random"`). Ha a `"sorting": "quiz"` beállítást választod a `school.json` fájlban, előbb feltesz néhány kérdést a karakterszerkesztőben. Ezután kihirdeti, melyik házba kerül a karakter a válaszai alapján. A játékos csak ekkor látja meg a házát.

A kérdéseket a `config/sorting.json` fájlban találod. Az első indításkor a fájl nyolc kérdéssel jön létre. Így néz ki egy kérdés.

```json
{
  "id": "table",
  "question": "Four things sit on a table. Which do you reach for?",
  "answers": [
    { "text": "A sword with a nicked blade", "houses": { "Gryffindor": 1 } },
    { "text": "A warm loaf, enough to share", "houses": { "Hufflepuff": 1 } },
    { "text": "A book with no title", "houses": { "Ravenclaw": 1 } },
    { "text": "A silver ring that fits perfectly", "houses": { "Slytherin": 1 } }
  ]
}
```

- Az `id` egy rövid, egyedi név, amelyet te adsz meg. Kisbetűket, számokat és `_` jelet használhatsz.
- Az `answers` mezőben legalább 2, legfeljebb 6 válasz adható meg. A `houses` határozza meg, hány pontot ér a válasz az egyes házaknak. Egy válasz két háznak is kedvezhet, például `{ "Gryffindor": 2, "Slytherin": 1 }`.
- A végén a legtöbb pontot szerző ház nyer. Ha két ház azonos pontszámmal áll az élen, a Süveg közülük választ.

A `sortingQuiz.questions` értéke a `school.json` fájlban adja meg, hány kérdést kap egy új karakter (alapból 6-ot). A kérdések véletlenszerűen kerülnek ki a fájlból, így két játékos ritkán kapja ugyanazt a kérdéssort. Annyi kérdést írhatsz, amennyit szeretnél.

Néhány fontos tudnivaló.

- A pontokat a szerver számolja. Az oldal csak a kérdéseket és a válaszokat kapja meg, azt nem, hogy melyik válasz melyik háznak kedvez. A karakter abba a házba kerül, amelyet a Süveg kihirdetett.
- Ha a fájlban valamelyik háznak egyetlen válasz sem ad pontot, az sb-school nem indul el, és megnevezi az érintett házat. Így nem maradhat ki észrevétlenül egy ház a beosztásból.
- A gyári kérdések mind a tizenkét nyelven elérhetők. Ha egy kérdést átírsz, pontosan úgy jelenik meg, ahogy megadtad.
- Az `allowMatureStudents` beállítással létrehozott végzett karakterek is válaszolnak a kérdésekre. A Süveg így emlékszik vissza, melyik házba jártak.
- Ha a szerkesztő nélkül hozol létre karaktert (a chaten a `/newchar` paranccsal), a kérdések kimaradnak, és a Süveg önállóan dönt.

## Az iskolai nap

Az iskolai nap blokkok körforgása, ami éjjel-nappal ismétlődik, így bármikor jelentkezik be valaki, mindig jön egy óra. Az alapértelmezett nap 4 órás:

| Blokk | Valós idő | Játékóra | Nagyterem |
| --- | --- | --- | --- |
| 5 óra, egyenként 15 perc | 75 perc | 08:00-tól 12:00-ig | reggeli |
| Ebéd | 30 perc | 12:00-tól 13:00-ig | ebéd |
| 5 óra, egyenként 15 perc | 75 perc | 13:00-tól 17:00-ig | tányérok kint |
| Szabadidő | 30 perc | 17:00-tól 21:00-ig | vacsora |
| Takarodó | 30 perc | 21:00-tól 08:00-ig | leszedve |

A játék saját órája együtt halad vele. Az ArcaneMP engedi, hogy a szerver irányítsa a napot, így a délelőtti órák nappal vannak, a takarodó pedig tényleg éjjel, mindenkinek. A Nagyterem asztalai is ehhez igazodva vannak megterítve. Mivel a nap 4 órás, egybevág a valós órával: új nap kezdődik éjfélkor, hajnali 4-kor, reggel 8-kor és így tovább (ezt a `day.startsAt` beállítással tolhatod el).

::: warning A játékóra az egész szerverre vonatkozik
A felnőttek Roxmortsban ugyanazt a napot látják, mint a diákok. Ha inkább saját nappalt és éjszakát szeretnél, állítsd a `day.syncGameClock` értékét `false`-ra.
:::

A diákok a HUD-on az erszény alatt látják a programot visszaszámlálással. Először a tanóra és a terem látszik („múlva kezdődik”, majd „még”), utána Ebéd, Szabadidő vagy Takarodó. A kártyán „Irány: a Bűbájtan-terem”, bent pedig „A helyeden” és az óra témája jelenik meg. Lyukasórában és szabadidőben a kastély órája szerint mutatja a következő órát („Következik: Bájitaltan, 14:00”). A helye mellett mindenki látja a kastély óráját. Mindkettőt az `sb-school` adja a [`player.ui.track`](/api/player#player-ui-track) és az sb-ui órája révén.

### Csoportok

Több száz diák nem fér el egyetlen Bűbájtan-teremben, ezért minden évfolyam **csoportokra** oszlik a klasszikus házpárok szerint: Griffendél a Mardekárral, Hugrabug a Hollóháttal. Ez a hét évfolyamon összesen 14 csoport. A párokat a `day.pairings` beállításban változtathatod meg; az a ház, amelyik egyik párba sem került, saját csoportot kap.

Minden órasávban az órarend évfolyamonként körbeforgatja a tantárgyakat. Egy teremben egyszerre egy évfolyam lehet, és alapból egy évfolyam két fele osztozik rajta (`day.sectionsPerRoom: 2`), ahogy a könyvekben is. Ha egy évfolyamnak nincs szabad terme, az a csoport lyukasórát kap: jó alkalom a könyvtárra.

A `/timetable` mutatja a csoportodat, a játékbeli időt és a következő órákat. Az aktuális idősáv jele ».

### Az órák maguktól mennek

Amikor megszólal a csengő, minden diák, akinek órája van, megtudja, hol van, és megkapja az utat oda. Az első 3 perc a sétáé (`day.walkMinutes`). Aztán kezdődik az óra, menet közben megjelennek a professzor mondatai (`theory` a `subjects.json`-ban), és a végén mindenki, aki maradt, megkapja a házpontjait és a leckét.

Senkinek sem kell online lennie, hogy tanítson. Ha egy professzor *éppen* online, bármelyik órát átveheti (lásd: [Professzorok](#professors)).

A magától futó órákat a `day.autoLessons: false` beállítással kapcsolhatod ki, ha csak akkor szeretnél órát, amikor a stáb tartja. Az egész iskolai napot a `day.enabled: false` kapcsolja ki, és akkor visszakapod a stáb által tartott órákat, plusz a fix `timetable` extrákat.

### Bent lenni a teremben

Minden tantárgynak van egy **helye**: egy tanterem, a hármas üvegház, a kviddicspálya a Repüléshez, a Csillagvizsgáló torony teteje. Az a diák, aki az órája idején azon a helyen belül áll, automatikusan jelenlévőnek számít. Semmit sem kell beírni.

- **Késés:** ha több mint 2 perccel az óra kezdete után érkezel (`classes.lateAfterMinutes`), későnek jelölünk. Alapból ezért nem jár jelenléti pont (`classes.latePoints`).
- **Korai távozás:** a diáknak az óra nagy részét a teremben kell töltenie (`classes.minPresence`, 60%), különben nem számít.
- **Telt ház:** egy órára 40 diák fér be (`classes.seats`). Aki ezután jön, azt a könyvtárba küldjük, hogy ott pótolja.

A `/attend` is működik még. Ehhez a teremben kell lenned (`classes.attendInRoom`).

### Ebéd és takarodó

Ebédnél a diákokat a Nagyterembe irányítjuk. Takarodókor visszaküldjük őket a saját klubhelyiségükbe. Öt perc után (`curfew.graceMinutes`) aki még a folyosókon kóborol, az **ágyon kívül** van. A prefektusok és a stáb a `/outofbed` paranccsal látják, kik azok, és rajtuk múlik, mi történik ezután. Állítsd be a `curfew.autoPoints` értéket, ha inkább azt szeretnéd, hogy a kastély magától vonjon le pontot.

A Csillagászat kivétel. Takarodókor kezdődik, éjszakánként felváltva egy évfolyamnak. Utána a diákok megkapják a türelmi időt és a klubhelyiségükbe vezető útvonalat, mielőtt szabályszegőnek számítanának.

## Az út az órára

Minden csengetéskor a diák megkapja a játék saját **arany küldetésútvonalát** a következő tantermébe, a térképen és a minitérképen, egy jelölővel és a távolsággal az iránytűn. Amint megérkezik, eltűnik.

- A `/nextclass` megmondja, mi következik, és kiteszi az útvonalat.
- A `/nextclass library`, a `/nextclass great_hall` vagy a `/nextclass common` ezekre a helyekre vezet.
- A `/nextclass off` kikapcsolja az automatikus útvonalakat annak a diáknak; a `/nextclass on` visszahozza őket.
- A `/pointme` elvarázsolja a Négy Égtáj bűbájt: a pálca megmondja, merre fordulj, milyen messze van, és hány emelettel feljebb vagy lejjebb.

Ha a játék valamiért nem hajlandó útvonalat rajzolni, a diák a Négy Égtáj bűbáj útbaigazítását kapja helyette.

## A tantermek beállítása

Többnyire nem kell. Minden tanterem és mind a négy klubhelyiség már el van helyezve a `config/places.json` fájlban, a játék saját helyiségadatai alapján: egy pont minden teremben, ahova az útvonal vezet, és a terem valódi alakja, így az „órán van” és az „ágyban van” azt jelenti, hogy a falakon belül, nem pedig egy térképi pont közelében.

Két hely nincs benne ezekben az adatokban: a **Nagyterem** és a **Könyvtár**. Állj mindkettő közepére a játékban, és írd be:

```
/place set great_hall
/place set library 25
```

Ez azonnal elmenti a pozíciódat a `config/places.json` fájlba. A szám a sugár méterben. Ha a játéknak van saját neve annak a helynek, ahol állsz, az is elmentődik, és bárki, akit a játék abba a helyiségbe tesz, bent lévőnek számít, akármekkora a sugár.

| Hely azonosítója | Hol | Előre elhelyezve |
| --- | --- | --- |
| egy tantárgy azonosítója (`charms`, `defence`, `transfiguration`, `potions`, `herbology`, `history_of_magic`, `flying`, `astronomy`, `care_of_magical_creatures`, `arithmancy`, `divination`) | annak a tantárgynak a terme | igen |
| `great_hall` | ebéd | nem, használd a `/place set` parancsot |
| `library` | `/study` és gyakorlás | nem, használd a `/place set` parancsot |
| `common_gryffindor`, `common_hufflepuff`, `common_ravenclaw`, `common_slytherin` | takarodó | igen |

### Egy óra áthelyezése máshova

- A `/place set <id> [radius]` oda teszi, ahol állsz.
- A `/place use <id> <game room>` a játék egy másik helyiségére irányítja, például `/place use arithmancy HOG_Class_MuggleStudies`.
- A `/place rooms [filter]` kilistázza a játék helyiségeit: minden tantermet (az Alkímiát, a Mugliismeretet, a Zenét, a Művészetet és a büntetőmunka termét is beleértve), az ajtajaikat, hogy hol áll az egyes professzor, és a klubhelyiségeket. A `/place rooms class` leszűkíti a listát.
- A `/place clear <id>` visszaállítja a játék saját helyiségére (vagy törli a Nagyterem és a Könyvtár beállítását).
- A `/place list` megmutatja az összes helyet, és hogy mit használnak.
- A `/place here` megmondja, mely helyeken állsz épp.

Ehhez a `school.places` jogosultság kell. Az adminoknak és az igazgatóknak a `school.*` révén megvan.

Már futtatsz egy szervert egy régebbi verzióból származó `places.json`-nal? Az sb-school kitölti a játék helyiségeivel minden olyan helyet, amit senki sem állított be, a te beállításaidat pedig békén hagyja. Semmit sem kell törölnöd.

### A /getloc használata helyette

Inkább a fájlt szerkesztenéd? A `/getloc` (az [`sb-admin`](/modules/sb-admin)-ból) pontosan abban a formában másolja a pozíciódat a vágólapra, ahogy a `places.json` használja. Illeszd be a hely bejegyzésébe, és vedd ki belőle a `volume` mezőt, ha van (egy `volume`-mal rendelkező hely bárkit bent lévőnek számít abban a dobozban, nem a pozíció körül):

```json
"charms": {
  "label": "the Charms Classroom",
  "position": { "x": 123456, "y": -98765, "z": -4321 }, "yaw": 90,
  "radius": 12,
  "region": ""
}
```

Indítsd újra a `sb-school`-t, hogy beolvassa a fájlt.

## Varázslatok tanulása

Minden varázslat ahhoz a tantárgyhoz tartozik, amelyikben tanítják, abban az évfolyamban, amikor általában megtanulják. A Lumos és a Wingardium Leviosa elsőéves Bűbájtan, az Expelliarmus másodéves Sötét varázslatok kivédése, az Evanesco ötödéves Átváltoztatástan. A Spell-Box nem hajlandó elindulni, ha egy varázslatot két tantárgyban is tanítanak.

A tanulás két lépés:

1. **Elmélet.** Üld végig az órát. A végén megvan az elmélet.
2. **Gyakorlás.** Felugrik a játék saját pálcamozdulat-rajzolós leckéje. Rajzold le jól, és tudod a varázslatot. Ha elrontod, próbáld újra később a `/practice` paranccsal, abban a teremben vagy a könyvtárban.

A varázslat nélküli leckéket (például a Bájitaltan és a Gyógynövénytan nagy részét) már az elmélettel teljesíted. Azoknál a varázslatoknál, amikhez a játéknak nincs pálcaleckéje, a gyakorlás egy rövid „gyakorlás” sáv helyette.

Kihagytál egy órát? A `/study <subject>` a könyvtárban utánaolvas a következő leckédnek abból a tantárgyból. 3 percig tart, nem jár érte házpont, és van várakozási ideje (`learning.studyMinutes`, `learning.studyCooldownMinutes`). Utána gyakorolj a szokásos módon.

Egy magától futó óra minden diáknak mindig a *saját* következő leckéjét tanítja, a korábbi évfolyamokét is. Senki sem ragad le.

A gyakorlást a `learning.practice: false` kapcsolja ki, és akkor már az elmélet is megtanítja a varázslatot.

## Haladás az évfolyamokon

A `progression.mode: "auto"` alapbeállítással évente 4 óra látogatása után lépsz feljebb (`progression.classesPerYear`). Minden óra után és a `/school` paranccsal látod a haladást („4 órából 2 kész a(z) 3. évben.”). Ezután a következők történnek.

- Az **5. évfolyam** végén leteszik az **RBF**-et, a **7. évfolyam** végén pedig a **RAVASZ**-t, minden tantárgyból, amit tanulnak. A jegy abból jön, mennyit sajátítottak el abból a tantárgyból: a leckék 90%-a O, a 70% E, az 50% A, és így tovább lefelé T-ig. Ha egy professzor már adott jegyet az `/exam` paranccsal, az megmarad. Az eredmények bagollyal érkeznek. (`progression.autoExams`)
- A 7. évfolyam után automatikusan **végeznek**, amennyiben teljesítik a `graduation` szabályait (`progression.autoGraduate`).
- Az 5. évfolyamtól az a diák, akinek elege lett, beírhatja a `/leaveschool` parancsot, és egyenesen a felnőtt életbe léphet, RAVASZ nélkül (`progression.leaveFromYear`, a `0` kikapcsolja).

Állítsd a `progression.mode` értékét `"staff"`-ra, és akkor csak az `/advanceyear` léptet tovább diákokat, a régi módon.

## Professzorok

Professzor az, akinek `professor` szerepe van (a szerverkonzolból: `sbadmin role add <SB-id> professor`). Ez a `/class`, a `/points`, a `/passlesson` és az `/exam` parancsokat adja.

Egy professzor bármikor tarthat órát:

1. A `/class start charms lumos` megnyitja a Bűbájtant, a Lumos leckével. Ha az órarend szerinti magától futó Bűbájtan-óra épp most van, a professzor átveszi, és a már leült diákok ülve maradnak. Minden diák, aki Bűbájtant tanul, értesítést kap, és megkapja az utat.
2. A teremben lévő diákok érkezéskor leülnek, vagy beírják a `/attend` parancsot.
3. A `/class end charms pass` elbocsátja az osztályt. Mindenki, aki maradt, jelenléti pontot kap. A `pass` esetén megkapták az elméletet, így a varázslatos leckék a gyakorlással folytatódnak, a többi pedig teljesítve van. Hagyd le a `pass`-t, ha olyan óra volt, ahol senkinek sem sikerült igazán.

A `/class list` megmutatja, mi fut épp, a magától futó órákat is. Ha a professzor óra közben kilép, az órája egyszerűen bezárul.

A Sötét varázslatok kivédése azon óráin, amelyek varázslatot tanítanak, a párbajasztal kiemelkedik a terem padlójából (`day.duelingTable`).

## Roxforti nyilvántartás

Minden karakter egész életében magával viszi a roxforti nyilvántartását: ház, meddig jutott, RBF, RAVASZ, elsajátított varázslatok és látogatott órák. Az adatbázisban van tárolva, így akkor is lekérdezhető, ha az illető offline.

- A `/transcript <id>` lekéri valakinek a nyilvántartását. Ez működik a stábnak, bármelyik munka főnökének, és bárkinek, aki szolgálatban van egy olyan munkában, ami szerepel a `transcripts.readers` listában (alapból az Auror Parancsnokság, a Varázsbűn-üldözési Járőrszolgálat és a Minisztérium). A nyilvántartás egy kártyán és a chatben jelenik meg, és a karakter értesítést kap, hogy valaki lekérte (`transcripts.notify`).
- A `/showrecord <id>` átadja a saját nyilvántartásodat valakinek, például egy állásinterjún.

Az `<id>` lehet munkamenet-szám, Spell-Box azonosító, vagy állampolgári azonosító (offline játékosnál).

## A homokórák

A fogadócsarnok négy óriási homokórája mindenkinek a szerver házpontjait mutatja. Egyidejű pontozásnál (negyven diák egyszerre végez) a homokórák egyszer mozdulnak, házanként egy adatbázisírással. Alapból csak a Spell-Box pontjai számítanak. Ha a játék saját pontjait, például az egyszemélyes küldetésekét is elfogadnád, az `hourglasses.gameAwards` értéke legyen `"count"`.

Ha egy félév egyértelmű győztessel zárul, a zászlói felkerülnek a Nagyteremben.

## A Házkupa

A pontok egy félév alatt gyűlnek. Amikor vége a félévnek, valaki a `school.housecup` jogosultsággal (az igazgató vagy egy admin) beírja a `/housecup end` parancsot. A győztest mindenkinek bejelentjük, aki online van, az eredmény elmentődik, a homokórák kiürülnek, és minden ház nulláról kezdi újra.

A `/housecup` megmutatja az idei félév állását és az utolsó néhány győztest.

## Prefektusok

Adj egy diáknak `prefect` iskolai szerepet:

```
/schoolrole <id> add prefect
```

A prefektusok a `/prefect` paranccsal adhatnak vagy vonhatnak le néhány pontot (saját maguknak soha, szép próbálkozás), büntetőmunkát oszthatnak ki, és takarodókor ellenőrizhetik a `/outofbed` listát. Büntetőmunka alól csak a stáb menthet fel.

## Tantárgyak és leckék

A `config/subjects.json` tartalmazza az órákat: melyik évfolyamokon tanítják őket, kötelezőek-e (mindenki fel van rájuk iratkozva), csak éjjel vannak-e, és milyen leckék vannak bennük.

```json
"charms": {
  "label": "Charms",
  "years": [1, 2, 3, 4, 5, 6, 7],
  "core": true,
  "lessons": [
    {
      "id": "lumos", "label": "Wand-Lighting Charm", "year": 1, "grantsSpell": "Lumos",
      "theory": ["Wands up, everyone. A clear, steady voice: Lumos.", "And to put it out again, Nox. Lovely."]
    }
  ]
}
```

- A `grantsSpell` az a varázslat, amit a lecke tanít, az [`sb-spells`](/modules/sb-spells) révén, a játék saját nevével.
- A `theory` az, amit a professzor egy magától futó órán mond, soronként (legfeljebb három).
- Egy tantárgyon a `"night": true` azt jelenti, hogy csak takarodó idején tanítják (Asztronómia).

Alapból kapod a Bűbájtant, a Sötét varázslatok kivédését, az Átváltoztatástant, a Bájitaltant, a Gyógynövénytant, a Mágiatörténetet, a Repülést, az Asztronómiát, valamint a választható Legendás lények gondozását, Számmisztikát és Jóslástant. A választható tárgyak harmadévtől nyílnak meg, és a diákok az `/enroll` paranccsal választják őket. Adj hozzá egy tantárgyat, és adj neki helyet a `places.json`-ban (vagy a `/place set` vagy a `/place use` paranccsal).

A tantárgyak azonosítói ugyanazok, amiket a munkák a követelményeikben használnak, így a `"newts": { "defence": "E" }` a `defence` tantárgyat jelenti.

## Config

`config/school.json`:

| Beállítás | Alapérték | Mit csinál |
| --- | --- | --- |
| `sorting` | `"random"` | `random`: a Süveg dönt a karakter létrehozásakor. `quiz`: a Süveg felteszi [a kérdéseit](#the-sorting-hat-s-questions) a szerkesztőben, és a válaszok alapján dönt. `choice`: a játékosok a szerkesztőben választanak. `staff`: egy professzor osztja be őket a `/sortplayer` paranccsal. |
| `sortingQuiz.questions` | `6` | A `quiz` módban ennyi kérdést sorsol ki a játék a `sorting.json` fájlból minden új karakternek. A `0` az összes kérdést jelenti. |
| `sortingQuiz.shuffle` | `true` | A `quiz` módban minden alkalommal más sorrendben jelennek meg a kérdések és a válaszok is. |
| `allowMatureStudents` | `false` | Az új karakterek kihagyhatják az iskolát, és végzettként kezdhetnek. |
| `studentAllowance` | `"5s"` | Zsebpénz a diákoknak... |
| `allowanceMinutes` | `15` | ...ilyen gyakran fizetve. |
| `graduation.minYear` | `7` | Az évfolyam, amit el kell érniük a végzéshez. |
| `graduation.minNewtPasses` | `0` | A végzéshez szükséges sikeres RAVASZ-ok száma. |
| `progression.mode` | `"auto"` | `auto`: a diákok maguktól lépnek feljebb. `staff`: csak az `/advanceyear`. |
| `progression.classesPerYear` | `4` | Hány órát látogat egy diák, mielőtt a következő évfolyamba lép. |
| `progression.autoExams` | `true` | Az RBF és a RAVASZ jegyei az elsajátított leckékből jönnek. |
| `progression.autoGraduate` | `true` | Automatikus végzés a 7. évfolyam után. |
| `progression.leaveFromYear` | `5` | Az évfolyam, amelytől a `/leaveschool` működik. A `0` kikapcsolja. |
| `maxPointsPerAward` | `50` | A legtöbb pont, amit egy `/points` adhat vagy levonhat. |
| `day.enabled` | `true` | Az iskolai nap körforgása. Kikapcsolva: csak akkor van óra, amikor a stáb tartja. |
| `day.classMinutes` | `15` | Egy órasáv, csengetéstől csengetésig. |
| `day.walkMinutes` | `3` | Sétaidő a csengetés után, mielőtt az óra elkezdődik. |
| `day.blocks` | lásd fent | A nap blokkjai, sorrendben. `{ "type": "classes", "count": 5, "from": "08:00", "meal": "breakfast" }` vagy `{ "type": "lunch" \| "free" \| "curfew", "minutes": 30, "from": "12:00" }`. A `from` a játékbeli idő, amikor a blokk kezdődik. |
| `day.startsAt` | `"00:00"` | A valós napszak, amikor egy körforgás kezdődik. |
| `day.syncGameClock` | `true` | Az iskolai nap irányítja a játék óráját és a Nagyterem asztalait. |
| `day.pairings` | G+S, H+R | A házak, amelyek közösen járnak órákra. |
| `day.sectionsPerRoom` | `2` | Hány (azonos évfolyamú) csoport fér el egyszerre egy teremben. |
| `day.autoLessons` | `true` | Az órák maguktól mennek, ha egy professzor sem veszi át őket. |
| `day.duelingTable` | `true` | A párbajasztal kiemelkedik a Sötét varázslatok kivédése varázslatos leckéin. |
| `timetable` | `[]` | Extra órák fix időpontokban, a szerver helyi ideje szerint. |
| `classes.attendancePoints` | `5` | Házpontok minden diáknak, aki végig marad. |
| `classes.latePoints` | `0` | Pontok egy késő érkezőnek helyette. A negatív pontot von le. |
| `classes.lateAfterMinutes` | `2` | Hány perc után számít késésnek az érkezés. |
| `classes.minPresence` | `0.6` | Az óra mekkora részét kell a diáknak a teremben töltenie. |
| `classes.seats` | `40` | Diákok óránként. A `0` azt jelenti, nincs korlát. |
| `classes.attendInRoom` | `true` | Az `/attend` csak a tanteremben működik (ha be van állítva). |
| `classes.reminderMinutes` | `5` | Előzetes figyelmeztetés egy fix `timetable` óra előtt. A `0` kikapcsolja. |
| `learning.practice` | `true` | A varázslatokhoz az elmélet után gyakorlás kell. |
| `learning.practiceCooldownSeconds` | `60` | Idő két gyakorlási kísérlet között. |
| `learning.studyMinutes` | `3` | Mennyi ideig tart a `/study`. |
| `learning.studyCooldownMinutes` | `20` | Idő két `/study` között. |
| `guidance.auto` | `true` | A diákok minden csengetéskor, ebédkor és takarodókor megkapják az arany útvonalat. |
| `curfew.graceMinutes` | `5` | Hány perc után számít valaki ágyon kívülinek takarodó idején. |
| `curfew.autoPoints` | `0` | Pontok, amiket a kastély levon az ágyon kívül lévőktől, éjszakánként egyszer. A `0` a prefektusokra bízza. |
| `hourglasses.enabled` | `true` | A Fogadócsarnok homokórái követik a szerver pontjait. |
| `hourglasses.gameAwards` | `"refuse"` | A játék saját pontosztásainak elutasítása (`refuse`) vagy beszámítása (`count`). |
| `transcripts.readers` | `["auror", "mlep", "ministry"]` | Munkák, amelyek szolgálatban bárkiről lekérhetik a `/transcript` nyilvántartást. Bármelyik munka főnöke is megteheti. |
| `transcripts.notify` | `true` | Értesíti a karaktert, ha lekérik a nyilvántartását. |
| `prefects.roles` | `["prefect", "head_student"]` | Iskolai szerepek, amelyek prefektusnak számítanak. |
| `prefects.maxPoints` | `5` | A legtöbb pont, amit egy prefektus egyszerre adhat vagy levonhat. |

Egy fix órarendi extra így néz ki. Adj hozzá `years` mezőt, ha csak bizonyos évfolyamok járnak rá:

```json
{ "day": "saturday", "time": "18:00", "subject": "flying", "room": "the Quidditch pitch", "years": [1] }
```

A `config/places.json` tartalmazza a [helyeket](#setting-up-the-classrooms): `label`, `position` (vagy `null`), `yaw`, `radius` méterben, `region`, a játék saját neve a helyiségre, és `volume`, a helyiség alakja (a tantermek és a klubhelyiségek mindkettővel érkeznek).

## Parancsok

| Parancs | Ki |
| --- | --- |
| `/school` | Diákok: a nyilvántartásod, mit gyakorolhatsz, és a látogatott órák. |
| `/timetable` | A roxforti idő, a csoportod és a következő óráid. |
| `/nextclass [off\|on\|<place>]` | Diákok: az arany útvonal a következő órádhoz (vagy egy helyhez). |
| `/pointme` | Diákok: merre van a következő órád. |
| `/attend [subject]` | Diákok: foglald el a helyed egy épp zajló órán. |
| `/practice [spell]` | Diákok: gyakorolj egy varázslatot, aminek már megvan az elmélete. |
| `/study <subject>` | Diákok: egy lecke pótlása a könyvtárban. |
| `/leaveschool confirm` | Diákok, 5. évfolyamtól: a Roxfort korai elhagyása. |
| `/subjects`, `/enroll <subject>` | Diákok: órák megtekintése és felvétele. |
| `/sort <house>` | Diákok, csak `"sorting": "choice"` mellett. |
| `/showrecord <id>` | Bárki: a roxforti nyilvántartásod átadása valakinek. |
| `/transcript <id>` | Stáb, munkák főnökei, és a szolgálatban lévő `transcripts.readers`. |
| `/outofbed` | Prefektusok és `school.teach`: ki van kint takarodó után. |
| `/housepoints` | Bárki: az állás. |
| `/housecup` | Bárki: az idei félév állása és a korábbi győztesek. |
| `/prefect <id> <+/-n> <reason>` | Prefektusok. |
| `/detention <id> <reason>` | Prefektusok és `school.teach`. |
| `/detention clear <id>` | `school.teach` |
| `/class start <subject> [lesson]`, `/class end <subject> [pass]`, `/class list` | `school.teach` |
| `/points <id> <+/-n> <reason>` | `school.points` |
| `/passlesson <id> <subject> <lesson>` | `school.teach` |
| `/exam <id> owl\|newt <subject> <grade>` | `school.exam` |
| `/advanceyear <id>`, `/graduate <id>` | `school.teach` |
| `/sortplayer <id> <house>` | `school.teach` |
| `/schoolrole <id> add\|remove <role>` | `school.teach` |
| `/place set <id> [radius]`, `/place clear <id>`, `/place list`, `/place here` | `school.places` |
| `/housecup end` | `school.housecup` |

Az `<id>` lehet munkamenet-szám (a `/id` paranccsal) vagy Spell-Box azonosító.

## Fejlesztőknek

```ts
import { getSchool } from '@spellbox/sdk';

const school = getSchool();
school?.awardPoints(player, 10, 'won the duelling club');
school?.guide(player, 'next');            // the gold route to their next class
const record = await school?.transcript(citizenId);
```

A közös buszon kiváltja a `player:sorted`, `player:lessonPassed`, `player:examRecorded`, `player:yearAdvanced`, `player:graduated`, `school:classStarted`, `school:classEnded` és `school:houseCupWon` eseményeket.

Az iskolai nap, a következő órák, az útvonalak, a helyek és a nyilvántartások az API-n is elérhetők, így építhetsz rájuk egy rendes órarend-képernyőt, egy minisztériumi nyilvántartó irodát vagy egy trófeatermet. Minden az [iskola API oldalán](/api/school) található.

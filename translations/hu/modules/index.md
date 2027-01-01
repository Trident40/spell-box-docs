---
source: 4abad7a456
---

# A modulok

A Spell-Box tizenhat erőforrásból áll. Az egyik a mag, a másik tizenöt erre épül. Futtasd mindet a teljes élményért, vagy válogass.

<div class="cards">
  <a class="card" href="./sb-core"><b>sb-core</b><span>A szíve. Fiókok, karakterek, pénz, az adatbázis és az API. Kötelező.</span></a>
  <a class="card" href="./sb-ui"><b>sb-ui</b><span>A HUD (életerő, lélegzet, erszény, óra, az éppen zajló óra), értesítések, menük, szövegbevitel és folyamatjelző.</span></a>
  <a class="card" href="./sb-login"><b>sb-login</b><span>A kastélykapu: bejelentkezés, regisztráció és a PIN-billentyűzet.</span></a>
  <a class="card" href="./sb-characters"><b>sb-characters</b><span>Karakterválasztás és a tükrös szerkesztő.</span></a>
  <a class="card" href="./sb-school"><b>sb-school</b><span>A beosztás, órák, házpontok, vizsgák és ballagás.</span></a>
  <a class="card" href="./sb-sorting"><b>sb-sorting</b><span>A Teszlek Süveg sorsolással, kérdésekkel vagy a diák választása szerint oszt be. A tanszerek beszerzése kötelezővé tehető.</span></a>
  <a class="card" href="./sb-spells"><b>sb-spells</b><span>Melyik karakter milyen varázslatokat ismer, és a többi zárolása.</span></a>
  <a class="card" href="./sb-jobs"><b>sb-jobs</b><span>Szolgálat, bér, a Minisztérium állásbörzéje és a főnökök.</span></a>
  <a class="card" href="./sb-gringotts"><b>sb-gringotts</b><span>A bank: befizetés, felvétel, átutalás, kivonatok.</span></a>
  <a class="card" href="./sb-inventory"><b>sb-inventory</b><span>A táska: tárgyak, ruhák, gyorsmenü, utazóládák és ládák.</span></a>
  <a class="card" href="./sb-leveling"><b>sb-leveling</b><span>1-től 100-ig terjedő szintek, valóban játékkal töltött időért, egy igazi szintlépési pillanattal.</span></a>
  <a class="card" href="./sb-billboards"><b>sb-billboards</b><span>Táblák, plakátok és élő táblák bárhol a világban, a stáb helyezi ki őket egy szellemkontúr segítségével.</span></a>
  <a class="card" href="./sb-owlpost"><b>sb-owlpost</b><span>Bárhol írhatsz levelet, csomagot pedig a bagolypostán adhatsz fel.</span></a>
  <a class="card" href="./sb-mirrors"><b>sb-mirrors</b><span>Cseréljetek nevet, hagyjatok üzenetet és beszélgessetek írásban.</span></a>
  <a class="card" href="./sb-ministry"><b>sb-ministry</b><span>Hoppanálási, seprű- és kereskedelmi engedélyek kiállítása és ellenőrzése.</span></a>
  <a class="card" href="./sb-shops"><b>sb-shops</b><span>Pultok vásárláshoz és eladáshoz: minisztériumi boltok, egy munka által vitt boltok, és üzlethelyiségek, amiket a játékosok adásvételi okirattal vesznek meg.</span></a>
  <a class="card" href="./sb-3rdeye"><b>sb-3rdeye</b><span>Tartsd lenyomva a bal Altot, nézz valakire vagy valamire, és válaszd ki, mit teszel. A játékosok közti interakciókkal együtt.</span></a>
  <a class="card" href="./sb-auror"><b>sb-auror</b><span>Aurorok és a Járőrszolgálat: Incarcerous, motozás, fogdák, Azkaban, bírságok, elfogatóparancsok és bűnügyi nyilvántartás.</span></a>
  <a class="card" href="./sb-admin"><b>sb-admin</b><span>A stábmenü (F7) és egy webes panel: kitiltások, figyelmeztetések, bejelentések, megfigyelés, noclip, élő konzol és stábszerepek.</span></a>
</div>

## Mi történik, ha kihagyok egyet?

A `sb-core` kivételével minden opcionális, és a többi úgy van megírva, hogy elboldoguljon akkor is, ha egy szomszédja hiányzik.

| Ha kimarad | Ezt veszíted el | Jó tudni |
| --- | --- | --- |
| `sb-ui` | HUD (életerő, levegő, erszény, óra, követő), értesítések, menük, beviteli mezők és folyamatjelzők. | A menüt nyitó hívások két perc után `null` értéket kapnak. Az `sb-jobs`, az `sb-gringotts` és az `sb-shops` nem indul el `sb-ui` nevű erőforrás nélkül. Saját felületnél is tartsd meg a nevet és az exportot. |
| `sb-login` | A bejelentkezési oldalt. | A `core.json`-ban az `accounts.login` értékét is állítsd `false`-ra, különben a játékosoknak nem lesz mivel bejelentkezniük. |
| `sb-characters` | A karakterválasztást és a szerkesztőt. | *Valami* kell a karakter kiválasztásához. Írd meg a sajátodat a `sb.characters` használatával. |
| `sb-school` | Mindent, ami Roxfort. | Csak felnőtteknek szóló szerverhez állítsd a `characters.startingStage` értékét `"graduate"`-re. |
| `sb-sorting` | A Teszlek Süveg, `/sort`, `/supplies` | A diákok ház nélkül érkeznek. Használd a `/sortplayer` parancsot vagy saját ceremóniát. |
| `sb-spells` | A varázslatok nyilvántartását és zárolását. | Mindenki mindent elvarázsolhat, és az órák nem tanítanak varázslatokat. |
| `sb-jobs` | A szolgálatot, a bért, az állásbörzét és a főnöki eszközöket. | A munkák adatként továbbra is léteznek a magban, így a `player.setJob` működik. |
| `sb-gringotts` | Banki parancsok és a bankpult oldala. | A széfszámlák egyenlege megmarad, csak a pult hiányzik. |
| `sb-inventory` | A táska képernyőjét, a ruhákat, a rejtekhelyeket és a `/give` parancsot. | A tárgyak megmaradnak, és az API-n keresztül használhatók. |
| `sb-leveling` | A szinteket, az XP-sávot, a `/level` parancsot és a szintlépési pillanatot. | Mindenki 1-es szintűnek számít, így azok a munkák, amelyek magasabb `requires.level` értéket kérnek, elérhetetlenek. |
| `sb-billboards` | A világban lévő táblákat és a `/billboard` parancsot. | Semmi más nem használja. A már kihelyezett táblák mentve maradnak arra az időre, amikor visszakerül. |
| `sb-owlpost` | Levelezés és csomagátvétel. | A mentett levelek és csomagok megvárják a modul újraindítását. |
| `sb-mirrors` | Cseréljetek nevet, hagyjatok üzenetet és beszélgessetek írásban. | A hívások véget érnek. A névjegyek és üzenetek megmaradnak. |
| `sb-ministry` | Hoppanálási, seprű- és kereskedelmi engedélyek kiállítása és ellenőrzése. | A bejegyzések megmaradnak, a nyilvántartás nem érhető el. |
| `sb-shops` | A bolti pultokat, kasszákat, okiratokat és a `/shop` parancsot. | Semmi másnak nincs rá szüksége. A boltok, a készlet és a kasszák mentve maradnak arra az időre, amikor visszakerül. |
| `sb-3rdeye` | A szemet és a beépített játékosopciókat (bemutatkozás, papírok, pénz, tárgyak, állásajánlatok, házpontok). | A `/give`, `/hire`, `/prefect` és a többi parancs ugyanazt a munkát végzi. Azok az erőforrások, amelyek opciókat adnak a szemhez, kihagyják őket, ha a `getThirdEye()` értéke `undefined`. |
| `sb-auror` | A rendfenntartást: megkötözés, Auror Parancsnokság, fogdák, Azkaban, bírságok, elfogatóparancsok és nyilvántartás. | Az auror és járőr munkák megmaradnak, és fizetést is kapnak, csak senkit nem tudnak letartóztatni. A többi erőforrás előbb ellenőrzi a `getAuror()` hívást. |
| `sb-admin` | A stábmenüt, a webes panelt, a kitiltásokat, figyelmeztetéseket, bejelentéseket és az azon az oldalon lévő stábparancsokat. | A Spell-Box azonosítódat kézzel kell beírnod a `permissions.owners` listába, és szerepeket csak az adatbázis szerkesztésével lehet kiosztani. |

## Ki kitől függ

Minden modul a `sb-core`-tól függ. Ezen túl:

- Minden, ami menüt vagy folyamatjelzőt nyit, a `sb-ui`-tól várja, hogy kirajzolja.
- Az `sb-jobs`, az `sb-gringotts` és az `sb-shops` saját, Spell-Box stílusú oldalt kapott. Kell hozzájuk az `sb-ui`, amely után automatikusan elindulnak.
- A `sb-school` a `sb-spells`-en keresztül tanít varázslatokat, ha az ott van.
- A `sb-3rdeye` játékosopciói a `sb-inventory`-ra, a `sb-jobs`-ra és a `sb-school`-ra támaszkodnak, és mindegyik csak akkor jelenik meg, ha a szükséges modul fut.
- A `sb-jobs` a széfbe fizeti a bért, akár fut a `sb-gringotts`, akár nem.
- A `sb-shops` a `sb-inventory` táskájából tölti fel a polcokat, a `sb-gringotts` számláin keresztül a széfből veszi el a fizetséget, a `sb-jobs` munkáiból vezet szakmai boltokat, és a pultjait a `sb-3rdeye` szemére teszi (a `/shop` nélküle is működik).
- A `sb-billboards` a `sb-school`-ból tölti fel a Házkupa-táblákat, ha az ott van.
- A `sb-auror` a `sb-3rdeye`-ra teszi az opcióit, a `sb-inventory`-n keresztül motoz, a `sb-gringotts`-on keresztül a széfből szedi be a bírságokat, a `sb-billboards` tábláira teszi a körözési plakátokat, és a `sb-admin` naplójába ír, mindegyiket csak akkor, ha az adott modul fut.

Egyik sem importálja a másik kódját. Ahol az egyik használja a másikat, a nyilvános API-n keresztül teszi, és előbb ellenőrzi, hogy ott van-e, ugyanúgy, ahogy [a te erőforrásaidnak is kellene](/build/your-first-resource#using-the-other-modules).

## Minden modulnak saját configja van

Azok a modulok, amelyeknek vannak beállításaik, az első futáskor létrehoznak egy `config/` mappát a saját erőforrásmappájukon belül. Minden fájl és minden mező megtalálható a [config kézikönyvben](/reference/config).

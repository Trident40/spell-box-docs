---
source: 71355b862c
---

# Mi az a Spell-Box?

A Spell-Box egy szerepjáték-keretrendszer az [ArcaneMP](https://github.com/arcane-mp)-hez, a Hogwarts Legacy többjátékos modjához. Bedobod a szervered `resources` mappájába, és máris megvan az alapja egy rendes RP-szervernek: fiókok, karakterek, pénz, tárgyak, munkák, egy iskola, egy bank, és egy API, amire a szervered többi részét építheted.

Olyasmit akartam, ami tényleg Roxfortnak *érződik*. Ezért a Spell-Boxban minden karakter diákként kezd. Beosztanak egy házba, órákra jársz, a sikeres órákkal varázslatokat tanulsz, pontokat nyersz (vagy veszítesz...) a házadnak, és leteszed az RBF-et és a RAVASZ-t. Ha végeztél, magad mögött hagyod Roxfortot, és kezdődik a felnőtt élet: munka, fizetés, egy széf a Gringottsban.

És a vizsgaeredményeid veled maradnak. Auror akarsz lenni? Akkor jobb, ha jó RAVASZ-od van Sötét varázslatok kivédéséből, Bűbájtanból, Bájitaltanból és Átváltoztatástanból.

## Mi van a dobozban

- **Saját fiókok.** Minden játékos kap egy állandó Spell-Box azonosítót (például `SB-7KQ2MX`), és ha akarod, egy teljes képernyős belépést jelszóval és PIN-kóddal a karakterválasztás előtt. Ha elveszted a géped, a karaktereid akkor is megmaradnak.
- **Karakterek.** Fiókonként több is, mindegyik saját kinézettel, élő karakterszerkesztőben elkészítve.
- **Iskolai élet.** Beosztás, egy magától futó iskolai nap, arany útvonal minden órához, varázslatokat tanító órák, házpontok, a Házkupa, vizsgák és ballagás. Mind a hét év belefér egy-két nap játékba.
- **Felnőtt élet.** Munkák rangokkal, fizetéssel és szolgálattal, egy állásbörze, főnökök, akik a munkahelyüket vezetik, bandák, egy Gringotts-széf és tárgyak egy táskában.
- **Szintek.** Minden karakter 1-ről 100-ra lép fel valódi játékkal (az AFK idő nem számít), egy szintlépési pillanattal, amire megéri várni.
- **Igazi varázslópénz.** Galleon, sarló és knút (17 sarló egy galleon, 29 knút egy sarló). Minden knútban tárolódik, így semmi nem kerekedik furcsán, és minden pénzmozgás naplózva van.
- **Beszéli a játékosaid nyelvét.** Angol, német, holland, spanyol, francia, olasz, magyar, lengyel, portugál, thai, török és norvég, játékosonként választható. Lásd: [Nyelvek](/core/languages).
- **Egy fejlesztői API, amit tényleg élvezni fogsz.** Fogj egy játékost, adj neki pénzt, állítsd be a munkáját, figyelj eseményekre. Minden típusos.
- **Nagy szerverekre készült.** MySQL / MariaDB connection poollal, kötegelt mentéssel és rendes migrációkkal. 300 karakter jóval egy tized másodperc alatt mentődik egy alap MariaDB-n.

## Egy csomó erőforrás, nem egy nagy massza

Van egy mag, ami a fontos dolgokat tartja, és minden más egy saját erőforrás, ami ráépül. Nem tetszik a karakterképernyő? Cseréld le a `sb-characters`-t. Csak felnőtteknek szóló szervert viszel? Hagyd ki a `sb-school`-t. Saját munkarendszert akarsz? Dobd ki a `sb-jobs`-ot, és írd meg a sajátodat ugyanarra az API-ra.

| Erőforrás | Mit csinál |
| --- | --- |
| [`sb-core`](/modules/sb-core) | A szíve: fiókok, karakterek, pénz, tárgyak, munkaadatok, jogosultságok, az adatbázis és az API. Minden más ezt igényli. |
| [`sb-ui`](/modules/sb-ui) | A HUD (életerő, lélegzet, erszény, hely, óra és az éppen zajló óra), értesítések, menük, szövegbevitel és folyamatjelző. |
| [`sb-login`](/modules/sb-login) | A teljes képernyős belépő-, regisztrációs és PIN-képernyő. |
| [`sb-characters`](/modules/sb-characters) | Karakterválasztás és a tükrös szerkesztő. |
| [`sb-school`](/modules/sb-school) | Roxfort: a beosztás, órák, vizsgák, házpontok és ballagás. |
| [`sb-spells`](/modules/sb-spells) | Melyik karakter milyen varázslatokat ismer, és a többi zárolása. |
| [`sb-jobs`](/modules/sb-jobs) | Szolgálat és fizetés, a Minisztérium állásbörzéje, és főnökök, akik a munkahelyüket vezetik. |
| [`sb-gringotts`](/modules/sb-gringotts) | A bank: befizetés, kivét, átutalás széfek között, kivonatok. |
| [`sb-inventory`](/modules/sb-inventory) | A táska (**I**): tárgyak, a viselt ruhák, gyorsmenü, ládák, utazóládák és a föld. |
| [`sb-leveling`](/modules/sb-leveling) | 1-től 100-ig terjedő szintek, valóban játékkal töltött időért. |
| [`sb-billboards`](/modules/sb-billboards) | Táblák, plakátok, hirdetmények és élő táblák bárhol a világban, a stáb helyezi ki őket. |
| [`sb-shops`](/modules/sb-shops) | Bolti pultok: minisztériumi boltok, egy munka által vitt boltok, és üzlethelyiségek, amiket a játékosok adásvételi okirattal vesznek meg és maguk vezetnek, kasszával, alkalmazottakkal és felvásárlási listával. |
| [`sb-3rdeye`](/modules/sb-3rdeye) | Tartsd lenyomva a bal Altot, és nézz valakire vagy valamire, hogy lásd, mit tehetsz vele: bemutatkozás, papírok felmutatása, pénz vagy tárgy átadása, munka felajánlása, házpontok adása. |
| [`sb-auror`](/modules/sb-auror) | Aurorok és a Varázsbűn-üldözési Járőrszolgálat: Incarcerous, elvezetés, motozás, pálcák, fogdák, Azkaban, bírságok, elfogatóparancsok, bűnügyi nyilvántartás és körözési plakátok, mind az Auror Irodából. |
| [`sb-admin`](/modules/sb-admin) | A stábmenü (F7) és egy webes panel: kitiltások, figyelmeztetések, bejelentések, megfigyelés, noclip, élő konzol és stábszerepek. |

Egyik sem nyúl bele a másik kódjába. Csak a nyilvános API-n és eseményeken keresztül beszélnek a `sb-core`-ral, és pontosan ugyanezt az API-t kapják a saját erőforrásaid is.

## Hogyan olvasd ezt a dokumentációt

Attól függ, ki vagy:

- **Szervert üzemeltetsz.** Kezdd a [Telepítés](/guide/installation) oldallal, aztán jöhet [Az első óra a szervereden](/guide/first-hour). A [config kézikönyv](/reference/config) és a [parancsok](/reference/commands) az a két oldal, ahová folyton visszatérsz.
- **Tudni akarod, hogyan működik.** [A nagy kép](/core/overview) és a szakasz többi része darabonként végigveszi a magot.
- **Erőforrást építesz.** Menj egyenesen [Az első erőforrásod](/build/your-first-resource) oldalra. Az [API szakasz](/api/) mindennek a teljes listája, amit meghívhatsz.

::: tip Amire szükséged lesz
Egy 1.18.2-es vagy újabb ArcaneMP szerver, Node 22.5 vagy újabb a szerver szkriptjeihez, és MySQL 8+ vagy MariaDB 10.6+. Ennyi.
:::

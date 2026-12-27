---
source: dbdda2ab43
---

# sb-auror

Rend és törvény a városodban. Az aurorok és a Varázsbűn-üldözési Járőrszolgálat Incarcerousszal megkötözhetnek embereket, karon fogva elvezethetik, átkutathatják őket, elvehetik a pálcájukat, aztán az **Auror Parancsnokságon** döntenek arról, mi legyen: figyelmeztetés, bírság, fogdacella vagy egy kis idő Azkabanban. Minden bekerül egy bűnügyi nyilvántartásba, ami az adatbázisban marad, a körözési plakátok pedig maguktól kikerülnek az sb-billboards tábláidra.

Kell hozzá az [sb-core](/modules/sb-core). Sokkal jobb lesz az [sb-3rdeye](/modules/sb-3rdeye) mellett (az összes kézzelfogható dolog ott van), az [sb-inventory](/modules/sb-inventory) mellett (átkutatás és lefoglalás), az [sb-gringotts](/modules/sb-gringotts) mellett (a bírság a széfbe is belenyúl) és az [sb-billboards](/modules/sb-billboards) mellett (körözési plakátok).

## Ki mit tehet

Alapból két munka a `jobs.json`-ból bűnüldözés. Minden jogkör egy rangtól nyílik meg, és bármelyiket áthelyezheted a `config/auror.json` fájlban:

| Jogkör | Auror Parancsnokság | Varázsbűn-üldözési Járőrszolgálat |
| --- | --- | --- |
| Megkötözés, elvezetés, átkutatás, fogdacellák, bírságok, nyilvántartás | Aurorgyakornok (0) | Járőrvarázsló (0) |
| Pálca elvétele | Aurorgyakornok (0) | Rangidős járőrvarázsló (1) |
| Azkabanba küldés | Auror (1) | soha |
| Elfogatóparancs kiadása | Rangidős auror (2) | Járőrkapitány (2) |
| Ügy megkegyelmezése | Az Auror Parancsnokság vezetője (3) | soha |

A tiszteknek szolgálatban kell lenniük (`/duty`), hacsak ki nem kapcsolod a `dutyRequired` beállítást. Minden testületet a legmagasabb rangú tag vezet. A [vezetői oldalon](/modules/sb-jobs#running-a-workplace) (`/boss`) vagy az Auror Főparancsnokság **Személyzet** lapján vehet fel, bocsáthat el és léptethet elő embereket.

## Az utcán

Tartsd a harmadik szemet valakin, aki elérhető közelségben van:

- **Incarcerous (megkötözés)**: egy rövid varázslás, aztán kötelek. Nem tud sétálni, varázsolni, és a táskájához sem nyúlhat. Ha megkötözve lép ki, megkötözve tér vissza oda, ahol volt.
- **Relashio (eloldozás)**: le a kötelekkel.
- **Vezetés karon fogva**: mögötted sétál, amíg el nem engeded.
- **Átkutatás**: látod az erszényét és a táskáját. A csempészáru (alapból egy Átkozott tárgy) bizonyítékként lefoglalható. A rangidős tisztek bármit lefoglalhatnak.
- **Pálca elkobzása / visszaadása**: nincs pálca, nincs varázslat.
- **Ügy megnyitása / Priusz megtekintése**: egyenesen a Parancsnokságra ugrik, vele kiválasztva.

Aki meg van kötözve, a **Szóköz** megnyomásával kapálózhat. Ez pár másodpercig tart, ötből egyszer sikerül, és két próbálkozás között szünet van. Elvezetés közben senki sem kapálózhat. A közelben (50 m-en belül) szolgálatban lévő tisztek értesülnek róla, ha valaki kiszabadul. Nem tetszik? Állítsd a `restrain.struggle` értékét `false`-ra.

Parancsok is vannak, arra az esetre, ha a szem épp nincs kéznél: `/incarcerous <id>`, `/relashio <id>`, `/escort <id>`, `/search <id>`, és a `/backup`, ami egy patrónust küld minden szolgálatban lévő tisztnek, és jelölőt tesz a térképükre.

## Az Auror Parancsnokság

A tisztek az **F5** billentyűvel vagy a `/auror` paranccsal nyitják meg. A billentyű a játék vezérlési beállításainál módosítható. Az **1** és **5** közötti számok lapot váltanak, a **/** a keresőre ugrik, az **Enter** jóváhagyja, az **Esc** bezárja a párbeszédablakot.

- **Ügyirat**. Válassz gyanúsítottat a városban lévők közül, távollévőnél add meg a polgárazonosítót vagy az ügyszámot. Jelöld be a vádpontokat, írj megjegyzést, majd válassz figyelmeztetést, bírságot, fogdát vagy azkabani büntetést. A bírság és a két büntetési idő menet közben összeadódik. Az ügyet csak az **ítéletlap** ellenőrzése után rögzíti a rendszer. A bírságot távollétben is először az erszényből, majd a széfből vonja le, szükség esetén mindkettőből. A tartozás bekerül az aktába. A távollévőt figyelmeztetheted vagy megbírságolhatod. Elzárás helyett az **Inkább körözést adok ki** lehetőséget kapod.
- **Körözött**: a nyitott elfogatóparancsok pergamenplakátokként. Adj ki újat indokkal és opcionális jutalommal, vagy vonj vissza egyet. Ha ügyet nyitsz valaki ellen, az elfogatóparancsai teljesülnek.
- **Nyilvántartás**. Név, polgárazonosító, ügyszám vagy körözési szám alapján a távollévőket is megtalálod. Az adatlap minden ügyet és körözést felsorol, összesíti a bírságokat, tartozásokat és azkabani ítéleteket. A vezetők kegyelmet adhatnak. Az ügy jelöléssel megmarad, a még fogva tartott személy kiszabadul.
- **Őrizet**: mindenki, aki cellában vagy Azkabanban van, mennyi idejük van még hátra, és egy gomb a korábbi szabadításhoz.
- **Személyzet** (csak a testület vezetőjének). Látod a városban lévő tagok rangját és szolgálati állapotát. Módosíthatod beosztottjaid rangját, elbocsáthatod őket, vagy a kezdő rangot ajánlhatod fel valakinek a városban. Ő a saját képernyőjén válaszol. A szokásos feltételek érvényesek, és futnia kell az [sb-jobs](/modules/sb-jobs) modulnak.

## Cellák és Azkaban

A büntetés csak a városban telik, így a kilépés nem segít. Aki túl messzire megy, azt visszaviszi a játék, és szól neki. A büntetés végén a szabadulási pontra kerül. Akit távollétében korábban kiengednek (kegyelem, **Őrizet**, `/release`), visszatéréskor ott találja magát a pálcájával.

A helyeket a stáb állítja be a játékban. Állj oda, ahova szeretnéd, és írd be:

```
/aurorplace azkaban                 where Azkaban prisoners are kept
/aurorplace release                 where people are let out
/aurorplace cell <name> [label]     a holding cell (add as many as you like)
/aurorplace remove <name>
/aurorplace list
```

Amíg nincs Azkaban és szabadulási pont, a Parancsnokság senkit sem küld oda, és ezt meg is mondja. A fogdába küldött ember abba a cellába kerül, amelyik a legüresebb.

Az `admin.auror` jogosultsággal rendelkező stáb megkapja a `/release <id>` parancsot (ki az őrizetből, le a kötelekkel, vissza a pálca) és a `/clearrecord <id or citizen id>` parancsot is (a nyilvántartás minden ügyét megkegyelmezi, és lezárja az elfogatóparancsokat).

## Körözési plakátok

Ha fut az sb-billboards, minden tábla, aminek a nevében szerepel a `wanted` szó, plakátokként mutatja a nyitott elfogatóparancsokat, és egy „senki sincs körözés alatt” hirdetményt, ha nincs ilyen. A szót a `billboards.match` beállítással változtathatod meg.

## Config

A `config/auror.json` a szerver első indításakor íródik meg. Alább azok a részek vannak, amikhez a legvalószínűbb, hogy hozzányúlsz, minden mező pedig megtalálható a [config kézikönyvben](/reference/config#auror-json).

| Beállítás | Alapérték | Mit csinál |
| --- | --- | --- |
| `key` | `"f5"` | Megnyitja a Parancsnokságot. Az F9 és az F12 nem használható. |
| `dutyRequired` | `true` | Csak szolgálatban működik. |
| `forces` | auror, mlep | Mely munkák számítanak bűnüldözésnek, és melyik rangtól nyílik meg az egyes jogkör. |
| `reach` | `250` | Milyen közel kell lenned a kézzelfogható dolgokhoz, centiméterben. |
| `restrain.castMs` | `1500` | Mennyi ideig tart az Incarcerous. |
| `restrain.struggle` / `breakChance` / `struggleCooldown` | `true` / `0.2` / `30` | Kiszabadulás kapálózással. |
| `restrain.keepOnLogout` | `true` | A kilépés nem old el. |
| `search.contraband` | `["dark_artefact"]` | Tárgyak, amiket bármelyik tiszt lefoglalhat. |
| `search.seizeAnythingFrom` | `2` | A rang, amelyik bármit lefoglalhat. `-1`, ha senki. |
| `cells.maxMinutes` / `defaultMinutes` | `15` / `5` | A fogdacella korlátai. |
| `azkaban.maxMinutes` | `60` | A leghosszabb azkabani büntetés. |
| `fines.max` | `"1000g"` | A legnagyobb bírság egy ügyben. |
| `fines.mode` | `"vanish"` | A `"vanish"` kiveszi a bírságokat a játékból, a `"treasury"` egy minisztériumi kincstárban tartja őket, amit a Parancsnokság lát. |
| `fines.fromVault` | `true` | A maradékot a Gringottsból veszi el, ha kiürül az erszény. |
| `charges` | 12 vádpont | Minden vádpont a bírságával és az azkabani perceivel. Adj hozzá sajátokat. |
| `warrants.maxReward` | `"500g"` | A legnagyobb jutalom egy elfogatóparancson. |
| `billboards.enabled` / `match` | `true` / `"wanted"` | Plakátok az sb-billboards tábláin. |
| `backup.seconds` | `180` | Mennyi ideig marad a térképen egy erősítéskérő jelölő. |

## Fejlesztőknek

Más erőforrások a [`getAuror()`](/api/auror) segítségével férnek hozzá mindehhez: megnézhetik, meg van-e kötözve valaki, ügyet nyithatnak, elfogatóparancsot adhatnak ki, nyilvántartást olvashatnak. Az [események](/reference/events#auror) szólnak, amikor valakit megkötöznek, vád alá helyeznek, bezárnak vagy kiengednek.

A hivatal visszahívásokkal éri el a szervert. A 0.2.35 új hívásai a `sb-auror:search`, `sb-auror:promote`, `sb-auror:dismiss` és `sb-auror:recruit`. Az adatlap az `online` és `totals` mezőt is visszaadja. Két migráció automatikusan lefut. A `006_lookups` indexeli a keresést és a körözési listát, a `007_pending` megjegyzi a távollétben szabadultakat.

Minden tiszti művelet bekerül az [sb-admin](/modules/sb-admin) tevékenységnaplójába is, a [`getAdmin().log()`](/api/admin#log) hívással.

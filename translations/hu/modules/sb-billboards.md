---
source: 602e1ce5ce
---

# sb-billboards

<div class="api-meta"><span class="tag server">Szerver</span><span class="tag client">Kliens</span></div>

Tegyél ki saját táblákat, plakátokat, hirdetményeket és élő táblákat bárhova a világban. Csak a stáb.

A kihelyezés olyan, mint az építés egy túlélőjátékban: nyisd meg a panelt, válaszd ki, mi kerüljön a táblára, nyomd meg a **Place in the world** gombot, és egy ragyogó arany körvonal követi a célkeresztedet. Falon laposan fekszik, padlón felállva áll, a mennyezetről pedig lelóg. Forgasd az egérgörgővel, méretezd át, told feljebb vagy lejjebb, kattints, és máris mindenki látja. Célzás közben a valódi modellt is látod, rajta a képpel (ezt csak te látod).

A háttérben minden tábla egy modell, amit a szerver mindenkinek létrehoz, és minden játékos játéka az ArcaneMP `Billboards` API-jával (1.18.2+) festi rá a képet. Az anyag megtartja a játék saját megvilágítását, így úgy néz ki, mintha mindig is ott lett volna.

<figure>
  <img src="/img/billboard-placing.jpg" alt="Tábla kihelyezése: az irányítási sáv" loading="lazy">
  <figcaption>Egy tábla kihelyezése. A sáv megmondja, mihez tapad és mekkora.</figcaption>
</figure>

## Mit mutathat egy tábla

| Fajta | Mi ez | Formátumok |
| --- | --- | --- |
| **Design** | Az egyik beépített tábla, a panelből kitöltve: Notice (hirdetmény), Wanted poster (körözési plakát), Shop sign (bolti cégér), a Reggeli Próféta címlapja, a Házkupa állása (élőben). Animáltak (gyertyafény a pergamenen, fényt elkapó aranyfüst, mozgó fényképek, homok pereg a házak homokóráiba). Vedd ki a pipát az *Animated* elől egy állóképhez. | - |
| **Picture link** | Saját kép a webről, link alapján. Az Imgur oldallinkek is működnek (albumnál nyisd meg a képet, és annak a saját linkjét másold ki). | PNG, JPEG, **GIF (animált)**, WebP, SVG, AVIF, BMP. Az Imgur `.gifv` és a rövid `mp4`/`webm` klipek hang nélkül, ismétlődve játszódnak le. |
| **Server image** | Egy fájl a szervered `sb-billboards/images/` mappájában. Új fájl hozzáadása után indítsd újra az erőforrást. | PNG, JPEG, BMP (ezeket tölti be a játék sima textúraként, így itt nincs animált GIF: ahhoz használj képlinket) |
| **Web page** | Bármilyen `https://` oldal, élőben kirajzolva. Senki sem tud rákattintani. | Bármi, amit az oldal csinál |

<figure>
  <img src="/img/billboard-designs.jpg" alt="Az öt beépített táblatéma" loading="lazy">
  <figcaption>A beépített designok: hirdetmény, körözési plakát, Reggeli Próféta, bolti cégér és az élő Házkupa.</figcaption>
</figure>

A kép formája számít: egy 2:1-es kép egy 2:1-es táblán jól néz ki, egy négyzetes viszont levágódik (vagy fekete sávokat kap, ha a *Whole picture* lehetőséget választod).

## Táblamodellek (ezt olvasd el először)

Egy táblához kell egy modell a játékból, ami képet tud hordozni: egy cégér, egy festmény, egy plakát. A Spell-Box nem hoz magával modellútvonalakat, mert inkább azt szeretném, hogy olyanokat válassz, amik tényleg léteznek a te buildedben, mint hogy egy tippben bízz. Tíz másodperc az egész:

1. `/billboard` → **Models** → **Pick from the world**.
2. Célozz meg egy cégért vagy egy festményt, ami a világ része (egy kék doboz mutatja, mit fogtál be), és kattints.
3. Adj neki nevet, és nyomd meg a **Save model** gombot.

A Spell-Box kiolvassa a modellt és a méretét a játékból, és kitalálja, merre néz. Ha egy kihelyezett tábla fordítva jön ki, nyomd meg a **Flip** gombot a modellen; ha nem jelenik meg a kép, próbáld ki a többi textúranevet (`Diffuse Map` a cégéreknél, `Diffuse` a festményeknél) vagy az 1-es slotot. Ha javítasz egy modellt, minden tábla vele mozog, ami azt használja, így sosem kell újracsinálnod őket.

<figure>
  <img src="/img/billboard-model.jpg" alt="Egy táblamodell szerkesztése" loading="lazy">
  <figcaption>Egy világból kiválasztott modell. A Flip megjavítja azt, ami fordítva jön ki.</figcaption>
</figure>

A modelleket a `config/billboards.json` fájlba is beírhatod, ha verziókezelésben szeretnéd tartani őket.

## Irányítás kihelyezés közben

| Gomb | Mit csinál |
| --- | --- |
| Bal egérgomb / Enter | Kihelyezés |
| Shift + bal egérgomb | Kihelyezés, és még egy ugyanilyen |
| Egérgörgő, Q / E | Forgatás (Shifttel 1°-onként) |
| Z / X | Kisebb / nagyobb |
| R / F | Emelés / süllyesztés (Shifttel 1 cm-enként) |
| G | Felületekhez tapadás be/ki (kikapcsolva a levegőben tartja előtted) |
| T | Forgatás és magasság visszaállítása |
| Alt lenyomva | Sétálj körbe anélkül, hogy kilépnél az eszközből |
| Jobb egérgomb / Backspace | Mégse |

A karaktered nem mozog és nem varázsol kihelyezés közben (a kamera igen), így a kattintások nem lőnek varázslatot a falba.

A körvonal jó helyen aranyszínű, rögzítési felület nélkül piros, kézzel kikapcsolt illesztésnél lila. Mozgatáskor halvány vonal mutat a tábla jelenlegi helyére.

## A panel

A `/billboard` nyitja meg a panelt. A **Boards** távolság szerint listázza a táblákat a legközelebbitől, az Edit, Move, Copy és Take down műveletekkel. A kereső (`/`) név, tartalom, modell, azonosító és térkép alapján keres. A **New board** lapon kitöltheted az adatokat, és kirakás előtt élőben látod az eredményt. A **Models** a használható térhálókat sorolja fel.

<figure>
  <img src="/img/billboard-panel.jpg" alt="A táblák panelje" loading="lazy">
  <figcaption>/billboard: minden tábla, a legközelebbivel kezdve.</figcaption>
</figure>

<figure>
  <img src="/img/billboard-edit.jpg" alt="Egy tábla szerkesztése élő előnézettel" loading="lazy">
  <figcaption>Egy tábla szerkesztése, jobb oldalon élő előnézettel.</figcaption>
</figure>

### Kint lévő táblák módosítása

- **Edit** (vagy nézz a táblára, és írd be a `/billboard` parancsot). Módosíthatod a tartalmat, a nevet és a méretet. Az **Adjust where it hangs** helyben 15°-kal jobbra vagy balra forgatja, megfordítja, illetve 10 cm-rel feljebb vagy lejjebb teszi a táblát.
- A **Move** felveszi a táblát az elhelyezőeszközzel. A **Copy** egy másolatot helyez el.
- Az **Undo** (fent vagy Ctrl+Z a panelen) sorban visszavonja a kihelyezést, szerkesztést, mozgatást és levételt. A visszaállított tábla megtartja az azonosítóját. Minden stábtag külön, `undoSteps` hosszú előzménylistát kap, amely kilépéskor vagy szerverújraindításkor törlődik.
- Az űrlap gépelés közben ellenőriz. A félkész tábla a panel újrarajzolásakor és lapváltáskor is megmarad.
- A hivatkozás beillesztésekor a panel betölti a képet, jelzi, hogy működik-e és mekkora, majd kiválasztja a megfelelő formát. Figyelmeztet a lejáró (Discord) és a közvetett linkekre (Google-találatok, Pinterest, Drive).

## Parancsok

| Parancs | Ki | Mit csinál |
| --- | --- | --- |
| `/billboard` (vagy `/billboards`, `/bb`) | `admin.billboards` | Megnyitja a panelt. Ha előtte egy táblára nézel, egyenesen azon a táblán nyílik meg. |
| `sbbillboards list` | szerverkonzol | Minden tábla az azonosítójával |
| `sbbillboards remove <id>` | szerverkonzol | Levesz egyet |

Az `admin` szerepnek már megvan az `admin.*`, így az adminoknak ez is megvan.

## Hogyan jutnak el a táblák a játékosokhoz

Belépéskor a játék egyszer megkapja az összes táblát, utána csak a változásokat. Kis csoportokban rajzolja ki őket a legközelebbitől, így a forgalmas utcák sem akadoznak. A szerverképek hatótávja `drawDistance`, az élő tábláké `webRange`. Egyszerre legfeljebb `clientBudget` tábla látszik és `maxLivePages` élő oldal fut. A már látható táblák kis ráhagyással tűnnek el, így a határon nem villognak.

Mozgatáskor és átméretezéskor a meglévő térháló mozdul, a kép megmarad. Csak forgatáskor vagy térképváltáskor jön létre újra.

## Config

`config/billboards.json` (az első indításkor alapértékekkel íródik meg):

| Beállítás | Alapérték | Mit csinál |
| --- | --- | --- |
| `maxBoards` | `200` | A legtöbb tábla a szerveren. Minden játékos játéka legfeljebb 256 egyedi textúrát rajzol, az összes erőforrást együtt számolva. |
| `allowImageLinks` | `true` | A stáb használhat képeket link alapján. |
| `allowUrls` | `true` | A stáb tehet külső weboldalakat a táblákra. |
| `streamRange` | `30000` | Az ennél közelebbi (cm) játékosok megkapják a tábla modelljét. |
| `drawDistance` | `20000` | Ezen túl (cm) a játékosok nem rajzolják a táblát. A `0` sosem áll le. |
| `webRange` | `3000` | Az élő táblák (designok, képlinkek, weboldalak) csak az ennél közelebbi (cm) játékosoknál futnak. Minden élő tábla egy kis böngésző a háttérben, úgyhogy tartsd mérsékelten. A szerverképekre ez nem vonatkozik. |
| `collision` | `true` | A játékosok nekimennek a tábláknak. |
| `ghostMesh` | `true` | Célzás közben a kihelyező a valódi modellt is lássa, ne csak a körvonalat. |
| `houseCupSeconds` | `60` | Milyen gyakran nézik meg a Házkupa-táblák az állást. A `0` kikapcsolja. |
| `clientBudget` | `200` | Az egyszerre kirajzolt táblák felső határa játékosonként, a legközelebbiektől kezdve. Hagyj helyet más erőforrásoknak, mert együtt 256 saját textúrát használhatnak játékosonként. |
| `maxLivePages` | `24` | Az egyszerre futó élő táblák (tervek, képhivatkozások, weboldalak) maximuma játékosonként, a legközelebbiektől kezdve. |
| `undoSteps` | `20` | Ennyi saját módosítást vonhat vissza minden stábtag. A `0` kikapcsolja a visszavonást. |
| `models` | `{}` | Táblamodellek név szerint: `{ "mesh", "slot", "parameter", "size": { "width", "height", "depth" }, "pivotUp", "faceYaw", "material"? }` |

A játékban kihelyezett táblák és kiválasztott modellek az adatbázisban vannak (`sb_billboards`, `sb_billboard_models`). A teljes config kézikönyv [a config oldalon](/reference/config#billboards-json) található.

## Fejlesztőknek

Más erőforrások is kitehetnek, módosíthatnak és levehetnek táblákat. Lásd: [a Billboards API](/api/billboards).

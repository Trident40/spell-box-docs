---
source: 5fa2de6493
---

# sb-characters

<div class="api-meta"><span class="tag server">Szerver</span><span class="tag client">Kliens</span></div>

Karakterválasztás és karakterkészítés. Belépéskor vagy a `/logout` után teljes képernyőn látod a karakterkártyákat, az utoljára használt már ki van jelölve. Nyilakkal, számokkal, Home/End billentyűvel vagy egérrel választhatsz. Törléshez nyomd meg a ✕ vagy a `Delete` gombot, majd négy másodpercen belül újra. A készítés négy lépése az adatok, a külső, a beosztás és a roxforti levél. Ha az idősebb diákok kihagyhatják az iskolát, a Minisztérium ír nekik.

<figure>
  <img src="/img/character-select.jpg" alt="Karakterválasztás" loading="lazy">
  <figcaption>Karakterválasztás.</figcaption>
</figure>

## A tükör

Az „**A kinézeted**” lépésben a képernyő közepe állótükörré válik. A kamera azonnal mutatja a változásokat a karaktereden. Húzással vagy a `Q` / `E` nyomva tartásával forgathatod, görgetéssel az egész alakról az arcra közelíthetsz, vagy válaszd a *Lepj meg* gombot. A *Visszavonás* (vagy `Ctrl+Z`) akár 40 lépést visszavon, a *Kezdjük elölről* visszaállítja az eredeti külsőt.

<figure>
  <img src="/img/looking-glass.jpg" alt="A tükör, frizuraválasztás közben" loading="lazy">
  <figcaption>Frizuraválasztás a tükörben.</figcaption>
</figure>

Hogy mit változtathatsz, azt a játék saját karakterszerkesztője adja, így az új lehetőségek maguktól megjelennek, amikor az ArcaneMP hozzáadja őket:

- **Testalkat**: a test és a kiinduló alap
- **Arc**, **Arcbőr**, **Szem**, **Szemöldök**, **Jelek**
- **Haj**: frizura és szín, a játék előre beállított színeiből vagy bármilyen színből, amit szeretnél
- **Arcszőrzet** és **Szemüveg**
- **Hang**: első vagy második hang és a hangmagasság, egy mintamondattal
- **Utolsó simítások**: minden más, amit a játék kínál

A kész kinézet az új karakterrel együtt megy el, és a `sb-core` menti. A [kinézetek](/core/characters#looks) részben megnézheted, hogyan tárolódik, és hogyan változtathatod meg később.

## A Beosztás és a levél

<figure>
  <img src="/img/sorting.jpg" alt="A Beosztás lépés" loading="lazy">
  <figcaption>A Beosztás.</figcaption>
</figure>

A `sorting` beállítás értéke a [`school.json`](/reference/config#school-json) fájlban határozza meg, mit látsz az „**A Beosztás**” lépésben. Megjelenhet a Teszlek Süveg döntése, a Süveg kérdései, a négy választható ház vagy egy üzenet arról, hogy egy professzor személyesen oszt majd be. Ezután jön a levél. Az *Elfogadás és kezdés* rögtön az ébredési hely kiválasztásához visz, nem kell újra a kártyára kattintanod.

A `"sorting": "quiz"` beállításnál a Süveg egyenként teszi fel a kérdéseit. Kattints egy válaszra, vagy nyomd meg a hozzá tartozó számot. A *Vissza* gombbal az előző kérdéshez léphetsz. Az utolsó válasz után a Süveg elgondolkodik, majd kihirdeti a házat. Ha a levél előtt még egyszer megpróbálnád, válaszd az *Újra a Süveg alá ülök* gombot.

<figure>
  <img src="/img/sorting-quiz.jpg" alt="A Teszlek Süveg egyik kérdése" loading="lazy">
  <figcaption>A Süvegnek van néhány kérdése.</figcaption>
</figure>

<figure>
  <img src="/img/sorting-verdict.jpg" alt="A Teszlek Süveg kihirdeti a házat" loading="lazy">
  <figcaption>Akkor legyen…</figcaption>
</figure>

A [`sorting.json`](/modules/sb-school#the-sorting-hat-s-questions) fájlban állíthatod be a kérdéseket és azt, hogy az egyes válaszok melyik háznak kedveznek.

<figure>
  <img src="/img/letter.jpg" alt="A roxforti levél" loading="lazy">
  <figcaption>Örömmel értesítünk...</figcaption>
</figure>

## A helyszín

Amíg valaki karaktert választ vagy készít, egy szép helyre kerül: alapból az első Hop-lánghoz kint a Roxforti-völgyben, amit a játék ismer (Falbarton Castle, aztán még néhány másik), aranyórában. Amint kiválasztott egy karaktert, oda kerül, ahol [felébredni](#waking-up) választott.

Saját helyet szeretnél? Menj oda bármelyik karakterrel, és írd be a `/creatorspot` parancsot (ehhez az `admin.creator` jogosultság kell, ami az adminoknak megvan). A pontos helyet és azt, hogy merre nézel, a `config/creator.json` fájlba menti.

## Felébredés

Miután kiválasztották a karaktert, a játékosok eldöntik, hol ébrednek fel.

<figure>
  <img src="/img/wake-up.jpg" alt="Annak kiválasztása, hol ébredj fel" loading="lazy">
  <figcaption>Hol akarsz felébredni?</figcaption>
</figure>

- **Ahol abbahagytad.** A Spell-Box megjegyzi, hol volt minden karakter a nyílt világban. Pár másodpercenként feljegyzi a helyüket, és percenként, valamint kilépéskor elmenti. A dungeonokat és a többi pályát nem jegyzi meg, így aki egy ilyenben lép ki, ott ébred, ahol utoljára kint volt.
- **A klubhelyiséged**, azoknak a diákoknak, akiket már beosztottak.
- **Bármelyik hely, amit beállítasz**: egy Hop-láng a neve alapján, vagy egy pontos hely. Alapból ez Roxmorts mindenkinek, és a Nagyterem a diákoknak.

Minden karakternél a legutóbbi ébredési hely van kijelölve. A számok azonnal választanak, a Backspace vagy az Esc visszavisz a karakterekhez. Egyetlen lehetőségnél kimarad ez a képernyő. Az [sb-auror](/modules/sb-auror) fogdájában vagy Azkabanban lévők egyből a cellájukba kerülnek. Csak a térképen megtalált hopp-hálózati lángok jelennek meg.

A játék a kiválasztott pont alatti padlóra teszi a karaktert, és ott tartja, amíg a helyiség be nem töltődik. Így a kastély magasabban fekvő részei, például a hálótermek, tornyok és klubhelyiségek is használhatók. Aki seprűn ülve lépett ki, sérülés nélkül esik a földre.

A chatből a `/play <slot>` ott ébreszti fel őket, ahol abbahagyták, a `/play <slot> <where>` pedig egy másik helyet választ az azonosítója alapján: `last`, `common_room`, vagy egy saját helyed, ami nem Hop-láng.

### Helyek beállítása

Menj a helyre, és írd be: `/spawnspot add <id> <name>`, például `/spawnspot add leaky_cauldron The Leaky Cauldron`. A helyet és azt, hogy merre nézel, a `config/spawns.json` fájlba menti. A `/spawnspot list` megmutatja őket, a `/spawnspot remove <id>` pedig eltávolít egyet. Ehhez az `admin.spawns` jogosultság kell, ami az adminoknak megvan.

Egy helyet fenntarthatsz diákoknak vagy végzetteknek, bizonyos munkáknak (egy Auror Parancsnokság-beli helyet az `auror` munkának), vagy egy jogosultsággal rendelkező fiókoknak. Minden a [`spawns.json`](/reference/config#spawns-json) leírásában van.

Az utolsó helyek egy saját táblában vannak, a `sb_character_spawns`-ban, karakterenként egy sor.

## A kamera beállítása

A tükör a képernyő közepén van, és a kamera ott keretezi a karaktert. Ha fal van a kamera mögött, magától közelebb jön, és szélesebbre állítja a látószöget.

Ha a karaktered furán áll, nyisd meg a szerkesztőt a játékban, és nyomd meg az `F7`-et. Húzogasd a csúszkákat, amíg szépen nem áll a tükörben, az *Egész alak* és a *Közeli* nézetben is, aztán nyomd meg a *Másolás a creator.json-hoz* gombot, és illeszd be az eredményt a `config/creator.json` fájlba. Az erőforrás indításakor olvassa be.

| Mező | Jelentése |
| --- | --- |
| `dist` | Milyen messze áll a kamera a karakter előtt, centiméterben. |
| `height` | Milyen magasan van a kamera, centiméterben a játékos origója fölött. |
| `pitch` | Dőlésszög, fokban. A negatív lefelé néz. |
| `fov` | Vízszintes látószög, fokban. Minél kisebb, annál közelebbi. |
| `shift` | Balra (negatív) vagy jobbra tolja a karaktert a képernyőn, centiméterben. |

Az egész fájl megtalálható a [config kézikönyvben](/reference/config#creator-json).

## Parancsok

A `/logout` és a `/spawnspot` kivételével ezek mind működnek, mielőtt karaktert választottál volna.

| Parancs | Mit csinál |
| --- | --- |
| `/characters` | Kilistázza a karaktereidet (és megnyitja a képernyőt). |
| `/newchar <first> <last> [male\|female] [mature] [house]` | Karakter készítése a chatből. |
| `/play <slot> [where]` | Játék egy karakterrel, ha akarod, máshol ébredve (`last`, `common_room` vagy egy hely azonosítója). |
| `/deletechar <slot> confirm` | Egy karakter törlése, végleg. |
| `/logout` | Vissza a karakterválasztáshoz. |
| `/creatorspot` | Stáb: ahol állsz, az lesz a karakterképernyő helyszíne. |
| `/spawnspot add <id> <name>`, `remove <id>`, `list` | Stáb: a helyek beállítása, ahol a játékosok felébredhetnek. |
| `/sbcheck` | Kiírja a chatbe, melyik képernyő fogja (ha bármelyik) az egeredet és a billentyűzetedet. |

## Lecserélés

A férőhelyeket, névellenőrzést, házat és mentést a `sb-core` és az `sb-school` kezeli. Ez az erőforrás csak a képernyőket mutatja és a választást továbbítja, így könnyen átírhatod más külsőhöz.

Ha megtartod a kliensszkriptet, és csak az oldalt cseréled, a tükör három további üzenetet használ. Az oldal `creatorUndo` és `creatorReset` üzenetet küld. A kliens válasza `creatorHistory` (a `{ undo, changed }` jelzi a visszavonható lépések számát és azt, hogy változott-e a külső), így engedélyezheted a gombokat.

A karakterlista ezen a képernyőn 30 másodpercig marad a gyorsítótárban, változáskor azonnal törlődik. Az ébredési helyeket egyszer kéri le a játék, így választáskor nem olvassa háromszor ugyanazokat a sorokat. Lásd [Beépített modul cseréje](/build/replacing-a-module).

---
source: 6bc6db8e11
---

# sb-shops

<div class="api-meta"><span class="tag server">Szerver</span><span class="tag client">Kliens</span></div>

Pultok, amikhez a játékosok odasétálnak, és elköltik a galleonjaikat. Háromféle van:

- **Minisztériumi boltok.** A stáb helyezi ki őket, és egy árlistából töltik fel a polcokat. Az áru sosem fogy el, a pénz pedig kikerül a gazdaságból, így az alapvető dolgokra jók: édesség, pergamen, egy-két Wiggenweld.
- **Munkához kötött boltok.** Egy munka viszi őket a `jobs.json`-ból (a Patika, a Három Seprű, a pálcakészítő). Bárki, aki abban a munkában van, feltöltheti a polcokat a táskájából, a magasabb rangúak állítják az árakat, a bevétel pedig a főnöké. A főnök a pult **Személyzet** lapján vehet fel, léptethet elő, fokozhat le és bocsáthat el embereket az sb-jobs `/boss` oldalával azonos szabályok szerint.
- **Okirattal vett boltok.** Üres üzlethelyiségek, amelyeknek az okirata eladó. Aki megveszi, az lesz a **Tulajdonos**: ő tölti fel, ő állítja az árakat, saját személyzetet vesz fel, és övé a kassza. Az okiratot továbbadhatja valaki másnak egy áron, vagy visszaadhatja a Minisztériumnak.

Egy munkához kötött vagy okirattal vett boltban minden eladás a bolt saját kasszájába kerül, a Minisztérium kereskedelmi illetékével csökkentve (alapból 5%). A kasszához napló tartozik, így a tulajdonos látja, ki mit adott el, és ki vett ki pénzt.

## A pultnál

Tartsd lenyomva a bal Altot, és nézz a pultra (sb-3rdeye), vagy állj oda, és írd be a `/shop` parancsot.

| Lehetőség | Ki látja |
| --- | --- |
| Polcok böngészése | Mindenki (üres helyiségben nem) |
| Eladás a boltnak | Mindenki, amikor a bolt felvásárol valamit |
| Hátsó szoba | A bolt személyzete és az `admin.shops` jogosultsággal rendelkező stáb |
| Okirat elolvasása | Mindenki, eladó helyiségekben |

A pult oldalán annyi fül van, amennyihez jogod van: **Polcok** (egy kosár, fizetés az erszényedből vagy a Gringotts-széfedből), **Felvásárlás**, **Hátsó szoba** (áru a táskádból, árak, a felvásárlási lista, a Nyitva/Zárva tábla), **Kassza**, **Személyzet** és **Okirat**.

Az árak aranygalleonban, ezüstsarlóban és bronzknútban látszanak. Az ármező mentés előtt kiírja a megadott összeget („5 galleon, 3 sarló”).

Kattintással egyet, Shift-kattintással ötöt teszel a kosárba, jobb kattintással egyet visszateszel. Soronként van **−** / **+** és mennyiségmező. A kosár jelzi a maradékot vagy a hiányt. A **Felvásárlás** lapon ugyanez a választó van **Mind** gombbal. Az eladás gomb mutatja a bevételt.

Az `1` és `6` közötti számok lapot váltanak, a `/` a polcokon keres, az `Esc` bezárja a pultot. Akinél nyitva van, azonnal lát minden vételt, eladást és feltöltést.

<figure>
  <img src="/img/shop-shelves.jpg" alt="A pult: polcok és egy kosár" loading="lazy">
  <figcaption>A pult. Töltsd meg a kosarat, aztán fizess az erszényedből vagy a széfedből.</figcaption>
</figure>

<figure>
  <img src="/img/shop-stock.jpg" alt="A hátsó szoba: áru a táskádból" loading="lazy">
  <figcaption>A hátsó szoba. Pakold ki a dolgokat a táskádból, és állítsd be az árakat.</figcaption>
</figure>

## Ki mit tehet

| | Bolti kisegítő | Boltos | Üzletvezető | Tulajdonos / főnök |
| --- | --- | --- | --- | --- |
| Áru polcra tétele, visszavétele | ✓ | ✓ | ✓ | ✓ |
| Árak és a felvásárlási lista beállítása, a tábla megfordítása | | ✓ | ✓ | ✓ |
| A kassza és a naplója megtekintése, befizetés | | | ✓ | ✓ |
| Felvétel, előléptetés, lefokozás, elbocsátás (saját fokozat alatt) | | | ✓ | ✓ (munkahelyi főnökök az sb-jobs révén) |
| Pénz kivétele a kasszából, az okirat továbbadása vagy eladása | | | | ✓ |

A munkához kötött boltokban a rangok a munkából jönnek: a 0-s rang kisegítő, a magasabbak boltosok, a munka `isBoss` rangja pedig a főnök. Az `admin.shops` jogosultsággal rendelkező stáb bármelyik bolt polcait és személyzetét kezelheti, de senkinek a kasszáját nem ürítheti ki.

Az új dolgozók Bolti kisegítő fokozaton kezdenek, és el kell fogadniuk az ajánlatot. A Személyzet lapon bárki felmondhat. A munkához kötött boltokban a kisegítők csak olvashatják a listát, és saját felmondásgombjuk van.

Minden eladás, kifizetés és okiratmódosítás a könyvelési sorával egy tranzakcióban kerül az adatbázisba. Így a kassza és az előzmények egyeznek. Okiratonként egy ajánlat lehet nyitva.

<figure>
  <img src="/img/shop-till.jpg" alt="A kassza és a naplója" loading="lazy">
  <figcaption>A kassza. Minden eladás, az illeték, és hogy ki vett ki pénzt.</figcaption>
</figure>

## Eladás egy boltnak

A felvásárlási lista az, ahol a kézművesség és a bájitalfőzés bekapcsolódik: valaki főz tíz Edurus-főzetet, eladja a Patikának azon az áron, amit kínál, és a Patika polcra teszi őket. A bolt a kasszájából fizet (a minisztériumi boltok a semmiből), és egy sornak lehet korlátja („10 kell nekik”), vagy bármennyit átvehet.

<figure>
  <img src="/img/shop-deed.jpg" alt="Egy eladó bolt okirata" loading="lazy">
  <figcaption>Üres helyiség. Olvasd el az okiratot, és a tiéd lehet a rajta szereplő áron.</figcaption>
</figure>

## Parancsok

| Parancs | Ki |
| --- | --- |
| `/shop` | Megnyitja a pultot, ahol állsz |
| `/myshops` | A boltok, ahol dolgozol. Az üzletvezetők és feljebb bárhonnan elérik a kasszát és a személyzetet |
| `/shopadmin create` | Boltot helyez ki ott, ahol állsz (megkérdezi a fajtáját, az árlistát, a munkát vagy az okirat árát, és a nevét) |
| `/shopadmin list`, `open <id>` | Minden bolt; bármelyik bolt hátsó szobája megnyitható bárhonnan |
| `/shopadmin move <id>`, `rename <id> <name>`, `reach <id> <cm>`, `price <id> <amount>` | Egy játékban kihelyezett bolt módosítása |
| `/shopadmin setowner <id> <player>`, `evict <id>` | Okirat adása valakinek, vagy visszavétele (megkapja a kasszát és az okirat teljes árát, a polcok kiürülnek) |
| `/shopadmin remove <id>` | Egy bolt eltávolítása (előbb tedd ki a Tulajdonosát) |

Minden `/shopadmin` parancshoz az `admin.shops` jogosultság kell.

## Config

`config/shops.json`. Minden mező megtalálható a [config kézikönyvben](/reference/config#shops-json).

| Beállítás | Alapérték | Mit csinál |
| --- | --- | --- |
| `levy` | `0.05` | A Minisztérium része minden eladásból a munkához kötött és az okirattal vett boltokban (0 és 0,5 között). A `0` kikapcsolja. |
| `deedRefund` | `0.5` | Az okirat árának mekkora részét fizeti vissza a Minisztérium, ha egy Tulajdonos kiszáll. |
| `maxDeeds` | `1` | Hány okirata lehet egy karakternek. |
| `reach` | `300` | Milyen közel kell állnod a pulthoz, centiméterben. |
| `maxPrice` | `"10000g"` | A legtöbb, amibe bármi kerülhet. |
| `maxListings` | `40` | Sorok egy bolt polcain (és a felvásárlási listáján). |
| `defaultDeedPrice` | `"500g"` | Ennyibe kerül egy új okirat, ha a stáb nem ad meg mást. |
| `catalogues` | Mézesfalás, a Három Seprű, Scrivenshaft's, J. Pippin's Potions | Árlisták a minisztériumi boltokhoz: `{ "label": "...", "items": { "chocolate_frog": "7s" } }`. |
| `shops` | `[]` | Configba írt boltok, nem játékban kihelyezettek: `{ "id", "label", "kind", "spot": { "area", "x", "y", "z" }, "catalogue" \| "job" \| "deedPrice", "reach" }`. A helyhez használd a `/getloc` parancsot a pultnál. |

Az árak galleont, sarlót és knútot fogadnak: `"1g 2s 10k"`, `"7s"`, vagy egy egyszerű szám galleonban.

A kezdő árlisták pár olyan dolgot is árulnak, ami nincs benne az sb-core `items.json` fájljában, ezért az sb-shops hozzáadja őket: Bogoly Berti Mindenízű Drazséja, borsos ördögcukor, savanyú cukor, kopoltyúfűvíz, egy üveg tinta, valamint Edurus- és Maxima-főzet. Ha a te `items.json` fájlodban van azonos nevű tárgy, mindig az nyer.

## Fejlesztőknek

Más erőforrások feltölthetik a polcokat, fizethetnek a kasszákba, megállíthatnak egy eladást vagy módosíthatnak egy árat. A `shops` exporthoz lásd a [boltok API-t](/api/shops), a `shop:purchased`, `shop:sold` és `shop:deedChanged` eseményekhez pedig az [események kézikönyvét](/reference/events#shops).

Ha saját pultoldalt írsz, a polcok, kassza vagy személyzet változásakor a szerver `shops:refresh` üzenettel friss nézetet küld mindenkinek, akinél nyitva van a bolt.

---
source: f9ae81db8f
---

# sb-inventory

<div class="api-meta"><span class="tag server">Szerver</span><span class="tag client">Kliens</span></div>

A táskád, a ruhatárad, és a világ minden ládája és kincsesládája, egyetlen képernyőn. Nyomd meg az **I** gombot (a Controls menüben, a szervered nevét viselő részben átállíthatod), vagy írd be az `/inventory` parancsot. Mivel a játék saját tárgylistája le van tiltva, az I a miénket nyitja meg helyette.

<figure>
  <img src="/img/satchel.jpg" alt="A táska, a Tükör és egy iskolai láda" loading="lazy">
  <figcaption>A táska, a Tükör, és oldalt egy iskolai láda.</figcaption>
</figure>

A képernyőnek három része van:

- **A táska** bal oldalon. 40 hely, egy súlysáv, az erszényed, egy keresőmező és fülek, amikkel fajta szerint szűrhetsz (étel, bájitalok, könyvek, ruhák...).
- **A Tükör** középen. A karaktered élő tükörképe, minden viselhető dologhoz egy foglalattal: kalap, arc, nyak, kesztyű, talár, öltözet és pálca. Húzd a tükröt a forgatáshoz, és válts az egész alak, a derék és az arc között.
- **Az oldalpanel** jobb oldalon. Ami a közeledben van: egy láda, egy közös kincsesláda, vagy amit valaki a földön hagyott. Dobj dolgokat az üres részre, hogy ott hagyd őket.

A tükör alatt van a **gyorssáv**: a táska első öt helye, alapból az **5 6 7 8 9** gombokra kötve (az 1-4 már a varázslataidat dobja). Egy gombnyomással használod, ami abban a helyben van, anélkül, hogy bármit megnyitnál.

## Dolgok mozgatása

| Ezt csináld | És |
| --- | --- |
| Húzás | Mozgatás, halmozás vagy csere. Működik a táska, a foglalatok, a ládák és a föld között. |
| Shift + húzás | A köteg felének mozgatása. |
| Ctrl + klikk | Gyors mozgatás a másik oldalra (táska ↔ láda, vagy felvétel). |
| Dupla klikk | Használat, felvétel, levétel vagy felszedés. |
| Jobb klikk | Minden más: használat, felvétel, szétosztás, átadás, ledobás, vagy végleges eltüntetés (*Evanesco*). |
| Gyorsbillentyű (5-9) | Nyitott táskánál mutass egy tárgyra, hogy az adott helyre kerüljön. Máshol az oda rendelt tárgyat használod. |
| `/` vagy Ctrl + F | Keresés név, fajta és leírás alapján. Az Esc törli a keresést. |

A kereső melletti **Rendezés** egyesíti az azonos halmokat, és fajta, majd név szerint rendez. A gyorssáv változatlan marad. Az oldalsó panelen a **Mindet elvesz** mindent átvesz, ami elfér, akár egy túl nehéz halom egy részét is. Itt is van **Rendezés**. Ládáknál a **Egyezők elpakolása** a már meglévő halmokhoz teszi a nálad lévő egyező tárgyakat.

Húzás közben a súlysáv előre jelzi az eredményt („Még 2 kg fér el” vagy pirossal „300 g túlsúly”). A nem megfelelő vagy túlterhelt helyek már elengedés előtt pirosak. Osztáskor és átadáskor az **1**, **Fele** és **Mind** gombbal is választhatsz mennyiséget.

Aki ugyanazt a ládát vagy a földön ugyanazokat a dolgokat nézi, azonnal látja a változásokat. Amit kapsz, rögtön megjelenik a nyitott táskádban.

<figure>
  <img src="/img/satchel-menu.jpg" alt="Jobb klikk egy köpenyen a táskában" loading="lazy">
  <figcaption>Kattints jobb gombbal bármire a teljes listáért.</figcaption>
</figure>

Mindent a szerver ellenőriz. Az oldal csak kér; az sb-core dönt. Semmi sem duplázódik, akármilyen gyorsan kattint bárki, és az átadás előbb kiveszi a tárgyat a te táskádból, mielőtt az övébe érne (ha tele vannak a zsebei, egyenesen visszajön).

Akit Incarcerousszal megkötöztek ([sb-auror](/modules/sb-auror)), az belenézhet a táskájába, de semmit sem mozgathat, használhat, dobhat le, adhat át vagy vehet fel, amíg el nem oldozzák. A saját erőforrásaid ugyanezt a `player.metadata.get('restrained')` hívással ellenőrizhetik.

## A ruhák mostantól tárgyak

A játék saját Inventory és Gear oldalai ki vannak szürkítve (`blockGameMenus`), így csak a táskával öltözhetsz. A talárok, kalapok, sálak, mind igazi tárgyak: hordhatod, cserélheted, eladhatod, elveszítheted őket.

Amikor egy karakter először játszik ezzel, bármi van rajta, tárgyakká alakul, és rajta is marad (`takeWornClothes`), így senki sem lép be meztelenül. Utána az van rajtad, ami a foglalataidban van, és semmi más. Ha a játék a hátunk mögött átöltöztet, visszakerülsz a saját ruháidba.

A viselt ruhák alapból **csak a kinézetet** adják (`gearStats: false`): egy szép kalaptól nem jár extra védelem vagy tulajdonság. Állítsd `true`-ra, ha vissza akarod kapni a játék felszerelés-statisztikáit.

### wardrobe.json

A `config/wardrobe.json` a viselhető dolgok listája. A szerver első indításakor íródik meg egy kezdőkészlettel (iskolai talárok, házsálak, pár kalap, szemüveg, gyógynövénytanos kesztyű és így tovább). Minden bejegyzés egy játékbeli GearID-ra mutat:

```json
{
  "robe_traditional": { "label": "Traditional School Robe", "slot": "back", "id": "Back_001", "weight": 900 },
  "scarf_house": { "label": "Striped House Scarf", "slot": "neck", "id": "Neck_001", "weight": 200 }
}
```

A foglalatok: `head`, `face`, `neck`, `hands`, `back` (talárok és köpenyek), `outfit` (az egyenruha vagy öltözet alatta) és `wand` (egy pálca *stílusa*).

Nem tudod az azonosítót? Vedd fel a játékban, és írd be a `/wardrobe worn` parancsot, vagy keress a `/gearids scarf` paranccsal. Aztán a `/wardrobe add neck Neck_014 Woollen Scarf` hozzáadja neked a fájlhoz.

A játék néha hozzáfűz valamit egy azonosító végéhez (a `/wardrobe worn` kiírhatja, hogy `Outfit_002_Basic`). Ez ugyanaz a darab, mint az `Outfit_002`, és mindkét írásmód mindenhol működik. Bármi, amit valaki visel, és még nincs a fájlban, magától bekerül, a játékból vett rendes nevével („Common Victorian Garb”), így ritkán kell majd magadnak elnevezned dolgokat.

Az sb-core `items.json` fájljában bármelyik tárgynak adhatsz egy `gear` mezőt (`{ "slot": "head", "id": "Head_015" }`), és máris viselhető lesz. A viselhető dolgok nem halmozhatók.

## Ládák és a föld

Állj oda, ahova egyet szeretnél, és írd be:

```
/stash add gryffindor_trunks 30 personal Your school trunk house=gryffindor stage=student
/stash add ministry_chest 50 shared Evidence locker job=auror
/stash add flat_wardrobe 40 personal Wardrobe stage=adult
```

A `personal` azt jelenti, hogy mindenki saját, privát ládát kap azon a helyen. A `shared` egyetlen kincsesláda, amibe mindenki belenyúlhat. A `job=` és a `house=` egy munkához vagy egy házhoz köti, a `stage=student` vagy a `stage=adult` pedig a diákokhoz, vagy azokhoz, akik már elhagyták a Roxfortot (így a hálótermi ládák az iskolában maradnak, a felnőtt tárolók pedig a felnőtteké). Keverd őket, ahogy tetszik. A név az, amit a végére írsz, semmi sem kerül hozzá. A `/stash list` megmutatja őket, a `/stash remove <id>` eltávolít egyet (a tartalma megmarad, így ha ugyanazzal az azonosítóval visszarakod, minden visszajön).

A tárolók az adatbázisba kerülnek (`sb_stashes` és `sb_stash_items`). Az első változást azonnal menti, a gyorsan következőket nagyjából 750 ms múlva együtt, így nem ír minden rekesznél külön. Leálláskor minden függő módosítást kiír. Kilépéskor menti a saját ládáidat, majd felszabadítja a memóriájukat. A földön hagyott tárgyak `ground.minutes` perc érintetlenség után vagy újraindításkor eltűnnek.

## Tárgyképek {#item-pictures}

A táska minden tárgynál ebben a sorrendben próbálkozik:

1. `images/<item>.png` ennek az erőforrásnak a mappájában (dobd be a sajátjaidat, a git figyelmen kívül hagyja őket)
2. a tárgy `image` mezője az `items.json`-ból. A `cdn:items/drinks/wy_bottle_of_butterbeer.webp` azt jelenti: „az ikon-CDN-ről”
3. ruháknál a megfelelő kép az ikon-CDN-ről, GearID, nem és ház alapján kiválasztva
4. a saját kis vonalas ikonunk az adott foglalathoz vagy tárgyfajtához

A képek a **[hogwarts-icons](https://github.com/denizwp/hogwarts-icons) gyűjteményből valók, amit [denizwp](https://github.com/denizwp) készített**. Óriási köszönet neki, hogy összerakta, és hogy használhatjuk. A táska megnyitásakor egyenesen az ő CDN-jéről töltődnek be, és semmi sincs átmásolva ebbe a repóba. Állítsd az `icons.cdn` értékét `""`-ra, ha inkább nem használnád őket (vagy mutass a saját tükörszerveredre).

## Config

`config/inventory.json`:

| Beállítás | Alapérték | Mit csinál |
| --- | --- | --- |
| `maxWeight` | `25000` | Mennyit vihet egy karakter, grammban. A `0` azt jelenti, nincs korlát. A viselt ruhák nem számítanak bele. |
| `hotbar` | `5` | A táska első helyei közül hány a gyorssáv (0 és 10 között). |
| `gearStats` | `false` | `false`: a ruhák csak a kinézetet adják. `true`: megtartják a játék statisztikáit és tulajdonságait. |
| `blockGameMenus` | `true` | Kiszürkíti a játék saját Inventory és Gear oldalait. |
| `mirrorLight` | `1.8` | Milyen erősen van megvilágítva a karaktered a Tükörben. Az `1` a játék saját stúdiófénye. |
| `takeWornClothes` | `true` | A karakter első betöltésekor tárggyá alakítja, ami rajta van. |
| `giveReach` | `400` | Milyen közel kell lenned valamihez, hogy átadhasd, centiméterben. |
| `stashReach` | `250` | A `/stash` paranccsal elhelyezett ládák alapértelmezett hatótávja, centiméterben. |
| `icons.cdn` | `"https://cdn.tools.deniz.cyou/icons/"` | Honnan töltődnek a tárgyképek. A `""` kikapcsolja. |
| `ground.enabled` | `true` | Az emberek ledobhatnak dolgokat a földre. |
| `ground.reach` | `250` | Milyen közel kell lennie egy kupacnak, hogy lásd, centiméterben. |
| `ground.minutes` | `30` | Ennyi idő után tűnnek el az érintetlen kupacok. |
| `ground.slots` | `30` | Mennyi fér egy kupacba. |

## Parancsok

| Parancs | Ki | Mit csinál |
| --- | --- | --- |
| `/inventory` | mindenki | Megnyitja a táskát (az I is). |
| `/give <id> <slot> [count]` | mindenki | Átad valamit valakinek a közelben. |
| `/stash add\|remove\|list` | `admin.stashes` | Ládák és kincsesládák elhelyezése, eltávolítása és listázása. |
| `/gearids [filter]` | `admin.items` | A játék ruhaazonosítói. |
| `/wardrobe add <slot> <GearID> <label>` | `admin.items` | Valami viselhetővé tétele. |
| `/wardrobe worn` | `admin.items` | Ami most rajtad van, GearID-kként. |
| `/wardrobe check` | `admin.items` | Újra rád adja a táskádban lévő ruhákat, és pontosan kiírja a chatbe, mit utasított el a játék. |

## Fejlesztőknek

Bármi, amit a `player.items.add` vagy az `sb.items.define` segítségével hozzáadsz, magától megjelenik a táskában. A helyszintű mozgatások is a játékoson vannak: `player.items.at(slot)`, `take(slot, count)`, `put(item, slot)` és `move(from, to, count)` (lásd [a játékos API-t](/api/player#items)).

Ha magára a táskára van szükséged, ezt exportálja:

```ts
const inv = Imports('sb-inventory');

inv.equipment(player);              // { back: 'robe_traditional', neck: 'scarf_house' }
inv.equip(player, 12);              // put on what's in satchel slot 12
inv.unequip(player, 'head');        // back into the satchel
inv.weight(player);                 // grams

// A stash your resource opens itself, like a Gringotts vault or a shop's back room
inv.defineStash({ id: 'vault_713', label: 'Vault 713', personal: true, slots: 20 });
await inv.openStash(player, 'vault_713');
inv.closeStash(player, 'vault_713'); // when they walk away from the counter

inv.refresh(player);                // your resource changed their satchel: show it if it's open
await inv.flush();                  // write every trunk that's waiting to be saved
```

A `refresh(player)` frissíti a nyitott táskát, ha az erőforrásod észrevétlenül módosítja a tartalmát. A `flush()` kiírja a függő változásokat, mielőtt közvetlenül olvasnád az `sb_stash_items` táblát.

### Saját táskaképernyő készítése

A lap a következő visszahívásokkal éri el a szervert: `sb-inventory:open`, `move`, `quick`, `use`, `unequip`, `give`, `drop`, `destroy`, `side`, `sort`, `takeAll`, `stow`, `close`. Ha `{ diff: true }` beállítással nyitod meg, műveletenként csak a változásokat kapod (`delta`). Nyitott ablaknál a szerver `inventory:delta` üzenetet is küld közös láda változásakor vagy pénz érkezésekor. A jelző nélkül továbbra is a teljes `view` érkezik a régi képernyőknek. Bezáráskor küldj `close` üzenetet a frissítések leállításához.

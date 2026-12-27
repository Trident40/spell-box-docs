---
source: c57516f714
---

# sb-owlpost

<div class="api-meta"><span class="tag server">Szerver</span><span class="tag client">Kliens</span></div>

A baglyok leveleket és csomagokat visznek a karakterek között akkor is, ha a címzett épp nincs a játékban.

A Bagolyposta működéséhez futnia kell az `sb-core` és az `sb-ui` erőforrásnak. A csomagküldéshez add hozzá az `sb-inventory` modult. Az `sb-3rdeye` segítségével minden hivatalban közvetlenül elérheted a postát.

A megnyitáshoz nyomd meg az **P** billentyűt, vagy írd be az `/owl` vagy a `/letters` parancsot. Diákok és végzettek bárhol olvashatnak és írhatnak levelet. A billentyűt a vezérlési beállításoknál módosíthatod.

A saját polgári azonosítódat a `/me` paranccsal nézheted meg. A javaslatokban csak azok jelennek meg, akikkel már leveleztél.

A címzett polgári azonosítójával akkor is megcímezheted a levelet, ha az illető nincs a játékban. Beírhatod egy éppen játszó karakter vagy egy mentett levélből ismert levelezőpartner teljes nevét is. A névnek pontosan egyeznie kell, de a kis- és nagybetűk nem számítanak. Ha két név is egyezik, használd a címzett iratain szereplő azonosítót. A **Válasz** gomb a feladó azonosítójával címzi meg a válaszlevelet.

Egy levél díja 3 sarló, amit az erszényedből fizetsz. A bagolypostán legfeljebb négy köteget csatolhatsz a táskádból. Csomaggal a levéldíj helyett összesen 12 sarlót fizetsz. Átvétel előtt csinálj helyet a táskádban az egész csomagnak. Bárhol megnyithatod a levelet, majd válaszd a **Csomag átvétele** gombot. A levél törlése előtt vedd át a csomagot.

Játék közben minden küldeményről egy bagoly értesít. Visszatéréskor egyetlen értesítésben kapod meg az olvasatlan levelek számát. Ha már 50 leveled van, a legrégebbi olvasott, csomag nélküli levél adja át a helyét az újnak. Ha nincs ilyen, a feladónál marad a postaköltség és az összes tárgy.

## Parancsok

| Parancs | Jogosultság | Hatás |
| --- | --- | --- |
| `/owl` | Mindenki a játékban | Megnyitja a bagolypostát. |
| `/letters` | Mindenki a játékban | Ugyanazt teszi, mint az `/owl`. |
| `/owlpost add <label>` | `admin.owlpost` | Hivatalt helyez el ott, ahol állsz. |
| `/owlpost remove <id>` | `admin.owlpost` | Eltávolít egy, a stáb által elhelyezett hivatalt. |
| `/owlpost list` | `admin.owlpost` | Felsorolja az összes hivatalt és azonosítójukat. |

## Bagolyposta létrehozása

**Alapból egyetlen hivatal sincs a szerveren.** A kezelésükhöz add meg a stábnak az `admin.owlpost` jogosultságot.

- Állj a pulthoz, és írd be az `/owlpost add West Tower` parancsot.
- A neveket és az azonosítókat az `/owlpost list` paranccsal kérheted le.
- A stáb által elhelyezett hivatalt az `/owlpost remove <id>` paranccsal távolíthatod el.

A stáb által elhelyezett hivatalokat az adatbázis tárolja. Ezek a `config/owlpost.json` fájlban megadott hivatalokkal együtt jelennek meg. Ha a beállításokban szereplő hivatalt szeretnéd eltávolítani, szerkeszd ezt a fájlt. A stáb parancsai nem módosítják.

## Beállítások

| Beállítás | Alapérték | Hatás |
| --- | --- | --- |
| `postage.letter` | `"3s"` | A csomag nélküli levél díja. |
| `postage.parcel` | `"12s"` | A csomagos levél díja. |
| `limits.subject` | 60 | A tárgy maximális hossza karakterekben. |
| `limits.body` | 1200 | A levél szövegének maximális hossza karakterekben. |
| `limits.inbox` | 50 | Karakterenként ennyi levelet tárol a rendszer, mielőtt helyet kell felszabadítania. |
| `limits.perMinute` | 4 | Egy karakter ennyi levelet küldhet percenként. |
| `office.radius` | 250 | A pulttól mért távolság centiméterben. |
| `parcel.maxStacks` | 4 | Legfeljebb ennyi köteget vihet el a bagoly a táskádból. |
| `offices` | `[]` | A szerver tulajdonosa által megadott hivatalok. |

```json
{
  "key": "p",
  "postage": { "letter": "3s", "parcel": "12s" },
  "limits": { "subject": 60, "body": 1200, "inbox": 50, "perMinute": 4 },
  "office": { "radius": 250 },
  "parcel": { "maxStacks": 4 },
  "delivery": {
    "enabled": false,
    "areas": ["Overland"],
    "maxOwls": 8,
    "lifetimeSeconds": 12,
    "cooldownSeconds": 30
  },
  "offices": []
}
```

A `key` az az alapértelmezett billentyű, amely megnyitja a Bagolypostát. Azért P, mert az O az Iskolai tervezőt nyitja meg. A játékos által a vezérlési beállításoknál választott billentyű elsőbbséget élvez ezzel a beállítással szemben. Ingyenes postázáshoz állítsd a díjat `0` értékre. A sugarat centiméterben add meg. Minden hivatalhoz egyedi azonosító, név, terület és koordináták kellenek. Az üres lista helyére például olyan tömböt tehetsz, amelynek egyetlen eleme `{ "id": "west", "label": "West Tower", "area": "Overland", "x": 100, "y": 200, "z": 300 }`. Írd át a koordinátákat a sajátjaidra.

## Igazi baglyok (opcionális)

**Legalább az ArcaneMP 1.20.0-s verziója szükséges. Ezt a funkciót még nem próbáltuk ki éles játékban.** Alapértelmezés szerint ki van kapcsolva. A kipróbálásához másold a fenti `delivery` részt a `config/owlpost.json` fájlba, állítsd az `enabled` értékét `true`-ra, majd indítsd újra az erőforrást. A meglévő fájlok beállításai megmaradnak.

Ha a címzett épp játszik, amikor új levelet kap, egy bagoly odarepülhet hozzá, és leszállhat mellette. A levelet azonnal megnyithatja, akkor is, ha a bagoly egyáltalán nem száll le. Ehhez nem kell hivatal. A közelben lévők láthatják a bagoly érkezését, de a madár nem árulja el, ki írta a levelet, vagy mit hozott. A játékosok nem foghatják be. Ha belépéskor olvasatlan leveleid vannak, csak a szokásos értesítést látod.

| Beállítás a `delivery` részben | Hatás |
| --- | --- |
| `areas` | Azoknak a térképeknek a pontos azonosítói, ahol baglyok jelenhetnek meg. Kezdd az `Overland` térképpel. Mielőtt további területeket adnál hozzá, ellenőrizd a repülési útvonalakat a falak, mennyezetek és lejtők közelében. Az üres lista mindenhol letiltja a repülést. |
| `maxOwls` | Az egész szerveren egyszerre érkező baglyok maximális száma, a hamarosan megjelenő madarakat is beleértve. Az alapérték 8. |
| `lifetimeSeconds` | Alapértelmezés szerint a bagoly a leszállás után körülbelül három másodperccel, de legkésőbb a megjelenése után 12 másodperccel eltűnik. |
| `cooldownSeconds` | Ugyanahhoz a karakterhez ennyi idő elteltével érkezhet újabb bagoly. Ez általában 30 másodperc. A várakozás kikapcsolásához állítsd 0-ra. |

Egy karaktert egyszerre csak egy bagoly látogathat meg. A további levelek rendben megérkeznek, újabb baglyok nem állnak sorba. A bagoly távozik, ha a címzett túl messzire megy, másik helyszínre kerül vagy kijelentkezik. A régebbi szervereken és azokon, amelyek nem támogatják a repülő baglyokat, a posta továbbra is a megszokott módon működik.

## Szerveroldali API

```ts
import { getOwlPost } from '@spellbox/sdk';

const post = getOwlPost();
if (post) {
  const result = await post.send({
    from: { name: 'Ministry' }, to: player.citizenId,
    subject: 'Your licence', body: 'Your licence is ready for collection.'
  });
  if (!result.ok) console.warn(result.reason);
  const unread = await post.unread(player.citizenId);
}
```

Az `owlPost` exportnak a címzett azonosítóját és a levél szövegét kell átadnod. A tárgy és a feladó (polgári azonosító vagy `{ name }`) megadása nem kötelező. Ha kihagyod a feladót, a levélen a **Bagolyposta-hivatal** szerepel. Csak karakter kaphat választ. Az opcionális `items` mezőben `{ name, count, metadata? }` alakban adhatsz tárgyakat a címzettnek. Csak megbízható szerveradatokat használj. A rendszerlevelekért nem kell fizetni, és a rendszer nem ellenőrzi a hivatal közelségét vagy a játékos küldési gyakoriságát. A szöveghossz és a kötegek számának korlátja továbbra is érvényes. Ha nincs törölhető olvasott levél, egy rendszerlevél túllépheti a postaláda korlátját.

A közös eseménybusz mentés után az `owlpost:sent(fromIdOrNull, toId, letterId)` eseményt küldi. A játék közbeni kézbesítéskor vagy a karakter betöltésekor megjelenő értesítéskor az `owlpost:delivered(toId, unreadCount)` esemény fut le.

## Adatok megőrzése

A Bagolyposta a csomag tárolása előtt elveszi a tárgyakat, és kéri a karakter mentését. Átvételkor a tárgyak hozzáadása előtt lefoglalja az adatbázis sorát, majd az átvétel véglegesítése után menti a karaktert. Ha az átadás meghiúsul, visszavonja a részleges változásokat. A karakter mentése és a levél tranzakciója két külön művelet. Ha a rendszer a kettő között összeomlik, tárgyak veszhetnek el. Ha a karakter mentése sikertelen, és a mag később újrapróbálja, a táska korábbi állapota maradhat a lemezen. A karakterek és a Bagolyposta tábláiról együtt készíts biztonsági másolatot.

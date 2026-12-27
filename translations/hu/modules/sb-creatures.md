---
source: 6314a3453a
---

# sb-creatures

<div class="api-meta"><span class="tag server">Szerver</span></div>

Gondoskodj a varázslényről a karámjánál. Állj a karámtól legfeljebb három méterre, és a `/creature` paranccsal nézd meg, mennyi elesége maradt, és mennyire ápolt. Mindkét mutató 100%-ról indul. Az eleség négy óra alatt fogy el, az ápoltság nyolc óra alatt csökken nullára, akkor is, ha a karám üres.

## Gondozás

Ha használod az `sb-3rdeye` modult, nézz a karámra, és válassz egy műveletet. A parancsok a modul nélkül is működnek.

| Parancs | Hatás |
| --- | --- |
| `/creature feed` | Felhasznál egy zsák eleséget (`creature_feed`), és feltölti az eleség mutatóját. |
| `/creature groom` | Feltölti az ápoltság mutatóját. |
| `/creature muck` | Kitakarítja a karámot. |

Maradj a karám mellett a feladat elvégzéséhez szükséges négy másodpercig. Egy karámnál egyszerre csak egy ember dolgozhat. Várj egy percet, mielőtt ugyanott megismétled ugyanazt a feladatot. Az `sb-leveling` modullal minden feladatért 2 XP jár. A módosítók alkalmazása előtt karakterenként óránként legfeljebb 20 XP-t szerezhetsz így.

## Karám létrehozása

Az `sb-creatures` modult az `sb-core` és az `sb-ui` után indítsd el. Add meg a stábnak az `admin.creatures` jogosultságot.

1. Állj oda, ahol az állatnak meg kell jelennie. Próbáld ki a `/creatureplace pen Puffskein` parancsot. Ha ismeretlen fajt adsz meg, megjelenik a játékban elérhető fajok listája.
2. A `/creatureplace list` paranccsal megnézheted a karámok azonosítóját és helyét.
3. A `/creatureplace remove <id>` paranccsal eltávolíthatsz egy karámot.

Tedd elérhetővé az eleséget egy boltban, vagy kérj meg egy `admin.items` jogosultságú adminisztrátort, hogy a `/giveitem 7 creature_feed 3` paranccsal adjon három zsákot a 7-es játékosnak. Egy zsák alapból 250 g-ot nyom.

Amikor egy játékos ugyanazon a területen és ugyanabban a virtuális világban 50 méteren belülre ér, megjelenik egy állat. Amikor az utolsó látogató is távozik, az állat eltűnik. A játékosok nem foghatják be. A karám és a gondozás időpontjai újraindítás után is megmaradnak az `sb_creatures_pens` táblában.

## Szerverbeállítások

Az első indításkor a modul létrehozza a `config/creatures.json` fájlt. A hiányzó beállításokhoz az alábbi alapértékeket használja, a fájlodat változatlanul hagyja.

```json
{
  "spawnRadius": 5000,
  "reach": 300,
  "hungerHours": 4,
  "groomingHours": 8,
  "careSeconds": 4,
  "cooldownSeconds": 60,
  "xp": { "amount": 2, "hourlyCap": 20 },
  "feedItem": "creature_feed"
}
```

A távolságokat centiméterben add meg. A `reach` értéke ne legyen nagyobb a `spawnRadius` értékénél. Ha nem szeretnél XP-t adni a gondozásért, állítsd az `xp.amount` értékét `0`-ra. Ha módosítod a `feedItem` beállítást, létező tárgy azonosítóját add meg.

Ha egy sarlóért szeretnéd árulni az eleséget, add hozzá a `"creature_feed": "1s"` bejegyzést a `catalogues.hogwarts_kitchens.items` részhez az `sb-shops/config/shops.json` fájlban. A karámok modulját a boltok modulja előtt indítsd el. Töltsd újra a boltokat, majd használd a `/shopadmin restock <id> hogwarts_kitchens` parancsot egy meglévő minisztériumi boltban.

A karámok elhelyezéséhez és az állatok megjelenítéséhez az ArcaneMP 1.20.0-s vagy újabb verziója szükséges. Régebbi szervereken is gondozhatod a lényeket a mentett karámoknál, ellenőrizheted a mutatókat és teljesítheted a körutakat. Az állatok szelídek, és nyugalmi állapotban a karám 150 cm-es körzetében maradnak. Mozgási parancsokkal ezen a területen kívülre is kerülhetnek. A játék API-jában sem a sebezhetetlenség, sem az agresszió nem kapcsolható be vagy ki.

## A gondozók körútjai

Az `sb-jobs` modullal minden karám egy új állomással bővíti a `pens` nevű állomáslistát a `creature_keeper` munkakörben. A meglévő állomások a helyükön maradnak. Ha a munkakör már létezik, de nincs hozzá útvonal, a modul egyetlen állomásból álló ellenőrző kört ad hozzá, amelyért egy galleon jár. A munkaköri körutak és a lények gondozása külön feladatok. A kör teljesítése nem fogyaszt eleséget és nem tölti fel a mutatókat.

A szerveroldali szkriptek az aktuális karámokat és a mutatók értékeit a `getCreatures()?.pens()` hívással kérdezhetik le az `@spellbox/sdk` csomagból.

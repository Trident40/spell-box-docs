---
source: 6ec718063b
---

# Telepítés

Ez körülbelül tíz perc, és ennek nagy része az adatbázis létrehozása. A szerveren nincs mit lefordítani és nincs `npm install` sem: minden erőforrás előre elkészítve érkezik, a MySQL-driver pedig bele van építve a `sb-core`-ba.

## Amire szükséged lesz

- **Egy ArcaneMP szerver**, 1.18.2-es vagy újabb verzió (1.20.0-val ellenőrizve).
- **Node 22.5 vagy újabb** azon, ami a szerver szkriptjeit futtatja. (A Node 22 a minimum; 22.5+, ha a SQLite-opciót is szeretnéd, ami a Node beépített `node:sqlite` moduljára épül.)
- **MySQL 8+ vagy MariaDB 10.6+.**

## 1. Másold be az erőforrásokat

Töltsd le a legújabb `spell-box-x.y.z.zip` fájlt a [GitHub Releases](https://github.com/Trident40/spell-box/releases) oldalról (az új kiadásokat a [Spell-Box Discordon](https://discord.gg/tkCjNeGZY6) is bejelentjük). Nyisd meg, és másold át minden `sb-*` mappát a `resources` mappájából a szervered `resources` mappájába, hogy legyen `resources/sb-core`, `resources/sb-ui` és így tovább, a már meglévő dolgaid mellett.

```
resources/
  sb-core/          required, everything else needs it
  sb-ui/
  sb-login/
  sb-characters/
  sb-school/
  sb-spells/
  sb-jobs/
  sb-gringotts/
  sb-inventory/
  sb-leveling/
  sb-billboards/
  sb-shops/
  sb-3rdeye/
  sb-auror/
  sb-admin/
```

::: warning Ne nevezd át a mappákat
A modulok név alapján keresik az elsőként induló `sb-core` erőforrást. Ha átnevezed, semmi sem találja meg. Ugyanez igaz az `sb-ui` esetében is. Az `sb-jobs`, az `sb-gringotts` és az `sb-shops` csak utána indul el, nélküle nem.
:::

Nem kell mind a tizenötöt futtatnod. Csak a `sb-core` kötelező. [A modulok](/modules/) oldalon megnézheted, mi történik, ha valamelyiket kihagyod.

A zipben van egy `sdk` és egy `examples` mappa is. Ezek a saját erőforrások építéséhez kellenek (lásd [Az első erőforrásod](/build/your-first-resource)); a szervernek nincs rájuk szüksége.

Ha már fut nálad valami más, ami karakterképernyőt vagy HUD-ot rajzol, előbb vedd ki, hogy ne vesszenek össze a képernyőn.

## 2. Hozz létre egy adatbázist

Lépj be a MySQL-be rootként, és futtasd:

```sql
CREATE DATABASE spellbox CHARACTER SET utf8mb4;
CREATE USER 'spellbox'@'localhost' IDENTIFIED BY 'something-long-and-random';
GRANT ALL ON spellbox.* TO 'spellbox'@'localhost';
```

Ha a MySQL másik gépen van, mindkét sorban cseréld a `localhost`-ot a játékszerver IP-címére (vagy `%`-ra).

Ennyi. Táblákat nem kell létrehoznod: a `sb-core` megcsinálja és naprakészen tartja őket.

## 3. Indítsd el egyszer (panaszkodni fog, ez így van rendjén)

Indítsd el a szervert. Az első futáskor minden erőforrás megírja a saját `config/` mappáját alapértékekkel. A `sb-core` ezután közli, hogy nem tud belépni a MySQL-be, mert a friss configban a jelszó még `change-me`. Ez várható. Állítsd le a szervert.

## 4. Add meg az adatbázis adatait

Nyisd meg a `resources/sb-core/config/core.json` fájlt, és írd be az adataidat a `database.mysql` blokkba:

```json
{
  "database": {
    "driver": "mysql",
    "mysql": {
      "host": "127.0.0.1",
      "port": 3306,
      "user": "spellbox",
      "password": "something-long-and-random",
      "database": "spellbox",
      "connectionLimit": 20
    }
  }
}
```

Minden mást egyelőre hagyj békén. A [config kézikönyvben](/reference/config#core-json) teljes körbevezetés van erről a fájlról.

## 5. Indítsd el élesben

Indítsd újra a szervert. A konzolban látni fogod, ahogy a `sb-core` csatlakozik, lefuttatja a migrációit, és utána elindulnak a többi `sb-*` erőforrások is. Próbáld ki ezt a kettőt a szerverkonzolban, hogy él-e:

```
spellbox players
spellbox save
```

## 6. Tedd magad tulajdonossá

Csatlakozz a szerverre, és hozd létre a fiókodat a belépőképernyőn. Aztán írd be ezt a chatbe:

```
/id
```

Megmutatja a munkamenet-számodat és a Spell-Box azonosítódat (valami ilyesmi: `SB-7KQ2MX`). Most pedig a **szerverkonzolban**:

```
sbadmin role add SB-7KQ2MX owner
```

Ha egyszerűbb, az azonosító helyett a fiókneved is használhatod. Vagy ha inkább a configban szeretnéd tartani, írd be az azonosítót a `core.json`-ba, és indítsd újra:

```json
"permissions": { "owners": ["SB-7KQ2MX"] }
```

Írd be a `/help` parancsot a chatbe, és látod az összes parancsot, ami most elérhető. Nyomd meg az **F7**-et a stábmenühöz.

### A webes panel

Az sb-admin egy stábpanelt is futtat, amit böngészőben nyitsz meg. Írd be a `/panel` parancsot a játékban egy egyszer használatos belépő linkért. Ha másik gépről akarod elérni, nyisd meg a **40125**-ös TCP portot a gépeden (vagy írd át a `web.port` értékét a `sb-admin/config/admin.json` fájlban). Bővebben az [sb-admin oldalán](/modules/sb-admin#the-web-panel).

Kész is, telepítve van. Folytasd [Az első óra a szervereden](/guide/first-hour) oldallal, hogy mit állíts be ezután.

## Csak körülnéznél? Használj SQLite-ot

Ha csak a saját gépeden kattintgatnál, a MySQL-t teljesen kihagyhatod. Az első indítás után írd ezt a `core.json`-ba:

```json
"database": { "driver": "sqlite" }
```

Az adatok a `resources/sb-core/spellbox.db` fájlba kerülnek. Remek kísérletezésre és erőforrás-fejlesztésre. Játékosokat viszont ne engedj rá, a MySQL bírja el egyszerre a pár száz embert.

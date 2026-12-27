---
source: a242a9b1f7
---

# Frissítés

A Spell-Box frissítése nagyjából annyi, hogy „cseréld le a lefordított fájlokat és indítsd újra”.

## A rövid változat

Az új kiadások a [GitHub Releases](https://github.com/Trident40/spell-box/releases) oldalra kerülnek fel, és a [Spell-Box Discordon](https://discord.gg/tkCjNeGZY6) jelentjük be őket.

1. Állítsd le a szervert.
2. Ments le az adatbázisodat. (Ezt amúgy is csinálnod kéne. A `mysqldump spellbox > backup.sql` másodpercek alatt megvan.)
3. Minden `sb-*` mappában cseréld le a `dist/` mappát és a `package.json` fájlt az új kiadás `resources` mappájában található változatra. Mindig mindkettőt cseréld, mert a `package.json` sorolja fel a szervernek az erőforrás szkriptjeit és oldalait is.
4. **A `config/` mappáidat tartsd meg.** Ne írd felül őket.
5. Indítsd el a szervert.

## Verziók

A Spell-Boxnak egyetlen verziószáma van, és egy kiadás minden `sb-*` erőforrása ezt hordozza a `package.json`-jában. Amikor a `sb-core` elindul, a legelső dolog, amit kiír, ez a verzió:

```
[sb-core] Spell-Box 0.2.28 starting on ArcaneMP 1.18.2
```

Ha valamelyik `sb-*` mappa a `sb-core` mellett más verziójú, rögtön utána szól:

```
[sb-core] these resources aren't Spell-Box 0.2.28: sb-school (0.2.27). Update every sb-* folder from the same release (dist/ and package.json) so they match.
```

Ez figyelmeztetés, nem hiba, és a szerver megy tovább. Szinte mindig azt jelenti, hogy frissítéskor kimaradt egy mappa. Másold át annak az erőforrásnak a `dist/` mappáját és `package.json`-ját a kiadásból, és indítsd újra.

## Mi lesz a configommal?

Semmi. A Spell-Box soha nem írja felül a config fájlt, ha az már létezik, így a beállításaid minden frissítést túlélnek.

Az új beállítások automatikusan megkapják az alapértéküket, akkor is, ha még nincsenek benne a fájlodban. Ha meg akarsz változtatni egyet, írd bele kézzel a fájlodba. A [config kézikönyv](/reference/config) mindig minden mezőt felsorol.

## Mi lesz az adatbázisommal?

A `sb-core` és a modulok indításkor lefuttatják a saját migrációikat. Minden migráció pontosan egyszer fut le, és az adatbázis nyilvántartja, így egy új verzió csak azt alkalmazza, ami még hiányzik, és megy tovább. Nincs nullázás, és nincs semmi, amit kézzel kéne futtatnod.

## A szervert indítsd újra, ne csak az erőforrást

Frissítés után indítsd újra az egész szervert, és a játékosok csatlakozzanak újra. Ha egyes erőforrásokat indítasz újra, miközben emberek fent vannak, a kliensük a régi szkripteket futtathatja tovább.

## Ha egy modul saját oldalt kap

Néha egy korábban csak szerveren futó modul kliensszkriptet és saját oldalt kap. A 0.2.35-ben ilyen az sb-gringotts és az sb-jobs. Nincs külön teendőd. Az új fájlokat a `dist/` tartalmazza, az új `package.json` pedig felsorolja őket. Ha csak a `dist/` mappát másolod át, a régi `package.json` miatt a szerver nem tölti be az oldalt, és a `/gringotts` vagy a `/job` hibaüzenet nélkül üresen hagyja a képernyőt.

Ezekhez az oldalakhoz az `sb-ui` is kell, ezért hagyd futni.

## Új erőforrások egy kiadásban

Ha egy kiadás új `sb-*` mappát hoz, másold be az egész mappát. Az első futáskor megírja a saját `config/` mappáját, ugyanúgy, mint egy friss telepítésnél.

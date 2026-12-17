---
source: 5dc1f0ab66
---

# A nagy kép

Mielőtt belemennénk a részletekbe, itt van az egész egy oldalon. Ha ebből a szakaszból csak egy oldalt olvasol el, ez legyen az.

## Egy mag és körülötte a modulok

```
                    ┌───────────────────────────────────────────────┐
                    │                    sb-core                    │
                    │  accounts · characters · money · items        │
                    │  jobs & gangs data · permissions · database   │
                    │  events · callbacks · commands · focus        │
                    └───────────────────────┬───────────────────────┘
                                            │  the public API
      ┌──────────┬───────────┬──────────┬───┴──────┬───────────┬──────────┬──────────┐
   sb-ui    sb-login   sb-characters  sb-school  sb-spells   sb-jobs  sb-gringotts  ...
                                                                              your resources
```

A `sb-core` birtokolja az adatokat és a szabályokat. A [hibadobozon](/core/error-box) kívül semmit nem rajzol ki, és saját magától alig ad hozzá játékmenetet. A képernyők, az iskola, a fizetések, a bank és a stábeszközök mind a saját erőforrásukban élnek, és mindegyik ugyanarra az API-ra épül, amit te is megkapsz.

Ez nem szlogen, hanem szabály, amit be is tartatunk: a repóban van egy teszt, ami elbukik, ha bármelyik modul egy másik modul kódját importálja. Csak úgy tudnak beszélni egymással, ahogy te is.

## Miért felel a mag

| Terület | Röviden | Bővebben |
| --- | --- | --- |
| Fiókok | Minden játékos kap egy állandó Spell-Box azonosítót, egy munkamenet-számot az adott látogatásra, és (ha akarod) egy belépést jelszóval és PIN-kóddal. | [Fiókok és azonosítók](/core/accounts) |
| Karakterek | Fiókonként több is lehet. Mindegyik egy `citizenId`, egy életszakasz, egy iskolai nyilvántartás, egy munka, pénz, tárgyak és egy kinézet. | [Karakterek](/core/characters) |
| Pénz | Galleon, sarló és knút, egész knútban tárolva, minden mozgás naplózva. | [Pénz](/core/money) |
| Tárgyak | A tárgylista, a helyek, a halmozás, és hogy mi történik, ha valaki használ egyet. | [Tárgyak](/core/items) |
| Munkák és bandák | A listák a rangjaikkal, és a szabályok arról, ki mit vállalhat. | [Munkák és bandák](/core/jobs-and-gangs) |
| Jogosultságok | Jogosultságmintákból álló szerepek, fiókokhoz rendelve. | [Jogosultságok](/core/permissions) |
| Kommunikáció | Közös eseménybusz, kliens → szerver callbackek, szerver → kliens üzenetek, chat- és konzolparancsok. | [Események és callbackek](/core/events-and-callbacks) |
| Bevitel | Egyetlen kezelő dönti el, melyik képernyőé az egér és a billentyűzet. | [A fókuszkezelő](/core/focus-manager) |
| Tárolás | MySQL connection poollal, kötegelt mentéssel és erőforrásonkénti migrációkkal. | [Az adatbázis](/core/database) |

## Egy játékos útja a rendszeren át

Ha végigköveted egy játékost a csatlakozástól a játékig, látod, hogyan adják át egymásnak a darabok a stafétát:

1. **Csatlakozik.** A `sb-core` ad neki egy munkamenet-számot, és megkeresi (vagy létrehozza) a Spell-Box fiókját.
2. **A kapu.** Ha be van kapcsolva a belépés, a `sb-login` megmutatja a teljes képernyős bejelentkezést. Minden ellenőrzés a `sb-core`-ban történik, a modul csak maga az oldal.
3. **Lefut az `account:connected`.** Bejelentkezett. A `sb-characters` meghallja, és megmutatja a karakterválasztást.
4. **Kiválaszt vagy elkészít egy karaktert.** A `sb-characters` meghívja a `sb.characters.select(...)` vagy a `create(...)` függvényt. Új karakternél előbb lefutnak a létrehozási hookok, és itt osztja be a `sb-school` a házába, és veszi fel az elsőéves óráira.
5. **Lefut a `player:loaded`.** A karakter játékban van. A `sb-ui` kirajzolja a HUD-ot, a `sb-spells` alkalmazza a varázslatzárakat, és jöhetnek a te erőforrásaid.
6. **Játszik.** Minden változás a játékos egy metódusán megy át (`player.money.add`, `player.setJob`, ...), ami ellenőrzi, szinkronizálja a kliensére, és kivált egy eseményt.
7. **Kilép, vagy beírja a `/logout` parancsot.** A karakter elmentődik, és lefut a `player:unloaded`.

A játékban lévő karakterek ezen felül percenként egy kötegben is mentődnek, így egy összeomlás legrosszabb esetben egy percedbe kerül.

## Szerver és kliens

Minden erőforrásnak lehet szerverszkriptje (a szerver Node.js-ében fut), kliensszkriptje (a játékos játékában fut) és weboldalai (a felület). A Spell-Box szándékosan szűken tartja a forgalmat közöttük:

- **Szerver → kliens** egyetlen csatornán megy. Meghívod a `player.push('my:event', data)` függvényt, a kliensen pedig a `getSpellBoxClient().on('my:event', ...)` segítségével figyelsz rá.
- **Kliens → szerver** callbackeken megy át, amelyek rate limitesek és ellenőrzöttek: `callbacks.trigger('my:thing', input)`.
- **A karakter adatai** maguktól szinkronizálódnak a saját kliensére, így a kliensoldali kód egyszerűen kiolvashatja a `getPlayerData()`-ból.

A szabály mindezek mögött: **a szerver dönt, a kliens mutat.** Az árakat, összegeket és jogosultságokat mindig a szerver számolja ki.

## Egy buktató, amiről jó korán tudni

Az ArcaneMP *lemásolja* az értékeket, amikor erőforrások között mennek át. Csak egy objektum saját tulajdonságai jutnak át, így az osztálymetódusok és getterek a túloldalon eltűnnek, és ha a másolatodat módosítod, az eredeti nem változik.

A Spell-Box úgy épül fel, hogy ezt legtöbbször észre se vedd. De emiatt kér pár API-hívás, hogy **add vissza** azt, amit módosítottál:

```ts
player.updateSchool((school) => { school.year = 3; return school; });
```

És emiatt van az is, hogy a `sb.database.db` egy lekérdezésépítő, ami a *te* erőforrásodon belül él. Erről bővebben [Az adatbázis](/core/database) oldalon.

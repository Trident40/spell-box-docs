---
source: fd9f9c5a67
---

# sb-3rdeye

<div class="api-meta"><span class="tag server">Szerver</span><span class="tag client">Kliens</span></div>

Tartsd lenyomva a **bal Altot**, és a képernyőd közepén kinyílik egy kis szem. Nézz rá valamire, és ha bármit tehetsz vele, a szem felébred (arany írisz, lassan forgó rúnagyűrű), a lehetőségek pedig kicsúsznak mellette. **Kattints** a menü megnyitásához, aztán válassz egyet, vagy nyomd meg a számát.

Működik más játékosokon, NPC-ken, lényeken, tárgyakon, a pálya saját elhelyezett objektumain (padok, ládák, ajtók) és a világ egyszerű pontjain is. A lehetőségeket más erőforrások adják hozzá. Az sb-3rdeye intézi a szemet, a sugarat, a menüt, a távolság-ellenőrzést és a biztonságot.

<figure>
  <img src="/img/eye-on-player.jpg" alt="A harmadik szem egy másik játékoson, mellette a lehetőségei" loading="lazy">
  <figcaption>Alt lenyomva egy másik diákon. A szem arany lesz, ha van mit tenni.</figcaption>
</figure>

## Mit tehetsz más játékosokkal

Már alapból is tud egy csomó mindent, így a szervereden az első naptól van mivel játszani. Nézz rá valakire pár méteren belül:

| Lehetőség | Ki látja | Mi történik |
| --- | --- | --- |
| **Mutatkozz be** | Mindenki | Megtudja a nevedet. Ez az illem, és az RP-ben így terjednek a nevek. |
| **Mutasd az irataidat** | Mindenki | Felugrik egy kártya a képernyőjén: a neved, honnan jöttél, a házad és az évfolyamod (diákoknál) vagy a munkád (végzetteknél), és a szinted, ha fut az sb-leveling. |
| **Pénz adása** | Bárki, akinek van pénz az erszényében | Írj be egy összeget (`2g 5s`), és erszényből erszénybe vándorol. Alapból egyszerre legfeljebb 100 galleon, és ha elsétál, miközben leszámolod, nálad marad. |
| **Átadni valamit** | Bárki, akinek van valami a táskájában | Válassz egy tárgyat, és mondd meg, hány darabot. A táska saját átadásán megy át, így a teherbírás számít, és semmi sem duplázódhat. Kell hozzá az sb-inventory. |
| **Munka felajánlása** | Főnökök | Megkapja az állásajánlatot, és igent vagy nemet mondhat. Kell hozzá az sb-jobs. |
| **Alkalmazott kezelése** | Főnökök, a saját embereikre nézve | Előléptetés, lefokozás vagy elbocsátás. Kell hozzá az sb-jobs. |
| **Házpontok adása / levonása** | Prefektusok (legfeljebb 5) és a `school.points` jogosultsággal rendelkező stáb (legfeljebb 50) | Válaszd ki, mennyit, írd le, miért, és kész. Bekerül a Házkupa nyilvántartásába. Kell hozzá az sb-school. |
| **Ki ez? (stáb)** | Az `admin.lookup` jogosultsággal rendelkező stáb | Munkamenet-szám, Spell-Box azonosító, állampolgári azonosító, évfolyam vagy munka, erszény. Messzebbről is működik. |

A bemutatkozásnak és az iratoknak páronként van egy rövid várakozási ideje, így senki sem tudja teleszemetelni a másik képernyőjét. Minden lehetőség kikapcsolható a configban, vagy egyszerre mind, ha inkább a sajátjaidat hoznád.

<figure>
  <img src="/img/eye-menu.jpg" alt="A harmadik szem menüje nyitva, számozott lehetőségekkel" loading="lazy">
  <figcaption>Kattints, és megnyílik a menü. Válassz egérrel vagy 1-től 9-ig.</figcaption>
</figure>

## Irányítás

| Művelet | Alapból |
| --- | --- |
| A szem kinyitása | Tartsd lenyomva a **bal Altot**. A játékosok átállíthatják a játék Controls menüjében, a szervered neve alatt. |
| A menü megnyitása | **Bal klikk** |
| Választás | Kattints rá, vagy **1-től 9-ig**, vagy **↑/↓** (vagy W/S), aztán **Enter** |
| Bezárás | Engedd el az Altot, **Esc**, **jobb klikk**, vagy kattints bárhova máshova |

Amíg a szem nyitva van, csak a varázslás szünetel, hogy a kattintás ne dobjon el egy varázslatot is. Sétálhatsz és körülnézhetsz közben. A szem zárva marad, amíg a táska, egy menü vagy a chat használja a billentyűzetet, és amíg nincs játékban karakter.

## Config

`config/3rdeye.json`. Minden mező megtalálható a [config kézikönyvben](/reference/config#_3rdeye-json).

| Beállítás | Alapérték | Mit csinál |
| --- | --- | --- |
| `key` | `"lalt"` | Az alapértelmezett gomb a szemhez. |
| `mode` | `"hold"` | `"hold"` vagy `"toggle"`. |
| `selectKey` | `"mouse1"` | Ez nyitja meg a menüt. |
| `rayLength` | `1500` | Milyen messzire lát a szem, centiméterben. |
| `defaultDistance` | `300` | Milyen közel kell lenned egy olyan lehetőséghez, ami nem ad meg saját távolságot, centiméterben. |
| `freezeMovement` | `false` | A játékos ne tudjon sétálni, amíg a szem nyitva van. |
| `interactions` | | A beépített játékos-lehetőségek: mindegyik ki- vagy bekapcsolva, hatótáv, pénzkorlát, pontkorlátok, várakozási idő. |

## Parancsok

| Parancs | Ki | Mit csinál |
| --- | --- | --- |
| `/3rdeye list` | `admin.3rdeye` | Minden regisztrált dolog: azonosító, fajta, erőforrás, lehetőségek. |
| `/3rdeye debug` | `admin.3rdeye` | Kiírja a szerverkonzolba, mire néznek és mit választanak az emberek. A pálya saját objektumainak kulcsait is mutatja. |

Ugyanez a kettő a szerverkonzolban is működik, `3rdeye list` és `3rdeye debug` néven.

## Ha nem jelenik meg a szem

- A szerverkonzolnak ki kell írnia: `[sb-3rdeye] ready`.
- Nézd meg, hogy a játékos gépén semmi más nem használja-e a bal Altot. Vagy állítsd a `key` értékét valami másra (`"g"`, `"mouse4"`), vagy a `mode` értékét `"toggle"`-re.
- A szem zárva marad, amíg a chat, a táska vagy bármelyik Spell-Box menü használja a billentyűzetet.
- Semmi sincs valakin? Kapcsold be a `/3rdeye debug` parancsot, nézz rá, és figyeld a konzolt. A `0 option(s)` azt jelenti, hogy semmi sem illett rá: túl messze van, vagy minden `canInteract` nemet mondott.

## Fejlesztőknek

A [harmadik szem API](/api/thirdeye) segítségével saját lehetőségeket tehetsz játékosokra, NPC-kre, lényekre, tárgyakra, a pálya objektumaira és zónákra. Minden lehetőség futhat a szerveren, kiválthat egy eseményt, vagy szólhat a játékos kliensének, hogy nyissa meg a saját képernyődet. Add meg a `{ resource: 'your-resource' }` értéket, és a lehetőségeid maguktól eltűnnek, amikor az erőforrásod leáll.

Esemény: `3rdeye:selected`.

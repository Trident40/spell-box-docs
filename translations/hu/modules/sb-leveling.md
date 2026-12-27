---
source: b01ca2cf27
---

# sb-leveling

<div class="api-meta"><span class="tag server">Szerver</span><span class="tag client">Kliens</span></div>

Minden karakternek van egy szintje 1-től 100-ig, és felfelé csak egy út vezet: tényleg játszani. Nem ott ülni. Játszani.

A Spell-Box percenként megnézi, hogy tényleg ott voltál-e, és ha igen, az a perc XP-t ér. Az alap configgal ez nagyjából 4 óra játék a 10. szintig, valamivel több mint egy nap a 25.-ig, körülbelül 120 óra az 50.-ig, és 500 óra a csúcsig. Az első szintek gyorsan jönnek, hogy az új játékosok rögtön érezzék. Az utolsók azoknak valók, akik gyakorlatilag a szervereden laknak.

## A szintlépés

Egy szintlépés rendes pillanatot kap. Egy arany pecsét rajzolódik ki a képernyőn, a szám szikraesővel és egy halk üvegcsengő-hanggal érkezik, a kamera egy másodpercre arany fényben izzik, és mindenki, aki a közeledben áll, látja, ahogy egy varázslatkitörés robban körülötted. Egy új cím saját pecsétet kap, a jutalmak pedig alatta vannak felsorolva.

<figure>
  <img src="/img/level-up.jpg" alt="A szintlépés képernyője" loading="lazy">
  <figcaption>24. szint. A szikrák felveszik a házad színeit.</figcaption>
</figure>

Minden tizedik szint mérföldkő, és nagyobbat szól: egy extra gyűrű, több fény, a házad színei a ragyogásban, és egy mélyebb, teltebb csengés. A szintlépés bárhol megtörténik, ahol éppen vagy, és sosem veszi el az egeret vagy a billentyűzetet, így senki sem ragad bent egy menüben párbaj közben.

<figure>
  <img src="/img/level-up-milestone.jpg" alt="Mérföldkő-szintlépés új címmel" loading="lazy">
  <figcaption>30. szint, mérföldkő és új cím.</figcaption>
</figure>

A képernyő alsó szélén egy vékony arany XP-sáv fut, bal oldalon a szinteddel. Félreáll, amikor a táska vagy egy másik Spell-Box képernyő nyitva van, és szürkévé válik egy **Távol** felirattal, amikor az időd nem számít.

## /level

A `/level` megnyitja az oldaladat: a szinted és a címed, a következő cím és hogy mikor jön, mennyi idő van még a következő szintig, az összes XP, a játékidő, amit ebben a látogatásban szereztél, a címek létrája, és egy Dicsőségcsarnok a szerver legjobb tíz játékosával.

A megnyitott oldal automatikusan frissül. Az `1` `2` `3` vagy a nyílbillentyűk lapot váltanak, az `Esc` bezárja az oldalt. A Dicsőségcsarnok mindenki címét mutatja, megkoronázza az első hármat, és ha nem vagy az első tízben, alul jelzi a helyezésed. A friss XP mellett ott az időpont („2 perce”). Távollét után „Üdv újra” fogad. A gyors egymásutánban érkező XP-értesítések összeolvadnak.

<figure>
  <img src="/img/level-page.jpg" alt="A /level oldal" loading="lazy">
  <figcaption>A /level oldal.</figcaption>
</figure>

<figure>
  <img src="/img/level-titles.jpg" alt="A címek létrája" loading="lazy">
  <figcaption>A címek, a Fiókától a Legendásig.</figcaption>
</figure>

## Miért nem működik az AFK-farmolás

Minden percet kétféle jel alapján ítélünk meg:

- **Valódi műveletek.** Hangos beszéd, csevegés, parancs, varázslás, tárgyhasználat, ajtó- és ládanyitás, zsákmánygyűjtés, gesztus, bájitalfőzés, növénygondozás, levélolvasás, tanóra, harc, valamint gépelés vagy kattintás bármely Spell-Box-felületen (táska, bolt, menü). Egy automatikus egérmozgató ezeket nem utánozza.
- **Könnyű jelek.** Mászkálás (a szerver maga ellenőrzi a helyzetedet) és körülnézés (a kamera fordulása).

Egy perc valódi jellel mindig számít. Egy perc csak könnyű jelekkel addig számít, amíg az elmúlt 15 percben csináltál valami valódit (`afk.proofMinutes`). Aki körberepül és felfedez, az folyamatosan szerez XP-t. Az automatikus séta a falnak, a körbe-körbe futás, egy lenyomva tartott billentyű vagy egy egérrázogató pár perc után már nem fizet.

Három csendes perc (`afk.awayAfterMinutes`), és **távollévőnek** jelölünk. Csinálj bármit valódit, és máris visszakerülsz.

A hangnál van egy kivétel. A tévé vagy zene mellett bekapcsolva hagyott mikrofon folyamatosan közvetít. Ha `afk.proofMinutes` percen át semmi más nem történik, a hang csak akkor számít újra, ha valami mást is csinálsz. A szünetekkel járó rendes beszélgetést ez nem érinti.

::: details Mi akadályozza meg, hogy valaki a kliensből hamisítsa?
A kliens percenként egy kis jelentést küld (mennyi ideig fordult a kamera, mennyi ideig mozogtál, hang, műveletek). A mozgás csak akkor számít, ha a szerver is látta, hogy mozogtál, minden szám korlátok közé van szorítva, a jelentések rate limitelve vannak, és mindig csak a legújabbat használjuk. A parancsokat, a tárgyhasználatot, az órákat és a játék saját eseményeit (ajtók, zsákmány, varázslás, harc) a szerver közvetlenül látja, így ezeket nem lehet kitalálni.
:::

## A játék saját szintje

A játéknak van saját szintje és XP-sávja, ami a szünetmenüben jelenik meg, és meghatározza, mennyi életerőd van. Ha a `native.mirror` be van kapcsolva (ez az alapértelmezés), a Spell-Box a te szintedet is ráteszi, a játék rövidebb létrájára elosztva. Egy 100-as szintű karakter a játék legfelső szintjén áll, és az életerő a mászással együtt nő. A játék saját szintlépési szalagja csendben marad, hogy a miénket lásd.

## Jutalmak

Adj valamit bizonyos szinteken, a configból:

```json
"rewards": {
  "10": { "purse": "5g", "message": "The Ministry has heard of you." },
  "25": { "items": { "chocolate_frog": 3 } },
  "50": { "gringotts": "100g" }
}
```

Minden jutalom egyszer jár, amikor elérik a szintet, és a szintlépés képernyőjén is megjelenik. A diákok a `gringotts` jutalmakat az erszényükbe kapják, mert nekik még nincs széfjük. Más erőforrások az [`onLevelUp`](/api/leveling#onlevelup) segítségével adhatnak hozzá saját jutalmakat.

## Munkák, amikhez szint kell

Bármelyik munka vagy banda kérhet szintet a `requires.level` beállítással. Lásd: [munkák és bandák](/core/jobs-and-gangs#requirements).

```json
"curse_breaker": {
  "label": "Curse-Breaker",
  "open": true,
  "requires": { "stage": "graduate", "level": 20 },
  "grades": { "0": { "label": "Trainee", "pay": "30g" } }
}
```

## Config

`config/leveling.json`. Minden mező megtalálható a [config kézikönyvben](/reference/config#leveling-json).

| Beállítás | Alapérték | Mit csinál |
| --- | --- | --- |
| `maxLevel` | `100` | A legfelső szint. |
| `hoursToMax` | `500` | Aktív játékórák az 1. szinttől a csúcsig. |
| `curve` | `2` | Milyen meredek a mászás. Az `1` mellett minden szint ugyanannyi ideig tart. A magasabb érték gyorsabbá teszi az első szinteket és hosszabbá a későbbieket. |
| `xpPerMinute` | `10` | XP minden aktív percért. |
| `titles` | Fióka ... Legendás | Címek aszerint, melyik szinten kezdődnek. |
| `afk` | | Mi számít a gép előtt ülésnek. |
| `native.mirror` | `true` | A szint megjelenítése a játék saját szintsávján. |
| `celebration` | | A kitörés, a hang, a csengés, a ragyogás és a szerver szintű bejelentések. |
| `bar` | `true` | A vékony XP-sáv alul. |
| `rewards` | `{}` | Jutalmak szintenként. |

## Parancsok

| Parancs | Ki | Mit csinál |
| --- | --- | --- |
| `/level` | Mindenki | A szintoldalad. |
| `/leveltop` | Mindenki | A legjobb tíz a chatben. |
| `/givexp <id> <amount> [reason]` | `admin.leveling` | XP adása. Negatív összeggel elvesz. |
| `/setlevel <id> <level>` | `admin.leveling` | Valakit egy szint elejére állít. |
| `/levelfx [list \| <number> \| <path>]` | `admin.leveling` | Lejátssza magadon a szintlépést, a játék katalógusának bármelyik effektjével. |

::: tip A kitörés kiválasztása
A `celebration.effect` alapból `"auto"`, ami a játék saját katalógusából választ egy varázseffektet. Írd be a `/levelfx list` parancsot a többi megtekintéséhez, a `/levelfx 4` parancsot, hogy kipróbálj egyet magadon, és írd be a configba azt az útvonalat, ami tetszik.
:::

## Fejlesztőknek

A [szintezés API](/api/leveling) XP-t ad, módosítja a beérkező XP-t, beakaszkodik a szintlépésekbe, és bárki szintjét kiolvassa, akár online van, akár nem. Események: `player:xpGained`, `player:levelChanged` és `player:awayChanged`.

A szint a karakter metaadataiban van tárolva (`leveling`: `{ level, xp, minutes }`), a `sb_leveling` tábla pedig egy másolatot tart a lekérdezésekhez és a Dicsőségcsarnokhoz.

A percenkénti ellenőrzés terhelésének csökkentésére az időért járó XP ötpercenként kerül a karakterre. A szintváltás, az `addXp` és a stáb módosításai azonnal érvényesek, így a metaadatok `level` értéke mindig naprakész az állásokhoz. Kilépéskor mentődik a ranglistabejegyzés, betöltéskor az előrébb tartó változat számít. Két mentés között sem veszítesz semmit. A Dicsőségcsarnok 30 másodpercig marad a gyorsítótárban. Az XP-t mindig a `getLeveling().get(player)` hívással olvasd ki, ne közvetlenül a metaadatokból.

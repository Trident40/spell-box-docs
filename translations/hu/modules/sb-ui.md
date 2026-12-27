---
source: 124a6b6adf
---

# sb-ui

<div class="api-meta"><span class="tag client">Kliens</span><span class="tag">Szerver</span></div>

Minden, amit játék közben látsz: a HUD, az értesítések, az oldalsó menü, a szövegbevitel és a folyamatjelző. Egyetlen webes nézet a Spell-Box éjfél és arany stílusában. A `sb-core` megmondja neki, mit mutasson, ő pedig visszaküldi a válaszokat. A szerver minden játékosnak elküldi a saját HUD-beállításait, és szűri a közelben beszélők listáját.

<figure>
  <img src="/img/hud.jpg" alt="A Spell-Box HUD egy diákon: hely, óra, névkártya, erszény, az éppen zajló óra, életerő és lélegzet" loading="lazy">
  <figcaption>Egy harmadéves úton Bűbájtanra.</figcaption>
</figure>

## A HUD

**Jobb felül**

- **Hely és idő.** A minitérkép alapján a Roxfort és az emelet, Roxmorts vagy a Felföld látszik. Ha az [`sb-school`](/modules/sb-school#the-school-day) kezeli az időt, mellette a kastély órája jelenik meg. A nap és a hold hajnalban és alkonyatkor váltja egymást.
- **A névkártya.** A név és a munkamenet száma (amit a parancsokba írsz) alatt egy visszafogott sor látszik. Diákoknál a ház és az évfolyam („Hollóhát · 3. évfolyam”), felnőtteknél a foglalkozás és a **Szolgálatban** címke. Hiányzik a címer? A [`house.style`](#the-house-line) beállítással egy kis címert tehetsz a sor mellé.
- **Erszény.** Galleon, sarló és knút. Bevételkor a számláló felfelé pörög, a különbözet elúszik („+ 3S”). Kiadáskor lefelé számol, pirossal. Felnőtteknél alatta látszik a Gringottsban lévő széf.
- **Követés.** Más erőforrások visszaszámláló sorai. Az `sb-school` az órát, ebédet, szabadidőt és takarodót jelzi. A sorok be- és kicsúsznak. Sajátot is hozzáadhatsz a [lenti leírás](#putting-things-on-the-tracker) szerint.

**Középen lent**, a játék minitérképétől távol

- **A varázslataid.** Az életerősáv felett egy kis sorban látod a négy kiválasztott varázslatot, mellettük a varázslatkészlet számát (I-től IV-ig). Amíg egy varázslat újratöltődik, az ikonja elhalványul, és alatta egy vékony csík fokozatosan megtelik. Ez a sor váltja fel a játék rombusz alakú varázslatkijelzőjét, amely [alapból rejtve van](#the-game-s-own-hud).
- **Életerő**, egyenesen a játékból. Egy találat halvány csíkot hagy, ami egy pillanat múlva leolvad, a gyógyulás felragyog, negyednél vagy az alatt pedig dobog a szív, és a képernyő szélei pirosan lüktetnek.
- **Lélegzet** (állóképesség). A Spell-Box saját rendszere: a sprintelés, az ugrás és a kitérés fogyasztja, és visszatölt, amint megállsz. Ha kifogysz belőle, **kifulladsz**, és nem sprintelhetsz, amíg nagyjából a harmada vissza nem jön. Amikor tele van, elrejti magát.
- **Seprű és hátas.** A seprű gyorsításmérője repülés közben, és a hippogriffed vagy a thesztráld életereje lovaglás közben.
- Egy kis Spell-Box jel a mérők alatt, vagy a szervered neve.

<figure>
  <img src="/img/hud-adult.jpg" alt="A HUD egy szolgálatban lévő aurornál, seprűn repülve" loading="lazy">
  <figcaption>Egy auror járőrözik, seprűn.</figcaption>
</figure>

Ha elesel, elsötétül a kép és a **Súlyosan sebesült** felirat látszik, amíg fel nem állsz. A kártya elhalványul, csak az életerő marad. A levegő, a seprű és a hátas jelzője eltűnik. A HUD szünetben, karakterválasztáskor és a `createManagedView` által megnyitott felületeken (táska, bolt) eltűnik. Az oldalmenü félretolja a névkártyát, a szövegmező halványítja a HUD-ot. Mérete a magassághoz, keskeny kijelzőn a szélességhez is igazodik.

Gyalog, teljes életerővel és levegővel, változatlan erszény és követés mellett a jelzők és a kártya `fadeWhenIdle` másodperc után elhalványulnak. Változáskor rögtön visszatérnek.

A folyamatjelző a mérők fölött marad, lovagláskor velük emelkedik. A még látható azonos értesítések ismétlésszámlálót kapnak (×3).

<figure>
  <img src="/img/hud-low.jpg" alt="Kevés életerő, kifulladva, thesztrálon" loading="lazy">
  <figcaption>Kevés életerővel és kifulladva, egy thesztrálon.</figcaption>
</figure>

## Hangcsevegés

Amikor beszélsz, aranyszínű hanghullám jelenik meg a karaktered névkártyája alatt. Ha a játék jelzi, meddig hallatszik a hangod, a Suttogás, Normál hang vagy Kiáltás feliratot is látod. Az alatta lévő listán legfeljebb négy közelben beszélő játékos szerepel, a legközelebbi van elöl. Csak azok a karakterek jelennek meg, akik veled azonos területen és virtuális világban vannak, hallótávolságon belül, és akiket tényleg hallasz. A némított játékosok nem kerülnek fel a listára.

Alapértelmezés szerint mindkét beállítás be van kapcsolva, akkor is, ha a `config/hud.json` fájl régebbi. A nevek elrejtéséhez állítsd a `voice.nearby` értékét `false`-ra, a teljes jelző elrejtéséhez pedig a `voice.show` értékét `false`-ra. Ezek a beállítások csak a HUD-ra hatnak.

## Config

`config/hud.json`, az első indításkor alapértékekkel íródik meg. Minden beállítás megtalálható a [config kézikönyvben](/reference/config#hud-json).

```json
{
  "health": { "show": true, "numbers": true, "lowAt": 25 },
  "stamina": { "enabled": true, "max": 100, "sprintPerSecond": 12, "jumpCost": 6, "dodgeCost": 10, "regenPerSecond": 18, "regenDelay": 1.2, "windedBelow": 30 },
  "mounts": true,
  "location": true,
  "clock": true,
  "tracker": true,
  "session": true,
  "brand": { "show": true, "text": "" },
  "scale": 1,
  "vitals": "bottom-centre",
  "crests": "crests/{house}.webp",
  "house": { "style": "text" },
  "spells": "auto",
  "voice": { "show": true, "nearby": true },
  "hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false },
  "fadeWhenIdle": 12
}
```

Néhány, amit érdemes tudni:

- A `brand.text` a szervered nevének helye.
- A `stamina.enabled: false` eltünteti a lélegzetmérőt, és visszaadja a sprintelést a játéknak.
- A `vitals: "bottom-left"` a sarokba teszi a mérőket, ha a játékosaid kikapcsolják a minitérképet.
- A `house.style` határozza meg, hogyan jelenik meg a diák háza. Lehet `"text"`, `"crest"` vagy `"off"`. A részleteket [a ház soráról szóló részben](#the-house-line) találod.
- A `crests` adja meg a házcímerek elérési útját a `house.style: "crest"` beállításhoz. Szerepeljen benne a `{house}` helyőrző. Alapból az sb-ui `dist/ui/crests/` mappájában található négy címert látod. A karakterválasztás és a karakterkészítés is ezeket használja. Írd felül őket a saját fájljaiddal, vagy adj meg egy címet. Ha egy kép nem töltődik be, rajzolt pajzs jelenik meg.
- A `hideGameHud` elrejti a játék életerősávját és rombusz alakú varázslatkijelzőjét, mert a Spell-Box saját kijelzői veszik át a helyüket. Lásd [a játék saját HUD-ját](#the-game-s-own-hud).
- A `spells` szabályozza a kiválasztott varázslatok sorát. Az `"auto"` akkor jeleníti meg, ha a játék varázslatkijelzője rejtve van. A `true` mindig megjeleníti, a `false` mindig elrejti.
- A `fadeWhenIdle` adja meg a halványítás előtti nyugalmi időt (0-600 másodperc). A `0` teljes fényerőn tartja a jelzőket és a kártyát.

### A ház sora

A tesztelők túl feltűnőnek találták a nagy címert a névkártyán, ezért a ház most egyetlen sorban jelenik meg a név alatt.

| `house.style` | Mit lát a diák? |
| --- | --- |
| `"text"` (alapérték) | `Ravenclaw · Year 3` és a kártya szélén egy vékony szalag a ház színében. |
| `"crest"` | Ugyanez a sor, mellette kis címerrel. |
| `"off"` | Csak `Year 3`, a házról semmi. |

A Beosztás előtt a `Year 1 · awaiting the Sorting` felirat látható. A felnőttek már kijárták az iskolát. Bármelyik stílust választod, náluk a foglalkozásuk vagy a „Két munka között” felirat jelenik meg, a házuk soha.

<figure>
  <img src="/img/hud-house.png" alt="A névkártya a ház nevével egy sorban, majd ugyanaz a sor egy kis címerrel kiegészítve" loading="lazy">
  <figcaption>Balra a "text", jobbra a "crest" beállítás.</figcaption>
</figure>

### A játék saját HUD-ja

A Spell-Box mérői és varázslatsora átveszik a játék életerősávjának és rombusz alakú varázslatkijelzőjének helyét, ezért az eredetiek alapból rejtve vannak.

```json
"hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false }
```

- A `health` és a `spells` külön kapcsoló. Ha kikapcsolod a `spells` beállítást, visszatér a játék rombusza. A `"spells": "auto"` beállítással ilyenkor eltűnik a Spell-Box varázslatsora, így sosem látod mindkettőt egyszerre.
- A `groups` más elemeket is elrejt, ha pontosan úgy adod meg a nevüket, ahogy a játék használja.
- A `useGameSettings` tartalék megoldás, alapból ki van kapcsolva. Alább olvashatsz róla bővebben.

A játék névvel ellátott csoportokban rajzolja ki a HUD-ot, és maga határozza meg, milyen csoportok léteznek. Az sb-ui lekéri a listát a játéktól, és elrejti azokat a csoportokat, amelyek neve az életerősávra vagy a varázslatok rombuszára utal. Érintetlenül hagyja azokat, amelyek neve az ellenség életerősávjára, a varázslat tanulására, az eszközkerékre vagy a minitérképre utal. Az sb-ui a játékos HUD-beállításainak módosítása nélkül rejti el a csoportokat. Amikor a játékos lecsatlakozik, a játék feloldja a korlátozást.

A karakter betöltésekor a kliens konzolja kiírja, mely csoportokat találta meg és melyeket rejtette el.

```
[sb-ui] the game's HUD groups: Minimap, PlayerHealth, SpellLoadout, ... Hidden: PlayerHealth, SpellLoadout.
```

Ha egyik név sem utalt az életerősávra vagy a varázslatokra, ezt is ugyanebben a sorban látod. Válaszd ki a listából a megfelelő neveket, és írd be őket a `groups` mezőbe. Ha a játékban tényleg nincs ilyen csoport, a `"useGameSettings": true` a játékos saját HUD-beállításaiban kapcsolja ki ezeket az elemeket, majd a karakter kilépésekor visszaállítja a beállításokat. Alapból azért van kikapcsolva, mert a játék közben elmentheti a módosított beállításokat.

::: tip Frissítés a 0.2.36-os vagy korábbi verzióról
A `hud.json` fájlodban a `"hideGameHud": []` beállítás szerepel. Az üres lista volt a régi alapérték, ezért most az új alapértéknek felel meg. A játék életerősávja és varázslatkijelzője rejtve marad. Ha korábban magad írtál csoportneveket a listába, továbbra is csak azok a csoportok lesznek rejtve. Ha változatlanul szeretnéd hagyni a játék HUD-ját, használd a `"hideGameHud": { "health": false, "spells": false }` beállítást.
:::

### Kis terhelés

A HUD sprinteléskor, légszomj közben, hátason vagy találat után másodpercenként tízszer olvas adatot. Egyébként ötször, szünetben még ritkábban. A levegő a mérések közti valós idő szerint fogy és töltődik, képkockaszámtól függetlenül.

A lap csak a változásokat kapja meg és a meglévő elemeket frissíti. Csak mozgatást és halványítást használ, háttérelmosás nélkül. Újraépítéskor a mérők, beállítások és követett sorok azonnal visszatérnek.

## Hogyan használd

Többnyire egyáltalán nem hívod meg az `sb-ui`-t. A szerverről a játékost hívod, és az `sb-ui` az, ami kirajzolja:

```ts
player.notify('The owl post has arrived.', 'info');

const pick = await player.ui.menu('Honeydukes', [
  { label: 'Sugar Quill', description: '3 Sickles', value: 'sugar_quill' },
  { label: 'Chocolate Frog', description: '5 Sickles', value: 'chocolate_frog' },
], 'Sweets for every occasion');

const name = await player.ui.input('Name your owl', 'Name', 'Hedwig');
const done = await player.ui.progress('Wrapping it up...', 3000);
```

Kliensoldali kódból használd közvetlenül az exportját:

```ts
import { getSpellBoxUi } from '@spellbox/sdk';

getSpellBoxUi()?.notify('Sweets!', 'success');
```

Az export minden eleme megtalálható a [UI API oldalán](/api/ui).

### Dolgok kitétele a követőre

```ts
player.ui.track('honeydukes:shift', {
  title: 'Shift at Honeydukes',
  detail: 'Restock the shelves',
  icon: 'briefcase',
  endsInMs: 20 * 60_000,
});

player.ui.track('honeydukes:shift', null); // take it off
```

Ugyanaz a kulcs, ugyanaz a sor: ha újra elküldöd, lecseréli. A `startsInMs` megadásával előbb a kezdésig számol vissza, aztán a végéig, és a vége után egy pillanattal eltűnik. Az ikon bármelyik Spell-Box [glifa](/build/glyphs) lehet a neve alapján (`bell`, `book`, `goblet`, `hourglass`, `case`, `potion`...); egy ismeretlen név helyett csillag jelenik meg. Egyszerre legfeljebb négy sor látszik.

## Az elemek

| Elem | Mire való |
| --- | --- |
| HUD | Ki vagy, az erszényed, az életerőd, a lélegzeted, hol vagy, az idő, és mi zajlik épp. Magától frissül. |
| Értesítések | Négy típus, `info`, `success`, `warning` (vagy `warn`) és `error`. Ismétlődéskor a látható üzeneten ×2, ×3 jelenik meg. |
| Menü | Címmel ellátott lista. Válassz egérrel, nyilakkal, Home/End vagy Enter billentyűvel, vagy zárd be. |
| Szövegbevitel | Egy sor szöveg egy címkével. |
| Folyamatjelző | Egy időzített sáv, amit a játékos megszakíthat. |

## Tedd a sajátoddá

Átszabhatod, vagy kidobhatod, és megírhatod a sajátodat. Ha lecseréled, tartsd meg a `ui` exportot (`notify`, `menu`, `input`, `progress`, `cancelProgress`, `track`), hogy minden más tovább működjön, és figyeld ezeket az üzeneteket a `sb-core` kliensétől:

| Üzenet | Mit csinálj |
| --- | --- |
| `notify` | Mutass egy felugró üzenetet: `{ message, kind }`. |
| `ui` | A szerver egy menüre, szövegbevitelre vagy folyamatjelzőre vár. Válaszolj a `getSpellBoxClient().respond(id, value)` hívással. |
| `characters` | Nyitva van a karakterválasztás, úgyhogy rejtsd el a HUD-odat. |
| `hud:track` | Egy követősor: `{ key, title, detail?, icon?, startsInMs?, endsInMs? }`, vagy `{ key, off: true }`. |
| `hud:clock` | A játék ideje: `{ minute, perSecond }`, percek éjfél óta, és játékpercek valós másodpercenként. |
| `sb-ui:hud` | Az sb-ui saját configja és a játékos munkamenet-száma. |

A játékos adatai a `getSpellBoxClient().onPlayerData(...)` hívással érkeznek.

```ts
const client = getSpellBoxClient();

client.on('notify', ({ message, kind }) => showToast(message, kind));
client.on('ui', async (request) => {
  // request is { id, kind: 'menu' | 'input' | 'progress', ...whatever that kind needs }
  const answer = await drawIt(request);
  client.respond(request.id, answer);
});
client.onPlayerData((data) => drawHud(data));
```

A nézetedet a [`createManagedView`](/build/client-and-ui) segítségével készítsd, hogy a bevitel rendesen legyen kezelve.

---
source: 0003582e1d
---

# sb-ui

<div class="api-meta"><span class="tag client">Kliens</span><span class="tag">Szerver</span></div>

Minden, amit játék közben látsz: a HUD, az értesítések, az oldalsó menü, a szövegbevitel és a folyamatjelző. Egyetlen webes nézet a Spell-Box éjfél és arany stílusában. A `sb-core` megmondja neki, mit mutasson, ő pedig visszaküldi a válaszokat. A szerveroldali fele csak beolvassa a `config/hud.json` fájlt, és átadja minden játékos HUD-jának.

<figure>
  <img src="/img/hud.jpg" alt="A Spell-Box HUD egy diákon: hely, óra, névkártya, erszény, az éppen zajló óra, életerő és lélegzet" loading="lazy">
  <figcaption>Egy harmadéves úton Bűbájtanra.</figcaption>
</figure>

## A HUD

**Jobb felül**

- **Hol és mikor.** Roxfort kastély (és melyik emelet), Roxmorts vagy a Felföld, a játék minitérképéről leolvasva. Mellette a kastély órája, ha az [`sb-school`](/modules/sb-school#the-school-day) viszi a játék idejét: nappal egy nap, éjjel egy hold mellette.
- **A névkártya.** A ház címere (a Spell-Box saját címerképei, a [`crests`](#config) beállítással lecserélhetők), a név, a munkamenet-szám (amit az emberek a parancsokba írnak), aztán a ház és az évfolyam, felnőtteknél pedig a munkájuk és egy **Szolgálatban** címke.
- **Az erszény.** Galleon, sarló és knút. A bejövő pénz megcsillan és „+ 3S” felirattal elúszik; a kimenő ugyanígy, csak pirosban. A felnőttek alatta a Gringotts-széfjüket is látják.
- **A követő.** Sorok, amiket más erőforrások tartanak a képernyőn visszaszámlálással. A `sb-school` ide teszi az éppen zajló órát, aztán az ebédet, a szabadidőt és a takarodót. A te erőforrásod is ide tehet, lásd [lent](#putting-things-on-the-tracker).

**Középen lent**, a játék minitérképétől távol

- **Életerő**, egyenesen a játékból. Egy találat halvány csíkot hagy, ami egy pillanat múlva leolvad, a gyógyulás felragyog, negyednél vagy az alatt pedig dobog a szív, és a képernyő szélei pirosan lüktetnek.
- **Lélegzet** (állóképesség). A Spell-Box saját rendszere: a sprintelés, az ugrás és a kitérés fogyasztja, és visszatölt, amint megállsz. Ha kifogysz belőle, **kifulladsz**, és nem sprintelhetsz, amíg nagyjából a harmada vissza nem jön. Amikor tele van, elrejti magát.
- **Seprű és hátas.** A seprű gyorsításmérője repülés közben, és a hippogriffed vagy a thesztráld életereje lovaglás közben.
- Egy kis Spell-Box jel a mérők alatt, vagy a szervered neve.

<figure>
  <img src="/img/hud-adult.jpg" alt="A HUD egy szolgálatban lévő aurornál, seprűn repülve" loading="lazy">
  <figcaption>Egy auror járőrözik, seprűn.</figcaption>
</figure>

Ha elesel, a képernyő elsötétül, és a **Súlyosan sebesült** felirat látszik, amíg fel nem állsz. Az egész HUD elhalványul, amíg nyitva van a játék szünetmenüje, amíg a karakterképernyő látszik, és amíg egy másik erőforrás képernyője van fent (a táska, egy bolt: bármi, ami a `createManagedView` segítségével foglalja le a képernyőt), és a képernyő magasságával együtt méreteződik.

<figure>
  <img src="/img/hud-low.jpg" alt="Kevés életerő, kifulladva, thesztrálon" loading="lazy">
  <figcaption>Kevés életerővel és kifulladva, egy thesztrálon.</figcaption>
</figure>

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
  "hideGameHud": []
}
```

Néhány, amit érdemes tudni:

- A `brand.text` a szervered nevének helye.
- A `stamina.enabled: false` eltünteti a lélegzetmérőt, és visszaadja a sprintelést a játéknak.
- A `vitals: "bottom-left"` a sarokba teszi a mérőket, ha a játékosaid kikapcsolják a minitérképet.
- A `crests` mondja meg, honnan jönnek a házcímerek, benne a `{house}` résszel. Alapból ez az a négy címer, ami az sb-ui `dist/ui/crests/` mappájában érkezik (a karakterválasztás és a karakterkészítés ugyanezeket a képeket használja). Írd felül őket a saját fájljaiddal, vagy mutass egy címre. Ha egy kép nem töltődik be, egy rajzolt pajzs jelenik meg.
- A `hideGameHud` elrejti a játék saját HUD-jának egyes részeit játék közben. Amikor betölt egy karakter, a kliens konzolja kilistázza a neveket, amiket a játék ismer.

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
| Értesítések | Felugró üzenetek háromféle ízben: `info`, `success` és `error`. |
| Menü | Egy címmel ellátott lista. A játékos választ egyet, vagy bezárja. |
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

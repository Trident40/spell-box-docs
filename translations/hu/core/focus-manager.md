---
source: 29f588f251
---

# A fókuszkezelő

Ez a magnak az a része, ami eldönti, melyik képernyőé az egér és a billentyűzet. Ha soha nem építesz saját webes nézetet, ezt az oldalt nyugodtan kihagyhatod. Ha igen, olvasd el először. Megspórol neked egy borzalmas délutánt.

## Milyen problémát old meg

Az ArcaneMP bármelyik erőforrásnak engedi, hogy fókuszba hozzon egy webes nézetet, ami az oldalnak adja a kurzort és a billentyűzetet. A fókuszt könnyű megszerezni, és nagyon könnyű elfelejteni visszaadni. Egyetlen elmaradt „unfocus” egyetlen kódágon, és a játékos ott áll a kastélyban egy kurzorral a képernyőn és egy karakterrel, ami nem mozdul.

Tizenöt erőforrással, amelyek mind képernyőket nyitogatnak, az, hogy „mindenki próbáljon meg nem elfelejteni unfocusolni”, nem terv. Ezért a Spell-Boxban senki sem hoz semmit fókuszba magától. Minden képernyő egyetlen kezelőtől kér, és a kezelő mindig visszaveszi a bevitelt.

## A szabályok

**Egyszerre egy nézeté a bevitel.** Ha két képernyő van nyitva, a magasabb `zIndex` értékűé. Amikor az bezárul, a másik visszakapja.

**A bevitel mindig visszakerül a játékhoz.** Amikor az utolsó képernyő is bezárul, minden Spell-Box nézet elveszti a fókuszt, aztán a következő pár másodpercben még néhányszor, arra az esetre, ha a játék lemaradt volna róla.

**A játékban lévő karakter erősebb, mint egy játék előtti képernyő.** A belépés és a karakterválasztás „kapuk”. Abban a pillanatban, hogy egy karakter betöltődik, minden kapu elveszíti a bevitelt, még az is, amelyik elfelejtett bezárulni.

**Lebukik az az oldal, ami bezárás után is kap bevitelt.** Az oldalak jelentik, milyen billentyűket és kattintásokat kapnak. Ha egy bezárt oldal még mindig kap ilyeneket, újra elveszi tőle a fókuszt. Ha ez tovább folytatódik, a nézet megy a kukába, és frissen újraépül.

**Nincs vezérlészár.** A Spell-Box soha nem hívja meg a `Game.lockControls` függvényt. Egy fókuszban lévő nézetnél már ott a bevitel, a zár pedig csak még egy dolog, ami ott ragadhat.

## Kapuk és képernyők

Minden bevitelre tartott igény kétféle lehet:

| Fajta | Mire | Mi a különleges benne |
| --- | --- | --- |
| `'gate'` | Olyan dolgokra, amelyek csak azelőtt léteznek, hogy egy karakter játékba lépne: belépés, karakterválasztás. | Automatikusan visszavonódik, amikor egy karakter betöltődik. |
| `'screen'` | Bármire, amit a játékos játék közben nyit meg: egy menü, a táska, a boltod. | Megmarad, amíg vissza nem adod. |

## Használat: `createManagedView`

A kezelővel nem közvetlenül beszélsz. A nézetedet az SDK `createManagedView` függvényével készíted el a `Web.createView` helyett, és az intézi helyetted a beszélgetést.

```ts
import { createManagedView, getSpellBoxClient } from '@spellbox/sdk';

const view = createManagedView(getSpellBoxClient(), {
  resource: 'honeydukes',
  name: 'shop',
  zIndex: 30,
  url: 'fw://resources/honeydukes/dist/ui/index.html',
  onRevoked: () => view.emit('close'),   // the manager took input back, so close your screen
});

view.on('buy', ({ item }) => { /* from the page, payload already parsed */ });
view.emit('stock', stock);               // to the page, held until the page says 'ready'

view.take('screen', 'sweet shop');       // the mouse and keyboard are yours
view.give();                             // ...and back to the game. Calling it twice is fine.
```

Ennyi az egész tánc: `take`, amikor megnyitod, `give`, amikor bezárod.

::: danger Két dolog, amit ne csinálj
Ne hívd meg magad a `Web.focusView` függvényt, és ne hívd meg a `Game.lockControls` függvényt. Mindkettő megkerüli a kezelőt, és pontosan így ragadnak be a kurzorok.
:::

Egy teljes végigvezetés, az oldal felőli résszel együtt, a [Kliensszkriptek és webes nézetek](/build/client-and-ui) oldalon található.

## Mit kell csinálnia az oldaladnak

Két apróságot:

1. Küldjön `ready` üzenetet, amint betöltődött. Addig minden, amit `emit`-tel küldesz, sorban áll.
2. Használja a `@spellbox/ui-kit` `send` és `on` függvényét. A kit csendben elvégzi azt a jelentést, amire a kezelő támaszkodik: szól, amikor az oldal billentyűt vagy kattintást kap, és elengedi a fókuszban lévő szövegmezőt, amikor azt az üzenetet kapja, hogy a képernyő bezárult.

```ts
import { on, send } from '@spellbox/ui-kit';

on('stock', (stock) => render(stock));
send('ready');
```

## Ha mégis beragad egy kurzor: `sbcheck`

Írd be az `sbcheck` parancsot a szerverkonzolba (vagy `sbcheck 3`-at a 3-as munkamenet-számú játékosra). Megkérdezi a játékos játékát, és érthetően kiírja, amit talál:

```
Input: HELD. honeydukes/shop holds the mouse and keyboard (screen: sweet shop).
Movement keys last reached the game: 42s ago | Control lock: no | Chat open: no
  sb-ui/hud (view 1): closed, visible, last key/click never
  honeydukes/shop (view 4): HAS INPUT, visible, last key/click 3s ago
```

Ebből rögtön látod, melyik erőforrásnál van a bevitel, és miért. A játékosok a chatbe írt `/sbcheck` paranccsal ugyanezt a jelentést kapják, ami hibajelentésekhez nagyon jól jön.

Ha minden rendben van, azt is megmondja:

```
Input: Spell-Box holds nothing. No screen is open, no page has the keyboard, no control lock.
```

Ha vezérlészárat jelez, az egy Spell-Boxon kívüli erőforrásé.

A kliensek maguk is figyelnek magukra. Ha egy karakter betöltődik, és pár másodperccel később még mindig fog valami bevitelt, a kliens szól a szervernek, és egy figyelmeztetés jelenik meg a konzolodban anélkül, hogy bárki kérte volna.

## Az alacsony szintű API

Ha valami szokatlant írsz, és a `createManagedView` nem illik hozzá, maga a kezelő a `getSpellBoxClient().focus` alatt található: `register`, `claim`, `release`, `stray`, `unregister` és `report`. A [kezelt nézetek és fókusz](/api/views-and-focus#the-focus-manager) oldalon van dokumentálva. Tízből kilencszer viszont a kezelt nézet kell neked.

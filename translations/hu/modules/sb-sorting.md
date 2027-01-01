---
source: 07bf43cde6
---

# sb-sorting

<div class="api-meta"><span class="tag server">Szerver</span><span class="tag client">Kliens</span></div>

A Teszlek Süveg sorsolással, kérdésekkel vagy a diák választása szerint oszt be. A tanszerek beszerzése kötelezővé tehető.

A házat az [sb-school](/modules/sb-school) tárolja. E választható modul nélkül a diákok ház nélkül érkeznek, a személyzet saját ceremóniát tarthat.

Az `sb-core`, az `sb-ui` és az `sb-school` szükséges. Az `sb-sorting` az `sb-school` után szerepeljen.

## A beosztás menete

- `"random"` — Alapból sorsolás.
- `"quiz"` — A válaszok döntenek. Az eredmény csak a végén derül ki.
- `"choice"` — A diák választ.
- `"off"` — Kikapcsolás a mappa törlése nélkül.

- `"creation"` — Alapból a [karakter létrehozásakor](/modules/sb-characters).
- `"arrival"` — Érkezés után üzenetet kapsz. Írd be a `/sort` parancsot.

A `/newchar` esetén a Süveg kérdések nélkül dönt. Az `allowMatureStudents` beállítással létrehozott végzettek házára is emlékszik. Minden beosztást az `sb-school` végez, és kiváltja a `player:sorted` eseményt.

## Beosztás a játékban

Ház nélkül bármikor használhatod a `/sort` parancsot. A szerver dönt. Szabad választáskor a `/sort ravenclaw` is működik.

### A Süveg képernyője

A pipa elegendő mennyiséget jelez. Vedd meg a többit, majd térj vissza a `/sort` paranccsal. Tedd fel a Süveget vagy válassz zászlót, olvasd el a tulajdonságokat és erősítsd meg. Kattints vagy nyomd meg az **1–6** egyikét. Az utolsó válasz előtt visszaléphetsz. A **Tab** és az **Enter** is használható. Az **Esc** bezárja az ablakot, az eredmény megmarad.

<figure>
  <img src="/img/sitting-supplies.webp" alt="Tanszerek" loading="lazy">
  <figcaption>Tanszerek</figcaption>
</figure>

<figure>
  <img src="/img/sitting-choice.webp" alt="Válassz házat" loading="lazy">
  <figcaption>Válassz házat</figcaption>
</figure>

<figure>
  <img src="/img/sitting-question.webp" alt="Válaszolj a Süveg kérdéseire, hogy megtudd, melyik házba kerülsz." loading="lazy">
  <figcaption>Válaszolj a Süveg kérdéseire, hogy megtudd, melyik házba kerülsz.</figcaption>
</figure>

## A Süveg kérdései

Első indításkor nyolc kérdés kerül a `config/questions.json` fájlba.

```json
{
  "id": "table",
  "question": "Négy tárgy hever egy asztalon. Melyikért nyúlsz?",
  "answers": [
    { "text": "Egy csorba pengéjű kard", "houses": { "Gryffindor": 1 } },
    { "text": "Egy meleg cipó, jut belőle másnak is", "houses": { "Hufflepuff": 1 } },
    { "text": "Egy cím nélküli könyv", "houses": { "Ravenclaw": 1 } },
    { "text": "Egy ezüstgyűrű, ami tökéletesen illik rád", "houses": { "Slytherin": 1 } }
  ]
}
```

Az `id` egyedi legyen (kisbetű, szám, aláhúzás). Adj meg 2–6 választ. Egy válasz több háznak is adhat pontot, például `{"Gryffindor":2,"Slytherin":1}`. A legtöbb pont nyer, döntetlennél sorsolás jön.

Csak a szerver ismeri a pontozást. Ha egy ház nem kaphat pontot, az indítás leáll és megnevezi a házat. Bármennyi kérdést írhatsz. A gyáriak tizenkét nyelven érhetők el, a saját szöveged változatlan marad.

## Előbb a tanszerek

A vásárlást a `supplies.required` bekapcsolásával írhatod elő.

```json
"supplies": {
  "required": true,
  "items": [
    { "item": "quill", "count": 1 },
    { "item": "parchment", "count": 3 },
    { "item": "ink_bottle", "count": 1 }
  ]
}
```

Ilyenkor az `arrival` érvényes, mert a karakterszerkesztőben nincs táska. Ezt a napló is jelzi. Beosztás nélkül minden belépéskor megjelenik, mi hiányzik. A Süveg semmit sem vesz el.

Használj [ismert tárgyakat](/reference/config#items-json). Az ismeretlen neveket a napló jelzi. Az [sb-shops](/modules/sb-shops) írószerei között toll, pergamen és tinta is van. [Helyezd el](/guide/setting-up-locations) a boltot a kezdőpont közelében, mert még nincs klubhelyiség.

## Beállítások

`config/sorting.json` · `config/questions.json`

- `mode = "random"` — Sorsolás, kérdések, választás vagy kikapcsolás.
- `when = "creation"` — Létrehozás vagy érkezés.
- `quiz.questions = 6` — Véletlen kérdések száma, 0 esetén az összes.
- `quiz.shuffle = true` — Kérdések és válaszok keverése.
- `supplies.required = false` — Érkezéskor minden tanszer kötelező.
- `supplies.items` (`quill`, `parchment`, `ink_bottle`) — Egy toll, egy pergamen és egy tintásüveg. Kikapcsolva nincs hatása.

## Parancsok

- `/sort` — Megnyitja a beosztást ház nélkül. Választáskor `/sort <house>` is lehet.
- `/supplies` — Lista és készlet mindenkinek.
- `/sortplayer <id> <house>` — A személyzet házat adhat vagy módosíthat.

## Frissítés a 0.2.38-as vagy régebbi verzióról

Másold az `sb-sorting` mappát a `resources` alá, és sorold az `sb-school` után. Első indításkor átveszi a `sorting` és `sortingQuiz` értékét az `sb-school/config/school.json` fájlból, a kérdéseket pedig az `sb-school/config/sorting.json` fájlból. A `staff` értékből `off` lesz. Nézd meg a naplót.

Ezután csak a két új fájl számít. A régi kérdések és beállítások törölhetők. Modul nélkül a diákok ház nélkül érkeznek. A régi beállítások törlése megszünteti a figyelmeztetést.

```
[sb-school] school.json still has "sorting": "random", but the Sorting Hat is its own resource now: sb-sorting. It isn't running, so new students arrive unsorted and staff sort them with /sortplayer <id> <house>. ...
```

## Saját ceremónia

Hagyd ki a modult vagy válaszd az `off` módot. Ház nélkül minden betöltéskor lefut a `player:needsSorting`. A `getSchool().sort(player, house)` a játékban is beállítja a házat és kiváltja a `player:sorted` eseményt.

```ts
import { getSchool, waitForSpellBox } from '@spellbox/sdk';

waitForSpellBox().then((sb) => {
  sb.on('player:needsSorting', (player) => {
    player.notify('Elsősök, gyülekező nyolckor a Nagyteremben a beosztáshoz!', 'info');
  });

  sb.commands.register('sorthat', { help: '/sorthat <id> <house>', permission: 'school.teach' }, (_staff, args, source) => {
    const student = sb.getPlayer(Number(args[0]));
    const house = ['Gryffindor', 'Hufflepuff', 'Ravenclaw', 'Slytherin'].find((h) => h.toLowerCase() === args[1]?.toLowerCase());
    if (!student || !house) return sb.sendChat(source, '/sorthat <id> <house>');
    const result = getSchool()?.sort(student, house as 'Gryffindor');
    if (result && !result.ok) sb.sendChat(source, result.reason);
  });
});
```

A szerkesztő tanárt jelez. A Süveghez használd az `sb.characters.setOption('sorting', 'arrival')` hívást.

## Fejlesztőknek

A `getSorting()` a felületet adja vissza, modul nélkül az értéke `undefined`.

```ts
import { getSorting } from '@spellbox/sdk';

const sorting = getSorting();
sorting?.mode();                // 'random' | 'quiz' | 'choice' | 'off'
sorting?.when();                // 'creation' | 'arrival'
sorting?.supplies(player);      // [{ item, label, need, have }] | []
sorting?.hasSupplies(player);   // boolean
sorting?.open(player);          // /sort → Result
```

A boltban a `hasSupplies`, egy zsámolynál az `open` használható az [sb-3rdeye](/modules/sb-3rdeye) segítségével. Nincs saját esemény. Figyeld a [player:sorted](/reference/events#school) eseményt.

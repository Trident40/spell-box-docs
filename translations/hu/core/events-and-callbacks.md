---
source: 230a000723
---

# Események, callbackek és pushok

A Spell-Boxban négyféleképpen beszélhet egy kód egy másik kóddal. Mindegyiknek egy dolga van, így könnyű kiválasztani a megfelelőt.

| Ezt szeretném... | Ezt használd | Irány |
| --- | --- | --- |
| Tudni, ha valami történt | Egy **eseményt** | Szerver ↔ szerver, erőforrások között |
| Kérdezni valamit a szervertől a kliensről | Egy **callbacket** | Kliens → szerver → kliens |
| Szólni valamit egy játékos kliensének | Egy **pusht** | Szerver → kliens |
| Hagyni, hogy a játékosok vagy a stáb beírjanak valamit | Egy **parancsot** | Chat vagy konzol → szerver |

## Események

A közös eseménybuszon keresztül hallanak egymásról az erőforrások anélkül, hogy tudnának egymásról. A mag eseményeket vált ki, amikor valami történik a fiókokkal és karakterekkel, a modulok a sajátjaikat váltják ki, és te is mindkettőt megteheted.

```ts
sb.on('player:loaded', (player) => {
  player.notify(`Good to see you, ${player.data.charinfo.firstName}.`);
});

sb.on('player:moneyChanged', (player, account, balance, delta, reason) => { /* ... */ });
sb.on('player:graduated', (player) => { /* sb-school */ });
sb.on('school:houseCupWon', (winners, standings) => { /* sb-school */ });
```

Az `sb.on` visszaad egy függvényt, amivel leállíthatod a figyelést:

```ts
const stop = sb.on('player:loaded', handler);
stop();
```

Ha egy figyelő hibát dob, az naplózódik, és senki másét nem rontja el. A szerkesztőd kiegészíti a neveket, és típusokat ad a paramétereknek. A teljes lista az [események kézikönyvében](/reference/events) található.

### Saját események kiváltása

Így építhetnek mások a *te* erőforrásodra. Váltsd ki az eseményeidet ugyanazon a buszon, és tedd eléjük az erőforrásod nevét:

```ts
sb.emit('honeydukes:sold', player, 'sugar_quill', price);

// ...and in someone else's resource
sb.on('honeydukes:sold', (player, item, price) => { /* a loyalty card, maybe */ });
```

## Callbackek

Amikor a kliensszkriptednek vagy a weboldaladnak kell valami a szervertől, egy callbackkel kérdez, és megvárja a választ.

A szerveren:

```ts
sb.callbacks.register('honeydukes:stock', (player) => {
  return getStock();
});
```

A kliensen:

```ts
import { getSpellBoxClient } from '@spellbox/sdk';

const stock = await getSpellBoxClient().callbacks.trigger('honeydukes:stock');
```

### Helyetted is vigyáznak rájuk

A kliensek bármit küldhetnek, amit csak akarnak, olyan gyorsan, ahogy csak akarnak. Ezért minden callback:

- **Rate limites** játékosonként és callbackenként. Másodpercenként öt, hacsak másképp nem mondod.
- **Csak játékban lévő karakternek válaszol.** A kezelőd mindig egy valódi `player` értéket kap.
- **Ellenőrzött**, ha adsz neki egy `validate` függvényt. Adj. A kezelőd előtt fut le, és amit visszaad, azt kapja meg a kezelőd.

```ts
sb.callbacks.register('honeydukes:buy', (player, item) => buy(player, item), {
  perSecond: 2,
  validate: (input) => {
    if (typeof input !== 'string' || input.length > 40) throw new Error('bad item');
    return input;
  },
});
```

Ha egy kezelő hibát dob, a kliens egy egyszerű „valami hiba történt” üzenetet kap, a részletek pedig a szervernaplódban maradnak, ahol a játékosok nem olvashatják.

::: danger Soha ne bízz abban, ami beérkezik
Egy callback bemenete az, amit a kliensnek épp kedve volt elküldeni. Azt küldd, *amit szeretnének* (`'sugar_quill'`), és a szerveren számold ki, *mennyibe kerül*. Soha ne fogadj el tényként egy árat, egy összeget vagy egy másik játékos azonosítóját.
:::

### Mielőtt karaktert választanának

Azok a képernyők, amelyek már azelőtt léteznek, hogy egy karakter játékba lépne (mondjuk egy saját karakterválasztó), a `registerPreLogin`-t használják. A kezelő egy játékos helyett a `source` értéket kapja:

```ts
sb.callbacks.registerPreLogin('mychars:list', (source) => sb.characters.list(source));
```

## Pushok

A másik irány. Ha egy játékos kliensének akarsz küldeni valamit:

```ts
// server
player.push('honeydukes:restocked', { item: 'sugar_quill' });

// client
getSpellBoxClient().on('honeydukes:restocked', ({ item }) => { /* ... */ });
```

Egy olyan játékosnak, aki még nem választott karaktert, ott a `sb.push(source, event, payload)`.

A kliensen az indulási sorrend nem számít: ha egy push azelőtt érkezik, hogy bármi figyelne rá, az adott esemény legutóbbi példánya megmarad, és amint valaki feliratkozik, megkapja.

A karakter saját adataihoz nem kell push. Ezek maguktól szinkronizálódnak:

```ts
const client = getSpellBoxClient();
client.getPlayerData();                    // the latest copy, or undefined before one is picked
client.onPlayerData((data) => redraw(data)); // every time it changes
```

## Parancsok

Chatparancsok a játékosoknak és a stábnak:

```ts
sb.commands.register('owl', { help: '/owl <message>', graduatesOnly: true }, (player, args, source) => {
  player!.notify(`Your owl flies off with: ${args.join(' ')}`);
});
```

| Opció | Mit csinál |
| --- | --- |
| `help` | A sor, ami a `/help` listában megjelenik. |
| `permission` | Csak az ezzel a jogosultsággal rendelkező fiókok futtathatják. |
| `studentsOnly` / `graduatesOnly` | Helyetted ellenőrzi a karakter szakaszát. |
| `preLogin` | Karakterválasztás előtt is működik. A `player` ekkor `undefined`. |

A Spell-Box elvégzi az ellenőrzéseket, és elküldi a „ezt nem teheted meg” üzenetet, mielőtt a kezelőd lefutna. A `/help` felsorol minden parancsot, amit egy játékos használhat, minden erőforrásból.

És a szerverkonzolhoz:

```ts
sb.console.register('honeydukes', (args) => {
  if (args[0] === 'restock') restock();
});
```

## Kérdezz valamit a játékostól

Még egy, mert ez az API legszebb része. A szerverről megnyithatsz egy menüt, egy szövegmezőt vagy egy folyamatjelzőt a játékos képernyőjén, és egyszerűen `await`-tel megvárhatod a választ:

```ts
const choice = await player.ui.menu('The Leaky Cauldron', [
  { label: 'A room for the night', description: '1 Galleon', value: 'room' },
  { label: 'Butterbeer', description: '2 Sickles', value: 'butterbeer' },
]);

const name = await player.ui.input('Name your owl', 'Name');
const finished = await player.ui.progress('Brewing...', 5000);
```

Ami visszajön, abban megbízhatsz:

- Egy menü mindig csak olyan `value` értéket ad, amit te kínáltál fel, vagy `null`-t, ha bezárta.
- Csak annak a játékosnak a válaszai számítanak, akit kérdeztél.
- Ha lecsatlakozik, minden `null` vagy `false` értékkel zárul.

Ezeket az [`sb-ui`](/modules/sb-ui) rajzolja ki. Egy olyan szerveren, ahol nincs, a menü két perc után `null` értékkel lejár, ezért mindig kezeld a „nincs válasz” esetet.

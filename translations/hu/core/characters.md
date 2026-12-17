---
source: 28c8d38c4b
---

# Karakterek

A karakter az, akivel a játékos ténylegesen játszik. Egy fióknak több is lehet (alapból három, de akár tíz is, ha megemeled a `characters.maxCharacters` értékét).

## A polgári azonosító

Minden karakternek van egy állandó **polgári azonosítója**, nyolc karakter, például `AB12CD34`. Soha nem változik, és soha nem kerül újra kiosztásra.

Ezt az azonosítót tedd a saját tábláidba. Ne a munkamenet-számot, és ne a `source`-t: mindkettő egy kapcsolathoz tartozik, és később valaki mást jelent.

```ts
const player = sb.getPlayer(source);            // by connection
const same = sb.getPlayerByCitizenId('AB12CD34'); // by character, if they're in play

// Works whether they're online or not
const who = await sb.characters.lookup('AB12CD34');
// -> { citizenId: 'AB12CD34', name: 'Hermione Granger', stage: 'graduate' }
```

## Miből áll egy karakter

A `player.data` minden, ami róla tudható. Csak olvasható: ha bármit módosítani akarsz, a játékos metódusait használd.

| Mező | Mi van benne |
| --- | --- |
| `citizenId` | Az állandó karakterazonosító. |
| `accountId` | A tulajdonos fiók Spell-Box azonosítója. |
| `source` | Az aktuális kapcsolata. |
| `charinfo` | Vezeték- és keresztnév, születési dátum, nem, állampolgárság. |
| `stage` | `'student'` vagy `'graduate'`. Lásd lent, nagyon számít. |
| `school` | Ház, évfolyam, órák, teljesített órák, RBF- és RAVASZ-eredmények, házpontok, iskolai szerepek. Egy életen át megmarad. |
| `job` / `gang` | Név, címke, rang, fizetés, szolgálatban van-e, főnök-e. |
| `money` | `purse` és `gringotts`, knútban. |
| `items` | A táskája, helyről helyre. |
| `metadata` | Egy zsák bármihez, amit az erőforrásaid meg akarnak jegyezni. |
| `appearance` | A kinézete: arc, haj, bőr, hang. |

Mindegyik pontos felépítése a [típusok oldalán](/api/types#playerdata) található.

## Diák vagy végzett

Erre a gondolatra épül az egész keretrendszer. Minden karakter két szakasz egyikében van:

- **`student`**: Roxfortban van. Van háza, évfolyama és órái. Erszényt hord magánál, de széfje még nincs.
- **`graduate`**: már elhagyta az iskolát. Megnyílnak előtte a munkák, a fizetés, a bank és az állásbörze.

Rengeteg dolog ellenőrzi helyetted a szakaszt. A parancsok lehetnek `studentsOnly` vagy `graduatesOnly` típusúak. A munkák megkövetelhetik a `stage: 'graduate'` értéket. Ha egy diák széfjébe fizetnek pénzt, az helyette az erszényébe kerül.

```ts
if (player.data.stage === 'student') {
  player.notify(`Shouldn't you be in ${player.data.school.house} tower by now?`);
}
```

Az egyikből a másikba a ballagással lehet átlépni, ezt a [`sb-school`](/modules/sb-school) intézi. Az iskolai nyilvántartás utána is a karakteren marad, így kérhet egy munka évekkel később is RAVASZ-t.

## Egy karakter módosítása

Minden változás egy metóduson megy át. Mindegyik ellenőrzi, amit kértél, frissíti a karaktert, szinkronizálja a kliensét, és kivált egy eseményt.

```ts
player.money.add('purse', coins(5), 'found it down the back of a sofa');
player.items.add('chocolate_frog', 3);
player.setJob('auror', 0);     // { ok: false, reason: 'You need at least E in your Defence...' }
player.setDuty(true);
player.metadata.set('quidditch:position', 'seeker');
player.notify('Welcome to the team!', 'success');
```

Azok a metódusok, amelyeket jó okkal el lehet utasítani, egy `Result` értéket adnak vissza: vagy `{ ok: true }`, vagy `{ ok: false, reason }`, ahol a `reason` már úgy van megírva, hogy a játékos elolvashassa. Így ezt teheted:

```ts
const result = player.setJob('healer', 0);
if (!result.ok) player.notify(result.reason, 'error');
```

Mindent, amit meghívhatsz, a [játékos API oldalán](/api/player) találsz.

## Metadata: a saját jegyzeteid egy karakterről

A `metadata` az a hely, ahol az erőforrásod megjegyezhet dolgokat egy karakterről saját tábla nélkül. A karakterrel együtt mentődik.

```ts
player.metadata.set('ollivanders:wand', 'wand_holly');
const wand = player.metadata.get<string>('ollivanders:wand');
```

A kulcsaid elé tedd az erőforrásod nevét, hogy két erőforrás soha ne vesszen össze ugyanazon. Bármihez, ami nagy, vagy amit sok karakteren át kell lekérdezned, inkább készíts [saját táblát](/build/database).

## Kinézet

Minden karakter megtartja a saját arcát, haját, bőrét és hangját, amit a [tükörben](/modules/sb-characters#the-looking-glass) készített. A `sb-core` minden alkalommal visszarakja a kinézetet, amikor a karakterrel játszanak.

A ruhák nem részei a kinézetnek. Azok a karakter felszereléséből jönnek, így egy kinézet soha nem adhat senkinek ingyen talárt.

A kinézet kódból változik, és pont ez kell egy borbélyhoz, egy tükörhöz, vagy amikor elmúlik egy Százfűlé-főzet hatása:

```ts
const look = player.appearance.get();
if (look) {
  player.appearance.set({ ...look, presets: { ...look.presets, hairStyle: 'HairFemale040' } });
}
```

A `sb-core` mentés előtt minden kinézetet megtisztít, így a kliensről érkező szemét soha nem jut el az adatbázisodig.

::: info A játék által jelentett változások megtartása
Alapból a kinézet csak az `appearance.set` révén változik. Ha inkább megtartanád azokat a változásokat, amelyeket maga a játék jelent, állítsd a `characters.keepGameLookChanges` értékét `true`-ra a `core.json`-ban. Azért van kikapcsolva, mert egy meghamisított kliens különben végleg átírhatná a saját arcát.
:::

## Az életciklus, és hol kapcsolódhatsz be

| Pillanat | Esemény | Mire jó |
| --- | --- | --- |
| Bejelentkezett, még nincs karaktere | `account:connected` | A saját karakterképernyőd megjelenítésére |
| Épp elkészült egy karakter | `character:created` | Üdvözlő baglyokra, egyszeri beállításokra |
| Egy karakter játékba lépett | `player:loaded` | Szinte mindenre: állapot visszaállítására, köszöntésre |
| Egy karakter kilépett a játékból | `player:unloaded` | Bármi elrakására, amit követtél |

Ha meg akarod változtatni, mivel kezd egy vadonatúj karakter, vagy el akarod utasítani, használj létrehozási hookot. A karakter mentése előtt fut le:

```ts
sb.characters.onCreate((draft, input) => {
  if (input.lastName.toLowerCase() === 'voldemort') return 'We do not say that name here.';
  draft.items.push({ slot: 1, name: 'chocolate_frog', count: 3, metadata: {} });
  return draft;
});
```

Adj vissza egy szöveget, és a karakter ezzel az üzenettel elutasításra kerül. Különben add vissza a draftot. Az a `return draft` fontos, mert az erőforrásod egy másolatot kap.

Mindehhez a képernyők a [`sb-characters`](/modules/sb-characters) modulban vannak. Az alatta lévő logika (`sb.characters.list / create / select / remove / logout`) a magban van, ezért tudod [lecserélni a képernyőket](/build/replacing-a-module) anélkül, hogy újraírnád a szabályokat.

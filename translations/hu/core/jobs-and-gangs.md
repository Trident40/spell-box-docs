---
source: 61d3f1204f
---

# Munkák és bandák

A munkák és bandák listája a magban él, így minden erőforrás ugyanazokat látja. Hogy mit *csinálsz* egy munkával (bér, szolgálat, felvétel), az a [`sb-jobs`](/modules/sb-jobs) dolga.

## Egy munka

A munkák a `sb-core/config/jobs.json` fájlban vannak. Itt van például az Auror Parancsnokság:

```json
"auror": {
  "label": "Auror Office",
  "dutyRequired": true,
  "requires": {
    "stage": "graduate",
    "newts": { "defence": "E", "charms": "E", "potions": "E", "transfiguration": "E" }
  },
  "grades": {
    "0": { "label": "Trainee Auror", "pay": "30g" },
    "1": { "label": "Auror", "pay": "50g" },
    "2": { "label": "Senior Auror", "pay": "70g" },
    "3": { "label": "Head of the Auror Office", "pay": "100g", "isBoss": true }
  }
}
```

| Mező | Jelentése |
| --- | --- |
| `label` | A név, amit a játékosok látnak. |
| `grades` | A fokozatok, `0`-tól számozva. Mindegyiknek van `label` értéke, a fizetésenkénti `pay` összege, és opcionálisan `isBoss` jelzője. |
| `requires` | Mi kell egy karakternek ahhoz, hogy egyáltalán betölthesse a munkát. Opcionális. |
| `dutyRequired` | Csak szolgálatban kapnak fizetést. |
| `open` | Szerepel a Minisztérium állásbörzéjén, így bárki, aki megfelel, jelentkezhet 0-s fokozatra. |

::: tip A legmagasabb fokozat mindig főnök
Minden munkának és bandának (az alapértelmezett `unemployed` és `none` kivételével) van főnöke, így mindig van valaki, aki felvehet, elbocsáthat és előléptethet. Ha a legmagasabb fokozat nincs `isBoss`-ként megjelölve, az sb-core indításkor megjelöli, és ezt a konzolban jelzi is. Alacsonyabb fokozatokat is tehetsz főnökké.
:::

## Követelmények

Itt térül meg az iskola. Egy munka (vagy banda) ezek bármilyen kombinációját kérheti:

| Követelmény | Példa | Jelentése |
| --- | --- | --- |
| `stage` | `"graduate"` | Diákok ne is jelentkezzenek. |
| `newts` | `{ "defence": "E" }` | Legalább ilyen RAVASZ-jegy minden felsorolt tárgyból. |
| `owls` | `{ "potions": "A" }` | Ugyanez RBF-re. |
| `minYear` | `5` | Diákszerepekhez: legalább ez az évfolyam. |
| `house` | `["Slytherin"]` | Csak ezek a házak. |
| `level` | `20` | Legalább ez a szint, az [sb-leveling](/modules/sb-leveling) alapján. Nélküle mindenki 1-es szintűnek számít. |

A jegyek sorrendje **O, E, A, P, D, T**, a legjobbtól a legrosszabbig. Az O, az E és az A sikeres. Az „legalább E” azt jelenti, hogy O vagy E.

Ha egy karakter nem felel meg, a `setJob` elutasítja, és olyan szavakkal mondja meg, miért, amit meg is mutathatsz neki:

```ts
const result = player.setJob('auror', 0);
// { ok: false, reason: 'You need at least E in your Defence Against the Dark Arts N.E.W.T.' }
if (!result.ok) player.notify(result.reason, 'error');
```

Az ellenőrzés a magban él, így mindegy, ki kéri: az állásbörze, egy felvételt intéző főnök, egy stábparancs vagy a te erőforrásod.

## Munka beállítása

```ts
player.setJob('healer', 1);   // a Result
player.setDuty(true);
player.data.job;
// { name: 'healer', label: "St Mungo's Hospital...", grade: 1, gradeLabel: 'Healer',
//   pay: 22185, onDuty: true, isBoss: false }
```

Lefut a `player:jobChanged` és a `player:dutyChanged`, hogy a szerver többi része reagálhasson:

```ts
sb.on('player:jobChanged', (player, job, previous) => {
  if (job.name === 'auror') player.items.add('auror_badge', 1);
  if (previous.name === 'auror') player.items.remove('auror_badge', 1);
});
```

Mindenkinek mindig van munkája. Az alapértelmezett az `unemployed`, és oda kerülsz, ha felmondasz vagy kirúgnak. Hogy melyik munka legyen az alapértelmezett, azt a `core.json` `jobs.default` beállításával változtathatod meg.

## A beépített munkák

| Munka | Fent van a táblán? | Mi kell hozzá |
| --- | --- | --- |
| Auror Parancsnokság | A főnök veszi fel | E RAVASZ Sötét varázslatok kivédéséből, Bűbájtanból, Bájitaltanból és Átváltoztatástanból |
| Varázsbűn-üldözési Járőrszolgálat | Igen | Végzettség |
| Szent Mungo | A főnök veszi fel | E RAVASZ Bájitaltanból és Gyógynövénytanból |
| Mágiaügyi Minisztérium | Igen | Végzettség |
| Gringotts Varázslóbank | A főnök veszi fel | A RBF Számmisztikából |
| Patika | Igen | A RBF Bájitaltanból |
| Pálcakészítő | Igen | A RAVASZ Bűbájtanból |
| A Három Seprű | Igen | Végzettség |
| Roxforti személyzet | A főnök veszi fel | Végzettség |

## Bandák

A bandák pontosan úgy működnek, mint a munkák, csak bér nélkül. A `gangs.json` fájlban élnek, vannak fokozataik és főnökük, és lehetnek követelményeik. A Spell-Box egyet sem ad alapból, mert hogy mi egy „banda”, az teljesen a szervereden múlik: egy párbajklub, egy aranyvérű társaság, egy csempészhálózat a Zsebpiszok közből.

```json
"knockturn_runners": {
  "label": "The Knockturn Runners",
  "requires": { "stage": "graduate" },
  "grades": {
    "0": { "label": "Lookout" },
    "1": { "label": "Runner" },
    "2": { "label": "Fence", "isBoss": true }
  }
}
```

```ts
player.setGang('knockturn_runners', 0);
sb.on('player:gangChanged', (player, gang, previous) => { /* ... */ });
```

Egy karakternek egyszerre lehet egy munkája és egy bandája.

## A listák kiolvasása

```ts
sb.jobs.get('auror');   // the definition
sb.jobs.all();
sb.jobs.default;        // 'unemployed'
sb.gangs.all();
```

---
source: 61d3f1204f
---

# Prace i gangi

Listy prac i gangów mieszkają w rdzeniu, więc każdy zasób widzi te same. To, co *robisz* z pracą (pensje, służba, zatrudnianie), to [`sb-jobs`](/modules/sb-jobs).

## Praca

Prace są w `sb-core/config/jobs.json`. Tak wygląda Biuro Aurorów:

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

| Pole | Znaczy |
| --- | --- |
| `label` | Nazwa, którą widzą gracze. |
| `grades` | Stopnie, numerowane od `0`. Każdy ma `label`, `pay` za wypłatę i opcjonalnie `isBoss`. |
| `requires` | Czego postać potrzebuje, żeby w ogóle mieć tę pracę. Opcjonalne. |
| `dutyRequired` | Pensja leci tylko na służbie. |
| `open` | Praca jest na tablicy ogłoszeń Ministerstwa, więc każdy, kto spełnia wymagania, może się zapisać na stopień 0. |

::: tip Najwyższy stopień to zawsze szef
Każda praca i każdy gang (poza domyślnymi `unemployed` i `none`) ma szefa, więc zawsze ktoś może zatrudniać, zwalniać i awansować. Jeśli najwyższy stopień nie jest oznaczony `isBoss`, sb-core oznacza go przy starcie i pisze o tym w konsoli. Niższe stopnie też możesz zrobić szefami.
:::

## Wymagania

Tu szkoła się opłaca. Praca (albo gang) może wymagać dowolnej kombinacji tych rzeczy:

| Wymaganie | Przykład | Znaczy |
| --- | --- | --- |
| `stage` | `"graduate"` | Uczniowie nie muszą się zgłaszać. |
| `newts` | `{ "defence": "E" }` | Co najmniej taka ocena z OWUTEM-u z każdego podanego przedmiotu. |
| `owls` | `{ "potions": "A" }` | To samo, dla SUM-ów. |
| `minYear` | `5` | Dla ról uczniowskich: co najmniej ten rok nauki. |
| `house` | `["Slytherin"]` | Tylko te domy. |
| `level` | `20` | Co najmniej ten poziom, z [sb-leveling](/modules/sb-leveling). Bez niego każdy liczy się jako poziom 1. |

Oceny idą **O, E, A, P, D, T**, od najlepszej do najgorszej. O, E i A to oceny zaliczające. „Co najmniej E” znaczy O albo E.

Gdy postać nie spełnia wymagań, `setJob` odmawia i mówi dlaczego, słowami, które możesz jej pokazać:

```ts
const result = player.setJob('auror', 0);
// { ok: false, reason: 'You need at least E in your Defence Against the Dark Arts N.E.W.T.' }
if (!result.ok) player.notify(result.reason, 'error');
```

Sprawdzanie siedzi w rdzeniu, więc działa bez względu na to, kto pyta: tablica ogłoszeń, szef, który zatrudnia, komenda administracji czy twój zasób.

## Ustawianie pracy

```ts
player.setJob('healer', 1);   // a Result
player.setDuty(true);
player.data.job;
// { name: 'healer', label: "St Mungo's Hospital...", grade: 1, gradeLabel: 'Healer',
//   pay: 22185, onDuty: true, isBoss: false }
```

Odpalają `player:jobChanged` i `player:dutyChanged`, żeby reszta serwera mogła zareagować:

```ts
sb.on('player:jobChanged', (player, job, previous) => {
  if (job.name === 'auror') player.items.add('auror_badge', 1);
  if (previous.name === 'auror') player.items.remove('auror_badge', 1);
});
```

Każdy zawsze ma jakąś pracę. Domyślna to `unemployed` i tam trafiasz po odejściu albo zwolnieniu. Która praca jest domyślna, zmienisz przez `jobs.default` w `core.json`.

## Prace w zestawie

| Praca | Na tablicy? | Wymaga |
| --- | --- | --- |
| Biuro Aurorów | Zatrudnia szef | E z OWUTEM-ów z Obrony, Zaklęć, Eliksirów i Transmutacji |
| Magiczny Patrol Porządku Publicznego | Tak | Absolwent |
| Szpital św. Munga | Zatrudnia szef | E z OWUTEM-ów z Eliksirów i Zielarstwa |
| Ministerstwo Magii | Tak | Absolwent |
| Bank Czarodziejów Gringotta | Zatrudnia szef | A z SUM-u z Numerologii |
| Apteka | Tak | A z SUM-u z Eliksirów |
| Wytwórca różdżek | Tak | A z OWUTEM-u z Zaklęć |
| Pod Trzema Miotłami | Tak | Absolwent |
| Personel Hogwartu | Zatrudnia szef | Absolwent |

## Gangi

Gangi działają dokładnie jak prace, tylko bez pensji. Mieszkają w `gangs.json`, mają stopnie i szefa i mogą mieć wymagania. Spell-Box nie dostarcza żadnych, bo to, czym jest „gang”, zależy całkowicie od twojego serwera: klub pojedynków, stowarzyszenie czystej krwi, siatka przemytników z Nokturnu.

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

Postać może mieć jednocześnie jedną pracę i jeden gang.

## Czytanie list

```ts
sb.jobs.get('auror');   // the definition
sb.jobs.all();
sb.jobs.default;        // 'unemployed'
sb.gangs.all();
```

---
source: 28c8d38c4b
---

# Postacie

Postać to to, czym gracz faktycznie gra. Konto może mieć kilka (domyślnie trzy, do dziesięciu, jeśli podniesiesz `characters.maxCharacters`).

## Identyfikator obywatela

Każda postać ma stały **identyfikator obywatela**, osiem znaków w stylu `AB12CD34`. Nigdy się nie zmienia i nigdy nie trafia do kogoś innego.

To ten identyfikator wpisuj do swoich tabel. Nie numer sesji i nie `source`: oba należą do połączenia i później oznaczają kogoś innego.

```ts
const player = sb.getPlayer(source);            // by connection
const same = sb.getPlayerByCitizenId('AB12CD34'); // by character, if they're in play

// Works whether they're online or not
const who = await sb.characters.lookup('AB12CD34');
// -> { citizenId: 'AB12CD34', name: 'Hermione Granger', stage: 'graduate' }
```

## Z czego składa się postać

`player.data` to wszystko o niej. Jest tylko do odczytu; żeby cokolwiek zmienić, używasz metod na graczu.

| Pole | Co w nim jest |
| --- | --- |
| `citizenId` | Stały identyfikator postaci. |
| `accountId` | Identyfikator Spell-Box konta, do którego należy. |
| `source` | Jej obecne połączenie. |
| `charinfo` | Imię i nazwisko, data urodzenia, płeć, narodowość. |
| `stage` | `'student'` albo `'graduate'`. Zobacz niżej, to bardzo ważne. |
| `school` | Dom, rok, zajęcia, zaliczone lekcje, wyniki SUM-ów i OWUTEM-ów, punkty domu, szkolne role. Zostaje na całe życie. |
| `job` / `gang` | Nazwa, etykieta, stopień, pensja, czy na służbie, czy szef. |
| `money` | `purse` i `gringotts`, w knutach. |
| `items` | Jej torba, slot po slocie. |
| `metadata` | Worek na wszystko, co twoje zasoby chcą zapamiętać. |
| `appearance` | Jej wygląd: twarz, włosy, skóra, głos. |

Dokładny kształt każdego pola jest na [stronie typów](/api/types#playerdata).

## Uczeń czy absolwent

Na tym pomyśle wisi cały framework. Każda postać jest na jednym z dwóch etapów:

- **`student`**: w Hogwarcie. Ma dom, rok i zajęcia. Nosi sakiewkę, ale nie ma jeszcze skrytki.
- **`graduate`**: już wyszła ze szkoły. Otwierają się prace, pensje, bank i tablica ogłoszeń.

Mnóstwo rzeczy sprawdza etap za ciebie. Komendy mogą być `studentsOnly` albo `graduatesOnly`. Prace mogą wymagać `stage: 'graduate'`. Pieniądze wpłacone do skrytki ucznia lądują zamiast tego w jego sakiewce.

```ts
if (player.data.stage === 'student') {
  player.notify(`Shouldn't you be in ${player.data.school.house} tower by now?`);
}
```

Przejście z jednego do drugiego to ukończenie szkoły, którym zajmuje się [`sb-school`](/modules/sb-school). Akta szkolne zostają potem na postaci i dlatego praca może pytać o OWUTEM-y wiele lat później.

## Zmienianie postaci

Każda zmiana przechodzi przez metodę. Każda z nich waliduje, o co prosisz, aktualizuje postać, synchronizuje jej klienta i odpala event.

```ts
player.money.add('purse', coins(5), 'found it down the back of a sofa');
player.items.add('chocolate_frog', 3);
player.setJob('auror', 0);     // { ok: false, reason: 'You need at least E in your Defence...' }
player.setDuty(true);
player.metadata.set('quidditch:position', 'seeker');
player.notify('Welcome to the team!', 'success');
```

Metody, które mogą odmówić z sensownego powodu, zwracają `Result`: albo `{ ok: true }`, albo `{ ok: false, reason }`, gdzie `reason` jest już napisany tak, żeby gracz mógł go przeczytać. Więc możesz zrobić tak:

```ts
const result = player.setJob('healer', 0);
if (!result.ok) player.notify(result.reason, 'error');
```

Wszystko, co możesz wywołać, jest na [stronie API gracza](/api/player).

## Metadata: twoje własne notatki o postaci

`metadata` to miejsce, w którym twój zasób zapamiętuje rzeczy o postaci bez potrzeby zakładania własnej tabeli. Zapisuje się razem z postacią.

```ts
player.metadata.set('ollivanders:wand', 'wand_holly');
const wand = player.metadata.get<string>('ollivanders:wand');
```

Dawaj kluczom prefiks z nazwą swojego zasobu, żeby dwa zasoby nigdy nie biły się o ten sam. Do czegoś dużego albo czegoś, o co musisz pytać w wielu postaciach naraz, załóż lepiej [własną tabelę](/build/database).

## Wygląd

Każda postać ma swoją twarz, włosy, skórę i głos, stworzone w [lustrze](/modules/sb-characters#the-looking-glass). `sb-core` przywraca wygląd za każdym razem, gdy postać wchodzi do gry.

Ubrania nie są częścią wyglądu. Biorą się z ekwipunku postaci, więc wygląd nigdy nie da nikomu darmowych szat.

Wygląd zmienia się z kodu, i właśnie tego chcesz przy fryzjerze, lustrze albo kończącym się działaniu Eliksiru Wielosokowego:

```ts
const look = player.appearance.get();
if (look) {
  player.appearance.set({ ...look, presets: { ...look.presets, hairStyle: 'HairFemale040' } });
}
```

`sb-core` czyści każdy wygląd przed zapisem, więc śmieci od klienta nigdy nie trafią do twojej bazy.

::: info Zachowywanie zmian zgłaszanych przez grę
Domyślnie wygląd zmienia się tylko przez `appearance.set`. Jeśli wolisz zachowywać zmiany, które zgłasza sama gra, ustaw `characters.keepGameLookChanges` na `true` w `core.json`. Jest wyłączone, bo inaczej zmodyfikowany klient mógłby na stałe przerobić sobie twarz.
:::

## Cykl życia i gdzie możesz się podpiąć

| Moment | Event | Przydaje się do |
| --- | --- | --- |
| Zalogowany, jeszcze bez postaci | `account:connected` | Pokazania własnego ekranu postaci |
| Postać właśnie powstała | `character:created` | Powitalnych sów, jednorazowej konfiguracji |
| Postać weszła do gry | `player:loaded` | Prawie wszystkiego: przywracania stanu, przywitania |
| Postać wyszła z gry | `player:unloaded` | Sprzątania wszystkiego, co śledziłeś |

Żeby zmienić, z czym startuje nowa postać, albo żeby ją odrzucić, użyj hooka tworzenia. Działa, zanim postać zostanie zapisana:

```ts
sb.characters.onCreate((draft, input) => {
  if (input.lastName.toLowerCase() === 'voldemort') return 'We do not say that name here.';
  draft.items.push({ slot: 1, name: 'chocolate_frog', count: 3, metadata: {} });
  return draft;
});
```

Zwróć stringa, żeby odrzucić postać z tym komunikatem. W przeciwnym razie zwróć szkic. To `return draft` jest ważne, bo twój zasób dostaje kopię.

Ekrany do tego wszystkiego to [`sb-characters`](/modules/sb-characters). Logika pod spodem (`sb.characters.list / create / select / remove / logout`) siedzi w rdzeniu i dlatego możesz [podmienić ekrany](/build/replacing-a-module) bez przepisywania zasad.

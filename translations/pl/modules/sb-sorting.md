---
source: 07bf43cde6
---

# sb-sorting

<div class="api-meta"><span class="tag server">Serwer</span><span class="tag client">Klient</span></div>

Tiara Przydziału losuje dom, zadaje pytania lub pozwala wybrać. Można wymagać zakupu przyborów.

[sb-school](/modules/sb-school) zapisuje dom. Bez tego opcjonalnego modułu uczniowie przybywają bez przydziału, a kadra może urządzić własną ceremonię.

Wymagane są `sb-core`, `sb-ui` i `sb-school`. Dodaj `sb-sorting` po `sb-school`.

## Przydział uczniów

- `"random"` — Domyślnie losowanie.
- `"quiz"` — Odpowiedzi decydują o domu. Wynik poznasz na końcu.
- `"choice"` — Uczeń wybiera.
- `"off"` — Wyłącza przydział bez usuwania folderu.

- `"creation"` — Domyślnie przy [tworzeniu postaci](/modules/sb-characters).
- `"arrival"` — Po przybyciu pojawia się komunikat. Użyj `/sort`.

Przy `/newchar` Tiara decyduje bez pytań. Pamięta też dom absolwentów utworzonych z `allowMatureStudents`. Każdy przydział przechodzi przez `sb-school` i wywołuje `player:sorted`.

## Przydział w grze

Każdy bez domu może użyć `/sort`. Decyduje serwer. Przy wolnym wyborze działa też `/sort ravenclaw`.

### Ekran Tiary

Zaznaczony przedmiot masz w wystarczającej ilości. Dokup resztę i wróć przez `/sort`. Załóż Tiarę lub wybierz proporzec, przeczytaj opis i potwierdź. Kliknij odpowiedź lub użyj **1–6**. Przed ostatnią odpowiedzią możesz się cofnąć. Użyj **Tab** i **Enter**. **Esc** zamyka ekran bez cofania wyniku.

<figure>
  <img src="/img/sitting-supplies.webp" alt="Przybory szkolne" loading="lazy">
  <figcaption>Przybory szkolne</figcaption>
</figure>

<figure>
  <img src="/img/sitting-choice.webp" alt="Wybierz swój dom" loading="lazy">
  <figcaption>Wybierz swój dom</figcaption>
</figure>

<figure>
  <img src="/img/sitting-question.webp" alt="Odpowiedz na pytania Tiary, aby poznać swój dom." loading="lazy">
  <figcaption>Odpowiedz na pytania Tiary, aby poznać swój dom.</figcaption>
</figure>

## Pytania Tiary

Pierwsze uruchomienie tworzy osiem pytań w `config/questions.json`.

```json
{
  "id": "table",
  "question": "Na stole leżą cztery rzeczy. Po którą sięgasz?",
  "answers": [
    { "text": "Miecz z wyszczerbionym ostrzem", "houses": { "Gryffindor": 1 } },
    { "text": "Ciepły bochenek, wystarczy, by się podzielić", "houses": { "Hufflepuff": 1 } },
    { "text": "Książka bez tytułu", "houses": { "Ravenclaw": 1 } },
    { "text": "Srebrny pierścień, który pasuje idealnie", "houses": { "Slytherin": 1 } }
  ]
}
```

Każde `id` jest unikatowe (małe litery, cyfry i podkreślenia). Podaj 2–6 odpowiedzi. Jedna może dać punkty kilku domom, np. `{"Gryffindor":2,"Slytherin":1}`. Wygrywa najwyższy wynik. Remis rozstrzyga losowanie.

Tylko serwer zna punktację. Jeśli dom nie może zdobyć punktów, start zostanie przerwany z podaniem nazwy domu. Dodaj dowolnie wiele pytań. Domyślne są w dwunastu językach. Własne pozostają bez zmian.

## Najpierw przybory

Włącz `supplies.required`, aby wymagać zakupów.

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

Dziennik potwierdzi tryb `arrival`, bo kreator nie ma torby. Przy każdym wejściu bez domu zobaczysz braki. Tiara niczego nie zabiera.

Użyj [znanych przedmiotów](/reference/config#items-json). Dziennik ostrzega o nieznanych nazwach. Katalog papierniczy [sb-shops](/modules/sb-shops) zawiera pióro, pergamin i atrament. [Umieść](/guide/setting-up-locations) sklep blisko miejsca startu, bo uczeń nie ma jeszcze pokoju wspólnego.

## Ustawienia

`config/sorting.json` · `config/questions.json`

- `mode = "random"` — Losowanie, pytania, wybór lub wyłączenie.
- `when = "creation"` — Tworzenie lub przybycie.
- `quiz.questions = 6` — Losowe pytania na sesję, 0 oznacza wszystkie.
- `quiz.shuffle = true` — Miesza pytania i odpowiedzi.
- `supplies.required = false` — Wymaga przyborów po przybyciu.
- `supplies.items` (`quill`, `parchment`, `ink_bottle`) — Pióro, pergamin i kałamarz po jednej sztuce. Pomijane bez wymogu.

## Polecenia

- `/sort` — Otwiera ekran dla postaci bez domu. Przy wyborze również `/sort <house>`.
- `/supplies` — Lista i stan posiadania dla wszystkich.
- `/sortplayer <id> <house>` — Kadra może przydzielić lub zmienić dom.

## Aktualizacja z wersji 0.2.38 lub starszej

Skopiuj `sb-sorting` do `resources` i wpisz po `sb-school`. Pierwszy start przenosi `sorting` i `sortingQuiz` z `sb-school/config/school.json` oraz pytania z `sb-school/config/sorting.json`. Wartość `staff` zmienia się na `off`. Sprawdź dziennik.

Od tej pory liczą się dwa nowe pliki. Możesz usunąć stare pytania i ustawienia. Bez modułu uczniowie przybywają bez domu. Usuń stare opcje, aby wyłączyć ostrzeżenie.

```
[sb-school] school.json still has "sorting": "random", but the Sorting Hat is its own resource now: sb-sorting. It isn't running, so new students arrive unsorted and staff sort them with /sortplayer <id> <house>. ...
```

## Własna ceremonia

Pomiń moduł lub ustaw `off`. Każde wczytanie postaci bez domu wywołuje `player:needsSorting`. Funkcja `getSchool().sort(player, house)` ustawia również dom w grze i wywołuje `player:sorted`.

```ts
import { getSchool, waitForSpellBox } from '@spellbox/sdk';

waitForSpellBox().then((sb) => {
  sb.on('player:needsSorting', (player) => {
    player.notify('Pierwszy rok, zbiórka o ósmej w Wielkiej Sali na Ceremonię Przydziału.', 'info');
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

Kreator zapowiada profesora. Aby zapowiedzieć Tiarę, użyj `sb.characters.setOption('sorting', 'arrival')`.

## Dla programistów

`getSorting()` zwraca interfejs lub `undefined`, gdy brak modułu.

```ts
import { getSorting } from '@spellbox/sdk';

const sorting = getSorting();
sorting?.mode();                // 'random' | 'quiz' | 'choice' | 'off'
sorting?.when();                // 'creation' | 'arrival'
sorting?.supplies(player);      // [{ item, label, need, have }] | []
sorting?.hasSupplies(player);   // boolean
sorting?.open(player);          // /sort → Result
```

Użyj `hasSupplies` w sklepie i `open` przy stołku przez [sb-3rdeye](/modules/sb-3rdeye). Brak własnych zdarzeń. Nasłuchuj [player:sorted](/reference/events#school).

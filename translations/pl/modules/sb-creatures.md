---
source: 6314a3453a
---

# sb-creatures

<div class="api-meta"><span class="tag server">Serwer</span></div>

Opiekuj się stworzeniem przy jego zagrodzie. Stań nie dalej niż trzy metry od zagrody i wpisz `/creature`, aby sprawdzić, ile pokarmu zostało i jak dobrze wyczesane jest stworzenie. Oba wskaźniki zaczynają od 100%. Pokarm kończy się po czterech godzinach, a wskaźnik pielęgnacji spada do zera po ośmiu godzinach, nawet gdy zagroda jest pusta.

## Opieka

Jeśli korzystasz z `sb-3rdeye`, spójrz na zagrodę i wybierz czynność. Komendy działają także bez tego modułu.

| Komenda | Efekt |
| --- | --- |
| `/creature feed` | Zużywa jeden worek karmy (`creature_feed`) i uzupełnia wskaźnik pokarmu do pełna. |
| `/creature groom` | Uzupełnia wskaźnik pielęgnacji do pełna. |
| `/creature muck` | Sprząta zagrodę. |

Zostań przy zagrodzie przez cztery sekundy potrzebne na wykonanie zadania. Przy jednej zagrodzie może pracować tylko jedna osoba naraz. Odczekaj minutę, zanim powtórzysz tam tę samą czynność. Z modułem `sb-leveling` za każde zadanie dostajesz 2 PD, maksymalnie 20 PD na godzinę na postać przed uwzględnieniem modyfikatorów.

## Tworzenie zagrody

Uruchom `sb-creatures` po `sb-core` i `sb-ui`. Nadaj administracji uprawnienie `admin.creatures`.

1. Stań tam, gdzie ma się pojawić zwierzę. Wypróbuj komendę `/creatureplace pen Puffskein`. Jeśli podasz nieznany gatunek, zobaczysz listę gatunków dostępnych w grze.
2. Wpisz `/creatureplace list`, aby zobaczyć identyfikatory i lokalizacje zagród.
3. Wpisz `/creatureplace remove <id>`, aby usunąć zagrodę.

Dodaj karmę do oferty sklepu albo poproś administratora z uprawnieniem `admin.items`, aby komendą `/giveitem 7 creature_feed 3` dał trzy worki graczowi numer 7. Domyślnie jeden worek waży 250 g.

Gdy gracz z tego samego obszaru i świata wirtualnego zbliży się na odległość 50 metrów lub mniejszą, pojawia się jedno zwierzę. Znika, gdy odejdzie ostatni odwiedzający. Gracze nie mogą go schwytać. Dane zagrody i godziny ostatnich czynności przy niej pozostają w tabeli `sb_creatures_pens` nawet po ponownym uruchomieniu serwera.

## Ustawienia serwera

Przy pierwszym uruchomieniu moduł tworzy plik `config/creatures.json`. Dla brakujących ustawień stosuje poniższe wartości domyślne, nie zmieniając zawartości pliku.

```json
{
  "spawnRadius": 5000,
  "reach": 300,
  "hungerHours": 4,
  "groomingHours": 8,
  "careSeconds": 4,
  "cooldownSeconds": 60,
  "xp": { "amount": 2, "hourlyCap": 20 },
  "feedItem": "creature_feed"
}
```

Odległości podawaj w centymetrach. Wartość `reach` nie może przekraczać wartości `spawnRadius`. Ustaw `xp.amount` na `0`, aby wyłączyć przyznawanie PD za opiekę. Jeśli zmieniasz `feedItem`, podaj identyfikator istniejącego przedmiotu.

Aby sprzedawać karmę za jednego sykla, dodaj `"creature_feed": "1s"` do `catalogues.hogwarts_kitchens.items` w pliku `sb-shops/config/shops.json`. Uruchom moduł zagród przed modułem sklepów. Wczytaj sklepy ponownie i użyj `/shopadmin restock <id> hogwarts_kitchens` w istniejącym sklepie Ministerstwa.

Aby dodawać zagrody i wyświetlać zwierzęta, potrzebujesz ArcaneMP w wersji 1.20.0 lub nowszej. Na starszych serwerach nadal możesz opiekować się stworzeniami w zapisanych zagrodach, sprawdzać wskaźniki i robić obchody. Zwierzęta są oswojone i w stanie spoczynku pozostają w promieniu 150 cm od zagrody. Polecenia ruchu mogą je wyprowadzić poza ten obszar. API gry nie pozwala włączać ani wyłączać niewrażliwości na obrażenia ani agresji.

## Obchody opiekunów

Z modułem `sb-jobs` każda zagroda dodaje jeden punkt do puli `pens` dla zawodu `creature_keeper`. Dotychczasowe punkty pozostają na miejscu. Jeśli zawód istnieje, ale nie ma trasy, moduł dodaje obchód z jednym punktem kontrolnym, za który dostajesz jednego galeona. Obchody w ramach pracy i bezpośrednia opieka nad stworzeniami to osobne zadania. Ukończenie obchodu nie zużywa karmy ani nie uzupełnia wskaźników.

Skrypty serwera mogą odczytać aktualną listę zagród i stan wskaźników za pomocą `getCreatures()?.pens()` z pakietu `@spellbox/sdk`.

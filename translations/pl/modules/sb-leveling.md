---
source: b01ca2cf27
---

# sb-leveling

<div class="api-meta"><span class="tag server">Serwer</span><span class="tag client">Klient</span></div>

Każda postać ma poziom od 1 do 100, a jedyna droga w górę to faktyczna gra. Nie siedzenie. Gra.

Raz na minutę Spell-Box sprawdza, czy naprawdę przy tym byłeś, a jeśli tak, ta minuta daje PD (punkty doświadczenia, XP). Przy domyślnym configu to jakieś 4 godziny gry do poziomu 10, nieco ponad doba do 25, około 120 godzin do 50 i 500 godzin na sam szczyt. Pierwsze poziomy przychodzą szybko, więc nowi gracze od razu to czują. Ostatnie są dla ludzi, którzy praktycznie mieszkają na twoim serwerze.

## Awans

Awans dostaje porządną chwilę. Złoty znak sam rysuje się na ekranie, liczba ląduje z wybuchem iskier i cichym dźwiękiem szklanego dzwoneczka, kamera na sekundę rozświetla się złotem, a wszyscy stojący obok widzą, jak wokół ciebie wybucha magia. Nowy tytuł dostaje własną pieczęć, a pod spodem wypisane są wszystkie nagrody.

<figure>
  <img src="/img/level-up.jpg" alt="Ekran awansu" loading="lazy">
  <figcaption>Poziom 24. Iskry przybierają kolory twojego domu.</figcaption>
</figure>

Co dziesiąty poziom to kamień milowy i jest bardziej okazale: dodatkowy pierścień, więcej światła, kolory domu w poświacie i niższy, pełniejszy dźwięk dzwonka. Awans dzieje się tam, gdzie akurat jesteś, i nigdy nie zabiera myszy ani klawiatury, więc nikt nie utknie w menu w środku pojedynku.

<figure>
  <img src="/img/level-up-milestone.jpg" alt="Awans na kamieniu milowym z nowym tytułem" loading="lazy">
  <figcaption>Poziom 30, kamień milowy i nowy tytuł.</figcaption>
</figure>

Wzdłuż dolnej krawędzi ekranu biegnie cienki złoty pasek PD z twoim poziomem po lewej. Usuwa się z drogi, gdy otwarta jest torba albo inny ekran Spell-Box, i robi się szary z napisem **Nieobecny**, gdy twój czas się nie liczy.

## /level

`/level` otwiera twoją stronę: poziom i tytuł, następny tytuł i kiedy go dostaniesz, ile zostało do następnego poziomu, łączne PD, czas gry, co zdobyłeś podczas tej wizyty, drabinę tytułów i Galerię sław z dziesiątką najlepszych na serwerze.

Otwarta strona odświeża się sama. Zmieniaj karty klawiszami `1` `2` `3` lub strzałkami, zamknij przez `Esc`. Galeria sław pokazuje wszystkie tytuły, koronuje pierwszą trójkę i podaje pod listą twoje miejsce, jeśli jesteś poza pierwszą dziesiątką. Lista ostatnich PD pokazuje czas zdobycia („2 min temu”). Po nieobecności zobaczysz „Witaj z powrotem”. Szybkie powiadomienia o PD łączą się w jedno.

<figure>
  <img src="/img/level-page.jpg" alt="Strona /level" loading="lazy">
  <figcaption>Strona /level.</figcaption>
</figure>

<figure>
  <img src="/img/level-titles.jpg" alt="Drabina tytułów" loading="lazy">
  <figcaption>Tytuły, od Pisklęcia do Legendarnego.</figcaption>
</figure>

## Czemu farmienie na AFK nie działa

Każda minuta jest oceniana na podstawie dwóch rodzajów sygnałów:

- **Prawdziwe działania.** Rozmowa głosowa, wpis na czacie, komenda, zaklęcie, użycie przedmiotu, otwarcie drzwi lub skrzyni, zbieranie łupów, gesty, warzenie, pielęgnacja ziół, czytanie listu, lekcja, walka oraz pisanie lub klikanie na ekranach Spell-Box (torba, sklep, menu). Automatyczne poruszanie myszą ich nie zastąpi.
- **Lekkich.** Chodzenie (serwer sam sprawdza twoją pozycję) i rozglądanie się (obracanie kamery).

Minuta z prawdziwym sygnałem zawsze się liczy. Minuta z samymi lekkimi sygnałami liczy się, jeśli w ciągu ostatnich 15 minut zrobiłeś coś prawdziwego (`afk.proofMinutes`). Ktoś, kto lata i zwiedza, dalej zarabia. Automatyczne chodzenie w ścianę, bieganie w kółko, obciążony klawisz albo jiggler przestają się opłacać po kilku minutach.

Trzy ciche minuty (`afk.awayAfterMinutes`) i jesteś oznaczony jako **nieobecny**. Zrób cokolwiek prawdziwego i od razu wracasz.

Dla głosu jest wyjątek. Mikrofon włączony przy telewizorze lub muzyce nadaje bez przerwy. Po `afk.proofMinutes` kolejnych minutach bez innych działań głos przestaje się liczyć, aż zrobisz coś innego. Zwykłe rozmowy z przerwami zawsze się liczą.

::: details Co powstrzymuje kogoś przed oszukiwaniem ze swojego klienta?
Klient wysyła raz na minutę jeden mały raport (jak długo obracała się kamera, jak długo się ruszałeś, głos, akcje). Ruch liczy się tylko wtedy, gdy serwer też widział, że się ruszasz, każda liczba jest przycinana do limitu, raporty mają limit częstotliwości i używany jest tylko najnowszy. Komendy, użycie przedmiotów, lekcje i eventy samej gry (drzwi, łup, zaklęcia, walki) serwer widzi bezpośrednio, więc nie da się ich zmyślić.
:::

## Poziom samej gry

Gra ma własny poziom i pasek doświadczenia, który widać w menu pauzy i który decyduje, ile masz zdrowia. Przy włączonym `native.mirror` (domyślnie) Spell-Box pokazuje tam też twój poziom, rozłożony na krótszą drabinę gry. Postać na poziomie 100 ma najwyższy poziom w grze, a zdrowie rośnie, gdy się wspinasz. Własny baner awansu gry jest wyciszony, żebyś widział nasz.

## Nagrody

Daj coś na określonych poziomach z configu:

```json
"rewards": {
  "10": { "purse": "5g", "message": "The Ministry has heard of you." },
  "25": { "items": { "chocolate_frog": 3 } },
  "50": { "gringotts": "100g" }
}
```

Każda nagroda jest dawana raz, po osiągnięciu poziomu, i wypisana na ekranie awansu. Uczniowie dostają nagrody `gringotts` do sakiewki, bo nie mają jeszcze skrytki. Inne zasoby mogą dodawać własne przez [`onLevelUp`](/api/leveling#onlevelup).

## Prace wymagające poziomu

Każda praca albo gang może wymagać poziomu przez `requires.level`. Zobacz [prace i gangi](/core/jobs-and-gangs#requirements).

```json
"curse_breaker": {
  "label": "Curse-Breaker",
  "open": true,
  "requires": { "stage": "graduate", "level": 20 },
  "grades": { "0": { "label": "Trainee", "pay": "30g" } }
}
```

## Config

`config/leveling.json`. Każde pole jest w [dokumentacji configu](/reference/config#leveling-json).

| Ustawienie | Domyślnie | Co robi |
| --- | --- | --- |
| `maxLevel` | `100` | Najwyższy poziom. |
| `hoursToMax` | `500` | Godziny aktywnej gry od poziomu 1 do szczytu. |
| `curve` | `2` | Jak stroma jest wspinaczka. `1` sprawia, że każdy poziom trwa tyle samo. Wyższa wartość przyspiesza wczesne poziomy i wydłuża późne. |
| `xpPerMinute` | `10` | PD za każdą aktywną minutę. |
| `titles` | Pisklę ... Legendarny | Tytuły według poziomu, od którego się zaczynają. |
| `afk` | | Co się liczy jako bycie przy klawiaturze. |
| `native.mirror` | `true` | Pokazuje poziom na pasku poziomu samej gry. |
| `celebration` | | Wybuch, dźwięk, dzwonek, poświata i ogłoszenia na cały serwer. |
| `bar` | `true` | Cienki pasek PD na dole. |
| `rewards` | `{}` | Nagrody według poziomu. |

## Komendy

| Komenda | Kto | Co robi |
| --- | --- | --- |
| `/level` | Wszyscy | Twoja strona poziomu. |
| `/leveltop` | Wszyscy | Najlepsza dziesiątka na czacie. |
| `/givexp <id> <amount> [reason]` | `admin.leveling` | Daje PD. Ujemna kwota je odbiera. |
| `/setlevel <id> <level>` | `admin.leveling` | Ustawia kogoś na początku danego poziomu. |
| `/levelfx [list \| <number> \| <path>]` | `admin.leveling` | Odtwarza awans na tobie, z dowolnym efektem z katalogu gry. |

::: tip Wybór efektu
`celebration.effect` jest od razu ustawione na `"auto"`, co wybiera magiczny efekt z katalogu samej gry. Wpisz `/levelfx list`, żeby zobaczyć inne, `/levelfx 4`, żeby wypróbować jeden na sobie, i wpisz do configu ścieżkę, która ci się podoba.
:::

## Dla twórców

[API poziomów](/api/leveling) daje PD, zmienia PD w locie, podpina się pod awanse i odczytuje poziom każdego, online czy nie. Eventy: `player:xpGained`, `player:levelChanged` i `player:awayChanged`.

Poziom jest trzymany na postaci w metadanych (`leveling`: `{ level, xp, minutes }`), a tabela `sb_leveling` trzyma kopię do wyszukiwania i Galerii sław.

By odciążyć kontrolę co minutę, PD za czas trafiają do postaci co pięć minut. Zmiany poziomu, PD z `addXp` i korekty administracji obowiązują od razu, więc `level` w metadanych jest aktualny przy sprawdzaniu wymagań pracy. Przy wyjściu zapisuje się wiersz rankingu. Przy powrocie liczy się bardziej zaawansowana kopia, więc między zapisami nic nie tracisz. Galeria sław pozostaje w pamięci podręcznej 30 sekund. PD odczytuj przez `getLeveling().get(player)`, nigdy wprost z metadanych.

---
source: 8c5af1fc6c
---

# sb-3rdeye

<div class="api-meta"><span class="tag server">Serwer</span><span class="tag client">Klient</span></div>

Przytrzymaj **lewy Alt**, a na środku ekranu otworzy się małe oko. Spójrz na coś i jeśli da się z tym coś zrobić, oko się budzi (złota tęczówka, powoli krążący pierścień run), a obok wysuwają się opcje. **Kliknij**, żeby otworzyć menu, a potem kliknij którąś opcję albo naciśnij jej numer.

Działa na innych graczy, NPC, zwierzęta, propy, obiekty postawione na samej mapie (ławki, skrzynie, drzwi) i zwykłe miejsca w świecie. Opcje dodają inne zasoby. sb-3rdeye zajmuje się okiem, promieniem, menu, sprawdzaniem odległości i bezpieczeństwem.

<figure>
  <img src="/img/eye-on-player.jpg" alt="Trzecie oko skierowane na innego gracza, z jego opcjami obok" loading="lazy">
  <figcaption>Przytrzymany Alt na innym uczniu. Oko robi się złote, gdy jest coś do zrobienia.</figcaption>
</figure>

## Co możesz zrobić z innymi graczami

Od razu po instalacji potrafi całkiem sporo, więc serwer ma coś już pierwszego dnia. Spójrz na kogoś z odległości paru metrów:

| Opcja | Kto ją widzi | Co się dzieje |
| --- | --- | --- |
| **Przedstaw się** | Wszyscy | Ta osoba poznaje twoje imię. Dobre maniery, a do tego tak imiona rozchodzą się w RP. |
| **Pokaż dokumenty** | Wszyscy | Na jej ekranie wyskakuje karta: twoje imię, skąd jesteś, twój dom i rok (uczniowie) albo twoja praca (absolwenci), a do tego poziom, jeśli działa sb-leveling. |
| **Daj pieniądze** | Każdy, kto ma monety w sakiewce | Wpisz kwotę (`2g 5s`) i idzie z sakiewki do sakiewki. Domyślnie najwyżej 100 galeonów naraz, a jeśli ta osoba odejdzie, zanim skończysz odliczać, pieniądze zostają u ciebie. |
| **Przekaż coś** | Każdy, kto ma coś w torbie | Wybierz przedmiot i powiedz, ile sztuk. Idzie przez wbudowane dawanie z torby, więc liczy się udźwig i nic nie da się zduplikować. Wymaga sb-inventory. |
| **Zaproponuj pracę** | Szefowie | Ta osoba dostaje ofertę pracy i może ją przyjąć albo odrzucić. Wymaga sb-jobs. |
| **Zarządzaj pracownikiem** | Szefowie, patrzący na własnych pracowników | Awansuj, zdegraduj albo zwolnij. Wymaga sb-jobs. |
| **Przyznaj / Odbierz punkty domowi** | Prefekci (do 5) i administracja z `school.points` (do 50) | Wybierz ile, podaj powód, gotowe. Trafia do rejestru Pucharu Domów. Wymaga sb-school. |
| **Kto to? (administracja)** | Administracja z `admin.lookup` | Numer sesji, identyfikator Spell-Box, citizen id, rok albo praca, sakiewka. Działa z większej odległości. |

Przedstawianie się i okazywanie dokumentów mają krótką przerwę dla każdej pary graczy, żeby nie zasypywać ekranu drugiej osoby. Opcja pozostaje szara z podpisem „Poczekaj chwilę”. W konfiguracji wyłączysz każdą opcję osobno lub wszystkie naraz, jeśli wolisz własne.

<figure>
  <img src="/img/eye-menu.jpg" alt="Otwarte menu trzeciego oka z ponumerowanymi opcjami" loading="lazy">
  <figcaption>Kliknij i menu się otwiera. Wybieraj myszką albo klawiszami od 1 do 9.</figcaption>
</figure>

## Sterowanie

| Akcja | Domyślnie |
| --- | --- |
| Otwórz oko | Przytrzymaj **lewy Alt**. Gracze mogą to zmienić w ustawieniach sterowania w grze, pod nazwą twojego serwera. |
| Otwórz menu | **Lewy przycisk myszy** |
| Wybór | Kliknij, naciśnij **1 do 9** albo użyj **↑/↓** (także W/S, Tab i Shift+Tab), a potem **Enter**. **Home** i **End** prowadzą do pierwszej i ostatniej pozycji. Strzałki zapętlają listę i pomijają szare opcje. |
| Zamknij | Puść Alt, **Esc**, **prawy przycisk myszy** albo kliknij gdziekolwiek indziej |

Gdy patrzysz na zbyt odległy cel z opcjami, oko uchyla się, pokazując **Podejdź bliżej** i przybliżoną odległość w metrach. Pod spodem widzisz opis celu. Jeśli przy otwartym menu oddalisz się od kogoś, opcje poza zasięgiem staną się szare, dopóki nie wrócisz.

Niektóre opcje pozostają szare z wyjaśnieniem poniżej („Poczekaj chwilę”, „Za mało pieniędzy”). Wybierzesz je dopiero po ustaniu przyczyny.

Gdy oko jest otwarte, blokowane jest tylko rzucanie zaklęć, więc kliknięcie nie wystrzeli przy okazji czaru. Dalej możesz chodzić i się rozglądać. Oko się nie otwiera, gdy klawiaturę zajmuje torba, menu albo czat, ani zanim postać wejdzie do gry.

## Config

`config/3rdeye.json`. Każde pole jest w [dokumentacji configu](/reference/config#_3rdeye-json).

| Ustawienie | Domyślnie | Co robi |
| --- | --- | --- |
| `key` | `"lalt"` | Domyślny klawisz oka. |
| `mode` | `"hold"` | `"hold"` (przytrzymanie) albo `"toggle"` (przełączanie). |
| `selectKey` | `"mouse1"` | Otwiera menu. |
| `rayLength` | `1500` | Jak daleko widzi oko, w cm. |
| `defaultDistance` | `300` | Jak blisko musisz być dla opcji, która nie podaje własnej odległości, w cm. |
| `traceIntervalMs` | `50` | Odstęp w ms między kontrolami oka przy ruchomej kamerze. |
| `idleTraceMs` | `250` | Odstęp w ms między kontrolami przy nieruchomej kamerze. |
| `freezeMovement` | `false` | Blokuje chodzenie, gdy oko jest otwarte. |
| `interactions` | | Wbudowane opcje dla graczy: każda włączona lub wyłączona, zasięg, limit pieniędzy, limity punktów, cooldown. |

## Komendy

| Komenda | Kto | Co robi |
| --- | --- | --- |
| `/3rdeye list` | `admin.3rdeye` | Wszystko, co zarejestrowane: id, rodzaj, zasób, opcje. |
| `/3rdeye debug` | `admin.3rdeye` | Wypisuje w konsoli serwera, na co ludzie patrzą i co wybierają. Pokazuje też klucze obiektów z samej mapy. |

Te same dwie działają w konsoli serwera jako `3rdeye list` i `3rdeye debug`.

## Jeśli oko się nie pokazuje

- W konsoli serwera powinno być `[sb-3rdeye] ready`.
- Sprawdź, czy nic innego na komputerze gracza nie używa lewego Alta. Albo ustaw `key` na coś innego (`"g"`, `"mouse4"`), albo `mode` na `"toggle"`.
- Oko się nie otwiera, gdy klawiaturę zajmuje czat, torba albo dowolne menu Spell-Box.
- Oko pyta serwer tylko o typy celów z zarejestrowanymi opcjami (gracze, NPC, obiekty poziomu, strefy itp.). To normalne, że patrząc na pustą podłogę bez opcji, nic nie wysyłasz.
- Nic nie pojawia się na danej osobie? Włącz `/3rdeye debug`, spójrz na nią i obserwuj konsolę. `0 option(s)` znaczy, że nic nie pasowało: jesteś za daleko albo każde `canInteract` powiedziało nie.

## Dla twórców

[API trzeciego oka](/api/thirdeye) pozwala dodawać opcje graczom, NPC, stworzeniom, rekwizytom, obiektom mapy i strefom. Każda opcja może działać na serwerze, wywołać zdarzenie lub otworzyć twój ekran u gracza. Przekaż `{ resource: 'your-resource' }`, aby po zatrzymaniu zasobu opcje zniknęły automatycznie. Zamiast ukrywać opcję, możesz ją [wyszarzyć i podać powód](/api/thirdeye#greyed-out-options).

Event: `3rdeye:selected`.

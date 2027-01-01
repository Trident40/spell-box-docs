---
source: 4abad7a456
---

# Moduły

Spell-Box to szesnaście zasobów. Jeden to rdzeń, a pozostałe piętnaście opiera się na nim. Uruchom wszystkie, żeby mieć pełne doświadczenie, albo wybierz to, czego potrzebujesz.

<div class="cards">
  <a class="card" href="./sb-core"><b>sb-core</b><span>Serce całości. Konta, postacie, pieniądze, baza danych i API. Wymagany.</span></a>
  <a class="card" href="./sb-ui"><b>sb-ui</b><span>HUD (zdrowie, oddech, sakiewka, zegar, trwająca lekcja), powiadomienia, menu, wpisywanie tekstu i pasek postępu.</span></a>
  <a class="card" href="./sb-login"><b>sb-login</b><span>Brama zamku: logowanie, rejestracja i klawiatura PIN-u.</span></a>
  <a class="card" href="./sb-characters"><b>sb-characters</b><span>Wybór postaci i kreator przy lustrze.</span></a>
  <a class="card" href="./sb-school"><b>sb-school</b><span>Przydział, zajęcia, punkty domów, egzaminy i ukończenie szkoły.</span></a>
  <a class="card" href="./sb-sorting"><b>sb-sorting</b><span>Tiara Przydziału losuje dom, zadaje pytania lub pozwala wybrać. Można wymagać zakupu przyborów.</span></a>
  <a class="card" href="./sb-spells"><b>sb-spells</b><span>Które zaklęcia zna każda postać i blokowanie reszty.</span></a>
  <a class="card" href="./sb-jobs"><b>sb-jobs</b><span>Służba, pensje, tablica ogłoszeń Ministerstwa i szefowie.</span></a>
  <a class="card" href="./sb-gringotts"><b>sb-gringotts</b><span>Bank: wpłaty, wypłaty, przelewy, wyciągi.</span></a>
  <a class="card" href="./sb-inventory"><b>sb-inventory</b><span>Torba: przedmioty, ubrania, pasek skrótów, kufry i skrzynie.</span></a>
  <a class="card" href="./sb-leveling"><b>sb-leveling</b><span>Poziomy od 1 do 100 za czas faktycznie spędzony na grze, z porządnym momentem awansu.</span></a>
  <a class="card" href="./sb-billboards"><b>sb-billboards</b><span>Szyldy, plakaty i tablice na żywo w dowolnym miejscu świata, stawiane przez administrację z podglądem konturu.</span></a>
  <a class="card" href="./sb-owlpost"><b>sb-owlpost</b><span>Pisz listy z dowolnego miejsca i nadawaj paczki w placówce sowiej poczty.</span></a>
  <a class="card" href="./sb-mirrors"><b>sb-mirrors</b><span>Wymieniaj się imionami, zostawiaj wiadomości i rozmawiaj pisemnie.</span></a>
  <a class="card" href="./sb-ministry"><b>sb-ministry</b><span>Wydawaj i sprawdzaj licencje na teleportację, miotłę oraz handel.</span></a>
  <a class="card" href="./sb-shops"><b>sb-shops</b><span>Lady do kupowania i sprzedawania: sklepy Ministerstwa, sklepy prowadzone przez pracę i lokale, które gracze kupują z aktem własności.</span></a>
  <a class="card" href="./sb-3rdeye"><b>sb-3rdeye</b><span>Przytrzymaj lewy Alt, spójrz na kogoś lub coś i wybierz, co zrobić. Interakcje między graczami w zestawie.</span></a>
  <a class="card" href="./sb-auror"><b>sb-auror</b><span>Aurorzy i Patrol: Incarcerous, przeszukania, cele, Azkaban, grzywny, nakazy i kartoteki.</span></a>
  <a class="card" href="./sb-admin"><b>sb-admin</b><span>Menu administracji (F7) i panel webowy: bany, ostrzeżenia, zgłoszenia, podgląd, noclip, konsola na żywo i role administracji.</span></a>
</div>

## Co się stanie, jeśli któryś pominę?

Wszystko poza `sb-core` jest opcjonalne, a pozostałe moduły są napisane tak, żeby radziły sobie, gdy sąsiada nie ma.

| Bez | Tracisz | Warto wiedzieć |
| --- | --- | --- |
| `sb-ui` | HUD (zdrowie, oddech, sakiewka, zegar, śledzenie), powiadomienia, menu, pola tekstowe i paski postępu. | Wywołanie otwierające menu zwróci `null` po dwóch minutach. Moduły `sb-jobs`, `sb-gringotts` i `sb-shops` wymagają zasobu o nazwie `sb-ui` i bez niego nie wystartują. Przy własnym interfejsie zachowaj nazwę i eksport. |
| `sb-login` | Stronę logowania. | Ustaw też `accounts.login` na `false` w `core.json`, bo inaczej gracze nie będą mieli czym się zalogować. |
| `sb-characters` | Wybór postaci i kreator. | Potrzebujesz *czegoś* do wyboru postaci. Napisz własny na `sb.characters`. |
| `sb-school` | Wszystko, co związane z Hogwartem. | Ustaw `characters.startingStage` na `"graduate"` na serwerze tylko dla dorosłych. |
| `sb-sorting` | Tiara Przydziału, `/sort`, `/supplies` | Uczniowie przybywają bez domu. Użyj `/sortplayer` lub własnej ceremonii. |
| `sb-spells` | Śledzenie i blokowanie zaklęć. | Każdy może rzucać wszystko, a lekcje przestają uczyć zaklęć. |
| `sb-jobs` | Służbę, pensje, tablicę ogłoszeń, narzędzia szefa. | Prace dalej istnieją jako dane w rdzeniu, więc `player.setJob` dalej działa. |
| `sb-gringotts` | Polecenia bankowe i strona okienka. | Salda skrytek pozostają, ale nie ma okienka. |
| `sb-inventory` | Ekran torby, ubrania, schowki i `/give`. | Przedmioty dalej istnieją i można ich używać przez API. |
| `sb-leveling` | Poziomy, pasek XP, `/level` i moment awansu. | Każdy liczy się jako poziom 1, więc prace wymagające wyższego `requires.level` są poza zasięgiem. |
| `sb-billboards` | Tablice w świecie i `/billboard`. | Nic innego z niego nie korzysta. Postawione tablice zostają zapisane na czas, gdy wróci. |
| `sb-owlpost` | Listy i odbiór paczek. | Zapisane listy i paczki poczekają na ponowne uruchomienie modułu. |
| `sb-mirrors` | Wymieniaj się imionami, zostawiaj wiadomości i rozmawiaj pisemnie. | Rozmowy kończą się. Kontakty i wiadomości pozostają zapisane. |
| `sb-ministry` | Wydawaj i sprawdzaj licencje na teleportację, miotłę oraz handel. | Wpisy pozostają zapisane. Rejestr jest niedostępny. |
| `sb-shops` | Lady sklepowe, kasy, akty własności i `/shop`. | Nic innego go nie potrzebuje. Sklepy, towar i kasy zostają zapisane na czas, gdy wróci. |
| `sb-3rdeye` | Oko i wbudowane opcje dla graczy (przedstawienie się, dokumenty, monety, przedmioty, oferty pracy, punkty domu). | `/give`, `/hire`, `/prefect` i inne komendy dalej robią to samo. Zasoby, które dodają opcje do oka, pomijają je, gdy `getThirdEye()` zwraca `undefined`. |
| `sb-auror` | Egzekwowanie prawa: obezwładnianie, Biuro Aurorów, cele, Azkaban, grzywny, nakazy i kartoteki. | Prace aurora i patrolu dalej istnieją i dostają pensję, tylko nie mogą nikogo aresztować. Inne zasoby najpierw sprawdzają `getAuror()`. |
| `sb-admin` | Menu administracji, panel webowy, bany, ostrzeżenia, zgłoszenia i komendy administracji z tamtej strony. | Swój identyfikator Spell-Box musisz wpisać do `permissions.owners` ręcznie, a role da się nadawać tylko przez edycję bazy danych. |

## Kto kogo potrzebuje

Każdy moduł zależy od `sb-core`. Poza tym:

- Wszystko, co otwiera menu albo pasek postępu, chce, żeby rysował je `sb-ui`.
- Moduły `sb-jobs`, `sb-gringotts` i `sb-shops` mają własne strony w stylu Spell-Box. Wymagają działającego `sb-ui` i uruchamiają się po nim automatycznie.
- `sb-school` uczy zaklęć przez `sb-spells`, gdy jest dostępny.
- Opcje dla graczy w `sb-3rdeye` opierają się na `sb-inventory`, `sb-jobs` i `sb-school`, a każda pokazuje się tylko wtedy, gdy działa potrzebny jej moduł.
- `sb-jobs` wpłaca pensje do skrytki niezależnie od tego, czy działa `sb-gringotts`.
- `sb-shops` zapełnia półki z torby `sb-inventory`, pobiera płatności ze skrytki przez konta `sb-gringotts`, prowadzi sklepy branżowe z prac `sb-jobs` i umieszcza swoje lady w oku `sb-3rdeye` (`/shop` działa bez niego).
- `sb-billboards` wypełnia tablice Pucharu Domów danymi z `sb-school`, gdy jest dostępny.
- `sb-auror` dodaje swoje opcje do `sb-3rdeye`, przeszukuje przez `sb-inventory`, pobiera grzywny ze skrytki przez `sb-gringotts`, wiesza listy gończe na tablicach `sb-billboards` i zapisuje do logu `sb-admin`, każde tylko wtedy, gdy dany moduł działa.

Żaden nie importuje kodu innego. Gdy jeden korzysta z drugiego, robi to przez publiczne API i najpierw sprawdza, czy ten jest dostępny, tak samo jak [powinny twoje zasoby](/build/your-first-resource#using-the-other-modules).

## Każdy moduł ma własny config

Moduły, które mają ustawienia, przy pierwszym uruchomieniu zapisują folder `config/` w swoim własnym folderze zasobu. Każdy plik i każde pole jest w [dokumentacji configu](/reference/config).

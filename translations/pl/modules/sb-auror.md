---
source: dbdda2ab43
---

# sb-auror

Prawo i porządek w twoim mieście. Aurorzy i Magiczny Patrol Porządku Publicznego mogą związać kogoś zaklęciem Incarcerous, poprowadzić pod ramię, przeszukać, odebrać różdżkę, a potem zdecydować w **Biurze Aurorów**, co dalej: upomnienie, grzywna, cela aresztu albo odsiadka w Azkabanie. Wszystko trafia do kartoteki, która zostaje w bazie danych, a listy gończe same pojawiają się na tablicach z sb-billboards.

Wymaga [sb-core](/modules/sb-core). Robi się dużo lepszy z [sb-3rdeye](/modules/sb-3rdeye) (tam siedzi cała robota „w terenie”), [sb-inventory](/modules/sb-inventory) (przeszukiwanie i konfiskata), [sb-gringotts](/modules/sb-gringotts) (grzywny, które sięgają do skrytki) i [sb-billboards](/modules/sb-billboards) (listy gończe).

## Kto co może

Domyślnie dwie prace z `jobs.json` to organy ścigania. Każde uprawnienie odblokowuje się na danym stopniu, a każde możesz przesunąć w `config/auror.json`:

| Uprawnienie | Biuro Aurorów | Magiczny Patrol Porządku Publicznego |
| --- | --- | --- |
| Wiązanie, eskorta, przeszukania, cele aresztu, grzywny, kartoteki | Auror stażysta (0) | Czarodziej patrolowy (0) |
| Odebranie różdżki | Auror stażysta (0) | Starszy czarodziej patrolowy (1) |
| Wysłanie do Azkabanu | Auror (1) | nigdy |
| Wystawianie nakazów | Starszy auror (2) | Kapitan patrolu (2) |
| Ułaskawienie w sprawie | Szef Biura Aurorów (3) | nigdy |

Funkcjonariusze muszą być na służbie (`/duty`), chyba że wyłączysz `dutyRequired`. Najwyższy rangą w każdej formacji zatrudnia, zwalnia i awansuje przez [stronę szefa](/modules/sb-jobs#running-a-workplace) (`/boss`) lub zakładkę **Kadry** w Biurze Aurorów.

## Na ulicy

Skieruj trzecie oko na kogoś w zasięgu:

- **Incarcerous (związać)**: krótkie rzucanie zaklęcia, a potem liny. Związana osoba nie może chodzić, rzucać zaklęć ani sięgać do torby. Jeśli wyloguje się związana, wraca związana tam, gdzie była.
- **Relashio (uwolnić)**: liny spadają.
- **Poprowadź pod ramię**: idzie za tobą, dopóki jej nie puścisz.
- **Przeszukaj**: widzisz jej sakiewkę i torbę. Kontrabandę (domyślnie Przeklęty artefakt) można zarekwirować jako dowód. Starsi funkcjonariusze mogą zarekwirować cokolwiek.
- **Skonfiskuj różdżkę / Oddaj różdżkę**: bez różdżki nie ma zaklęć.
- **Załóż sprawę / Sprawdź kartotekę**: przenosi prosto do Biura z tą osobą już wybraną.

Związana osoba może nacisnąć **Spację**, żeby szarpać się z linami. Trwa to kilka sekund i działa raz na pięć prób, z przerwą na złapanie oddechu pomiędzy. Nikt nie może się szarpać, gdy jest prowadzony. Funkcjonariusze na służbie w pobliżu (w promieniu 50 m) dowiadują się, gdy ktoś się wyrwie. Nie podoba ci się to? Ustaw `restrain.struggle` na `false`.

Są też komendy, na wypadek gdy oko nie jest pod ręką: `/incarcerous <id>`, `/relashio <id>`, `/escort <id>`, `/search <id>` oraz `/backup`, który wysyła patronusa do każdego funkcjonariusza na służbie i stawia znacznik na jego mapie.

## Biuro Aurorów

**F5** (lub `/auror`) otwiera Biuro funkcjonariuszom. Klawisz zmienisz w ustawieniach sterowania. **1** do **5** przełączają strony, **/** przenosi do wyszukiwarki, **Enter** zatwierdza okno dialogowe, a **Esc** je zamyka.

- **Akta sprawy**. Wybierz podejrzanego w mieście lub podaj ID obywatela albo numer sprawy nieobecnej osoby. Zaznacz zarzuty, dodaj notatki i wybierz upomnienie, grzywnę, celę lub Azkaban. Grzywna i oba czasy odsiadki sumują się na bieżąco. Sprawa zostaje zapisana po sprawdzeniu **karty wyroku**. Nawet u nieobecnych grzywnę pobiera się najpierw z sakiewki, potem ze skrytki, w razie potrzeby z obu. Zaległość trafia do akt. Nieobecnym możesz udzielić upomnienia lub nałożyć grzywnę. Zamiast uwięzienia Biuro proponuje **Zamiast tego wydaj list gończy**.
- **Poszukiwani**: otwarte nakazy jako pergaminowe plakaty. Wystaw nowy z powodem i opcjonalną nagrodą albo wycofaj istniejący. Założenie komuś sprawy wykonuje jego nakazy.
- **Kartoteki**. Szukaj także nieobecnych po nazwisku, ID obywatela, numerze sprawy lub listu gończego. Kartoteka zawiera wszystkie sprawy i listy oraz sumy grzywien, zaległości i wyroków w Azkabanie. Kierownictwo może ułaskawić skazanego. Sprawa pozostaje w aktach z adnotacją, a osoba nadal odbywająca karę wychodzi na wolność.
- **Areszt**: wszyscy w celach albo w Azkabanie, ile im zostało i przycisk, żeby wypuścić ich wcześniej.
- **Kadry** (tylko szef formacji). Sprawdź, kto jest w mieście, jaki ma stopień i czy pełni służbę. Możesz zmienić stopień podwładnego, zwolnić go lub zaproponować komuś w mieście najniższy stopień. Kandydat odpowiada na swoim ekranie i musi spełniać zwykłe wymagania. Potrzebny jest działający [sb-jobs](/modules/sb-jobs).

## Cele i Azkaban

Czas kary płynie tylko w mieście, więc wylogowanie nie pomaga. Kto odejdzie za daleko, zostaje cofnięty i dostaje powiadomienie. Po odbyciu kary więzień trafia do punktu zwolnienia. Zwolniony wcześniej pod nieobecność (ułaskawienie, **Areszt**, `/release`) pojawia się tam przy następnym wejściu z odzyskaną różdżką.

Administracja ustawia te miejsca w grze. Stań tam, gdzie ma być, i wpisz:

```
/aurorplace azkaban                 where Azkaban prisoners are kept
/aurorplace release                 where people are let out
/aurorplace cell <name> [label]     a holding cell (add as many as you like)
/aurorplace remove <name>
/aurorplace list
```

Dopóki nie ma Azkabanu i punktu zwolnienia, Biuro nikogo tam nie wyśle i o tym powie. Do celi aresztu trafia się do tej, która jest najbardziej pusta.

Administracja z `admin.auror` dostaje też `/release <id>` (wyjście z aresztu, zdjęcie lin, zwrot różdżki) i `/clearrecord <id or citizen id>` (ułaskawia każdą sprawę w kartotece i zamyka nakazy).

## Listy gończe

Jeśli działa sb-billboards, każda tablica, której nazwa zawiera `wanted`, pokazuje otwarte nakazy jako listy gończe, a gdy żadnych nie ma, ogłoszenie, że nikt nie jest poszukiwany. Słowo zmienisz przez `billboards.match`.

## Config

`config/auror.json` jest zapisywany przy pierwszym starcie serwera. Rzeczy, które najpewniej zmienisz, są niżej, a każde pole jest w [dokumentacji configu](/reference/config#auror-json).

| Ustawienie | Domyślnie | Co robi |
| --- | --- | --- |
| `key` | `"f5"` | Otwiera Biuro. Nie można użyć F9 ani F12. |
| `dutyRequired` | `true` | Działa tylko na służbie. |
| `forces` | auror, mlep | Które prace są organami ścigania i na którym stopniu odblokowuje się każde uprawnienie. |
| `reach` | `250` | Jak blisko trzeba być do działań „w terenie”, w cm. |
| `restrain.castMs` | `1500` | Ile trwa Incarcerous. |
| `restrain.struggle` / `breakChance` / `struggleCooldown` | `true` / `0.2` / `30` | Wyrywanie się z lin. |
| `restrain.keepOnLogout` | `true` | Wylogowanie cię nie rozwiązuje. |
| `search.contraband` | `["dark_artefact"]` | Przedmioty, które może zarekwirować każdy funkcjonariusz. |
| `search.seizeAnythingFrom` | `2` | Stopień, który może zarekwirować cokolwiek. `-1`, żeby nikt. |
| `cells.maxMinutes` / `defaultMinutes` | `15` / `5` | Limity celi aresztu. |
| `azkaban.maxMinutes` | `60` | Najdłuższy wyrok w Azkabanie. |
| `fines.max` | `"1000g"` | Największa grzywna w jednej sprawie. |
| `fines.mode` | `"vanish"` | `"vanish"` usuwa grzywny z gry, `"treasury"` trzyma je w skarbcu Ministerstwa, który Biuro widzi. |
| `fines.fromVault` | `true` | Bierze resztę od Gringotta, gdy w sakiewce zabraknie. |
| `charges` | 12 zarzutów | Każdy zarzut z grzywną i minutami w Azkabanie. Dodaj własne. |
| `warrants.maxReward` | `"500g"` | Największa nagroda w nakazie. |
| `billboards.enabled` / `match` | `true` / `"wanted"` | Listy gończe na tablicach sb-billboards. |
| `backup.seconds` | `180` | Jak długo znacznik wsparcia zostaje na mapie. |

## Dla twórców

Inne zasoby dostają się do tego wszystkiego przez [`getAuror()`](/api/auror): sprawdzają, czy ktoś jest związany, zakładają sprawę, wystawiają nakaz, czytają kartotekę. [Eventy](/reference/events#auror) mówią ci, kiedy ktoś zostaje związany, oskarżony, zamknięty albo wypuszczony.

Biuro używa wywołań zwrotnych serwera. Wersja 0.2.35 dodaje `sb-auror:search`, `sb-auror:promote`, `sb-auror:dismiss` i `sb-auror:recruit` oraz pola `online` i `totals` w kartotece. Dwie migracje uruchamiają się automatycznie. `006_lookups` tworzy indeksy do przeszukiwania kartotek i listy poszukiwanych, a `007_pending` zapamiętuje zwolnionych pod ich nieobecność.

Każda akcja funkcjonariusza trafia też do dziennika aktywności [sb-admin](/modules/sb-admin), przez [`getAdmin().log()`](/api/admin#log).

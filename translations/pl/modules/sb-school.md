---
source: 2ce8184ddc
---

# sb-school

<div class="api-meta"><span class="tag server">Serwer</span><span class="tag client">Klient</span></div>

Hogwart. Każda nowa postać przybywa jako pierwszoroczniak i przechodzi Przydział. Od tego momentu toczy się żywy dzień w szkole: dzwonki, lekcje w prawdziwych salach, obiad w Wielkiej Sali, cisza nocna w pokoju wspólnym. Po drodze uczniowie zdobywają zaklęcia, punkty domów, SUM-y i OWUTEM-y, a potem kończą szkołę i wchodzą w dorosłe życie.

Szkoła to pierwszy rozdział, a nie cała książka. Od razu po instalacji uczeń przechodzi wszystkie siedem lat w jakieś 8 do 10 godzin gry, czyli dla większości osób w dzień lub dwa. Całe to tempo da się ustawić w configu.

Wyniki egzaminów zostają z postacią jako jej [akta Hogwartu](#hogwarts-records), więc [prace](/core/jobs-and-gangs#requirements) mogą ich wymagać, a pracodawcy mogą je sprawdzić. Biuro Aurorów chce przyzwoitych OWUTEM-ów.

::: tip Twój serwer nie ma szkoły?
Pomiń ten zasób i ustaw `characters.startingStage` na `"graduate"` w `core.json` z `sb-core`. Wszyscy zaczynają jako dorośli.
:::

## Pytania Tiary Przydziału

Domyślnie Tiara decyduje sama (`"sorting": "random"`). Ustaw `"sorting": "quiz"` w `school.json`, a najpierw zada kilka pytań w kreatorze postaci. Potem ogłosi nazwę domu, na który wskazują odpowiedzi. Dopiero wtedy gracz zobaczy swój dom.

Pytania znajdziesz w `config/sorting.json`. Przy pierwszym uruchomieniu powstaje plik z ośmioma pytaniami na początek. Tak wygląda jedno z nich.

```json
{
  "id": "table",
  "question": "Four things sit on a table. Which do you reach for?",
  "answers": [
    { "text": "A sword with a nicked blade", "houses": { "Gryffindor": 1 } },
    { "text": "A warm loaf, enough to share", "houses": { "Hufflepuff": 1 } },
    { "text": "A book with no title", "houses": { "Ravenclaw": 1 } },
    { "text": "A silver ring that fits perfectly", "houses": { "Slytherin": 1 } }
  ]
}
```

- `id` to krótka, unikalna nazwa, którą wybierasz samodzielnie. Używaj małych liter, cyfr i znaku `_`.
- `answers` zawiera od 2 do 6 odpowiedzi. `houses` określa, ile punktów za daną odpowiedź dostaje każdy dom. Jedna odpowiedź może sprzyjać dwóm domom, na przykład `{ "Gryffindor": 2, "Slytherin": 1 }`.
- Wygrywa dom z największą liczbą punktów. Jeśli dwa domy zajmują pierwsze miejsce ex aequo, Tiara wybiera jeden z nich.

`sortingQuiz.questions` w `school.json` określa liczbę pytań dla każdej nowej postaci (domyślnie 6). Pytania są losowane z pliku, więc dwóch graczy rzadko trafia na ten sam zestaw. Możesz napisać tyle pytań, ile chcesz.

Warto pamiętać o kilku rzeczach.

- Punkty liczy serwer. Strona dostaje tylko pytania i odpowiedzi, bez informacji o tym, którym domom sprzyjają. Postać trafia do domu ogłoszonego przez Tiarę.
- Jeśli w pliku żadna odpowiedź nie daje punktów któremuś z domów, sb-school nie uruchomi się i wskaże ten dom. Dzięki temu nie wykluczysz go z przydziału bez swojej wiedzy.
- Gotowe pytania są dostępne we wszystkich dwunastu językach. Po zmianie pytanie wyświetla się dokładnie w podanej przez ciebie wersji.
- Absolwenci utworzeni za pomocą `allowMatureStudents` też odpowiadają na pytania. W ten sposób Tiara przypomina sobie, do którego domu należeli.
- Jeśli tworzysz postać poza kreatorem (przez `/newchar` na czacie), pomijasz pytania i Tiara decyduje sama.

## Dzień w szkole

Dzień w szkole to cykl bloków, który powtarza się przez całą dobę, więc kiedykolwiek ktoś się zaloguje, zaraz będzie jakaś lekcja. Domyślny dzień trwa 4 godziny:

| Blok | Czas rzeczywisty | Zegar gry | Wielka Sala |
| --- | --- | --- | --- |
| 5 lekcji po 15 min | 75 min | od 08:00 do 12:00 | śniadanie |
| Obiad | 30 min | od 12:00 do 13:00 | obiad |
| 5 lekcji po 15 min | 75 min | od 13:00 do 17:00 | puste talerze |
| Czas wolny | 30 min | od 17:00 do 21:00 | kolacja |
| Cisza nocna | 30 min | od 21:00 do 08:00 | sprzątnięte |

Zegar samej gry idzie razem z nim. ArcaneMP pozwala serwerowi sterować słońcem, więc poranne lekcje są za dnia, a cisza nocna naprawdę jest w nocy, dla wszystkich. Stoły w Wielkiej Sali są nakryte odpowiednio do pory. Skoro dzień trwa 4 godziny, zgadza się z prawdziwym zegarem: nowy dzień zaczyna się o północy, o 4:00, o 8:00 i tak dalej (przesuniesz to przez `day.startsAt`).

::: warning Zegar gry jest wspólny dla całego serwera
Dorośli w Hogsmeade widzą to samo słońce co uczniowie. Jeśli wolisz własny dzień i noc, ustaw `day.syncGameClock` na `false`.
:::

Pod sakiewką na HUD uczniowie widzą bieżące zajęcia z odliczaniem. Najpierw lekcję i salę („zaczyna się za”, potem „zostało”), następnie Obiad, Czas wolny lub Ciszę nocną. Karta pokazuje „Idź do: sala zaklęć”, a na miejscu „Na swoim miejscu” z tematem. W okienku lub w czasie wolnym podaje kolejną lekcję według zamkowego zegara („Następnie: Eliksiry o 14:00”). Każdy widzi zegar obok lokalizacji. Obie informacje pochodzą z `sb-school` przez [`player.ui.track`](/api/player#player-ui-track) i zegar sb-ui.

### Grupy

Setki uczniów nie zmieszczą się w jednej sali zaklęć, więc każdy rok jest dzielony na **grupy** według klasycznych par domów: Gryffindor ze Slytherinem, Hufflepuff z Ravenclawem. To daje 14 grup na siedem lat. Pary zmienisz w `day.pairings`; dom, który nie trafi do żadnej pary, dostaje własną grupę.

W każdym okienku na lekcję plan zajęć przechodzi po kolei przez przedmioty danego roku. Sala mieści naraz jeden rok, a domyślnie obie połowy roku dzielą ją między siebie (`day.sectionsPerRoom: 2`), dokładnie jak w książkach. Jeśli dla danego roku nie ma wolnej sali, ta grupa ma okienko: dobry moment na bibliotekę.

`/timetable` pokazuje grupę, czas w grze i kolejne lekcje. Znak » wyróżnia bieżący przedział.

### Lekcje prowadzą się same

Gdy zadzwoni dzwonek, każdy uczeń, który ma lekcję, dowiaduje się, gdzie ona jest, i dostaje drogę. Pierwsze 3 minuty są na dojście (`day.walkMinutes`). Potem lekcja się zaczyna, w jej trakcie pojawiają się kwestie profesora (`theory` w `subjects.json`), a na koniec każdy, kto został, dostaje punkty dla domu i zaliczoną lekcję.

Nikt nie musi być online, żeby uczyć. Gdy profesor *jest* online, może przejąć dowolne zajęcia (zobacz [Profesorowie](#professors)).

Wyłącz samodzielne lekcje przez `day.autoLessons: false`, jeśli chcesz zajęć tylko wtedy, gdy prowadzi je administracja. Wyłącz cały dzień w szkole przez `day.enabled: false` i wracasz do zajęć prowadzonych przez administrację plus stałych dodatków z `timetable`.

### Obecność w sali

Każdy przedmiot ma swoje **miejsce**: salę, Szklarnię numer trzy, boisko do quidditcha na Latanie, szczyt Wieży Astronomicznej. Uczeń, który stoi w tym miejscu, gdy trwa jego lekcja, jest automatycznie oznaczany jako obecny. Nic nie trzeba wpisywać.

- **Spóźnienie:** przyjdź więcej niż 2 minuty po rozpoczęciu lekcji (`classes.lateAfterMinutes`), a dostaniesz spóźnienie. Domyślnie bez punktów za obecność (`classes.latePoints`).
- **Wcześniejsze wyjście:** uczeń musi spędzić w sali większość lekcji (`classes.minPresence`, 60%), inaczej się nie liczy.
- **Pełne sale:** na lekcję wchodzi 40 uczniów (`classes.seats`). Każdy kolejny jest odsyłany do biblioteki, żeby nadrobić.

`/attend` też dalej działa. Musisz być do tego w sali (`classes.attendInRoom`).

### Obiad i cisza nocna

W porze obiadu uczniowie są kierowani do Wielkiej Sali. W ciszy nocnej są odsyłani do swojego pokoju wspólnego. Po pięciu minutach (`curfew.graceMinutes`) każdy, kto dalej kręci się po korytarzach, jest **poza łóżkiem**. Prefekci i administracja widzą, kto to, przez `/outofbed`, a co dalej, zależy od nich. Ustaw `curfew.autoPoints`, jeśli wolisz, żeby zamek sam odejmował punkty.

Astronomia odbywa się nocą na początku ciszy nocnej, co noc kolejny rocznik. Po zajęciach uczniowie dostają czas na powrót i trasę do pokoju wspólnego, zanim zostaną uznani za osoby poza łóżkiem.

## Droga na lekcję

Przy każdym dzwonku uczeń dostaje **złotą ścieżkę misji** z samej gry do następnej sali, na mapie i minimapie, ze znacznikiem i odległością na kompasie. Znika, gdy uczeń dotrze na miejsce.

- `/nextclass` mówi, co dalej, i wyświetla ścieżkę.
- `/nextclass library`, `/nextclass great_hall` albo `/nextclass common` prowadzi w te miejsca.
- `/nextclass off` wyłącza automatyczne ścieżki dla tego ucznia; `/nextclass on` je przywraca.
- `/pointme` rzuca zaklęcie Wskaż mi: różdżka mówi, w którą stronę się obrócić, jak daleko to jest i ile pięter w górę albo w dół.

Jeśli gra kiedyś odmówi narysowania ścieżki, uczeń dostaje zamiast tego wskazówki z Wskaż mi.

## Ustawianie sal

W większości nie musisz. Każda sala i wszystkie cztery pokoje wspólne są już rozmieszczone w `config/places.json` na podstawie danych pomieszczeń z samej gry: punkt w każdej sali, do którego prowadzi ścieżka, i prawdziwy kształt pomieszczenia, więc „na lekcji” i „w łóżku” znaczy w środku, między ścianami, a nie blisko kropki na mapie.

Dwóch miejsc w tych danych nie ma: **Wielkiej Sali** i **Biblioteki**. Stań na środku każdego z nich w grze i wpisz

```
/place set great_hall
/place set library 25
```

To od razu zapisuje twoją pozycję do `config/places.json`. Liczba to promień w metrach. Jeśli gra ma własną nazwę miejsca, w którym stoisz, ona też jest zapisywana, a każdy, kogo gra umieści w tym pomieszczeniu, liczy się jako będący w środku, niezależnie od promienia.

| Id miejsca | Gdzie | Rozmieszczone od razu |
| --- | --- | --- |
| id przedmiotu (`charms`, `defence`, `transfiguration`, `potions`, `herbology`, `history_of_magic`, `flying`, `astronomy`, `care_of_magical_creatures`, `arithmancy`, `divination`) | sala danego przedmiotu | tak |
| `great_hall` | obiad | nie, użyj `/place set` |
| `library` | `/study` i ćwiczenia | nie, użyj `/place set` |
| `common_gryffindor`, `common_hufflepuff`, `common_ravenclaw`, `common_slytherin` | cisza nocna | tak |

### Przeniesienie lekcji gdzie indziej

- `/place set <id> [radius]` ustawia miejsce tam, gdzie stoisz.
- `/place use <id> <game room>` kieruje je do innego pomieszczenia z gry, na przykład `/place use arithmancy HOG_Class_MuggleStudies`.
- `/place rooms [filter]` wypisuje pomieszczenia gry: każdą salę (łącznie z Alchemią, Mugoloznawstwem, Muzyką, Historią Sztuki i salą szlabanów), ich wejścia, miejsce, gdzie stoi każdy profesor, i pokoje wspólne. `/place rooms class` zawęża listę.
- `/place clear <id>` przywraca pomieszczenie z samej gry (albo kasuje ustawienie Wielkiej Sali i Biblioteki).
- `/place list` pokazuje wszystkie miejsca i to, czego używają.
- `/place here` mówi, w których miejscach stoisz.

Potrzebujesz uprawnienia `school.places`. Admini i dyrektorzy mają je przez `school.*`.

Masz już serwer z `places.json` ze starszej wersji? sb-school uzupełnia pomieszczenia z gry dla każdego miejsca, którego nikt nie ustawił, a te ustawione przez ciebie zostawia w spokoju. Nic nie trzeba usuwać.

### Zamiast tego /getloc

Wolisz edytować plik? `/getloc` (z [`sb-admin`](/modules/sb-admin)) kopiuje twoją pozycję do schowka dokładnie w formacie, którego używa `places.json`. Wklej ją do wpisu danego miejsca i usuń z niego `volume`, jeśli jest (miejsce z `volume` liczy każdego w środku tego prostopadłościanu, a nie wokół pozycji):

```json
"charms": {
  "label": "the Charms Classroom",
  "position": { "x": 123456, "y": -98765, "z": -4321 }, "yaw": 90,
  "radius": 12,
  "region": ""
}
```

Zrestartuj `sb-school`, żeby wczytał plik.

## Nauka zaklęć

Każde zaklęcie należy do przedmiotu, na którym się go uczy, na roku, na którym zwykle się go poznaje. Lumos i Wingardium Leviosa to Zaklęcia na pierwszym roku, Expelliarmus to Obrona na drugim, Evanesco to Transmutacja na piątym. Spell-Box nie wystartuje, jeśli jedno zaklęcie jest nauczane na dwóch przedmiotach.

Nauka zaklęcia to dwa kroki:

1. **Teoria.** Przesiedź lekcję w sali. Na koniec masz teorię.
2. **Ćwiczenie.** Wyskakuje lekcja rysowania ruchu różdżką z samej gry. Odrysuj go dobrze i znasz zaklęcie. Pomyl się i spróbuj później przez `/practice`, w tej sali albo w bibliotece.

Lekcje bez zaklęcia (na przykład większość Eliksirów i Zielarstwa) zalicza się samą teorią. Dla zaklęć, do których gra nie ma lekcji różdżki, ćwiczenie to zamiast tego krótki pasek „ćwiczenia”.

Opuściłeś lekcję? `/study <subject>` w bibliotece pozwala doczytać następną lekcję z tego przedmiotu. Trwa to 3 minuty, nie daje punktów dla domu i ma cooldown (`learning.studyMinutes`, `learning.studyCooldownMinutes`). Potem ćwiczysz jak zwykle.

Lekcja prowadzona samodzielnie zawsze uczy każdego ucznia jego *własnej* następnej lekcji, łącznie z wcześniejszymi latami. Nikt nie zostaje w tyle.

Wyłącz ćwiczenia przez `learning.practice: false`, a do nauki zaklęcia wystarczy sama teoria.

## Kolejne lata

Przy domyślnym `progression.mode: "auto"` przechodzisz na następny rok po 4 lekcjach w danym roku (`progression.classesPerYear`). Po każdej lekcji i przez `/school` sprawdzisz postęp („Ukończone lekcje na 3. roku: 2 z 4.”). Dalej wygląda to tak.

- Na koniec **piątego roku** zdaje **SUM-y**, a na koniec **siódmego roku** **OWUTEM-y**, ze wszystkich przedmiotów, na które chodzi. Ocena zależy od tego, ile z danego przedmiotu opanował: 90% lekcji to O, 70% to E, 50% to A i tak dalej aż do T. Ocena, którą profesor już wystawił przez `/exam`, zostaje. Wyniki przylatują sową. (`progression.autoExams`)
- Po siódmym roku uczeń automatycznie **kończy szkołę**, o ile spełnia zasady z `graduation` (`progression.autoGraduate`).
- Od piątego roku uczeń, który ma dość, może wpisać `/leaveschool` i od razu wejść w dorosłe życie, bez OWUTEM-ów (`progression.leaveFromYear`, `0`, żeby to wyłączyć).

Ustaw `progression.mode` na `"staff"`, a uczniów będzie przenosić tylko `/advanceyear`, po staremu.

## Profesorowie

Profesor to każdy z rolą `professor` (z konsoli serwera: `sbadmin role add <SB-id> professor`). Daje ona `/class`, `/points`, `/passlesson` i `/exam`.

Profesor może poprowadzić lekcję, kiedy tylko chce:

1. `/class start charms lumos` otwiera Zaklęcia z lekcją Lumos. Jeśli samodzielna lekcja Zaklęć z planu właśnie trwa, profesor ją przejmuje, a uczniowie, którzy już siedzą, zostają na miejscach. Każdy uczeń chodzący na Zaklęcia dostaje informację i drogę.
2. Uczniowie w sali są sadzani, gdy przychodzą, albo wpisują `/attend`.
3. `/class end charms pass` kończy lekcję. Każdy, kto został, dostaje punkty za obecność. Z `pass` mają zaliczoną teorię, więc lekcje zaklęć przechodzą do ćwiczeń, a pozostałe są zaliczone. Pomiń `pass` przy lekcji, na której nikomu się nie udało.

`/class list` pokazuje, co trwa, łącznie z lekcjami prowadzonymi samodzielnie. Jeśli profesor wyloguje się w trakcie, jego lekcja po prostu się zamyka.

Podczas lekcji Obrony, które uczą zaklęcia, z podłogi sali wysuwa się stół do pojedynków (`day.duelingTable`).

## Akta Hogwartu

Każda postać nosi swoje akta Hogwartu przez całe życie: dom, jak daleko doszła, SUM-y, OWUTEM-y, opanowane zaklęcia i lekcje, na których była. Są trzymane w bazie danych, więc da się je sprawdzić także wtedy, gdy postać jest offline.

- `/transcript <id>` wyciąga czyjeś akta. Działa dla administracji, szefa dowolnej pracy i każdego na służbie w pracy wymienionej w `transcripts.readers` (domyślnie Biuro Aurorów, Magiczny Patrol Porządku Publicznego i Ministerstwo). Akta pokazują się na karcie i na czacie, a postać dostaje informację, że ktoś o nie pytał (`transcripts.notify`).
- `/showrecord <id>` pokazuje komuś twoje własne akta, na przykład na rozmowie o pracę.

`<id>` to numer sesji, identyfikator Spell-Box albo citizen id (dla kogoś, kto jest offline).

## Klepsydry

Cztery wielkie klepsydry w Sali Wejściowej pokazują wszystkim te same punkty domów z serwera. Seria przyznań (czterdziestu uczniów kończy lekcję) porusza klepsydry raz i daje jeden zapis na dom. Domyślnie liczą się tylko punkty Spell-Box. Ustaw `hourglasses.gameAwards` na `"count"`, by zaliczać też punkty gry, np. z zadań jednoosobowych.

Gdy semestr kończy się wyraźnym zwycięzcą, w Wielkiej Sali zawisają jego sztandary.

## Puchar Domów

Punkty sumują się przez semestr. Gdy semestr się skończy, ktoś z `school.housecup` (dyrektor albo admin) wpisuje `/housecup end`. Zwycięzca jest ogłaszany wszystkim online, wynik jest zapisywany, klepsydry się opróżniają, a każdy dom zaczyna znowu od zera.

`/housecup` pokazuje wyniki w tym semestrze i kilku ostatnich zwycięzców.

## Prefekci

Daj uczniowi szkolną rolę `prefect`:

```
/schoolrole <id> add prefect
```

Prefekci mogą dawać albo odbierać kilka punktów przez `/prefect` (nigdy sobie, niezła próba), dawać szlabany i sprawdzać `/outofbed` w ciszy nocnej. Tylko administracja może zwolnić kogoś ze szlabanu.

## Przedmioty i lekcje

`config/subjects.json` zawiera zajęcia: na których latach się ich uczy, czy są obowiązkowe (wszyscy są zapisani), czy zbierają się tylko w nocy i jakie mają lekcje.

```json
"charms": {
  "label": "Charms",
  "years": [1, 2, 3, 4, 5, 6, 7],
  "core": true,
  "lessons": [
    {
      "id": "lumos", "label": "Wand-Lighting Charm", "year": 1, "grantsSpell": "Lumos",
      "theory": ["Wands up, everyone. A clear, steady voice: Lumos.", "And to put it out again, Nox. Lovely."]
    }
  ]
}
```

- `grantsSpell` to zaklęcie, którego uczy lekcja, przez [`sb-spells`](/modules/sb-spells), pod nazwą, jakiej używa sama gra.
- `theory` to to, co mówi profesor podczas lekcji prowadzonej samodzielnie, po jednej linijce (maksymalnie trzy).
- `"night": true` przy przedmiocie oznacza, że uczy się go tylko w ciszy nocnej (Astronomia).

Od razu po instalacji masz Zaklęcia, Obronę przed czarną magią, Transmutację, Eliksiry, Zielarstwo, Historię magii, Latanie, Astronomię oraz przedmioty do wyboru: Opiekę nad magicznymi stworzeniami, Numerologię i Wróżbiarstwo. Przedmioty do wyboru otwierają się na trzecim roku, a uczniowie zapisują się na nie przez `/enroll`. Dodaj przedmiot i daj mu miejsce w `places.json` (albo użyj `/place set` lub `/place use`).

Id przedmiotów to te same, których prace używają w wymaganiach, więc `"newts": { "defence": "E" }` znaczy przedmiot `defence`.

## Config

`config/school.json`:

| Ustawienie | Domyślnie | Co robi |
| --- | --- | --- |
| `sorting` | `"random"` | `random`: Tiara decyduje przy tworzeniu. `quiz`: Tiara zadaje [pytania](#the-sorting-hat-s-questions) w kreatorze i decyduje na podstawie odpowiedzi. `choice`: gracze wybierają w kreatorze. `staff`: profesor przydziela przez `/sortplayer`. |
| `sortingQuiz.questions` | `6` | W trybie `quiz` określa liczbę pytań losowanych z `sorting.json` dla każdej nowej postaci. Wartość `0` oznacza wszystkie pytania. |
| `sortingQuiz.shuffle` | `true` | W trybie `quiz` za każdym razem zmienia kolejność pytań i odpowiedzi. |
| `allowMatureStudents` | `false` | Pozwala nowym postaciom pominąć szkołę i zacząć jako absolwenci. |
| `studentAllowance` | `"5s"` | Kieszonkowe dla uczniów... |
| `allowanceMinutes` | `15` | ...wypłacane tak często. |
| `graduation.minYear` | `7` | Rok, do którego trzeba dojść, żeby skończyć szkołę. |
| `graduation.minNewtPasses` | `0` | Ile zdanych OWUTEM-ów trzeba, żeby skończyć szkołę. |
| `progression.mode` | `"auto"` | `auto`: uczniowie przechodzą wyżej sami. `staff`: tylko `/advanceyear`. |
| `progression.classesPerYear` | `4` | Ile lekcji uczeń musi zaliczyć obecnością, zanim przejdzie na następny rok. |
| `progression.autoExams` | `true` | Wystawia oceny z SUM-ów i OWUTEM-ów na podstawie opanowanych lekcji. |
| `progression.autoGraduate` | `true` | Automatyczne absolutorium po siódmym roku. |
| `progression.leaveFromYear` | `5` | Rok, od którego działa `/leaveschool`. `0` to wyłącza. |
| `maxPointsPerAward` | `50` | Najwięcej punktów, jakie jedno `/points` może dać albo odebrać. |
| `day.enabled` | `true` | Cykl dnia w szkole. Wyłączony: lekcje tylko wtedy, gdy prowadzi je administracja. |
| `day.classMinutes` | `15` | Jedno okienko na lekcję, od dzwonka do dzwonka. |
| `day.walkMinutes` | `3` | Czas na dojście po dzwonku, zanim zacznie się lekcja. |
| `day.blocks` | patrz wyżej | Bloki dnia, po kolei. `{ "type": "classes", "count": 5, "from": "08:00", "meal": "breakfast" }` albo `{ "type": "lunch" \| "free" \| "curfew", "minutes": 30, "from": "12:00" }`. `from` to godzina w grze, o której zaczyna się blok. |
| `day.startsAt` | `"00:00"` | Rzeczywista pora dnia, o której zaczyna się cykl. |
| `day.syncGameClock` | `true` | Steruje zegarem gry i stołami w Wielkiej Sali według dnia w szkole. |
| `day.pairings` | G+S, H+R | Domy, które mają wspólne lekcje. |
| `day.sectionsPerRoom` | `2` | Ile grup (z tego samego roku) mieści naraz jedna sala. |
| `day.autoLessons` | `true` | Lekcje prowadzą się same, gdy nie przejmie ich profesor. |
| `day.duelingTable` | `true` | Wysuwa stół do pojedynków podczas lekcji zaklęć z Obrony. |
| `timetable` | `[]` | Dodatkowe lekcje o stałych godzinach, według czasu lokalnego serwera. |
| `classes.attendancePoints` | `5` | Punkty dla domu dla każdego ucznia, który zostanie do końca. |
| `classes.latePoints` | `0` | Punkty za spóźnienie zamiast tamtych. Wartość ujemna odbiera punkty. |
| `classes.lateAfterMinutes` | `2` | Po ilu minutach lekcji przyjście liczy się jako spóźnienie. |
| `classes.minPresence` | `0.6` | Jaką część lekcji uczeń musi spędzić w sali. |
| `classes.seats` | `40` | Uczniów na lekcję. `0` to brak limitu. |
| `classes.attendInRoom` | `true` | `/attend` działa tylko w sali (gdy jest ustawiona). |
| `classes.reminderMinutes` | `5` | Przypomnienie przed stałą lekcją z `timetable`. `0` to wyłącza. |
| `learning.practice` | `true` | Zaklęcia wymagają ćwiczenia po teorii. |
| `learning.practiceCooldownSeconds` | `60` | Czas między próbami ćwiczenia. |
| `learning.studyMinutes` | `3` | Ile trwa `/study`. |
| `learning.studyCooldownMinutes` | `20` | Czas między dwoma sesjami `/study`. |
| `guidance.auto` | `true` | Uczniowie dostają złotą ścieżkę przy każdym dzwonku, obiedzie i ciszy nocnej. |
| `curfew.graceMinutes` | `5` | Po ilu minutach ciszy nocnej ktoś jest poza łóżkiem. |
| `curfew.autoPoints` | `0` | Punkty, które zamek odbiera za bycie poza łóżkiem, raz na noc. `0` zostawia to prefektom. |
| `hourglasses.enabled` | `true` | Klepsydry w Sali Recepcyjnej idą za punktami serwera. |
| `hourglasses.gameAwards` | `"refuse"` | `refuse` (odrzucaj) albo `count` (licz) punkty przyznawane przez samą grę. |
| `transcripts.readers` | `["auror", "mlep", "ministry"]` | Prace, które na służbie mogą użyć `/transcript` na każdym. Szefowie dowolnej pracy też mogą. |
| `transcripts.notify` | `true` | Informuje postać, gdy ktoś wyciąga jej akta. |
| `prefects.roles` | `["prefect", "head_student"]` | Role szkolne, które liczą się jako prefekci. |
| `prefects.maxPoints` | `5` | Najwięcej punktów, jakie prefekt może dać albo odebrać naraz. |

Stały dodatek do planu wygląda tak. Dodaj `years` dla lekcji, na którą chodzą tylko niektóre roczniki:

```json
{ "day": "saturday", "time": "18:00", "subject": "flying", "room": "the Quidditch pitch", "years": [1] }
```

`config/places.json` zawiera [miejsca](#setting-up-the-classrooms): `label`, `position` (albo `null`), `yaw`, `radius` w metrach, `region`, nazwę pomieszczenia z samej gry oraz `volume`, kształt pomieszczenia (sale i pokoje wspólne mają od razu oba).

## Komendy

| Komenda | Kto |
| --- | --- |
| `/school` | Uczniowie: twoje akta, co jest gotowe do ćwiczenia i lekcje, na których byłeś. |
| `/timetable` | Godzina w Hogwarcie, twoja grupa i najbliższe lekcje. |
| `/nextclass [off\|on\|<place>]` | Uczniowie: złota ścieżka na następną lekcję (albo do miejsca). |
| `/pointme` | Uczniowie: w którą stronę na następną lekcję. |
| `/attend [subject]` | Uczniowie: zajmij miejsce na trwającej lekcji. |
| `/practice [spell]` | Uczniowie: ćwicz zaklęcie, z którego masz już teorię. |
| `/study <subject>` | Uczniowie: nadrób lekcję w bibliotece. |
| `/leaveschool confirm` | Uczniowie od piątego roku: opuść Hogwart wcześniej. |
| `/subjects`, `/enroll <subject>` | Uczniowie: zobacz zajęcia i się zapisz. |
| `/sort <house>` | Uczniowie, tylko przy `"sorting": "choice"`. |
| `/showrecord <id>` | Każdy: pokaż komuś swoje akta Hogwartu. |
| `/transcript <id>` | Administracja, szefowie prac i `transcripts.readers` na służbie. |
| `/outofbed` | Prefekci i `school.teach`: kto jest poza łóżkiem po ciszy nocnej. |
| `/housepoints` | Każdy: punktacja. |
| `/housecup` | Każdy: wyniki w tym semestrze i dawni zwycięzcy. |
| `/prefect <id> <+/-n> <reason>` | Prefekci. |
| `/detention <id> <reason>` | Prefekci i `school.teach`. |
| `/detention clear <id>` | `school.teach` |
| `/class start <subject> [lesson]`, `/class end <subject> [pass]`, `/class list` | `school.teach` |
| `/points <id> <+/-n> <reason>` | `school.points` |
| `/passlesson <id> <subject> <lesson>` | `school.teach` |
| `/exam <id> owl\|newt <subject> <grade>` | `school.exam` |
| `/advanceyear <id>`, `/graduate <id>` | `school.teach` |
| `/sortplayer <id> <house>` | `school.teach` |
| `/schoolrole <id> add\|remove <role>` | `school.teach` |
| `/place set <id> [radius]`, `/place clear <id>`, `/place list`, `/place here` | `school.places` |
| `/housecup end` | `school.housecup` |

`<id>` to numer sesji (z `/id`) albo identyfikator Spell-Box.

## Dla twórców

```ts
import { getSchool } from '@spellbox/sdk';

const school = getSchool();
school?.awardPoints(player, 10, 'won the duelling club');
school?.guide(player, 'next');            // the gold route to their next class
const record = await school?.transcript(citizenId);
```

Wywołuje na wspólnej szynie `player:sorted`, `player:lessonPassed`, `player:examRecorded`, `player:yearAdvanced`, `player:graduated`, `school:classStarted`, `school:classEnded` i `school:houseCupWon`.

Dzień w szkole, najbliższe lekcje, ścieżki, miejsca i akta też są w API, więc możesz na tym zbudować porządny ekran planu lekcji, ministerialne archiwum akt albo salę trofeów. Wszystko jest na [stronie API szkoły](/api/school).

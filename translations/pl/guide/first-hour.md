---
source: 2a79e5fe18
---

# Pierwsza godzina na serwerze

Masz zainstalowane i jesteś właścicielem. Oto co ja bym zrobił dalej, mniej więcej w tej kolejności.

## Zdecyduj, jak działa Przydział

Otwórz `sb-school/config/school.json`. Ustawienie `sorting` jest najważniejsze:

| Wartość | Co się dzieje |
| --- | --- |
| `"random"` | Tiara decyduje przy tworzeniu postaci. To ustawienie domyślne. |
| `"quiz"` | Tiara zadaje w kreatorze kilka pytań i na podstawie odpowiedzi przydziela postać do domu. Nikt nie zna swojego domu, dopóki Tiara go nie ogłosi. |
| `"choice"` | Gracze sami wybierają dom w kreatorze. |
| `"staff"` | Nowi uczniowie przychodzą bez przydziału, a profesor przydziela ich osobiście komendą `/sortplayer`. Cudowne na prawdziwą ceremonię. |

Przy ustawieniu `"quiz"` możesz zmieniać pytania w `sb-school/config/sorting.json`. Zobacz [Pytania Tiary Przydziału](/modules/sb-school#the-sorting-hat-s-questions).

Skoro już tam jesteś: `allowMatureStudents` pozwala nowym postaciom pominąć szkołę i zacząć jako absolwenci. Domyślnie jest wyłączone.

Prowadzisz serwer zupełnie bez szkoły? Pomiń `sb-school` i ustaw `characters.startingStage` na `"graduate"` w `sb-core/config/core.json`. Wszyscy zaczynają jako dorośli.

## Rozdaj role administracji

Role są w `core.json`. Na start masz takie:

| Rola | Może |
| --- | --- |
| `owner` | Wszystko. |
| `admin` | Każdą komendę `admin.*` i `school.*`. |
| `headmaster` | Wszystko, co dotyczy szkoły, łącznie z zakończeniem Pucharu Domów. |
| `professor` | Prowadzić lekcje, dawać i odbierać punkty, wpisywać egzaminy. |
| `prefect` | Dawać i odbierać punkty. |
| `moderator` | Codzienna administracja: menu administracji, kicki, ostrzeżenia, notatki, zgłoszenia, podgląd, zamrażanie, teleport, leczenie i noclip. Bez banów, pieniędzy i przedmiotów. |

Rozdawaj je z konsoli serwera. `<who>` to identyfikator Spell-Box, nazwa konta albo numer sesji kogoś, kto jest online:

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

Możesz zmienić, co wolno każdej roli, albo wymyślić własne role. Wszystko jest na [stronie uprawnień](/core/permissions).

## Wybierz miejsce na ekran postaci

Kiedy ktoś wybiera lub tworzy postać, stoi w jakimś malowniczym miejscu (domyślnie w Dolinie Hogwartu o złotej godzinie). Żeby użyć własnego miejsca, idź tam w grze, ustaw się tak, jak mają patrzeć, i wpisz:

```
/creatorspot
```

Gotowe. Zapisuje się w `sb-characters/config/creator.json`.

## Zaznacz Wielką Salę i Bibliotekę

Hogwart działa sam: dzień z dzwonkami, lekcjami, obiadem i ciszą nocną powtarza się co 4 godziny, a uczniowie widzą drogę na każdą lekcję dzięki złotej ścieżce z gry. Każda sala i pokój wspólny już wie, gdzie jest, dzięki danym pomieszczeń z samej gry, więc roboty jest tu bardzo mało.

Dwóch pomieszczeń w tych danych nie ma: Wielkiej Sali (obiad) i Biblioteki (`/study`). Idź do każdego (noclip pomaga), stań na środku i wpisz:

```
/place set great_hall 30
/place set library 25
```

Liczba to promień w metrach. `/place list` pokazuje, czego jeszcze brakuje, a konsola serwera wypisuje to też przy starcie. Chcesz lekcję w innej sali? `/place use` i pełna lista są na [stronie sb-school](/modules/sb-school#setting-up-the-classrooms).

Dopóki Wielka Sala i Biblioteka nie są ustawione, obiad i nauka i tak się odbywają. Uczniowie po prostu nie są tam prowadzeni.

## Rzuć okiem na ekonomię

Kilka liczb, które warto znać, zanim gracze zaczną zarabiać:

| Ustawienie | Gdzie | Domyślnie |
| --- | --- | --- |
| Pieniądze na start | `core.json` → `characters.startingMoney` | 20 galeonów w sakiewce |
| Kieszonkowe uczniów | `school.json` → `studentAllowance` | 5 sykli co 15 minut |
| Pensje | `sb-core/config/jobs.json`, na stopień | Od 10 do 100 galeonów za wypłatę |
| Jak często są wypłaty | `sb-jobs/config/jobs.json` → `paycheckMinutes` | 15 |
| Opłata za przelew u Gringotta | `gringotts.json` → `transferFee` | 1% |

Wszędzie, gdzie config chce pieniędzy, możesz wpisać zwykłą liczbę (to galeony) albo rozpisać: `"25g"`, `"5s"`, `"2g 8s 14k"`.

## Zdecyduj w sprawie blokady zaklęć

Domyślnie postać może rzucać tylko to, czego naprawdę się nauczyła, tak samo jak zaklęcia odblokowują się w grze dla jednego gracza. Jeśli wolisz, żeby wszyscy od pierwszego dnia mogli rzucać wszystko, ustaw `lockSpells` na `false` w `sb-spells/config/spells.json`. Albo spotkaj się w połowie i daj każdej nowej postaci kilka przez `starterSpells`.

## Spróbuj jako gracz

Szczerze, najlepsze, co możesz teraz zrobić, to raz przez to przejść:

1. Stwórz postać i przejdź Przydział.
2. `/timetable`, żeby zobaczyć swoją grupę i co dalej, potem `/nextclass` i idź złotą ścieżką.
3. Wejdź i już siedzisz. Zostań na lekcji, a potem odtwórz ruch różdżki, gdy pojawi się ćwiczenie.
4. Daj sobie rolę profesora i przejmij lekcję przez `/class start charms lumos`, potem `/class end charms pass`.
5. `/graduate <id>` na sobie, a potem wypróbuj `/jobs`, `/gringotts` i torbę pod **I**.

Każda komenda jest na [stronie komend](/reference/commands).

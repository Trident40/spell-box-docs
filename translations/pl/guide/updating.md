---
source: a242a9b1f7
---

# Aktualizacja

Aktualizacja Spell-Box to zwykle „podmień zbudowane pliki i zrestartuj”.

## Wersja skrócona

Nowe wersje lądują na [GitHub Releases](https://github.com/Trident40/spell-box/releases) i są ogłaszane na [Discordzie Spell-Box](https://discord.gg/tkCjNeGZY6).

1. Zatrzymaj serwer.
2. Zrób kopię zapasową bazy danych. (I tak powinieneś to robić. `mysqldump spellbox > backup.sql` trwa kilka sekund.)
3. W każdym folderze `sb-*` zastąp katalog `dist/` i plik `package.json` ich odpowiednikami z folderu `resources` nowego wydania. Zawsze wymieniaj oba w każdym folderze, bo `package.json` określa też, jakie skrypty i strony zasobu ładuje serwer.
4. **Zachowaj swoje foldery `config/`.** Nie nadpisuj ich.
5. Uruchom serwer.

## Wersje

Spell-Box ma jeden numer wersji, a każdy zasób `sb-*` w wydaniu ma go w swoim `package.json`. Gdy `sb-core` startuje, pierwsze, co wypisuje, to ta wersja:

```
[sb-core] Spell-Box 0.2.28 starting on ArcaneMP 1.18.2
```

Jeśli któryś folder `sb-*` obok `sb-core` ma inną wersję, mówi o tym zaraz potem:

```
[sb-core] these resources aren't Spell-Box 0.2.28: sb-school (0.2.27). Update every sb-* folder from the same release (dist/ and package.json) so they match.
```

To ostrzeżenie, nie błąd, i serwer działa dalej. Prawie zawsze znaczy, że przy aktualizacji pominięto jakiś folder. Skopiuj `dist/` i `package.json` tego zasobu z wydania i zrestartuj.

## Co z moim configiem?

Nic. Spell-Box nigdy nie nadpisuje pliku configu, gdy już istnieje, więc twoje ustawienia przeżyją każdą aktualizację.

Nowe ustawienia same dostają wartości domyślne, nawet jeśli jeszcze ich nie ma w twoim pliku. Jeśli chcesz któreś zmienić, dopisz je ręcznie do pliku. [Dokumentacja configu](/reference/config) zawsze wymienia każde pole.

## Co z moją bazą danych?

`sb-core` i moduły odpalają własne migracje przy starcie. Każda migracja wykonuje się dokładnie raz i jest odnotowana w bazie, więc nowa wersja tylko dokłada to, czego brakuje, i jedzie dalej. Nic się nie resetuje i nic nie trzeba odpalać ręcznie.

## Restartuj serwer, a nie tylko zasób

Po aktualizacji zrestartuj cały serwer i niech gracze wejdą ponownie. Restartowanie pojedynczych zasobów, gdy ludzie są połączeni, może zostawić ich klienta na starych skryptach.

## Gdy moduł dostaje własną stronę

Czasem moduł działający dotąd tylko na serwerze dostaje skrypt klienta i własną stronę. W wersji 0.2.35 dotyczy to sb-gringotts i sb-jobs. Nie potrzeba dodatkowych kroków. Nowe pliki są w `dist/` i wymienia je nowy `package.json`. Jeśli skopiujesz tylko `dist/` i zachowasz stary `package.json`, serwer nigdy nie załaduje strony, a `/gringotts` lub `/job` nic nie wyświetlą, nawet błędu.

Te strony wymagają `sb-ui`, więc pozostaw ten zasób włączony.

## Nowe zasoby w wydaniu

Jeśli wydanie dodaje nowy folder `sb-*`, skopiuj cały folder. Przy pierwszym uruchomieniu zapisze swój `config/`, tak samo jak przy świeżej instalacji.

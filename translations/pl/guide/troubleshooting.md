---
source: de94a3c320
---

# Coś się zepsuło

Zwykli podejrzani i co z każdym zrobić.

## sb-core mówi, że nie może zalogować się do MySQL

To normalne przy nowej instalacji, zobacz [krok 3 instrukcji instalacji](/guide/installation#_3-start-once-it-s-meant-to-complain). Komunikat podaje kod MySQL i jego typowe znaczenie.

| Kod | Typowa przyczyna |
| --- | --- |
| `ER_ACCESS_DENIED_ERROR` | Błędna nazwa użytkownika lub hasło albo użytkownik nie może łączyć się z tego komputera. |
| `ER_BAD_DB_ERROR` | Baza danych jeszcze nie istnieje. Najpierw ją utwórz. |
| `ER_DBACCESS_DENIED_ERROR` | Użytkownik istnieje, ale nie ma dostępu do tej bazy. Nadaj mu do niej uprawnienia przez `GRANT ALL`. |
| `ECONNREFUSED` | Pod tym adresem i portem nic nie nasłuchuje. Czy MySQL działa? |
| `ENOTFOUND` | Nie można rozpoznać nazwy hosta. Sprawdź, czy w `host` nie ma literówki. |
| `ETIMEDOUT` | Przekroczono czas połączenia. Sprawdź zaporę i nazwę hosta. |

Przy błędnym haśle, brakującej bazie lub złej nazwie hosta próby kończą się od razu. W pozostałych przypadkach sprawdź sekcję `database.mysql` w `sb-core/config/core.json`.

- Czy hasło jest dobre? Domyślne `change-me` to tylko zapychacz.
- Czy MySQL stoi na innej maszynie? Wtedy użytkownik musi mieć dostęp z adresu serwera gry, a nie tylko z `localhost`.
- Czy da się połączyć tymi samymi danymi z wiersza poleceń? `mysql -u spellbox -p spellbox`

## "config/whatever.json is invalid"

Spell-Box sprawdza każdy plik configu przy starcie i odmawia uruchomienia z zepsutym. To celowe: lepszy czytelny komunikat przy starcie niż dziwny błąd trzy godziny później. Komunikat podaje plik i dokładne pole:

```
config/core.json is invalid:
  - characters.maxCharacters: Too big: expected number to be <=10
```

Popraw to pole i uruchom ponownie. Jeśli mówi, że plik "is not valid JSON", najpewniej masz przecinek na końcu albo brakujący cudzysłów.

## Inny zasób mówi, że sb-core nie działa

Trzy rzeczy do sprawdzenia:

1. Folder nazywa się dokładnie `sb-core`.
2. Sam `sb-core` wystartował. Przewiń konsolę w górę, jego własny błąd będzie nad tym.
3. Jeśli to *twój* zasób, `sb-core` jest w jego `resourceDependencies`. Zobacz [Twój pierwszy zasób](/build/your-first-resource#_1-set-up).

## "These resources aren't Spell-Box x.y.z"

`sb-core` znalazł folder `sb-*` z innego wydania. Mieszanie wydań może powodować dziwne błędy, bo zasoby oczekują nawzajem swoich najnowszych funkcji. Podmień `dist/` i `package.json` tego zasobu na te z wydania, na którym jest `sb-core`, i zrestartuj. Zobacz [Aktualizacja](/guide/updating#versions).

## Gracz dostał czerwone okienko w rogu

To [okienko błędów](/core/error-box): skrypt się wysypał i Spell-Box mu o tym mówi. Poproś, żeby nacisnął **F10**, kliknął błąd i wkleił go tobie. Raport ma numer w stylu `S-Q4XH2P` albo `C-7K2M9Q`; wpisz `sberrors S-Q4XH2P` w konsoli serwera, żeby zobaczyć pełny błąd ze stackiem.

Chcesz zobaczyć jedno bez psucia czegokolwiek? `/testerror`.

## Kursor gracza utknął na ekranie

Wpisz to w **konsoli serwera**:

```
sbcheck
```

Albo `sbcheck 3` tylko dla gracza z numerem sesji 3. Pyta jego grę, co trzyma mysz i klawiaturę, i wypisuje odpowiedź prostymi słowami: który ekran jest otwarty, czy zamknięta strona wciąż trzyma fokus na polu tekstowym i czy jakiś zasób trzyma blokadę sterowania. Gracze mogą wpisać `/sbcheck` na czacie, żeby dostać ten sam raport.

Wszystkie ekrany Spell-Box przechodzą przez [menedżer fokusu](/core/focus-manager), który zawsze oddaje sterowanie. Jeśli raport mówi, że trzymana jest blokada sterowania, to inny zasób na twoim serwerze, bo Spell-Box nigdy jej nie zakłada.

## Gracz zapomniał PIN-u albo hasła

Zapomniany PIN: może to załatwić sam. Na ekranie PIN-u jest link *Nie pamiętasz PIN-u?*, a hasło pozwala ustawić nowy.

Zapomniał obu albo się zablokował:

```
sbaccount unlock <who>
sbaccount reset <who>
```

`unlock` zdejmuje blokadę. `reset` czyści hasło i PIN, a gdy następnym razem wejdzie z komputera już połączonego z kontem, wybierze nowe. Więcej na [stronie kont](/core/accounts#staff-tools).

## Komenda administracji mówi, że mi nie wolno

Wpisz `/id` i sprawdź, czy identyfikator Spell-Box zgadza się z tym w `permissions.owners` albo czy rola, którą dostałeś, naprawdę zawiera uprawnienie wymagane przez komendę. [Dokumentacja uprawnień](/reference/permissions) mówi, która komenda czego potrzebuje.

## Komenda mówi "Pick a character first"

Większość komend potrzebuje postaci w grze. Te, które działają na ekranie postaci, są oznaczone na [stronie komend](/reference/commands).

## Dalej nie działa?

Wpisz `sberrors` w konsoli, żeby zobaczyć najnowsze błędy. Potem ustaw `"logLevel": "debug"` w `core.json`, zrestartuj i przeczytaj, co wypisuje `sb-core`, kiedy dzieje się problem. Następnie otwórz issue z tym logiem, swoją wersją ArcaneMP i opisem, co robiłeś, albo przynieś to na [Discorda Spell-Box](https://discord.gg/tkCjNeGZY6).

---
source: 6ec718063b
---

# Instalacja

To zajmuje jakieś dziesięć minut, a większość z tego to zakładanie bazy danych. Na serwerze nie ma nic do kompilowania i nie trzeba odpalać `npm install`: każdy zasób przychodzi już zbudowany, ze sterownikiem MySQL wbudowanym w `sb-core`.

## Czego potrzebujesz

- **Serwera ArcaneMP** w wersji 1.18.2 lub nowszej (sprawdzone na 1.20.0).
- **Node 22.5 lub nowszego** na tym, co uruchamia skrypty serwera. (Node 22 to minimum; 22.5+, jeśli chcesz opcję SQLite, która używa wbudowanego w Node `node:sqlite`.)
- **MySQL 8+ lub MariaDB 10.6+.**

## 1. Wrzuć zasoby

Pobierz najnowszy `spell-box-x.y.z.zip` z [GitHub Releases](https://github.com/Trident40/spell-box/releases) (nowe wersje ogłaszamy też na [Discordzie Spell-Box](https://discord.gg/tkCjNeGZY6)). Otwórz go i skopiuj każdy folder `sb-*` z jego folderu `resources` do folderu `resources` swojego serwera, tak żeby powstały `resources/sb-core`, `resources/sb-ui` i tak dalej, obok tego, co już masz.

```
resources/
  sb-core/          required, everything else needs it
  sb-ui/
  sb-login/
  sb-characters/
  sb-school/
  sb-spells/
  sb-jobs/
  sb-gringotts/
  sb-inventory/
  sb-leveling/
  sb-billboards/
  sb-shops/
  sb-3rdeye/
  sb-auror/
  sb-admin/
```

::: warning Nie zmieniaj nazw folderów
Moduły znajdują `sb-core` po nazwie. Ten zasób uruchamia się pierwszy. Jeśli zmienisz nazwę, nic go nie znajdzie. To samo dotyczy `sb-ui`. Moduły `sb-jobs`, `sb-gringotts` i `sb-shops` uruchamiają się po nim i bez niego nie wystartują.
:::

Nie musisz uruchamiać wszystkich piętnastu. Wymagany jest tylko `sb-core`. Na stronie [moduły](/modules/) zobaczysz, co się dzieje, gdy któryś pominiesz.

W zipie są też foldery `sdk` i `examples`. Służą do budowania własnych zasobów (zobacz [Twój pierwszy zasób](/build/your-first-resource)); serwer ich nie potrzebuje.

Jeśli masz już coś, co rysuje ekran postaci albo HUD, najpierw to wyłącz, żeby się nie biły o ekran.

## 2. Załóż bazę danych

Zaloguj się do MySQL jako root i uruchom:

```sql
CREATE DATABASE spellbox CHARACTER SET utf8mb4;
CREATE USER 'spellbox'@'localhost' IDENTIFIED BY 'something-long-and-random';
GRANT ALL ON spellbox.* TO 'spellbox'@'localhost';
```

Jeśli MySQL stoi na innej maszynie, zamień `localhost` w obu liniach na IP serwera gry (albo `%`).

I tyle. Żadnych tabel nie zakładasz: `sb-core` tworzy je i sam dba, żeby były aktualne.

## 3. Uruchom raz (ma prawo marudzić)

Uruchom serwer. Przy pierwszym uruchomieniu każdy zasób zapisuje swój folder `config/` pełen wartości domyślnych. Potem `sb-core` powie ci, że nie może zalogować się do MySQL, bo hasło w świeżym configu to wciąż `change-me`. Tak ma być. Zatrzymaj serwer.

## 4. Wpisz dane bazy

Otwórz `resources/sb-core/config/core.json` i wpisz swoje dane w bloku `database.mysql`:

```json
{
  "database": {
    "driver": "mysql",
    "mysql": {
      "host": "127.0.0.1",
      "port": 3306,
      "user": "spellbox",
      "password": "something-long-and-random",
      "database": "spellbox",
      "connectionLimit": 20
    }
  }
}
```

Resztę na razie zostaw w spokoju. Pełne omówienie tego pliku jest w [dokumentacji configu](/reference/config#core-json).

## 5. Uruchom na serio

Uruchom serwer jeszcze raz. W konsoli zobaczysz, jak `sb-core` się łączy, odpala swoje migracje, a po nim startują pozostałe zasoby `sb-*`. Wpisz te dwie komendy w konsoli serwera, żeby sprawdzić, czy żyje:

```
spellbox players
spellbox save
```

## 6. Zostań właścicielem

Wejdź na serwer i załóż konto na ekranie logowania. Potem wpisz to na czacie:

```
/id
```

Pokazuje twój numer sesji i identyfikator Spell-Box (wygląda jak `SB-7KQ2MX`). Teraz w **konsoli serwera**:

```
sbadmin role add SB-7KQ2MX owner
```

Jeśli tak ci wygodniej, możesz tam użyć nazwy konta zamiast identyfikatora. Albo, jeśli wolisz trzymać to w configu, wpisz identyfikator do `core.json` i zrestartuj:

```json
"permissions": { "owners": ["SB-7KQ2MX"] }
```

Wpisz `/help` na czacie i zobaczysz wszystkie komendy, które teraz masz. Naciśnij **F7**, żeby otworzyć menu administracji.

### Panel webowy

sb-admin uruchamia też panel administracji, który otwierasz w przeglądarce. Wpisz `/panel` w grze, żeby dostać jednorazowy link do logowania. Żeby dostać się do niego z innego komputera, otwórz port TCP **40125** na swojej maszynie (albo zmień `web.port` w `sb-admin/config/admin.json`). Więcej na [stronie sb-admin](/modules/sb-admin#the-web-panel).

I masz zainstalowane. Przejdź do [Pierwsza godzina na serwerze](/guide/first-hour), żeby zobaczyć, co ustawić dalej.

## Chcesz tylko się rozejrzeć? Użyj SQLite

Jeśli chcesz tylko poklikać na własnym komputerze, możesz całkowicie pominąć MySQL. Po pierwszym starcie ustaw to w `core.json`:

```json
"database": { "driver": "sqlite" }
```

Dane trafiają do `resources/sb-core/spellbox.db`. Świetne do grzebania i do tworzenia zasobów. Tylko nie wpuszczaj na to graczy, kilkaset osób naraz udźwignie MySQL.

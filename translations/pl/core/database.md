---
source: 94c77328bb
---

# Baza danych

Spell-Box zapisuje dane w MySQL albo MariaDB. Wskazujesz mu pustą bazę, a resztę robi sam.

## MySQL na serwery, SQLite do zabawy

| Sterownik | Do czego |
| --- | --- |
| `mysql` | Serwery z graczami. MySQL 8+ albo MariaDB 10.6+. Domyślny. |
| `sqlite` | Rozglądanie się na własnym komputerze i tworzenie zasobów. Jeden plik, bez serwera bazy danych. |

MySQL działa przez pulę połączeń. Domyślne 20 połączeń spokojnie wystarcza na kilkuset graczy; podnieś `database.mysql.connectionLimit`, jeśli masz ich dużo więcej.

Konfiguracja jest w [instrukcji instalacji](/guide/installation#_2-make-a-database), a ustawienia w [dokumentacji configu](/reference/config#database).

## Kiedy dane się zapisują

- **Co minutę** każda postać w grze, która się zmieniła, zapisuje się w jednej paczce.
- **Gdy postać wychodzi z gry** (rozłączenie albo `/logout`), zapisuje się od razu.
- **Przy wyłączaniu serwera** zapisywane są wszystkie postacie. sb-core czeka na zakończenie zapisów, zanim rozłączy się z bazą danych.
- **Przepływy pieniędzy trafiają do dziennika od razu**, niezależnie od zapisu postaci. Wpisy powstałe w krótkim odstępie trafiają do bazy w jednej operacji.

Zapis partiami przyspiesza pracę. Jedna transakcja obejmuje do 50 postaci, a równolegle działają trzy transakcje. Dla każdej postaci wysyłane są tylko zmienione kolumny. Bez zmian nie ma zapytania. Jeśli zapis wykonywany co minutę trwa za długo, konsola o tym informuje.

Wymuś zapis poleceniem `spellbox save` w konsoli, by zobaczyć liczbę zapisanych postaci i czas operacji. W kodzie użyj `await player.save()`. Polecenie `spellbox stats` pokazuje kolejki zapisów i dziennika przepływów pieniędzy.

### Wylogowanie i natychmiastowy powrót

Na czas zapisu postać jest zablokowana. Wybór postaci (`characters.select`) i płatność dla osoby offline (`money.addOffline`) czekają na zakończenie zapisu, zwykle kilka milisekund. Dzięki temu po szybkim powrocie nie wczytasz starej kopii, a zapis przy wylogowaniu nie nadpisze płatności.

## Wolne zapytania

Gdy zapytanie trwa dłużej niż `database.slowQueryMs` (domyślnie 1000 ms), konsola wyświetla ostrzeżenie z czasem trwania i początkiem zapytania. Widzisz najwyżej jedno ostrzeżenie na 10 sekund wraz z liczbą pominiętych. Dzięki temu zauważysz problemy z bazą bez zasypywania konsoli. Ustaw `0`, by wyłączyć ostrzeżenia.

```
[sb-core] slow query: 1840 ms for select * from `sb_money_log` where ... (and 3 more slow ones since the last warning)
```

## Migracje

Nigdy nie uruchamiasz SQL ręcznie, żeby zainstalować albo zaktualizować Spell-Box. Rdzeń i każdy moduł mają własne migracje, czyli małe ponumerowane kroki, z których każdy wykonuje się dokładnie raz.

Migracje każdego właściciela są śledzone w bazie osobno, więc `sb-school` może dodać tabelę, a `sb-core` nie musi o tym wiedzieć ani się tym przejmować. Twój zasób też może.

Gdy migracja się nie powiedzie, konsola podaje jej nazwę i błąd bazy danych. Kolejne migracje czekają. Usuń przyczynę i uruchom serwer ponownie, by kontynuować od tego miejsca.

## Tabele

Dla ciekawskich i dla każdego, kto pisze raporty na bazie danych:

| Tabela | Należy do | Przechowuje |
| --- | --- | --- |
| `sb_users` | sb-core | Konta Spell-Box: identyfikator, nazwa konta, hashe hasła i PIN-u, blokady. |
| `sb_user_devices` | sb-core | Które komputery są powiązane z którym kontem. |
| `sb_characters` | sb-core | Każdą postać: imiona, etap, akta szkolne, pracę, pieniądze, przedmioty, metadata, wygląd. |
| `sb_money_log` | sb-core | Każdą monetę, która kiedykolwiek się przesunęła, z powodem. |
| `sb_account_roles` | sb-core | Które konto ma którą rolę administracji. |
| `sb_character_spawns` | sb-characters | Gdzie każda postać ostatnio stała w otwartym świecie, do [budzenia się](/modules/sb-characters#waking-up). |
| `sb_house_points` | sb-school | Punkty domów z tego semestru. |
| `sb_house_cup` | sb-school | Wyniki dawnych Pucharów Domów. |
| `sb_migrations_*` | wszyscy | Które migracje już się wykonały, dla każdego właściciela. |

::: warning Czytaj, nie zapisuj
Odpytuj te tabele, ile chcesz, do dashboardów i raportów. Ale postacie zmieniaj przez API, a nie przez `UPDATE`. Postać w grze żyje w pamięci, a następny zapis nadpisze wszystko, co wpisałeś.
:::

## Korzystanie z bazy danych w twoim zasobie

Twój zasób dostaje tę samą bazę przez `sb.database`. `db` to query builder [Kysely](https://kysely.dev), więc zapytania są otypowane i działają tak samo na MySQL i SQLite.

Tabele zakładaj migracją:

```ts
await sb.database.migrate('honeydukes', {
  '0001_stock': {
    async up(db) {
      await db.schema.createTable('honeydukes_stock')
        .addColumn('item', 'varchar(48)', (c) => c.primaryKey())
        .addColumn('count', 'integer', (c) => c.notNull())
        .execute();
    },
  },
});
```

A potem odpytuj do woli:

```ts
const rows = await sb.database.db
  .selectFrom('honeydukes_stock')
  .selectAll()
  .where('count', '>', 0)
  .execute();
```

Porządny przewodnik z praktycznymi zasadami jest w [Twoje własne tabele](/build/database).

### Dlaczego `db` należy do twojego zasobu

Pamiętasz, że ArcaneMP kopiuje wartości między zasobami, a metody klas nie przeżywają tej podróży. Instancja Kysely to same metody, więc ta z rdzenia dotarłaby do twojego zasobu jako pusta skorupa.

Dlatego SDK buduje instancję Kysely *wewnątrz twojego zasobu*, gdy wywołujesz `waitForSpellBox()`, a ta instancja wysyła swój SQL do `sb-core`, który wykonuje go na wspólnej puli. Dostajesz zwykły query builder, jedną pulę połączeń na cały serwer i nie musisz już nigdy o tym myśleć.

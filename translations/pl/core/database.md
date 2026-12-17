---
source: 45305927e7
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
- **Gdy serwer się zatrzymuje**, zapisują się wszyscy.
- **Pieniądze są logowane w chwili ruchu**, niezależnie od zapisu postaci.

To paczki sprawiają, że jest szybko: 300 postaci zapisuje się w dużo mniej niż jedną dziesiątą sekundy na zwykłym MariaDB.

Zapis wymusisz z konsoli przez `spellbox save`, a z kodu przez `await player.save()`.

## Migracje

Nigdy nie uruchamiasz SQL ręcznie, żeby zainstalować albo zaktualizować Spell-Box. Rdzeń i każdy moduł mają własne migracje, czyli małe ponumerowane kroki, z których każdy wykonuje się dokładnie raz.

Migracje każdego właściciela są śledzone w bazie osobno, więc `sb-school` może dodać tabelę, a `sb-core` nie musi o tym wiedzieć ani się tym przejmować. Twój zasób też może.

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

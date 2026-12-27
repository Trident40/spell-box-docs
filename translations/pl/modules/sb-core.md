---
source: a422737257
---

# sb-core

<div class="api-meta"><span class="tag">Wymagany</span><span class="tag server">Serwer</span><span class="tag client">Klient</span></div>

Serce Spell-Box. Przechowuje konta, postacie, pieniądze, przedmioty, listy prac i gangów, uprawnienia i bazę danych oraz udostępnia API, na którym zbudowany jest każdy inny zasób `sb-*` (i twój).

Sam z siebie rysuje tylko jedną rzecz, [okienko błędów](/core/error-box), i dodaje niewiele rozgrywki. To celowe: ekrany, szkoła, pensje i narzędzia administracji mieszkają każde w swoim zasobie, więc możesz dowolny z nich podmienić.

Każdy kawałek ma własną stronę w [Jak działa rdzeń](/core/overview). Ta strona to szybka ściąga.

## Co robi

- Daje każdemu graczowi [konto Spell-Box](/core/accounts) i numer sesji oraz sprawdza jego logowanie.
- Wczytuje, zapisuje i tworzy [postacie](/core/characters) oraz pilnuje dotyczących ich zasad.
- Przesuwa [pieniądze](/core/money) i loguje każdą monetę.
- Zarządza [listą przedmiotów](/core/items) i slotami każdej postaci.
- Zarządza listami [prac i gangów](/core/jobs-and-gangs) i sprawdza wymagania.
- Sprawdza [uprawnienia](/core/permissions).
- Obsługuje [szynę eventów, callbacki i komendy](/core/events-and-callbacks).
- Decyduje, [kto ma mysz i klawiaturę](/core/focus-manager).
- Pokazuje błędy skryptów z każdego zasobu w [czerwonym okienku z raportem do skopiowania](/core/error-box).
- Łączy się z [bazą danych](/core/database) i uruchamia migracje.

## Config

Cztery pliki w `sb-core/config/`. Wszystkie szczegóły są w [dokumentacji configu](/reference/config#sb-core).

| Plik | Co w nim jest |
| --- | --- |
| `core.json` | Baza danych, ekran logowania, języki, okienko błędów, licznik serwerów, limity postaci, pieniądze i etap na start, konta pieniężne, domyślna praca, role i właściciele. |
| `items.json` | Każdy przedmiot: nazwa, waga, czy się stackuje i czy da się go użyć. |
| `jobs.json` | Prace, ich stopnie i pensje oraz to, czego potrzebujesz, żeby je dostać. |
| `gangs.json` | To samo co przy pracach, tylko dla gangów. |

`sb-core` nigdy ich nie nadpisuje, gdy już istnieją. Zepsujesz któryś, a przy starcie serwera powie ci dokładnie, które pole jest złe.

## Komendy

| Komenda | Kto | Co robi |
| --- | --- | --- |
| `/help` | Każdy | Każda komenda, której możesz użyć, ze wszystkich zasobów. |
| `/id` | Każdy | Twój numer sesji i identyfikator Spell-Box. |
| `/me` | Każdy z postacią | Twoja postać w skrócie. |
| `/language [code]` | Każdy | Wybierz [język](/core/languages), w którym Spell-Box do ciebie mówi. Działa też na ekranie logowania. |
| `/sbaccount info\|unlock\|reset\|unlink <who>` | `admin.accounts` | [Narzędzia kont](/core/accounts#staff-tools). |
| `/errors` | Każdy | Otwiera [dziennik błędów](/core/error-box). **F10** robi to samo. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | Niegroźny testowy błąd, żeby zobaczyć, jak działa [okienko błędów](/core/error-box). |

### Konsola serwera

| Komenda | Co robi |
| --- | --- |
| `spellbox save` | Natychmiast zapisuje aktywne postacie z niezapisanymi zmianami i podaje ich liczbę oraz czas zapisu. |
| `spellbox stats` | Aktywni gracze, kolejki zapisu i rejestru pieniędzy, liczniki limitów częstotliwości i zużycie pamięci. |
| `spellbox players` | Pokazuje, kto jest w grze, z numerami sesji. |
| `sbaccount info\|unlock\|reset\|unlink <who>` | Te same narzędzia kont co w grze. |
| `sbcheck [session]` | Pyta gry graczy, [co trzyma ich mysz i klawiaturę](/core/focus-manager#when-a-cursor-does-get-stuck-sbcheck). |
| `sberrors [ref]` | Ostatnie [błędy](/core/error-box) albo jeden w całości. |

## Co zobaczysz w konsoli

Oprócz błędów sb-core krótko rejestruje zdarzenia na serwerze.

- Która postać się wczytuje i dla kogo, kiedy gracz wychodzi i ile grał.
- Ostrzeżenie przy opóźnieniu zapisu co minutę i przy [każdym wolnym zapytaniu](/core/database#slow-queries).
- Liczba postaci zapisanych przy wyłączaniu.
- Dokładna przyczyna, gdy [brakuje połączenia z MySQL](/guide/troubleshooting#sb-core-says-it-can-t-log-in-to-mysql) lub nie powiedzie się migracja.

Wywołanie zwrotne odrzuca nieprawidłowe dane z krótkim ostrzeżeniem w konsoli, bez czerwonego okna błędu.

## Co eksportuje

Dwie rzeczy i to właśnie je pobierają za ciebie pomocnicy z SDK:

| Eksport | Gdzie | Jak go dostać |
| --- | --- | --- |
| `core` | Serwer | [`waitForSpellBox()` / `getSpellBox()`](/api/server) |
| `client` | Klient | [`getSpellBoxClient()`](/api/client) |

## Eventy, które odpala

`account:connected`, `account:disconnected`, `character:created`, `player:loaded`, `player:unloaded`, `player:moneyChanged`, `player:jobChanged`, `player:gangChanged`, `player:dutyChanged`, `player:stageChanged`, `player:itemUsed`, `player:appearanceChanged` i `player:languageChanged`. Argumenty każdego są w [dokumentacji eventów](/reference/events).

---
source: 8359cc29a9
---

# sb-gringotts

<div class="api-meta"><span class="tag server">Serwer</span><span class="tag client">Klient</span></div>

Bank. Gdy opuścisz Hogwart, masz skrytkę, a to jest sposób, żeby z niej korzystać.

Wpisz `/gringotts`, aby podejść do okienka, lub użyj bezpośrednio poleceń.

Wysłane pieniądze lądują w skrytce drugiej osoby od razu, nawet jeśli jest offline, a jeśli jest w pobliżu, dostaje o tym sowę. Gobliny biorą małą działkę od przelewów, bo jakżeby inaczej.

Uruchom ten moduł po [sb-ui](/modules/sb-ui), bo okienko korzysta ze strony w stylu Spell-Box.

## Okienko

`/gringotts` pokazuje skrytkę i sakiewkę obok siebie. Wypłaty, sprzedaż w sklepie i przelewy od znajomych widać od razu. Masz trzy zakładki.

- **Okienko** pozwala wpłacać i wypłacać pieniądze. Wybierz skrót (1G, 10G, 50G, 100G, Wszystko) lub wpisz kwotę. Przed zatwierdzeniem zobaczysz ją pod polem („5 galeonów, 3 sykle”).
- **Przelew** wymaga numeru skrytki (ID obywatela) i kwoty. Możesz dodać notatkę. Sprawdź na druku odbiorcę, prowizję goblinów i pozostałe saldo. Środki trafią do odbiorcy dopiero po przyłożeniu pieczęci. Ostatnich odbiorców wybierzesz jednym kliknięciem.
- **Wyciąg** pokazuje ostatnie operacje z datą i saldem po każdej z nich.

`/gringotts send` (lub `transfer`) i `/gringotts statement` otwierają od razu odpowiednią zakładkę.

## Jak działają przelewy

Wysyłasz na **identyfikator obywatela**, czyli stały identyfikator postaci. Swój każdy znajdzie przez `/me`.

```
/transfer AB12CD34 25g
```

- Opłata jest pobierana od nadawcy, ponad kwotę przelewu.
- Obie strony dostają linijkę na wyciągu.
- Jeśli druga postać nie istnieje albo jest jeszcze uczniem bez skrytki, nic z twojej nie wychodzi.
- Przelew jest niepodzielny. Jeśli druga skrytka go nie przyjmie, odzyskasz wszystko wraz z prowizją.
- Podwójne kliknięcie nie powtórzy przelewu w trakcie przetwarzania.
- Notatka po kwocie pojawi się na obu wyciągach, np. `/transfer AB12CD34 10g rent for May`.

## Config

`config/gringotts.json`:

| Ustawienie | Domyślnie | Co robi |
| --- | --- | --- |
| `transferFee` | `0.01` | Działka goblinów od przelewów. `0.01` to 1% i zawsze co najmniej jeden knut. `0` oznacza darmowe przelewy. |
| `maxTransfer` | `0` | Ile najwyżej można wysłać naraz, np. `"5000g"`. `0` oznacza brak limitu. |

## Komendy

Tylko dla absolwentów. Uczniowie nie mają jeszcze skrytki.

| Komenda | Co robi |
| --- | --- |
| `/gringotts [send\|statement]` | Otwórz okienko, opcjonalnie na wybranej zakładce. |
| `/deposit <amount>` | Z sakiewki do skrytki, np. `/deposit 5g 3s`. |
| `/withdraw <amount>` | Ze skrytki do sakiewki. |
| `/transfer <citizen id> <amount> [note]` | Wyślij pieniądze do czyjejś skrytki z opcjonalną notatką. |
| `/statement` | Kilka ostatnich operacji na twojej skrytce. |

## Dla twórców

```ts
import { coins, getGringotts } from '@spellbox/sdk';

const bank = getGringotts();

bank?.deposit(player, coins(5));
bank?.withdraw(player, coins(2, 8));
await bank?.transfer(player, 'AB12CD34', coins(25), 'rent for the flat above the Leaky Cauldron');
bank?.fee(coins(100));   // what the goblins would take on 100 Galleons
```

Każde wywołanie zwraca `{ ok: true, message }` lub `{ ok: false, reason }`, gotowe do pokazania graczowi. Kwotę podaj w całych knutach.

Eksport udostępnia też `quote(player, to, amount)` (odbiorca i koszt bez płatności), `statement(player, limit)` (operacje od najnowszej) oraz `open(player, tab)` (otwiera okienko). Zobacz [opis API](/api/gringotts#quote).

Żeby zapłacić komuś, kto może być offline, *bez* przelewu ze skrytki do skrytki (pensja, sprzedaż w sklepie, grzywna), użyj zamiast tego [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline) z rdzenia. Więcej na [stronie API Gringotta](/api/gringotts).

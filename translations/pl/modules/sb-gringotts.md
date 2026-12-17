---
source: 147fec7e56
---

# sb-gringotts

<div class="api-meta"><span class="tag server">Serwer</span></div>

Bank. Gdy opuścisz Hogwart, masz skrytkę, a to jest sposób, żeby z niej korzystać.

Wpisz `/gringotts`, żeby podejść do okienka (menu: wpłać, wypłać, wyślij pieniądze, wyciąg), albo używaj komend bezpośrednio.

Wysłane pieniądze lądują w skrytce drugiej osoby od razu, nawet jeśli jest offline, a jeśli jest w pobliżu, dostaje o tym sowę. Gobliny biorą małą działkę od przelewów, bo jakżeby inaczej.

## Jak działają przelewy

Wysyłasz na **identyfikator obywatela**, czyli stały identyfikator postaci. Swój każdy znajdzie przez `/me`.

```
/transfer AB12CD34 25g
```

- Opłata jest pobierana od nadawcy, ponad kwotę przelewu.
- Obie strony dostają linijkę na wyciągu.
- Jeśli druga postać nie istnieje albo jest jeszcze uczniem bez skrytki, nic z twojej nie wychodzi.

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
| `/gringotts` | Menu okienka. |
| `/deposit <amount>` | Z sakiewki do skrytki, np. `/deposit 5g 3s`. |
| `/withdraw <amount>` | Ze skrytki do sakiewki. |
| `/transfer <citizen id> <amount>` | Wysyła pieniądze do czyjejś skrytki. |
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

Każda z tych metod zwraca `{ ok: true, message }` albo `{ ok: false, reason }`, oba gotowe do pokazania graczowi.

Żeby zapłacić komuś, kto może być offline, *bez* przelewu ze skrytki do skrytki (pensja, sprzedaż w sklepie, grzywna), użyj zamiast tego [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline) z rdzenia. Więcej na [stronie API Gringotta](/api/gringotts).

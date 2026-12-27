---
source: b0177ca0e1
---

# Pieniądze

Tutaj płaci się galeonami, syklami i knutami. Żadnych dolarów, żadnych ułamków.

## Monety

| Moneta | Wartość |
| --- | --- |
| 1 galeon | 17 sykli (493 knuty) |
| 1 sykl | 29 knutów |
| 1 knut | najmniejsza moneta, jaka istnieje |

Pod maską **każda kwota to całkowita liczba knutów**. To właśnie dzięki temu nic się nigdy nie zaokrągla: nie ma czegoś takiego jak pół knuta, więc 5 galeonów podzielone na trzy nie zgubi po cichu monety.

Sam nigdy tego nie liczysz. SDK ma do tego pomocników:

```ts
import { coins, formatCoins, parseCoins, splitCoins } from '@spellbox/sdk';

const price = coins(2, 8);        // 2 Galleons, 8 Sickles -> 1218 Knuts
formatCoins(price);               // "2 Galleons, 8 Sickles"
formatCoins(price, 'short');      // "2G 8S"
parseCoins('5g 3s');              // 2552
splitCoins(2500);                 // { galleons: 5, sickles: 1, knuts: 6 }
```

Wszystkie są opisane na [stronie pomocników do pieniędzy](/api/money).

## Sakiewka i skrytka

Każda postać ma dwa konta:

- **`purse`** to monety, które nosi przy sobie.
- **`gringotts`** to jej skrytka w banku.

```ts
player.money.get('purse');                                   // balance in Knuts
player.money.add('gringotts', coins(50), 'Ministry bonus');  // true
player.money.remove('purse', coins(0, 3), 'Honeydukes: sweets'); // false if they can't afford it
player.money.set('purse', coins(20), 'staff reset');
```

`remove` nigdy nie pozwala, żeby saldo spadło poniżej zera. Zwraca `false` i nic nie zabiera, więc zwykle wystarczy taki wzorzec:

```ts
if (!player.money.remove('purse', price, 'Honeydukes: sugar quill')) {
  return player.notify(`That's ${formatCoins(price)}. Your purse is a little light.`, 'error');
}
player.items.add('sugar_quill', 1);
```

### Uczniowie nie mają jeszcze skrytki

Skrytka postaci u Gringotta otwiera się, gdy postać opuszcza Hogwart. Do tego czasu wszystko, co wpłacisz uczniowi na `gringotts`, ląduje zamiast tego w jego sakiewce. Nie musisz sam sprawdzać etapu, to dzieje się samo.

### Więcej kont

`purse` i `gringotts` to wartości domyślne. Dodaj własne w `core.json`, a od razu zadziałają wszędzie:

```json
"economy": { "accounts": ["purse", "gringotts", "house_cup_winnings"] }
```

## Zawsze podawaj powód

Ostatni argument każdego wywołania od pieniędzy to powód i nie jest opcjonalny.

Każda moneta, która się przesuwa, trafia do logu pieniędzy (tabela `sb_money_log`): kto, które konto, ile, saldo potem, kiedy i twój powód. Gdy właściciel serwera o drugiej w nocy szuka duplikacji, ten powód decyduje o tym, czy znajdzie ją w minutę, czy wcale.

Pisz powody, które człowiek zrozumie później: `'Honeydukes: sugar quill'`, a nie `'purchase'`.

```ts
const recent = await sb.money.history(player.citizenId, 10);
// [{ account: 'purse', delta: -87, balance: 9773, reason: 'Honeydukes: sugar quill', at: '...' }, ...]
```

## Płacenie komuś, kto jest offline

Czynsz, sprzedaż w sklepie, gdy właściciel śpi, przesyłka sową. `addOffline` działa niezależnie od tego, czy postać jest w grze, czy nie:

```ts
await sb.money.addOffline(citizenId, 'gringotts', coins(5), 'rent: flat above the Leaky Cauldron');
```

Ujemna kwota zamiast tego zabiera pieniądze. Zwraca `false`, jeśli się nie da (nie ma takiej postaci, nie ma takiego konta albo jest na nim za mało).

Jeśli po wylogowaniu trwa jeszcze zapis postaci, `addOffline` czeka na jego zakończenie przed zapisaniem płatności. Dzięki temu płatność nie przepada. Zwykle trwa to kilka milisekund.

Do porządnego przelewu ze skrytki do skrytki, z opłatą goblinów i notatką na obu wyciągach, użyj zamiast tego [`sb-gringotts`](/modules/sb-gringotts).

## Reagowanie na pieniądze

```ts
sb.on('player:moneyChanged', (player, account, balance, delta, reason) => {
  if (account === 'gringotts' && balance > coins(10_000)) {
    // somebody's doing well for themselves
  }
});
```

## Pieniądze w plikach configu

Wszędzie, gdzie plik configu chce kwoty, możesz ją zapisać na dwa sposoby:

| Piszesz | To znaczy |
| --- | --- |
| `25` | 25 galeonów |
| `"25g"` | 25 galeonów |
| `"5s"` | 5 sykli |
| `"2g 8s 14k"` | 2 galeony, 8 sykli, 14 knutów |

Komendy administracji czytają kwoty tak samo: `/givemoney 3 purse 5g 3s`.

## Skąd biorą się pieniądze od razu po instalacji

| Źródło | Kto | Domyślnie |
| --- | --- | --- |
| Pieniądze na start | Nowe postacie | 20 galeonów w sakiewce |
| Kieszonkowe | Uczniowie | 5 sykli co 15 minut |
| Pensje | Absolwenci z płatną pracą | Zależnie od stopnia, do skrytki co 15 minut |

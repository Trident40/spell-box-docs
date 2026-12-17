---
source: 8f4b31fad1
---

# Konta i identyfikatory Spell-Box

W Spell-Box są trzy identyfikatory i warto je sobie dobrze poukładać, bo użycie złego to klasyczny błąd.

| Identyfikator | Wygląda jak | Należy do | Trwa |
| --- | --- | --- | --- |
| **Identyfikator Spell-Box** | `SB-7KQ2MX` | Konta gracza | Na zawsze |
| **Numer sesji** | `3` | Gracza, który jest teraz online | Dopóki nie wyjdzie |
| **Identyfikator obywatela** | `AB12CD34` | Jednej postaci | Na zawsze |

Jedno konto ma kilka postaci. Jeden połączony gracz ma jeden numer sesji. Tak po prostu.

## Identyfikator Spell-Box

Każdy gracz ma konto Spell-Box ze stałym identyfikatorem w stylu `SB-7KQ2MX`. Postacie, role i cała reszta są przypięte do tego identyfikatora.

Tego używa administracja, gdy mówi o graczu, którego nie ma online, i tego powinny używać twoje zasoby do wszystkiego, co należy do *osoby*, a nie do jednej z jej postaci:

```ts
const account = sb.accounts.get(source);
account?.spellboxId;   // "SB-7KQ2MX"
account?.username;     // "nimbus2000", when the login screen is on
account?.sessionId;    // 3
account?.signedIn;     // true once they're past the login screen

player.data.accountId; // the same Spell-Box id, straight off a character
```

## Numery sesji

Każdy online dostaje też krótki numer: 1 dla pierwszego gracza, 2 dla następnego i tak dalej. Gdy ktoś wychodzi, jego numer się zwalnia i trafia do kolejnej osoby.

To ten numer administracja wpisuje w komendach, bo nikt nie chce pisać `SB-7KQ2MX` w środku sceny:

```
/givemoney 3 purse 5g
/points 12 +5 lovely wand work
```

Każdy gracz zobaczy swój przez `/id`. Komendy, które przyjmują gracza, biorą numer sesji albo identyfikator Spell-Box, a w twoim kodzie `sb.findPlayer(...)` robi to wyszukiwanie za ciebie (bierze też identyfikator obywatela):

```ts
const target = sb.findPlayer(args[0]);     // "3", "SB-7KQ2MX" or a citizen id -> their character
if (!target) return say('Nobody in play matches that.');
```

Jeśli potrzebujesz połączenia, a nie postaci (np. ktoś jest jeszcze na ekranie logowania), `sb.accounts.resolve(...)` da ci jego `source`.

::: warning Nigdy nie zapisuj numeru sesji
Za dziesięć minut oznacza kogoś innego. Dla postaci zapisuj identyfikator obywatela, a dla konta identyfikator Spell-Box.
:::

## Ekran logowania

ArcaneMP już sprawdza, z jakim plikiem klucza gracz wszedł, i tego nie da się podrobić przez sieć. Ale to wciąż plik na jego komputerze. Skopiujesz go i jesteś nim. Zgubisz go i twoje postacie przepadają.

Dlatego przy włączonym `accounts.login` (domyślnie jest włączone) gracze przechodzą przez pełnoekranowe logowanie przed wyborem postaci. Ten ekran to moduł [`sb-login`](/modules/sb-login).

- **Pierwsza wizyta:** wybierz nazwę konta, hasło i PIN.
- **Każda kolejna wizyta:** tylko PIN. Serwer już zna ten komputer.
- **Nowy komputer albo zgubiony plik klucza:** zaloguj się nazwą i hasłem, a od tej pory ten komputer będzie zapamiętany.
- **Zapomniany PIN:** hasło pozwala ustawić nowy.

<figure>
  <img src="/img/login-pin.jpg" alt="Ekran PIN-u" loading="lazy">
  <figcaption>Powrót na komputerze, który serwer zna: tylko PIN.</figcaption>
</figure>

### Jak to jest zabezpieczone

- Hasła i PIN-y są zapisywane jako solone hashe scrypt, nigdy jako tekst. Nikt z dostępem do bazy nie może ich odczytać, ty też nie.
- Błędne próby blokują konto na `lockMinutes`. Każda kolejna blokada trwa dwa razy dłużej, maksymalnie dobę, aż do udanego logowania.
- Jeden komputer zgadujący na wielu różnych nazwach też zostaje zablokowany.
- Kto nie odpuszcza, dostaje kicka.
- Łatwe PIN-y jak `1234` i `0000` są odrzucane.
- Jedno połączenie na konto naraz.
- Dopóki gracz się nie zaloguje, nie widzi nic z gry: żadnego świata, HUD-u, nicków nad głowami ani głosu.

Wszystkie liczby (długość PIN-u, liczba prób, czas blokady) są w [`core.json` pod `accounts`](/reference/config#accounts).

### Wyłączanie

Ustaw `accounts.login` na `false`, a gracze pójdą prosto do wyboru postaci. Dalej dostają identyfikator Spell-Box, powiązany z kontem ArcaneMP, więc nic innego się nie zmienia.

Możesz to włączyć później i niczego nie stracisz. Istniejący gracze po prostu wybiorą nazwę, hasło i PIN przy następnym wejściu.

## Narzędzia administracji

Z konsoli serwera albo w grze jako `/sbaccount ...` z uprawnieniem `admin.accounts`:

| Komenda | Co robi |
| --- | --- |
| `sbaccount info <who>` | Czy jest online, czy jest zablokowany i ile komputerów jest powiązanych. |
| `sbaccount unlock <who>` | Zdejmuje blokadę. |
| `sbaccount reset <who>` | Kasuje hasło i PIN. Przy następnym wejściu z komputera już powiązanego z kontem gracz wybiera nowe. |
| `sbaccount unlink <who>` | Zapomina każdy komputer powiązany z kontem, na wypadek gdy ktoś inny dorwał jego plik klucza. Następnym razem gracz loguje się nazwą i hasłem. |

`<who>` może być identyfikatorem Spell-Box, nazwą konta, identyfikatorem konta ArcaneMP albo numerem sesji.

## W twoim kodzie

```ts
// Everyone signed in, with or without a character yet
for (const source of sb.getConnected()) { /* ... */ }

// Find an account from whatever staff typed, online or not
const id = await sb.accounts.find('nimbus2000');   // -> "SB-7KQ2MX" or undefined

// React to people arriving and leaving
sb.on('account:connected', (source, accountId) => { /* signed in, no character yet */ });
sb.on('account:disconnected', (source, accountId) => { /* gone */ });

// Is the login screen on for this server?
sb.accounts.loginEnabled;
```

Pełna lista jest na [stronie API serwera](/api/server#accounts).

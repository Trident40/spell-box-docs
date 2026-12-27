---
source: 5e14fec721
---

# sb-login

<div class="api-meta"><span class="tag client">Klient</span></div>

Brama zamku. Pełnoekranowa strona logowania, która przykrywa grę, dopóki gracz nie wejdzie na swoje konto Spell-Box, a potem przekazuje go do wyboru postaci. Jest celowo całkowicie nieprzezroczysta: żadnego świata, HUD-u, nicków nad głowami ani czatu głosowego, dopóki nie wejdziesz.

<figure>
  <img src="/img/login-welcome.jpg" alt="Ekran powitalny Spell-Box" loading="lazy">
  <figcaption>Pierwsze, co widzi nowy gracz.</figcaption>
</figure>

## Co widzą gracze

- **Pierwsza wizyta:** „Księga Przyjęć”. Wybierz nazwę konta i hasło, potem PIN (wpisany dwa razy).
- **Powrót na tym samym komputerze.** Widzisz nazwę i klawiaturę PIN. Użyj myszy, klawiszy cyfr lub wklej PIN.
- **Na nowym komputerze:** zaloguj się nazwą i hasłem. Ten komputer zostanie zapamiętany.
- **Zapomniany PIN:** hasło, a potem nowy PIN.
- **Administracja zresetowała konto albo właśnie włączyłeś logowanie:** gracz zachowuje konto i postacie i tylko wybiera hasło i PIN.
- **Język:** wybór języka (mały globus) przełącza cały ekran (i resztę Spell-Box) na inny język. Wybór zapisuje się na koncie. Zobacz [Języki](/core/languages).

Po błędzie karta drży i podaje liczbę prób do blokady konta. Komunikat pojawia się pod właściwym polem (niedozwolona nazwa, krótkie hasło lub różne hasła). Pole potwierdzenia ostrzega o Caps Lock. Gdy sb-core odrzuci nazwę przy wpisywaniu PIN-u, wracasz do pierwszego kroku z wypełnionymi polami.

Cyfry, Backspace i Delete (czyści cały PIN) obsługują klawiaturę PIN. Enter zatwierdza, Tab przechodzi po polach i linkach, Escape cofa o krok. Po kilku błędach krótkie odliczanie rozdziela próby, żeby przy zwykłym użyciu uniknąć ostrzeżenia serwera o zbyt szybkim tempie. W dolnym rogu są numer sesji i identyfikator Spell-Box. Jest też link *Opuść serwer*.

Strona zajmuje mniej niż połowę poprzedniego rozmiaru i nie zawiera już obrazów herbów, więc pojawia się szybko podczas ładowania gry.

<figure>
  <img src="/img/login-register.jpg" alt="Księga Przyjęć" loading="lazy">
  <figcaption>Księga Przyjęć.</figcaption>
</figure>

## Config

Ten moduł nie ma configu. Zasady (długość PIN-u, blokady, czy nowi gracze w ogóle mogą się rejestrować) są w [`core.json` w `sb-core`, pod `accounts`](/reference/config#accounts), tak samo jak przełącznik, który wyłącza całość.

Przy wyłączonym `accounts.login` gracze widzą bramę przez chwilę, gdy wchodzą, a potem przechodzą prosto dalej.

Jak działają konta i jak są zabezpieczone, opisuje [strona o kontach](/core/accounts).

## Budowanie na nim

`sb-login` to tylko strona. Całe sprawdzanie dzieje się w `sb-core`, więc możesz podmienić ten zasób na własny wygląd, nie dotykając niczego, co ma znaczenie dla bezpieczeństwa.

`sb-core` wysyła do klienta `login`:

```ts
{
  screen: 'welcome' | 'pin' | 'setup' | 'done',
  username, spellboxId, sessionId,
  pin: { min, max }, passwordMin, allowRegistration,
}
```

Twoja strona odpowiada, wysyłając do serwera `spellbox:auth`:

```ts
{ id, action: 'register' | 'signin' | 'pin' | 'forgot' | 'setup', username?, password?, pin? }
```

A `sb-core` odpowiada na `spellbox:authr`:

```ts
{ id, ok, error?, field?, retryAfter? }
```

`error` zawiera komunikat dla gracza, a `field` wskazuje pole. Opcjonalne `retryAfter` podaje sekundy do odliczenia przed kolejną próbą.

Strona może numerować przez `rid` każde żądanie `auth` kierowane do własnego skryptu klienta. Odpowiedź `authResult` zwraca ten sam `rid`, co pozwala rozpoznać spóźnione odpowiedzi. Skrypt wysyła po jednym żądaniu. Drugie podczas oczekiwania dostaje pusty błąd.

::: tip Obejrzyj ekran bez uruchamiania gry
Otwórz `dist/ui/index.html?screen=pin` w zwykłej przeglądarce. Ekrany to `welcome`, `register`, `signin`, `pin`, `forgot`, `setup`, `choosepin` i `opening`.
:::

Jeśli piszesz własny, zrób jego widok jako `'gate'` przez [`createManagedView`](/build/client-and-ui), żeby tracił sterowanie w chwili, gdy postać się wczytuje.

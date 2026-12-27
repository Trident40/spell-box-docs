---
source: 74ae856ccf
---

# Okienko błędów

Gdy skrypt się psuje, nikt nie powinien musieć zgadywać. Spell-Box od razu pokazuje błąd graczowi w czerwonym okienku w lewym górnym rogu i daje mu sposób, żeby jednym kliknięciem skopiować całość i wysłać ją tobie.

<img src="/img/error-boxes.jpg" alt="Czerwone okienka błędów w lewym górnym rogu" loading="lazy">

Każde okienko mówi, który zasób się zepsuł, gdzie (skrypt klienta, skrypt serwera albo strona interfejsu), jaki to błąd, i podaje krótki numer w stylu `C-7K2M9Q`. Konsola twojego serwera wypisuje ten sam błąd pod tym samym numerem, więc gracz może wkleić „C-7K2M9Q”, a ty go znajdziesz.

## Kopiowanie błędu

Okienka nigdy nie zabierają myszy, więc nie przeszkadzają w grze. Żeby w któreś kliknąć, gracz naciska **F10** (albo wpisuje `/errors`) i otwiera się dziennik błędów:

<img src="/img/error-log.jpg" alt="Dziennik błędów, z jednym skopiowanym błędem i jednym pokazującym stack" loading="lazy">

Kliknięcie błędu kopiuje do schowka taki raport:

````
```
Spell-Box error report (C-7K2M9Q)
Where:   sb-inventory, client script (satchel)
Error:   TypeError: Cannot read properties of undefined (reading 'slot')
Seen:    4 times, first 2026-12-17 00:58:12, last 2026-12-17 00:59:40
Player:  session 4, SB-7KQ2MX, character CIT10293
Version: Spell-Box 0.2.28, ArcaneMP 1.18.2
Stack:
  at useItem (sb-inventory/dist/client.js:212:18)
  at Object.use (sb-inventory/dist/client.js:240:5)
```
````

Blok kodu łatwo wkleisz na Discordzie. **Kopiuj wszystko** kopiuje wszystkie błędy z dziennika, **Szczegóły** pokazują stos wywołań, a **Esc** lub ponowne F10 zamyka dziennik.

Klawisze **↑** i **↓** przechodzą między błędami, **Home** i **End** do pierwszego i ostatniego. **Enter** kopiuje bieżący błąd, **→** i **←** pokazują i ukrywają szczegóły. Gracze mogą zmienić klawisz w ustawieniach sterowania pod nazwą twojego serwera. Gdy dziennik jest otwarty, menu pauzy jest zablokowane, więc Esc zamyka tylko dziennik.

## Co jest łapane

Wszystko w każdym zasobie `sb-*`, bez żadnej pracy z twojej strony:

| Gdzie | Co |
| --- | --- |
| Skrypty klienta | Wszystko zalogowane przez `console.error`, handlery `Events.on`, które rzucają wyjątek albo odrzucają promise, timery, które rzucają wyjątek. |
| Strony interfejsu | Błędy skryptów i nieobsłużone odrzucenia promise na każdej stronie zbudowanej na `@spellbox/ui-kit`. |
| Skrypty serwera | Komendy, callbacki, listenery `sb.on`, timery `sb.every`, wszystko zalogowane przez `sb.logger(...).error` i błędy, których nic nie złapało. |

Błąd serwera, który należy do gracza (zepsuła się jego komenda, nie powiódł się jego callback), trafia do tego gracza. Taki, który nie należy do nikogo, jak timer, trafia do administracji, która jest online.

Twoje własne zasoby mogą dołączyć jedną linijką. Zobacz niżej [łapanie własnych błędów](#your-own-resources).

## Mniej hałasu

- Ten sam błąd po raz kolejny to to samo okienko z licznikiem (`×20`), a nie dwadzieścia okienek.
- Okienka znikają po `fadeSeconds` (domyślnie 12). Cienka linia na dole pokazuje, ile czasu zostało.
- Naraz widać tylko `maxOnScreen` okienek (3), najnowsze na górze. Starsze dalej są w dzienniku.
- Konsola wypisuje błąd najwyżej raz na minutę, a potem mówi, ile razy jeszcze wystąpił.
- Klient może wysłać tylko ograniczoną liczbę błędów na sekundę i nigdy tego samego częściej niż dwa razy na minutę.

## Czego gracze nigdy nie zobaczą

Błędy mogą zawierać rzeczy, których nikt spoza twojego serwera nie powinien czytać, dlatego są dwie warstwy.

**Błędy serwera są dla graczy streszczane.** Domyślnie gracz spoza administracji widzi „Coś poszło nie tak na serwerze” z numerem i komendą, która się zepsuła, ale nigdy treść błędu ani stack. Administracja i ty widzicie prawdziwy błąd.

**Wszystko, co widzi gracz, jest czyszczone.** Ścieżki folderów serwera są skracane do zasobu (`sb-core/dist/server.js:120`), a hasła, tokeny, connection stringi (`mysql://user:pass@...`), zapisane hashe i adresy IP są wymazywane. To dotyczy też administracji.

Pełny, nieoczyszczony błąd jest zawsze tylko w konsoli twojego serwera.

## Ustawienia

Pod `errors` w `sb-core/config/core.json`:

```json
"errors": {
  "enabled": true,
  "show": "everyone",
  "serverDetail": "staff",
  "serverErrorsToStaff": true,
  "logClientErrors": true,
  "fadeSeconds": 12,
  "maxOnScreen": 3
}
```

| Ustawienie | Domyślnie | Co robi |
| --- | --- | --- |
| `enabled` | `true` | Włącza albo wyłącza całość. |
| `show` | `"everyone"` | Kto widzi okienka i dziennik: `everyone`, `staff` (gracze z `admin.errors`) albo `off`. Twoja konsola i tak dostaje każdy błąd. |
| `serverDetail` | `"staff"` | Kto widzi prawdziwą treść błędów serwera. `everyone` pokazuje ją, oczyszczoną, również graczom. |
| `serverErrorsToStaff` | `true` | Błędy serwera, które nie należą do jednego gracza, trafiają do administracji online. |
| `logClientErrors` | `true` | Wypisuje błędy klientów i stron graczy w twojej konsoli, razem z tym, kto je miał. |
| `fadeSeconds` | `12` | Jak długo okienko zostaje, maksymalnie 600. `0` trzyma je, dopóki dziennik nie zostanie otwarty. |
| `maxOnScreen` | `3` | Liczba okienek naraz na ekranie, od 1 do 8. |

„Administracja” oznacza uprawnienie `admin.errors`. Mają je właściciele i domyślna rola `admin`.

## Komendy

| Komenda | Kto | Co robi |
| --- | --- | --- |
| `/errors` | Każdy | Otwiera twój dziennik błędów. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | Tworzy niegroźny testowy błąd, żebyś zobaczył, jak to wszystko działa. Bez argumentu robi wszystkie trzy. |
| `sberrors` | Konsola serwera | Ostatnie 15 błędów z numerami. |
| `sberrors <ref>` | Konsola serwera | Jeden błąd w całości, razem ze stackiem. |

## Twoje własne zasoby

**Skrypty klienta:** jedna linijka na samej górze.

```ts
import { catchErrors } from '@spellbox/sdk';
catchErrors('honeydukes');
```

Twoje błędy pokazują się teraz z etykietą `honeydukes`. Nie zmienia to nic w tym, jak działa twój kod: błędy są dalej rzucane dokładnie tak jak wcześniej. Zwraca funkcję do błędów, które łapiesz, ale i tak chcesz pokazać:

```ts
const report = catchErrors('honeydukes');
report({ message: 'The shop had no stock list', context: 'shop' });
```

**Strony:** jeśli twoja strona używa `@spellbox/ui-kit` i otwierasz ją przez [`createManagedView`](/api/views-and-focus), jej błędy są już łapane.

**Skrypty serwera:** błędy w twoich komendach, callbackach i listenerach `sb.on` są zgłaszane za ciebie, tak samo jak wszystko, co logujesz przez `sb.logger('honeydukes').error('restock failed', err)`. Do całej reszty:

```ts
sb.errors.report(err, { source: player.source, context: 'restock' });
```

Z `source` widzi to ten gracz. Bez niego widzi administracja. Zwraca numer błędu.

Nie używasz API Spell-Box w tym pliku? `reportServerError('honeydukes', err)` z SDK robi to samo i nic nie robi, jeśli `sb-core` nie działa.

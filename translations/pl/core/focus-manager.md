---
source: 29f588f251
---

# Menedżer fokusu

To część rdzenia, która decyduje, który ekran ma mysz i klawiaturę. Jeśli nigdy nie budujesz własnego widoku webowego, możesz tę stronę pominąć. Jeśli budujesz, przeczytaj ją najpierw. Oszczędzi ci to okropnego popołudnia.

## Jaki problem rozwiązuje

ArcaneMP pozwala dowolnemu zasobowi ustawić fokus na widoku webowym, co daje tej stronie kursor i klawiaturę. Fokus łatwo wziąć i bardzo łatwo zapomnieć go oddać. Jedno przegapione „unfocus” na jednej ścieżce kodu i gracz stoi w zamku z kursorem na ekranie i postacią, która nie chce się ruszyć.

Gdy piętnaście zasobów otwiera ekrany, „wszyscy, pamiętajcie proszę o unfocus” to nie jest plan. Dlatego w Spell-Box nikt sam niczego nie fokusuje. Każdy ekran prosi jednego menedżera, a menedżer zawsze odbiera sterowanie z powrotem.

## Zasady

**Sterowanie ma naraz tylko jeden widok.** Jeśli otwarte są dwa ekrany, ma je ten z wyższym `zIndex`. Gdy on się zamknie, drugi je odzyskuje.

**Sterowanie zawsze wraca do gry.** Gdy zamyka się ostatni ekran, każdy widok Spell-Box traci fokus, a potem jeszcze kilka razy przez kolejne sekundy, na wypadek gdyby gra to przegapiła.

**Postać w grze wygrywa z ekranem sprzed gry.** Logowanie i wybór postaci to „bramy”. W chwili, gdy postać się wczytuje, każda brama traci sterowanie, nawet taka, która zapomniała się zamknąć.

**Strona, która po zamknięciu dalej dostaje sterowanie, zostaje przyłapana.** Strony zgłaszają klawisze i kliknięcia, które dostają. Jeśli zamknięta strona dalej je dostaje, fokus zostaje jej znowu odebrany. Jeśli to się powtarza, widok jest wyrzucany i budowany od nowa.

**Żadnych blokad sterowania.** Spell-Box nigdy nie wywołuje `Game.lockControls`. Widok z fokusem i tak ma już sterowanie, a blokada to jeszcze jedna rzecz, którą można zostawić.

## Bramy i ekrany

Każde przejęcie sterowania jest jednego z dwóch rodzajów:

| Rodzaj | Do czego | Co w nim szczególnego |
| --- | --- | --- |
| `'gate'` | Rzeczy, które istnieją tylko, zanim postać jest w grze: logowanie, wybór postaci. | Odbierane automatycznie, gdy postać się wczytuje. |
| `'screen'` | Wszystko, co gracz otwiera w trakcie gry: menu, torba, twój sklep. | Trzymane, dopóki go nie oddasz. |

## Jak tego używać: `createManagedView`

Nie rozmawiasz z menedżerem bezpośrednio. Tworzysz swój widok przez `createManagedView` z SDK, zamiast `Web.createView`, a on prowadzi tę rozmowę za ciebie.

```ts
import { createManagedView, getSpellBoxClient } from '@spellbox/sdk';

const view = createManagedView(getSpellBoxClient(), {
  resource: 'honeydukes',
  name: 'shop',
  zIndex: 30,
  url: 'fw://resources/honeydukes/dist/ui/index.html',
  onRevoked: () => view.emit('close'),   // the manager took input back, so close your screen
});

view.on('buy', ({ item }) => { /* from the page, payload already parsed */ });
view.emit('stock', stock);               // to the page, held until the page says 'ready'

view.take('screen', 'sweet shop');       // the mouse and keyboard are yours
view.give();                             // ...and back to the game. Calling it twice is fine.
```

To cały taniec: `take`, gdy otwierasz, `give`, gdy zamykasz.

::: danger Dwie rzeczy, których nie robić
Nie wywołuj sam `Web.focusView` i nie wywołuj `Game.lockControls`. Obie omijają menedżera i obie to dokładnie sposób, w jaki kursory się zacinają.
:::

Pełny przewodnik, łącznie ze stroną po stronie UI, jest w [Skrypty klienta i widoki webowe](/build/client-and-ui).

## Co musi robić twoja strona

Dwie drobne rzeczy:

1. Wysłać `ready`, gdy się wczyta. Do tego czasu wszystko, co wysyłasz przez `emit`, czeka w kolejce.
2. Używać `send` i `on` z `@spellbox/ui-kit`. Kit po cichu robi zgłaszanie, na którym polega menedżer: mówi, kiedy strona dostaje klawisz albo kliknięcie, i puszcza każde aktywne pole tekstowe, gdy dostanie informację, że ekran się zamknął.

```ts
import { on, send } from '@spellbox/ui-kit';

on('stock', (stock) => render(stock));
send('ready');
```

## Gdy kursor jednak utknie: `sbcheck`

Wpisz `sbcheck` w konsoli serwera (albo `sbcheck 3` dla gracza z numerem sesji 3). Pyta grę gracza i wypisuje, co znalazł, prostymi słowami:

```
Input: HELD. honeydukes/shop holds the mouse and keyboard (screen: sweet shop).
Movement keys last reached the game: 42s ago | Control lock: no | Chat open: no
  sb-ui/hud (view 1): closed, visible, last key/click never
  honeydukes/shop (view 4): HAS INPUT, visible, last key/click 3s ago
```

Od razu widzisz, który zasób ma sterowanie i dlaczego. Gracze mogą wpisać `/sbcheck` na czacie, żeby dostać ten sam raport, co przydaje się przy zgłaszaniu błędów.

Gdy wszystko jest w porządku, też to mówi:

```
Input: Spell-Box holds nothing. No screen is open, no page has the keyboard, no control lock.
```

Jeśli raport pokazuje blokadę sterowania, należy ona do zasobu spoza Spell-Box.

Klienci też pilnują sami siebie. Jeśli postać się wczyta, a kilka sekund później coś dalej trzyma sterowanie, klient mówi o tym serwerowi i w twojej konsoli pojawia się ostrzeżenie, bez niczyjej prośby.

## API niskiego poziomu

Jeśli piszesz coś nietypowego i `createManagedView` nie pasuje, sam menedżer jest pod `getSpellBoxClient().focus`: `register`, `claim`, `release`, `stray`, `unregister` i `report`. Jest opisany na stronie [zarządzane widoki i fokus](/api/views-and-focus#the-focus-manager). W dziewięciu przypadkach na dziesięć chcesz jednak zarządzany widok.

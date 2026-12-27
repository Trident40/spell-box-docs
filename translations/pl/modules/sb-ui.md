---
source: 124a6b6adf
---

# sb-ui

<div class="api-meta"><span class="tag client">Klient</span><span class="tag">Serwer</span></div>

Wszystko, co widzisz podczas gry: HUD, powiadomienia, menu boczne, wpisywanie tekstu i pasek postępu. Jeden widok webowy w północno-złotym stylu Spell-Box. `sb-core` mówi mu, co pokazać, a on odsyła odpowiedzi. Serwer wysyła każdemu graczowi jego ustawienia HUD-u i filtruje listę osób mówiących w pobliżu.

<figure>
  <img src="/img/hud.jpg" alt="HUD Spell-Box u uczennicy: lokalizacja, zegar, karta z imieniem, sakiewka, trwająca lekcja, zdrowie i oddech" loading="lazy">
  <figcaption>Trzecioroczna w drodze na Zaklęcia.</figcaption>
</figure>

## HUD

**Prawy górny róg**

- **Miejsce i czas.** Minimapa wskazuje zamek Hogwart i piętro, Hogsmeade lub wyżyny. Gdy [`sb-school`](/modules/sb-school#the-school-day) steruje czasem gry, obok widać zamkowy zegar ze słońcem lub księżycem. Ikony zmieniają się o świcie i zmierzchu.
- **Karta z imieniem.** Pod imieniem i numerem sesji (tym, który wpisujesz w komendach) widzisz jeden dyskretny wiersz. U uczniów pokazuje dom i rok („Ravenclaw · Rok 3”), a u dorosłych zawód i oznaczenie **Na służbie**. Chcesz przywrócić herb? Za pomocą [`house.style`](#the-house-line) dodasz mały herb obok tego wiersza.
- **Sakiewka.** Galeony, sykle i knuty. Przy wpływie licznik rośnie, a różnica unosi się jako „+ 3S”. Przy wydatku odlicza w dół na czerwono. Dorośli widzą niżej skrytkę w banku Gringotta.
- **Śledzenie.** Inne zasoby wyświetlają wiersze z odliczaniem. `sb-school` pokazuje lekcję, obiad, czas wolny i ciszę nocną. Wiersze wsuwają się i wysuwają. Własne dodasz według [poniższej instrukcji](#putting-things-on-the-tracker).

**Na dole pośrodku**, z dala od minimapy gry

- **Twoje zaklęcia.** Nad paskiem zdrowia widzisz w jednym rzędzie cztery przypisane zaklęcia, a obok numer zestawu (od I do IV). Podczas odnawiania zaklęcia jego ikona przygasa, a cienki pasek pod nią ponownie się wypełnia. Ten rząd zastępuje romb zaklęć z gry, który jest [domyślnie ukryty](#the-game-s-own-hud).
- **Zdrowie**, prosto z gry. Trafienie zostawia blady ślad, który po chwili znika, leczenie świeci, a przy ćwierci albo mniej serce bije, a krawędzie ekranu pulsują na czerwono.
- **Oddech** (wytrzymałość). Własny mechanizm Spell-Box: sprint, skoki i uniki go zużywają, a wraca, gdy przestaniesz. Wyczerpiesz go do zera i masz **zadyszkę**, bez sprintu, dopóki nie wróci mniej więcej jedna trzecia. Chowa się, gdy jest pełny.
- **Miotła i wierzchowiec.** Wskaźnik przyspieszenia miotły podczas lotu i zdrowie twojego hipogryfa albo testrala podczas jazdy.
- Mały znak Spell-Box pod wskaźnikami albo nazwa twojego serwera.

<figure>
  <img src="/img/hud-adult.jpg" alt="HUD aurora na służbie, lecącego na miotle" loading="lazy">
  <figcaption>Auror na patrolu, na miotle.</figcaption>
</figure>

Po upadku ekran ciemnieje i widzisz **Ciężko ranny**, aż wstaniesz. Karta blednie, zostaje tylko zdrowie. Znikają wskaźniki oddechu, miotły i wierzchowca. HUD znika podczas pauzy, wyboru postaci i na ekranach używających `createManagedView`, takich jak torba czy sklep. Boczne menu przesuwa kartę, a pole tekstowe przyciemnia HUD. Skala zależy od wysokości ekranu, a na wąskich ekranach również od szerokości.

Gdy idziesz pieszo z pełnym zdrowiem i oddechem, bez zmian w sakiewce i śledzeniu, wskaźniki i karta bledną po `fadeWhenIdle` sekundach. Wracają przy pierwszej zmianie.

Pasek postępu pozostaje nad wskaźnikami i podnosi się z nimi podczas jazdy. Powtórzenie widocznego powiadomienia zwiększa jego licznik (×3).

<figure>
  <img src="/img/hud-low.jpg" alt="Mało zdrowia, zadyszka, jazda na testralu" loading="lazy">
  <figcaption>Mało zdrowia i brak tchu, na testralu.</figcaption>
</figure>

## Czat głosowy

Gdy mówisz, pod kartą twojej postaci pojawia się złota fala dźwiękowa. Jeśli gra podaje zasięg twojego głosu, widzisz też napis Szept, Zwykły głos lub Krzyk. Na liście poniżej zobaczysz do czterech osób mówiących w pobliżu, zaczynając od najbliższej. Widzisz tylko postacie z tego samego obszaru i świata wirtualnego co ty, które są w zasięgu słuchu i które faktycznie słyszysz. Wyciszone osoby nie pojawiają się na liście.

Oba ustawienia są domyślnie włączone, nawet jeśli masz starszą wersję pliku `config/hud.json`. Ustaw `voice.nearby` na `false`, aby ukryć imiona, lub `voice.show` na `false`, aby ukryć cały wskaźnik. Te ustawienia wpływają tylko na HUD.

## Config

`config/hud.json`, zapisywany z wartościami domyślnymi przy pierwszym starcie. Każde ustawienie jest w [dokumentacji configu](/reference/config#hud-json).

```json
{
  "health": { "show": true, "numbers": true, "lowAt": 25 },
  "stamina": { "enabled": true, "max": 100, "sprintPerSecond": 12, "jumpCost": 6, "dodgeCost": 10, "regenPerSecond": 18, "regenDelay": 1.2, "windedBelow": 30 },
  "mounts": true,
  "location": true,
  "clock": true,
  "tracker": true,
  "session": true,
  "brand": { "show": true, "text": "" },
  "scale": 1,
  "vitals": "bottom-centre",
  "crests": "crests/{house}.webp",
  "house": { "style": "text" },
  "spells": "auto",
  "voice": { "show": true, "nearby": true },
  "hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false },
  "fadeWhenIdle": 12
}
```

Kilka, które warto znać:

- `brand.text` to miejsce na nazwę twojego serwera.
- `stamina.enabled: false` wyłącza wskaźnik oddechu i oddaje sprint z powrotem grze.
- `vitals: "bottom-left"` przenosi wskaźniki do rogu, jeśli twoi gracze wyłączają minimapę.
- `house.style` określa sposób wyświetlania domu ucznia. Do wyboru masz `"text"`, `"crest"` i `"off"`. Zobacz [wiersz z nazwą domu](#the-house-line).
- `crests` wskazuje ścieżkę do herbów domów przy ustawieniu `house.style: "crest"`. Musi ona zawierać `{house}`. Domyślnie sb-ui korzysta z czterech herbów z katalogu `dist/ui/crests/`, tych samych co przy wyborze i tworzeniu postaci. Zastąp je własnymi plikami albo podaj adres. Jeśli obraz się nie wczyta, zobaczysz rysunek tarczy.
- `hideGameHud` ukrywa pasek zdrowia i romb zaklęć z gry, ponieważ zastępują je elementy Spell-Box. Zobacz [oryginalny HUD gry](#the-game-s-own-hud).
- `spells` steruje wyświetlaniem rzędu przypisanych zaklęć. Przy ustawieniu `"auto"` rząd pojawia się, gdy gra nie wyświetla rombu zaklęć. Wartość `true` zawsze pokazuje rząd, a `false` zawsze go ukrywa.
- `fadeWhenIdle` określa czas do przygaszenia karty i wskaźników (0-600 sekund). Przy `0` pozostają w pełni widoczne.

### Wiersz z nazwą domu

Zdaniem testerów duży herb na karcie z imieniem za bardzo rzucał się w oczy. Teraz nazwa domu zajmuje jeden wiersz pod imieniem.

| `house.style` | Co widzi uczeń |
| --- | --- |
| `"text"` (domyślnie) | `Ravenclaw · Year 3` i wąska wstążka w kolorze domu wzdłuż krawędzi karty. |
| `"crest"` | Ten sam wiersz z małym herbem obok. |
| `"off"` | Tylko `Year 3`, bez informacji o domu. |

Przed Ceremonią Przydziału widnieje tu `Year 1 · awaiting the Sorting`. Dorośli skończyli już szkołę. Niezależnie od stylu w tym wierszu widzą swój zawód lub napis „Między pracami”, nigdy nazwę domu.

<figure>
  <img src="/img/hud-house.png" alt="Karta z nazwą domu w wierszu pod imieniem oraz wariant z małym herbem obok nazwy" loading="lazy">
  <figcaption>Po lewej "text", po prawej "crest".</figcaption>
</figure>

### Oryginalny HUD gry

Wskaźniki i rząd zaklęć Spell-Box zastępują pasek zdrowia i romb zaklęć z gry, dlatego oryginalne elementy są domyślnie ukryte.

```json
"hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false }
```

- `health` i `spells` to osobne przełączniki. Wyłącz `spells`, aby przywrócić romb z gry. Przy ustawieniu `"spells": "auto"` rząd zaklęć Spell-Box wtedy znika, więc nigdy nie widzisz obu naraz.
- `groups` ukrywa inne elementy, jeśli podasz ich dokładne nazwy używane przez grę.
- `useGameSettings` to rozwiązanie awaryjne, domyślnie wyłączone. Więcej o nim przeczytasz poniżej.

Gra wyświetla elementy HUD-u w nazwanych grupach i sama decyduje, jakie grupy istnieją. Moduł sb-ui pobiera z gry ich listę i ukrywa te, których nazwy wskazują na pasek zdrowia lub romb zaklęć. Pomija grupy o nazwach sugerujących pasek przeciwnika, naukę zaklęcia, koło narzędzi lub minimapę. Moduł sb-ui ukrywa grupy bez zmiany ustawień HUD-u gracza. Po rozłączeniu gracza gra znosi to ograniczenie.

Po wczytaniu postaci konsola klienta pokazuje, które grupy udało się znaleźć i które zostały ukryte.

```
[sb-ui] the game's HUD groups: Minimap, PlayerHealth, SpellLoadout, ... Hidden: PlayerHealth, SpellLoadout.
```

Jeśli żadna nazwa nie sugeruje paska zdrowia ani zaklęć, w tym samym wierszu zobaczysz taką informację. Wybierz właściwe nazwy z listy i wpisz je w `groups`. Jeśli gra rzeczywiście nie ma takich grup, opcja `"useGameSettings": true` wyłącza te elementy w ustawieniach HUD-u gracza i przywraca ustawienia po wyjściu postaci z gry. Domyślnie opcja jest wyłączona, ponieważ gra może zapisać zmienione ustawienia, zanim zostaną przywrócone.

::: tip Aktualizacja z wersji 0.2.36 lub wcześniejszej
W pliku `hud.json` masz `"hideGameHud": []`. Pusta lista była dawną wartością domyślną, więc teraz odpowiada nowej. Pasek zdrowia i zaklęcia z gry są ukryte. Jeśli na liście są dodane przez ciebie nazwy grup, nadal ukryte będą tylko te grupy. Aby pozostawić HUD gry bez zmian, ustaw `"hideGameHud": { "health": false, "spells": false }`.
:::

### Małe obciążenie

HUD odczytuje stan gry dziesięć razy na sekundę podczas sprintu, łapania oddechu, jazdy lub tuż po trafieniu. Zwykle pięć razy, a w pauzie rzadziej. Oddech zależy od rzeczywistego czasu między odczytami, niezależnie od liczby klatek.

Strona dostaje tylko zmiany i aktualizuje istniejące elementy. Animacje zmieniają jedynie pozycję i przezroczystość, bez rozmycia tła. Po odbudowie strona od razu odzyskuje wskaźniki, ustawienia i śledzenie.

## Jak tego używać

Przeważnie w ogóle nie wywołujesz `sb-ui`. Wywołujesz gracza z serwera, a `sb-ui` to rysuje:

```ts
player.notify('The owl post has arrived.', 'info');

const pick = await player.ui.menu('Honeydukes', [
  { label: 'Sugar Quill', description: '3 Sickles', value: 'sugar_quill' },
  { label: 'Chocolate Frog', description: '5 Sickles', value: 'chocolate_frog' },
], 'Sweets for every occasion');

const name = await player.ui.input('Name your owl', 'Name', 'Hedwig');
const done = await player.ui.progress('Wrapping it up...', 3000);
```

W kodzie klienta używaj bezpośrednio jego eksportu:

```ts
import { getSpellBoxUi } from '@spellbox/sdk';

getSpellBoxUi()?.notify('Sweets!', 'success');
```

Wszystko, co jest w eksporcie, znajdziesz na [stronie API UI](/api/ui).

### Wrzucanie rzeczy na tracker

```ts
player.ui.track('honeydukes:shift', {
  title: 'Shift at Honeydukes',
  detail: 'Restock the shelves',
  icon: 'briefcase',
  endsInMs: 20 * 60_000,
});

player.ui.track('honeydukes:shift', null); // take it off
```

Ten sam klucz, ta sama linijka: wysłanie go ponownie ją zastępuje. Z `startsInMs` odlicza do początku, potem do końca, a chwilę po zakończeniu znika. Ikoną może być dowolny z [glifów](/build/glyphs) Spell-Box po nazwie (`bell`, `book`, `goblet`, `hourglass`, `case`, `potion`...); nazwa, której nie zna, pokazuje gwiazdkę. Naraz widać do czterech linijek.

## Elementy

| Element | Do czego służy |
| --- | --- |
| HUD | Kim jesteś, twoja sakiewka, zdrowie, oddech, gdzie jesteś, godzina i co się teraz dzieje. Aktualizuje się sam. |
| Powiadomienia | Cztery rodzaje, `info`, `success`, `warning` (lub `warn`) i `error`. Kolejne identyczne wiadomości podczas wyświetlania dostają licznik ×2, ×3. |
| Menu | Lista z tytułem. Wybierz myszą, strzałkami, Home/End i Enter lub zamknij listę. |
| Wpisywanie tekstu | Jedna linijka tekstu z etykietą. |
| Pasek postępu | Pasek z czasem, który gracz może anulować. |

## Po swojemu

Możesz zmienić jego wygląd albo wyrzucić go i napisać własny. Jeśli go podmieniasz, zachowaj eksport `ui` (`notify`, `menu`, `input`, `progress`, `cancelProgress`, `track`), żeby cała reszta dalej działała, i nasłuchuj tych wiadomości z klienta `sb-core`:

| Wiadomość | Co zrobić |
| --- | --- |
| `notify` | Pokaż dymek: `{ message, kind }`. |
| `ui` | Serwer czeka na menu, wpisanie tekstu albo pasek postępu. Odpowiedz przez `getSpellBoxClient().respond(id, value)`. |
| `characters` | Wybór postaci jest otwarty, więc schowaj swój HUD. |
| `hud:track` | Linijka trackera: `{ key, title, detail?, icon?, startsInMs?, endsInMs? }` albo `{ key, off: true }`. |
| `hud:clock` | Czas gry: `{ minute, perSecond }`, minuty po północy i minuty gry na prawdziwą sekundę. |
| `sb-ui:hud` | Config samego sb-ui i numer sesji gracza. |

Dane gracza przychodzą przez `getSpellBoxClient().onPlayerData(...)`.

```ts
const client = getSpellBoxClient();

client.on('notify', ({ message, kind }) => showToast(message, kind));
client.on('ui', async (request) => {
  // request is { id, kind: 'menu' | 'input' | 'progress', ...whatever that kind needs }
  const answer = await drawIt(request);
  client.respond(request.id, answer);
});
client.onPlayerData((data) => drawHud(data));
```

Zrób swój widok przez [`createManagedView`](/build/client-and-ui), żeby wejście było obsługiwane jak należy.

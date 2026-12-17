---
source: 0003582e1d
---

# sb-ui

<div class="api-meta"><span class="tag client">Klient</span><span class="tag">Serwer</span></div>

Wszystko, co widzisz podczas gry: HUD, powiadomienia, menu boczne, wpisywanie tekstu i pasek postępu. Jeden widok webowy w północno-złotym stylu Spell-Box. `sb-core` mówi mu, co pokazać, a on odsyła odpowiedzi. Jego serwerowa połowa tylko czyta `config/hud.json` i przekazuje go do HUD-u każdego gracza.

<figure>
  <img src="/img/hud.jpg" alt="HUD Spell-Box u uczennicy: lokalizacja, zegar, karta z imieniem, sakiewka, trwająca lekcja, zdrowie i oddech" loading="lazy">
  <figcaption>Trzecioroczna w drodze na Zaklęcia.</figcaption>
</figure>

## HUD

**Prawy górny róg**

- **Gdzie i kiedy.** Zamek Hogwart (i które piętro), Hogsmeade albo Wyżyny, odczytane z minimapy gry. Obok zegar zamkowy, gdy [`sb-school`](/modules/sb-school#the-school-day) steruje czasem gry, ze słońcem w dzień i księżycem w nocy.
- **Karta z imieniem.** Herb domu (własna grafika herbów Spell-Box, do podmiany przez [`crests`](#config)), imię, numer sesji (ten, który ludzie wpisują w komendach), a pod tym dom i rok albo, u dorosłych, praca i oznaczenie **Na służbie**.
- **Sakiewka.** Galeony, sykle i knuty. Pieniądze, które wpływają, błyskają i odpływają w górę jako „+ 3S”; pieniądze, które wypływają, robią to samo na czerwono. Dorośli widzą pod spodem swoją skrytkę u Gringotta.
- **Tracker.** Linijki z odliczaniem, które inne zasoby trzymają na ekranie. `sb-school` wrzuca tam trwającą lekcję, potem obiad, czas wolny i ciszę nocną. Twój zasób też może, zobacz [niżej](#putting-things-on-the-tracker).

**Na dole pośrodku**, z dala od minimapy gry

- **Zdrowie**, prosto z gry. Trafienie zostawia blady ślad, który po chwili znika, leczenie świeci, a przy ćwierci albo mniej serce bije, a krawędzie ekranu pulsują na czerwono.
- **Oddech** (wytrzymałość). Własny mechanizm Spell-Box: sprint, skoki i uniki go zużywają, a wraca, gdy przestaniesz. Wyczerpiesz go do zera i masz **zadyszkę**, bez sprintu, dopóki nie wróci mniej więcej jedna trzecia. Chowa się, gdy jest pełny.
- **Miotła i wierzchowiec.** Wskaźnik przyspieszenia miotły podczas lotu i zdrowie twojego hipogryfa albo testrala podczas jazdy.
- Mały znak Spell-Box pod wskaźnikami albo nazwa twojego serwera.

<figure>
  <img src="/img/hud-adult.jpg" alt="HUD aurora na służbie, lecącego na miotle" loading="lazy">
  <figcaption>Auror na patrolu, na miotle.</figcaption>
</figure>

Gdy padniesz, ekran ciemnieje i pokazuje **Ciężko ranny**, dopóki nie wstaniesz. Cały HUD znika, gdy otwarte jest menu pauzy gry, gdy widać ekran postaci i gdy na wierzchu jest ekran innego zasobu (torba, sklep: cokolwiek, co zajmuje ekran przez `createManagedView`), a do tego skaluje się z wysokością ekranu.

<figure>
  <img src="/img/hud-low.jpg" alt="Mało zdrowia, zadyszka, jazda na testralu" loading="lazy">
  <figcaption>Mało zdrowia i brak tchu, na testralu.</figcaption>
</figure>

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
  "hideGameHud": []
}
```

Kilka, które warto znać:

- `brand.text` to miejsce na nazwę twojego serwera.
- `stamina.enabled: false` wyłącza wskaźnik oddechu i oddaje sprint z powrotem grze.
- `vitals: "bottom-left"` przenosi wskaźniki do rogu, jeśli twoi gracze wyłączają minimapę.
- `crests` mówi, skąd biorą się herby domów, z `{house}` w środku. Domyślnie to cztery herby dostarczane w `dist/ui/crests/` sb-ui (wybór i tworzenie postaci używają tej samej grafiki). Nadpisz je własnymi plikami albo wskaż adres. Jeśli obrazek się nie wczyta, pokazuje się narysowana tarcza.
- `hideGameHud` ukrywa elementy HUD-u samej gry podczas rozgrywki. Gdy postać się wczytuje, konsola klienta wypisuje nazwy, które zna gra.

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
| Powiadomienia | Dymki w trzech odmianach: `info`, `success` i `error`. |
| Menu | Lista z tytułem. Gracz wybiera jedną pozycję albo je zamyka. |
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

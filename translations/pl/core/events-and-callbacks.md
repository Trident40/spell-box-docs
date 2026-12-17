---
source: 230a000723
---

# Eventy, callbacki i wysyłki

W Spell-Box kod może rozmawiać z innym kodem na cztery sposoby. Każdy ma jedno zadanie, więc wybór właściwego jest prosty.

| Chcę... | Użyj | Kierunek |
| --- | --- | --- |
| Wiedzieć, kiedy coś się stało | **Eventu** | Serwer ↔ serwer, między zasobami |
| Zapytać serwer o coś z klienta | **Callbacku** | Klient → serwer → klient |
| Powiedzieć coś klientowi jednego gracza | **Wysyłki** | Serwer → klient |
| Pozwolić graczom albo administracji coś wpisać | **Komendy** | Czat albo konsola → serwer |

## Eventy

Wspólna szyna eventów to sposób, w jaki zasoby dowiadują się o sobie nawzajem, nie wiedząc o sobie nic. Rdzeń odpala eventy, gdy coś dzieje się z kontami i postaciami, moduły odpalają własne, a ty możesz jedno i drugie.

```ts
sb.on('player:loaded', (player) => {
  player.notify(`Good to see you, ${player.data.charinfo.firstName}.`);
});

sb.on('player:moneyChanged', (player, account, balance, delta, reason) => { /* ... */ });
sb.on('player:graduated', (player) => { /* sb-school */ });
sb.on('school:houseCupWon', (winners, standings) => { /* sb-school */ });
```

`sb.on` zwraca funkcję, która kończy nasłuchiwanie:

```ts
const stop = sb.on('player:loaded', handler);
stop();
```

Listener, który rzuci wyjątek, trafia do logu i nie psuje nikomu innemu. Twój edytor podpowiada nazwy i typuje argumenty za ciebie. Pełna lista jest w [dokumentacji eventów](/reference/events).

### Odpalanie własnych

Tak inni mogą budować na *twoim* zasobie. Odpalaj eventy na tej samej szynie i dawaj im prefiks z nazwą swojego zasobu:

```ts
sb.emit('honeydukes:sold', player, 'sugar_quill', price);

// ...and in someone else's resource
sb.on('honeydukes:sold', (player, item, price) => { /* a loyalty card, maybe */ });
```

## Callbacki

Gdy twój skrypt klienta albo strona webowa potrzebuje czegoś od serwera, pyta callbackiem i czeka na odpowiedź.

Na serwerze:

```ts
sb.callbacks.register('honeydukes:stock', (player) => {
  return getStock();
});
```

Na kliencie:

```ts
import { getSpellBoxClient } from '@spellbox/sdk';

const stock = await getSpellBoxClient().callbacks.trigger('honeydukes:stock');
```

### Są zabezpieczone za ciebie

Klienci mogą wysłać cokolwiek i jak szybko chcą. Dlatego każdy callback:

- **Ma limit** na gracza i na callback. Pięć na sekundę, chyba że ustawisz inaczej.
- **Dostaje odpowiedź tylko dla postaci w grze.** Twój handler zawsze dostaje prawdziwego `player`.
- **Jest walidowany**, jeśli dasz mu funkcję `validate`. Dawaj. Działa przed twoim handlerem, a to, co zwróci, jest tym, co handler dostanie.

```ts
sb.callbacks.register('honeydukes:buy', (player, item) => buy(player, item), {
  perSecond: 2,
  validate: (input) => {
    if (typeof input !== 'string' || input.length > 40) throw new Error('bad item');
    return input;
  },
});
```

Jeśli handler rzuci wyjątek, klient dostaje zwykłe „coś poszło nie tak”, a szczegóły zostają w logu serwera, gdzie gracze ich nie przeczytają.

::: danger Nigdy nie ufaj temu, co przychodzi
Wejście callbacku to cokolwiek klient miał ochotę wysłać. Wysyłaj, *czego gracz chce* (`'sugar_quill'`), a *ile to kosztuje* wyliczaj na serwerze. Nigdy nie przyjmuj ceny, kwoty ani identyfikatora innego gracza jako pewnika.
:::

### Zanim postać zostanie wybrana

Ekrany, które istnieją, zanim postać jest w grze (na przykład twój własny wybór postaci), używają `registerPreLogin`. Handler dostaje `source` zamiast gracza:

```ts
sb.callbacks.registerPreLogin('mychars:list', (source) => sb.characters.list(source));
```

## Wysyłki

W drugą stronę. Żeby wysłać coś do klienta jednego gracza:

```ts
// server
player.push('honeydukes:restocked', { item: 'sugar_quill' });

// client
getSpellBoxClient().on('honeydukes:restocked', ({ item }) => { /* ... */ });
```

Dla gracza, który jeszcze nie wybrał postaci, jest `sb.push(source, event, payload)`.

Kolejność startu na kliencie nie ma znaczenia: jeśli wysyłka przyjdzie, zanim ktokolwiek nasłuchuje, najnowsza dla danego eventu jest zachowywana i przekazywana, gdy tylko ktoś się zasubskrybuje.

Dane samej postaci nie potrzebują wysyłki. Synchronizują się automatycznie:

```ts
const client = getSpellBoxClient();
client.getPlayerData();                    // the latest copy, or undefined before one is picked
client.onPlayerData((data) => redraw(data)); // every time it changes
```

## Komendy

Komendy czatu dla graczy i administracji:

```ts
sb.commands.register('owl', { help: '/owl <message>', graduatesOnly: true }, (player, args, source) => {
  player!.notify(`Your owl flies off with: ${args.join(' ')}`);
});
```

| Opcja | Co robi |
| --- | --- |
| `help` | Linijka pokazywana w `/help`. |
| `permission` | Uruchomić ją mogą tylko konta z tym uprawnieniem. |
| `studentsOnly` / `graduatesOnly` | Sprawdza za ciebie etap postaci. |
| `preLogin` | Działa, zanim postać zostanie wybrana. `player` jest wtedy `undefined`. |

Spell-Box robi sprawdzenia i wysyła komunikat „nie możesz tego zrobić”, zanim twój handler ruszy. `/help` pokazuje każdą komendę, której gracz może użyć, ze wszystkich zasobów.

A dla konsoli serwera:

```ts
sb.console.register('honeydukes', (args) => {
  if (args[0] === 'restock') restock();
});
```

## Pytanie gracza o coś

Jeszcze jedno, bo to najfajniejsza część API. Z serwera możesz otworzyć na ekranie gracza menu, pole tekstowe albo pasek postępu i po prostu poczekać przez `await` na odpowiedź:

```ts
const choice = await player.ui.menu('The Leaky Cauldron', [
  { label: 'A room for the night', description: '1 Galleon', value: 'room' },
  { label: 'Butterbeer', description: '2 Sickles', value: 'butterbeer' },
]);

const name = await player.ui.input('Name your owl', 'Name');
const finished = await player.ui.progress('Brewing...', 5000);
```

Temu, co wraca, można ufać:

- Menu zawsze da ci tylko `value`, które zaoferowałeś, albo `null`, jeśli gracz je zamknął.
- Liczą się tylko odpowiedzi od gracza, którego zapytałeś.
- Jeśli gracz się rozłączy, wszystko kończy się jako `null` albo `false`.

Rysuje to [`sb-ui`](/modules/sb-ui). Na serwerze bez niego menu po dwóch minutach kończy się na `null`, więc zawsze obsłuż „brak odpowiedzi”.

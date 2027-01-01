---
source: df28137f50
---

# sb-mirrors

<div class="api-meta"><span class="tag server">Serwer</span><span class="tag client">Klient</span></div>

Uczniowie i absolwenci mogą otworzyć lusterko z torby, szybkiego menu lub poleceniem `/mirror`. **Tylko pismo. Szkło nie przenosi głosu.**

## Lusterko dwukierunkowe

Uruchom sb-mirrors po sb-core i sb-ui, przed opcjonalnym sb-shops. Pierwsze uruchomienie tworzy konfigurację i tabele. Własne definicje mają pierwszeństwo. Lusterko zajmuje jedno miejsce, waży 250 g i pozostaje w torbie. Z uprawnieniem admin.items użyj `/giveitem 7 two_way_mirror 1`. Aby sprzedawać lusterka, dodaj ten wpis do `catalogues.hogwarts_kitchens.items` (`sb-shops/config/shops.json`) i uzupełnij zapasy.

```json
"two_way_mirror": "1g"
```

## Kontakty

- `/mirror add <citizenId>` — Zapisz adres spod szkła i prywatny pseudonim. Imię poznasz z otrzymanej wiadomości lub przez wymianę. Strzałka wstecz pozwala zmienić pseudonim.
- `/mirror exchange <sessionId>` — Obie osoby muszą mieć lusterka i w chwili zgody w ciągu 30 sekund być najwyżej trzy metry od siebie w tej samej strefie i świecie.

**Listy**

Wybierz adres i opieczętuj wiadomość. Poczeka na nieobecnego. Tylko odebrane wiadomości na otwartej stronie są oznaczane jako przeczytane. Strona zawiera 25 wpisów. Wybierz wpis, by odpowiedzieć.

Dzwoni tylko u osoby zalogowanej z lusterkiem, która ma cię w kontaktach. Sterowanie pozostaje dostępne. Jedna rozmowa na osobę. Esc zamyka widok. Wylogowanie lub utrata lusterka kończy rozmowę.

- `/mirror answer` — Odbierz
- `/mirror decline` — Odrzuć
- `/mirror end` — Zakończ

Usunięcie kontaktu zachowuje blokadę. Blokada kończy rozmowę i uniemożliwia kontakt w obie strony do odblokowania. Błędny adres daje ten sam komunikat.

Czas lokalny. Domyślnie brak klawisza. Ustaw key, aby zmieniać klawisz w sterowaniu i widzieć go w sb-menu. Szybkie menu działa zawsze.

## config/mirrors.json

```json
{
  "item": "two_way_mirror",
  "key": "",
  "reachCm": 300,
  "exchangeSeconds": 30,
  "ringSeconds": 25,
  "callMinutes": 15,
  "messageChars": 240,
  "messagesPerMinute": 12,
  "callsPerMinute": 4,
  "contactLimit": 80,
  "inboxLimit": 200,
  "retentionDays": 30
}
```

Małe litery dla przedmiotu i klawisza, dodatnie liczby całkowite dla limitów. Zasięg w cm, wymiana i dzwonienie w sekundach, rozmowa w minutach. Limity znaków w wierszu, wiadomości i połączeń na minutę. Kontakty i blokady mają wspólny limit. Tylko nieprzeczytane wiadomości zajmują miejsce i nigdy nie wygasają. Pełna skrzynka powoduje powiadomienie nadawcy. Po retentionDays dniach od odczytu wpis znika u obu stron. Kontrola przy starcie i co minutę.

Rozmowy kończą się. Kontakty i wiadomości pozostają zapisane. `sb_mirrors_contacts` · `sb_mirrors_lines`

## API · Serwer

Opcjonalny eksport zwraca kopię z identyfikatorami obywateli. Zdarzenia nie zawierają treści wiadomości.

```ts
import { getMirrors, waitForSpellBox } from '@spellbox/sdk';

const sb = await waitForSpellBox();
const mirrors = getMirrors();
mirrors?.open(player);    // Result
mirrors?.current(player); // MirrorCall | undefined
mirrors?.end(player);     // Result

sb.on('mirrors:ringing', call => {});
sb.on('mirrors:connected', call => {});
sb.on('mirrors:ended', (call, reason) => {});
sb.on('mirrors:delivered', (recipientId, lineId) => {});
```

- `MirrorCall` → `id`, `caller`, `callee`, `phase`, `expiresAt` (Unix, ms)
- `reason` → `decline`, `timeout`, `hangup`, `unavailable`, `stop`

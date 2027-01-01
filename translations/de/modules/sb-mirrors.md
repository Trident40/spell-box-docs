---
source: df28137f50
---

# sb-mirrors

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Schüler und Absolventen tragen den Spiegel im Beutel und öffnen ihn über das Objekt, das Schnellmenü oder `/mirror`. **Nur Schrift. Keine Stimmen im Glas.**

## Zweiwegspiegel

Starte sb-mirrors nach sb-core und sb-ui, vor dem optionalen sb-shops. Beim ersten Start entstehen Konfiguration und Tabellen. Eigene Objektdefinitionen haben Vorrang. Der Spiegel belegt einen Platz, wiegt 250 g und bleibt erhalten. Mit admin.items: `/giveitem 7 two_way_mirror 1`. Für den Verkauf diese Zeile in `catalogues.hogwarts_kitchens.items` (`sb-shops/config/shops.json`) einfügen und nachfüllen.

```json
"two_way_mirror": "1g"
```

## Kontakte

- `/mirror add <citizenId>` — Speichere die ID unter dem Glas mit einem privaten Spitznamen. Der Name wird erst durch eine Nachricht oder einen Austausch bekannt. Über den Zurück-Pfeil änderst du den Spitznamen.
- `/mirror exchange <sessionId>` — Beide brauchen Spiegel und müssen bei der Zustimmung innerhalb von 30 Sekunden in derselben Welt und Zone höchstens drei Meter voneinander entfernt sein.

**Briefwechsel**

Wähle eine Adresse und versiegle die Zeile. Auch abwesende Empfänger erhalten sie. Nur die angezeigten eingehenden Zeilen gelten als gelesen. Blättere in Gruppen von 25 und wähle eine Zeile zum Antworten.

Nur wer dich gespeichert hat und mit Spiegel online ist, hört den Ruf. Das Läuten lässt die Steuerung frei. Ein Anruf pro Person. Esc schließt nur die Ansicht. Abmelden oder Verlust des Spiegels beendet das Gespräch.

- `/mirror answer` — Annehmen
- `/mirror decline` — Ablehnen
- `/mirror end` — Beenden

Entfernen löscht den Kontakt. Eine Sperre bleibt bis zur Freigabe, beendet den Ruf und verhindert Nachrichten und Anrufe in beiden Richtungen. Gesperrte und ungültige Ziele erscheinen gleich.

Ortszeit. Anfangs ohne Taste. Erst mit einem Wert für key erscheint die Belegung unter Steuerung und in sb-menu. Das Schnellmenü funktioniert immer.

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

Kleinbuchstaben für Objekt und Taste, positive ganze Zahlen für Grenzwerte. Reichweite in cm, Austausch und Klingeln in Sekunden, Gespräch in Minuten. Zeichen je Zeile, Nachrichten und Anrufe pro Minute. Gesperrte und gespeicherte Adressen teilen sich ein Limit. Nur ungelesene Zeilen belegen den Eingang und verfallen nie. Bei vollem Eingang wird der Absender informiert. Gelesene Zeilen verschwinden nach retentionDays Tagen auf beiden Seiten. Prüfung beim Start und jede Minute.

Anrufe enden. Kontakte und Nachrichten bleiben gespeichert. `sb_mirrors_contacts` · `sb_mirrors_lines`

## API · Server

Der optionale Export liefert eine Momentaufnahme mit Bürger-IDs. Ereignisse enthalten keinen Nachrichtentext.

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

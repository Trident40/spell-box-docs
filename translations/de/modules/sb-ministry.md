---
source: df2e82dcb0
---

# sb-ministry

Apparier- und Besenlizenzen sowie Handelserlaubnisse ausstellen und prüfen. Starte sb-ministry nach sb-core und sb-ui. Der bestehende Ministeriumsberuf und /boss in sb-jobs bleiben erhalten. Das Schnellmenü ist optional. Keine Standardtaste.

## Lizenzen

- `/licences` — Aktuelle Papiere mit Status und Daten in UTC ansehen. Abgelaufene Papiere lassen sich erneuern. Schüler dürfen einen Besenschein haben, sonst ist ein Abschluss nötig. Gegenstände gelten nicht als Nachweis.
- `/ministry` — Ab Rang 1 im Dienst Antragsteller und Art wählen. Keine Selbstausstellung. Beide bleiben im selben Gebiet und derselben Welt höchstens drei Meter entfernt. Der Antragsteller sieht Aussteller, Preis und Laufzeit und hat 60 Sekunden. Bei Speicherfehler wird erstattet. Ab Rang 2 mit schriftlichem Grund widerrufen. Der Inhaber wird benachrichtigt. Der Chef erfüllt jede Ranggrenze.
- `/checklicences <sessionId>` — Auroren im Dienst mit Aktenzugriff dürfen in der Nähe ohne Zustimmung Art, Status und Ablauf prüfen. Der Inhaber wird informiert. Erfordert sb-auror, auch über sb-3rdeye möglich.

| Lizenzen | Zahlen und annehmen | Tage | graduatesOnly |
| --- | --- | --- | --- |
| Apparierlizenz | 1g | 365 | true |
| Besenlizenz | 5s | 90 | false |
| Handelserlaubnis | 10s | 90 | true |

## Schriftliche Apparierprüfung

Drei gemischte Fragen zu Ziel, Entschlossenheit und Bedacht. Alle drei müssen stimmen. Bei Misserfolg kostenlos nach zwei Minuten wiederholen. Ein Erfolg gilt 30 Minuten bis zur Ausstellung. Dasselbe gilt für Verlängerungen.

## config/ministry.json

```json
{
  "job": "ministry",
  "issueGrade": 1,
  "revokeGrade": 2,
  "requireDuty": true,
  "reachCm": 300,
  "offerSeconds": 60,
  "account": "purse",
  "exam": { "pass": 3, "cooldownSeconds": 120, "validMinutes": 30 },
  "types": {
    "apparition": { "fee": "1g", "days": 365, "graduatesOnly": true },
    "broom": { "fee": "5s", "days": 90, "graduatesOnly": false },
    "trade": { "fee": "10s", "days": 90, "graduatesOnly": true }
  }
}
```

Beim ersten Start entstehen Datei und Tabellen. Vorhandene Einstellungen bleiben. Ränge, Dienstpflicht, Abstand in cm, Frist in Sekunden, Konto (purse oder gringotts), nichtnegative Münzbeträge, ganze positive Tage und Bestehensgrenze 1–3 sind einstellbar. Frühere Ausstellungen und Gründe bleiben erhalten.

## API

Der optionale Export liefert synchrone Kopien. Bis zum Laden ist has falsch und list leer. list enthält auch abgelaufene und widerrufene Papiere. Andere Module prüfen mit has. Keine Flug- oder Reisesteuerung.

```ts
import { getMinistry, waitForSpellBox } from '@spellbox/sdk';

const sb = await waitForSpellBox();
const ministry = getMinistry();
const allowed = ministry?.has(player, 'broom') ?? false;
const papers = ministry?.list(player) ?? [];
ministry?.open(player);

sb.on('ministry:exam', (citizenId, passed) => {});
sb.on('ministry:issued', (holder, record) => {});
sb.on('ministry:revoked', (citizenId, kind, recordId) => {});
```

- `LicenceKind` → `apparition`, `broom`, `trade`
- `Licence` → `id`, `citizenId`, `kind`, `issuerId`, `issuedAt`, `expiresAt`, `revokedAt` (Unix, ms)
- SQL → `sb_ministry_licences`, `sb_ministry_current`, `sb_ministry_tests`

---
source: df2e82dcb0
---

# sb-ministry

Geef vergunningen voor Verschijnselen, bezems en handel uit en controleer ze. Start sb-ministry na sb-core en sb-ui. De baan bij het Ministerie en /boss van sb-jobs blijven behouden. Optioneel snelmenu zonder standaardtoets.

## Vergunningen

- `/licences` — Bekijk status en datums in UTC. Verleng na afloop. Leerlingen mogen een bezemvergunning krijgen, voor de andere is een diploma nodig. Voorwerpen zijn geen bewijs.
- `/ministry` — Kies in dienst vanaf rang 1 een andere aanvrager en het type. Blijf binnen drie meter in hetzelfde gebied en dezelfde wereld. De aanvrager ziet uitgever, prijs en termijn en heeft 60 seconden. Bij een schrijffout volgt terugbetaling. Vanaf rang 2 intrekken met schriftelijke reden en bericht aan de houder. De baas voldoet aan elke ranggrens.
- `/checklicences <sessionId>` — Een dienstdoende Schouwer met dossierinzage mag zonder toestemming dichtbij type, status en einddatum bekijken. De houder krijgt bericht. Vereist sb-auror en werkt met sb-3rdeye.

| Vergunningen | Betalen en aanvaarden | dagen | graduatesOnly |
| --- | --- | --- | --- |
| Verschijnselvergunning | 1g | 365 | true |
| Bezemvergunning | 5s | 90 | false |
| Handelsvergunning | 10s | 90 | true |

## Schriftelijk examen Verschijnselen

Drie vragen in wisselende volgorde over bestemming, vastberadenheid en bedachtzaamheid. Alle drie goed vereist. Zakken kost niets. Probeer na twee minuten opnieuw. Het resultaat geldt 30 minuten tot afgifte. Verlenging werkt hetzelfde.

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

Bij de eerste start ontstaan bestand en tabellen met behoud van instellingen. Stel rang, dienst, afstand in cm, termijn in seconden, rekening (purse of gringotts), niet-negatieve muntbedragen, positieve hele dagen en slagingsgrens 1–3 in. Geschiedenis en redenen blijven bewaard.

## API

De optionele export werkt synchroon. Voor het laden geeft has false en is list leeg. list bevat ook verlopen en ingetrokken stukken. Andere modules controleren met has. Geen extra vlieg- of reisbesturing.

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

---
source: df2e82dcb0
---

# sb-ministry

Utsted og kontroller lisenser for immivering, sopelime og handel. Start sb-ministry etter sb-core og sb-ui. Departementsjobben og /boss fra sb-jobs beholdes. Valgfri hurtigmeny uten standardtast.

## Lisenser

- `/licences` — Se status og datoer i UTC. Forny etter utløp. Elever kan få sopelimebevis. De andre krever fullført skolegang. Gjenstander er ikke bevis.
- `/ministry` — Velg en annen søker og type i tjeneste fra grad 1. Hold dere innen tre meter i samme område og verden. Søkeren ser utsteder, pris og varighet og har 60 sekunder. Ved lagringsfeil tilbakebetales beløpet. Fra grad 2 kan du tilbakekalle med skriftlig grunn. Innehaveren varsles. Sjefen oppfyller alle gradskrav.
- `/checklicences <sessionId>` — En svartspaner i tjeneste med registertilgang kan uten samtykke sjekke type, status og utløp i nærheten. Innehaveren varsles. Krever sb-auror og virker med sb-3rdeye.

| Lisenser | Betal og godta | dager | graduatesOnly |
| --- | --- | --- | --- |
| Lisens for immivering | 1g | 365 | true |
| Sopelimebevis | 5s | 90 | false |
| Handelstillatelse | 10s | 90 | true |

## Skriftlig prøve i immivering

Tre spørsmål i tilfeldig rekkefølge om mål, besluttsomhet og omtanke. Alle tre må være riktige. Stryk koster ingenting. Prøv igjen etter to minutter. Bestått prøve gjelder i 30 minutter til utstedelse. Samme regler ved fornyelse.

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

Første oppstart lager fil og tabeller uten å endre eksisterende valg. Angi grader, tjeneste, avstand i cm, frist i sekunder, konto (purse eller gringotts), ikke-negative myntbeløp, positive hele dager og beståttgrense 1–3. Historikk og grunner beholdes.

## API

Den valgfrie eksporten er synkron. Før innlasting gir has false og list er tom. list viser også utløpte og tilbakekalte papirer. Andre moduler sjekker med has. Ingen nye reise- eller flykontroller.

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

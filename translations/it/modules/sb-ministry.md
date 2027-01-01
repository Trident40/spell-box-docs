---
source: df2e82dcb0
---

# sb-ministry

Rilascia e verifica licenze di Materializzazione, volo su scopa e commercio. Avvia sb-ministry dopo sb-core e sb-ui. Restano il lavoro del Ministero e /boss di sb-jobs. Menu rapido facoltativo senza tasto predefinito.

## Licenze

- `/licences` — Consulta stato e date UTC. Rinnova alla scadenza. Gli studenti possono ottenere la licenza per la scopa, le altre richiedono il diploma. Gli oggetti non valgono come prova.
- `/ministry` — In servizio dal grado 1 scegli un altro richiedente e il tipo. Restate entro tre metri nella stessa zona e mondo. Il richiedente vede funzionario, prezzo e durata e ha 60 secondi per accettare. Rimborso se il salvataggio fallisce. Dal grado 2 revoca con motivo scritto e avviso al titolare. Il capo soddisfa ogni soglia di grado.
- `/checklicences <sessionId>` — Un Auror in servizio con accesso ai registri può verificare tipo, stato e scadenza nelle vicinanze senza consenso. Il titolare viene informato. Richiede sb-auror e funziona con sb-3rdeye.

| Licenze | Paga e accetta | giorni | graduatesOnly |
| --- | --- | --- | --- |
| Licenza di Materializzazione | 1g | 365 | true |
| Licenza di volo su scopa | 5s | 90 | false |
| Permesso commerciale | 10s | 90 | true |

## Esame scritto di Materializzazione

Tre domande mescolate su destinazione, determinazione e deliberazione. Servono tre risposte esatte. Nessun costo in caso di errore. Riprova dopo due minuti. La promozione vale 30 minuti fino al rilascio. Stesse regole per il rinnovo.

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

Al primo avvio vengono creati file e tabelle senza sovrascrivere i dati. Configura gradi, servizio, distanza in cm, tempo in secondi, conto (purse o gringotts), prezzi non negativi in monete, giorni interi positivi e soglia da 1 a 3. Storico e motivi restano salvati.

## API

L’esportazione facoltativa è sincrona. Prima del caricamento has restituisce false e list è vuoto. list comprende licenze scadute e revocate. Gli altri moduli verificano con has. Nessun comando di volo o viaggio.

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

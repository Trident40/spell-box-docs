---
source: df2e82dcb0
---

# sb-ministry

Wydawaj i sprawdzaj licencje na teleportację, miotłę oraz handel. Uruchom sb-ministry po sb-core i sb-ui. Praca w Ministerstwie i /boss z sb-jobs pozostają bez zmian. Opcjonalne szybkie menu bez domyślnego klawisza.

## Licencje

- `/licences` — Sprawdź stan i daty UTC. Odnów po wygaśnięciu. Uczniowie mogą uzyskać licencję na miotłę, pozostałe wymagają ukończenia szkoły. Przedmioty nie są dowodem.
- `/ministry` — Na służbie od stopnia 1 wybierz inną osobę i rodzaj dokumentu. Pozostańcie w odległości do trzech metrów w tej samej strefie i świecie. Wnioskodawca widzi wystawcę, cenę i okres oraz ma 60 sekund na zgodę. Błąd zapisu powoduje zwrot. Od stopnia 2 cofnięcie z pisemnym uzasadnieniem i powiadomieniem posiadacza. Szef spełnia każdy próg stopnia.
- `/checklicences <sessionId>` — Auror na służbie z dostępem do akt sprawdza w pobliżu rodzaj, stan i ważność bez zgody. Posiadacz dostaje powiadomienie. Wymaga sb-auror, działa też z sb-3rdeye.

| Licencje | Zapłać i przyjmij | dni | graduatesOnly |
| --- | --- | --- | --- |
| Licencja na teleportację | 1g | 365 | true |
| Licencja na miotłę | 5s | 90 | false |
| Zezwolenie na handel | 10s | 90 | true |

## Pisemny egzamin z teleportacji

Trzy pytania w losowej kolejności o cel, determinację i rozwagę. Wymagane trzy poprawne odpowiedzi. Porażka nic nie kosztuje. Ponowna próba po dwóch minutach. Wynik ważny 30 minut do wydania. Odnowienie na tych samych zasadach.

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

Pierwsze uruchomienie tworzy plik i tabele z zachowaniem ustawień. Ustaw stopnie, służbę, odległość w cm, czas w sekundach, konto (purse lub gringotts), nieujemne opłaty w monetach, całe dodatnie dni i próg 1–3. Historia i przyczyny pozostają zapisane.

## API

Opcjonalny eksport działa synchronicznie. Przed wczytaniem has zwraca false, a list jest pusta. list obejmuje też wygasłe i cofnięte dokumenty. Inne moduły sprawdzają dostęp przez has. Brak nowych mechanik podróży.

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

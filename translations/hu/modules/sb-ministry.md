---
source: df2e82dcb0
---

# sb-ministry

Hoppanálási, seprű- és kereskedelmi engedélyek kiállítása és ellenőrzése. Az sb-ministry az sb-core és az sb-ui után induljon. A minisztériumi állás és az sb-jobs /boss oldala megmarad. A gyorsmenü választható, nincs alapértelmezett billentyű.

## Engedélyek

- `/licences` — Állapot és dátumok UTC szerint. Lejárat után megújítható. Diákok seprűengedélyt kaphatnak, a többihez végzettség kell. A tárgyak nem igazolnak jogosultságot.
- `/ministry` — Szolgálatban az 1. rangtól válassz másik kérelmezőt és típust. Maradjatok három méteren belül azonos területen és világban. A kérelmező látja a kiállítót, árat és időtartamot, és 60 másodperce van elfogadni. Mentési hibánál visszajár a pénz. A 2. rangtól írásos indokkal visszavonható, a tulajdonos értesül. A vezető minden ranghatárt teljesít.
- `/checklicences <sessionId>` — Az iratokhoz hozzáférő szolgálatos auror beleegyezés nélkül ellenőrizheti a közelben a típust, állapotot és lejáratot. A tulajdonos értesítést kap. Az sb-auror szükséges, az sb-3rdeye is használható.

| Engedélyek | Fizetés és elfogadás | nap | graduatesOnly |
| --- | --- | --- | --- |
| Hoppanálási engedély | 1g | 365 | true |
| Seprűengedély | 5s | 90 | false |
| Kereskedelmi engedély | 10s | 90 | true |

## Írásbeli hoppanálási vizsga

Három kevert kérdés a célról, elszántságról és megfontoltságról. Három helyes válasz kell. A sikertelen vizsga ingyenes. Két perc után újrapróbálható. A siker 30 percig, a kiállításig érvényes. Megújításkor ugyanez érvényes.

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

Első indításkor létrejön a fájl és a táblák, a beállítások megmaradnak. Rang, szolgálat, távolság cm-ben, határidő másodpercben, számla (purse vagy gringotts), nemnegatív érmedíj, egész pozitív napok és 1–3 közötti ponthatár állítható. Az előzmények és indokok megmaradnak.

## API

Az opcionális export szinkron. Betöltésig a has értéke false és a list üres. A list a lejárt és visszavont iratokat is tartalmazza. Más modulok a has segítségével ellenőriznek. Nincs új utazási vagy repülési funkció.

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

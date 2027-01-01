---
source: df28137f50
---

# sb-mirrors

<div class="api-meta"><span class="tag server">Szerver</span><span class="tag client">Kliens</span></div>

Diákok és végzettek a táskából, a gyorsmenüből vagy a `/mirror` paranccsal nyithatják meg a tükröt. **Csak írás. Hang nem jut át az üvegen.**

## Kétirányú tükör

Az sb-mirrors az sb-core és az sb-ui után, az opcionális sb-shops előtt induljon. Első indításkor létrejönnek a beállítások és a táblák. A saját tárgyleírás elsőbbséget élvez. A tükör egy helyet foglal, 250 g és használat után megmarad. Az admin.items jogosultsággal használd ezt: `/giveitem 7 two_way_mirror 1`. Eladáshoz írd be ezt a sort ide: `catalogues.hogwarts_kitchens.items` (`sb-shops/config/shops.json`), majd töltsd fel a készletet.

```json
"two_way_mirror": "1g"
```

## Névjegyek

- `/mirror add <citizenId>` — Mentsd el az üveg alatti címet saját becenévvel. A nevet beérkező üzenetből vagy névcserével ismered meg. A vissza nyíllal módosíthatod a becenevet.
- `/mirror exchange <sessionId>` — Mindkét félnél legyen tükör. A 30 másodpercen belüli elfogadáskor azonos világban és területen, három méteren belül kell állniuk.

**Levelezés**

Válassz címet és pecsételd le az üzenetet. A távollévőt is megvárja. Csak a megnyitott oldalon kapott sorok lesznek olvasottak. Oldalanként 25 sor látható. Válassz egyet a válaszhoz.

Csak akkor cseng, ha a címzett elmentett, be van jelentkezve és van tükre. Az irányítás szabad marad. Személyenként egy hívás lehet. Az Esc bezárja a nézetet. Kilépéskor vagy a tükör elvesztésekor a hívás megszakad.

- `/mirror answer` — Fogadás
- `/mirror decline` — Elutasítás
- `/mirror end` — Bontás

A névjegy törlése nem oldja fel a tiltást. A tiltás bontja a hívást és feloldásig mindkét irányban megállítja a kapcsolatot. Hibás címnél ugyanez a jelzés látható.

Helyi idő. Alapból nincs billentyű. A key megadásával az irányításnál módosíthatod és az sb-menu alatt láthatod. A gyorsmenü mindig működik.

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

Kisbetűs tárgy és billentyű, pozitív egész határok. Távolság cm-ben, csere és csengés másodpercben, hívás percben. Soronkénti karakterkorlát és percenkénti üzenet- és híváskorlát. Közös keret a névjegyeknek és tiltásoknak. Csak az olvasatlan sorok foglalnak helyet, sosem járnak le. Telített fióknál a feladó értesül. Olvasás után retentionDays nap múlva mindkét félnél eltűnnek. Ellenőrzés induláskor és percenként.

A hívások véget érnek. A névjegyek és üzenetek megmaradnak. `sb_mirrors_contacts` · `sb_mirrors_lines`

## API · Szerver

Az opcionális export pillanatképet ad polgári azonosítókkal. Az események nem tartalmazzák a szöveget.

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

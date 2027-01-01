---
source: df28137f50
---

# sb-mirrors

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Klient</span></div>

Elever og tidligere elever åpner speilet fra vesken, hurtigmenyen eller med `/mirror`. **Kun skrift. Ingen stemmer passerer glasset.**

## Toveisspeil

Start sb-mirrors etter sb-core og sb-ui og før sb-shops hvis installert. Første oppstart oppretter innstillinger og tabeller. Egne definisjoner har forrang. Speilet tar én plass, veier 250 g og beholdes etter bruk. Med admin.items bruker du `/giveitem 7 two_way_mirror 1`. Legg til denne linjen i `catalogues.hogwarts_kitchens.items` (`sb-shops/config/shops.json`) og fyll på lageret for å selge speil.

```json
"two_way_mirror": "1g"
```

## Kontakter

- `/mirror add <citizenId>` — Lagre adressen under glasset med et privat kallenavn. Du lærer navnet ved å få en melding eller utveksle navn. Tilbakepilen lar deg endre kallenavn.
- `/mirror exchange <sessionId>` — Begge må ha speil og stå høyst tre meter fra hverandre i samme område og verden når de godtar innen 30 sekunder.

**Brev**

Velg en adresse og forsegl meldingen. Den venter på den som er borte. Bare mottatte linjer på den åpne siden merkes som lest. Bla 25 linjer om gangen og velg en for å svare.

Det ringer bare hos en pålogget mottaker som har lagret deg og har speil. Styringen forblir fri. Én samtale per person. Esc lukker visningen. Utlogging eller tap av speilet avslutter samtalen.

- `/mirror answer` — Svar
- `/mirror decline` — Avvis
- `/mirror end` — Avslutt

Å fjerne en kontakt opphever ikke blokkeringen. Blokkering avslutter samtalen og stopper all kontakt begge veier til den oppheves. Ugyldige adresser gir samme varsel.

Lokal tid. Ingen standardtast. Angi key for å endre tasten i kontrollene og vise den i sb-menu. Hurtigmenyen virker uansett.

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

Små bokstaver for gjenstand og tast, positive heltall for grenser. Rekkevidde i cm, utveksling og ringing i sekunder, samtale i minutter. Grenser for tegn per linje, meldinger og anrop per minutt. Kontakter og blokkeringer deler grense. Bare uleste meldinger teller og de utløper aldri. Avsender varsles når innboksen er full. Leste meldinger fjernes hos begge retentionDays dager etter lesing. Sjekkes ved oppstart og hvert minutt.

Samtaler avsluttes. Kontakter og meldinger beholdes. `sb_mirrors_contacts` · `sb_mirrors_lines`

## API · Server

Den valgfrie eksporten gir en kopi med borger-ID-er. Hendelser inneholder ingen meldingstekst.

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

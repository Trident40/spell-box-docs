---
source: df28137f50
---

# sb-mirrors

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Leerlingen en afgestudeerden openen de spiegel vanuit de tas, via het snelmenu of met `/mirror`. **Alleen schrift. Stemmen gaan niet door het glas.**

## Tweezijdige spiegel

Start sb-mirrors na sb-core en sb-ui en vóór het optionele sb-shops. Bij de eerste start ontstaan instellingen en tabellen. Eigen definities gaan voor. De spiegel neemt één plek in, weegt 250 g en blijft behouden. Gebruik `/giveitem 7 two_way_mirror 1` met admin.items. Voeg voor verkoop deze regel toe aan `catalogues.hogwarts_kitchens.items` (`sb-shops/config/shops.json`) en vul de voorraad aan.

```json
"two_way_mirror": "1g"
```

## Contacten

- `/mirror add <citizenId>` — Bewaar het adres onder het glas met een privébijnaam. Je leert de naam via een ontvangen bericht of uitwisseling. Wijzig de bijnaam met de terugpijl.
- `/mirror exchange <sessionId>` — Beiden hebben een spiegel nodig en moeten bij aanvaarding binnen 30 seconden hoogstens drie meter van elkaar in hetzelfde gebied en dezelfde wereld staan.

**Post**

Kies een adres en verzegel je bericht. Het wacht op wie afwezig is. Alleen ontvangen regels op de geopende pagina gelden als gelezen. Blader per 25 regels en kies er een om te antwoorden.

Alleen wie je heeft opgeslagen en online is met een spiegel krijgt de oproep. De bediening blijft vrij. Eén oproep per persoon. Esc sluit de weergave. Uitloggen of de spiegel verliezen beëindigt de oproep.

- `/mirror answer` — Opnemen
- `/mirror decline` — Weigeren
- `/mirror end` — Stoppen

Verwijderen heft een blokkade niet op. Blokkeren stopt de oproep en verhindert verkeer in beide richtingen tot je de blokkade opheft. Een ongeldig adres geeft dezelfde melding.

Lokale tijd. Standaard geen toets. Vul key in om de toets onder Besturing te wijzigen en in sb-menu te zien. Het snelmenu werkt altijd.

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

Kleine letters voor voorwerp en toets, positieve gehele getallen voor limieten. Bereik in cm, uitwisseling en belduur in seconden, gesprek in minuten. Limieten voor tekens per regel, berichten en oproepen per minuut. Contacten en blokkades delen een limiet. Alleen ongelezen berichten tellen mee en die verlopen nooit. Bij een volle inbox krijgt de afzender bericht. Gelezen regels verdwijnen aan beide kanten na retentionDays dagen vanaf het lezen. Controle bij opstarten en elke minuut.

Oproepen stoppen. Contacten en berichten blijven bewaard. `sb_mirrors_contacts` · `sb_mirrors_lines`

## API · Server

De optionele export geeft een kopie met burger-ID’s. Gebeurtenissen bevatten geen berichttekst.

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

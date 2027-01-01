---
source: df28137f50
---

# sb-mirrors

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Studenti e diplomati aprono lo specchio dalla borsa, dal menu rapido o con `/mirror`. **Solo scrittura. Il vetro non trasmette voci.**

## Specchio a doppio senso

Avvia sb-mirrors dopo sb-core e sb-ui e prima di sb-shops se presente. Il primo avvio crea configurazione e tabelle. Le definizioni esistenti hanno precedenza. Lo specchio occupa uno spazio, pesa 250 g e si conserva. Con admin.items usa `/giveitem 7 two_way_mirror 1`. Per venderlo aggiungi questa riga in `catalogues.hogwarts_kitchens.items` (`sb-shops/config/shops.json`) e rifornisci il negozio.

```json
"two_way_mirror": "1g"
```

## Contatti

- `/mirror add <citizenId>` — Salva l’indirizzo sotto il vetro e un alias privato. Il nome si scopre con un messaggio ricevuto o uno scambio. Usa la freccia per modificare l’alias.
- `/mirror exchange <sessionId>` — Entrambi devono avere uno specchio e trovarsi entro tre metri nella stessa zona e nello stesso mondo alla conferma entro 30 secondi.

**Posta**

Scegli un indirizzo e sigilla il messaggio. Arriva anche a chi è assente. Solo i messaggi ricevuti nella pagina aperta risultano letti. Sfoglia 25 righe per volta e selezionane una per rispondere.

Squilla solo se il destinatario ti ha salvato ed è in linea con uno specchio. I comandi restano liberi. Una chiamata a persona. Esc chiude la vista. Disconnettersi o perdere lo specchio termina la chiamata.

- `/mirror answer` — Rispondi
- `/mirror decline` — Rifiuta
- `/mirror end` — Chiudi

Rimuovere il contatto mantiene il blocco fino allo sblocco. Bloccare interrompe la chiamata e impedisce scambi in entrambi i sensi. Un indirizzo errato dà lo stesso avviso.

Ora locale. Nessun tasto iniziale. Imposta key per modificarlo nei comandi e vederlo in sb-menu. Il menu rapido funziona comunque.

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

Oggetto e tasto in minuscolo, limiti interi positivi. Distanza in cm, scambio e squillo in secondi, chiamata in minuti. Limiti di caratteri per riga, messaggi e chiamate al minuto. Contatti e blocchi condividono il limite. Solo i messaggi non letti occupano spazio e non scadono mai. A casella piena si avvisa il mittente. Dopo retentionDays giorni dalla lettura spariscono da entrambe le parti. Controllo all’avvio e ogni minuto.

Le chiamate terminano. Contatti e messaggi restano salvati. `sb_mirrors_contacts` · `sb_mirrors_lines`

## API · Server

L’esportazione facoltativa restituisce una copia con gli ID cittadini. Gli eventi omettono il testo.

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

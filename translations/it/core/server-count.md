---
source: b258fa1f72
---

# Il contatore dei server

Il badge nella home page e nel README conta i server che usano Spell-Box. Ecco esattamente come viene calcolato quel numero, e come restarne fuori.

## Cosa viene inviato

Circa due volte al giorno `sb-core` manda un piccolo messaggio al contatore:

```json
{ "id": "3f9c0a7e5b1d48c2a6e0f4b9d2c7183a", "v": "0.2.28", "p": "11-50" }
```

| Campo | Cos’è |
| --- | --- |
| `id` | Un id casuale creato la prima volta che parte `sb-core`, salvato in `resources/sb-core/data/install-id`. Non si basa su niente del tuo server, quindi non si può risalire a lui. |
| `v` | La tua versione di Spell-Box. |
| `p` | Più o meno quanti giocatori ci sono in questo momento: `0`, `1-10`, `11-50`, `51-100`, `101-250` o `250+`. Mai il numero esatto, mai chi sono. |

È tutto qui. Niente nome del server, niente indirizzo, niente nomi dei giocatori, niente config, niente dal database. Il contatore non tiene nemmeno gli indirizzi IP. Ogni id viene semplicemente dimenticato dopo circa un giorno di silenzio, quindi il numero vuol dire "server visti nell’ultimo giorno".

Il primo messaggio parte un paio di minuti dopo l’avvio, poi più o meno ogni 12 ore. Se il contatore non è raggiungibile non succede niente, e non viene registrato niente sopra il livello debug. Il tuo server non lo aspetta mai.

## Restarne fuori

Una riga in `resources/sb-core/config/core.json`:

```json
"counter": { "enabled": false }
```

Riavvia `sb-core` e smette. Finché è attivo, la console lo dice una volta all’avvio, così non è mai una sorpresa.

Puoi cancellare `data/install-id` quando vuoi. La volta dopo viene creato un nuovo id casuale.

## Vedere i numeri

Chiunque può guardare la [pagina del conteggio dal vivo](https://spellbox-stats.spellbox.workers.dev/), con le versioni e le dimensioni dei server. Per il codice:

- [`/count.json`](https://spellbox-stats.spellbox.workers.dev/count.json) dà il conteggio, più quanti server ci sono su ogni versione e in ogni fascia di giocatori.
- [`/badge`](https://spellbox-stats.spellbox.workers.dev/badge) è il badge, nel formato che legge [shields.io](https://shields.io/badges/endpoint-badge).

La suddivisione per versione aiuta a decidere per quanto tempo continuare a supportare le release più vecchie.

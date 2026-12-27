---
source: c57516f714
---

# sb-owlpost

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

I gufi portano lettere e pacchi da un personaggio all’altro, anche quando il destinatario non è in gioco.

Per usare la Posta via gufo devono essere attivi `sb-core` e `sb-ui`. Aggiungi `sb-inventory` per i pacchi e `sb-3rdeye` per avere una scorciatoia in ogni ufficio.

Premi **P** o usa `/owl` o `/letters` per aprire la Posta via gufo. Studenti e diplomati possono leggere e scrivere ovunque. Puoi cambiare il tasto nei comandi di gioco.

Usa `/me` per trovare il tuo ID cittadino. I suggerimenti includono solo le persone con cui hai scambiato lettere.

Puoi indirizzare una lettera all’ID cittadino anche se l’altro personaggio non è in gioco. Puoi anche scrivere nome e cognome di chi è in gioco o di un corrispondente delle lettere salvate. Il nome deve coincidere esattamente, senza distinzione tra maiuscole e minuscole. In caso di omonimia usa l’ID sui documenti del destinatario. **Rispondi** indirizza la risposta all’ID del mittente.

Una lettera costa 3 Falci, prelevate dal borsellino. In un ufficio di posta via gufo puoi allegare fino a quattro pile di oggetti dalla bisaccia. In questo caso paghi 12 Falci in tutto, al posto della tariffa della lettera. Per ritirare un pacco, fai prima spazio nella bisaccia per tutto il contenuto. Poi apri la lettera ovunque ti trovi e scegli **Ritira il pacco**. Ritiralo prima di eliminare la lettera.

Un gufo annuncia ogni consegna mentre giochi. Al tuo ritorno ricevi un unico avviso con il numero di lettere da leggere. A quota 50 lettere, la più vecchia fra quelle già lette e senza pacco fa spazio alla nuova posta. Se nessuna soddisfa i requisiti, il mittente conserva sia il denaro sia gli oggetti.

## Comandi

| Comando | Permesso | Cosa fa |
| --- | --- | --- |
| `/owl` | Chiunque sia in gioco | Apre la Posta via gufo. |
| `/letters` | Chiunque sia in gioco | Equivale a `/owl`. |
| `/owlpost add <label>` | `admin.owlpost` | Crea un ufficio dove ti trovi. |
| `/owlpost remove <id>` | `admin.owlpost` | Rimuove un ufficio collocato dallo staff. |
| `/owlpost list` | `admin.owlpost` | Elenca tutti gli uffici e i relativi ID. |

## Aprire un ufficio

**Di default non ci sono uffici.** Assegna allo staff il permesso `admin.owlpost` per gestirli.

- Mettiti allo sportello e usa `/owlpost add West Tower`.
- Usa `/owlpost list` per vedere nomi e ID.
- Usa `/owlpost remove <id>` per rimuovere un ufficio collocato dallo staff.

Gli uffici collocati dallo staff vengono salvati nel database. Compaiono accanto a quelli che definisci in `config/owlpost.json`. Per rimuovere un ufficio configurato, modifica il file. I comandi dello staff lo lasciano intatto.

## Impostazioni

| Opzione | Valore predefinito | Cosa fa |
| --- | --- | --- |
| `postage.letter` | `"3s"` | Tariffa per una lettera senza pacco. |
| `postage.parcel` | `"12s"` | Tariffa per una lettera con pacco. |
| `limits.subject` | 60 | Lunghezza massima dell’oggetto in caratteri. |
| `limits.body` | 1200 | Lunghezza massima del testo della lettera in caratteri. |
| `limits.inbox` | 50 | Numero di lettere conservate per personaggio prima di dover fare spazio. |
| `limits.perMinute` | 4 | Numero di lettere che un personaggio può spedire in un minuto. |
| `office.radius` | 250 | Distanza dallo sportello in centimetri. |
| `parcel.maxStacks` | 4 | Numero massimo di pile che un gufo può trasportare dalla bisaccia. |
| `offices` | `[]` | Uffici definiti dal proprietario del server. |

```json
{
  "key": "p",
  "postage": { "letter": "3s", "parcel": "12s" },
  "limits": { "subject": 60, "body": 1200, "inbox": 50, "perMinute": 4 },
  "office": { "radius": 250 },
  "parcel": { "maxStacks": 4 },
  "delivery": {
    "enabled": false,
    "areas": ["Overland"],
    "maxOwls": 8,
    "lifetimeSeconds": 12,
    "cooldownSeconds": 30
  },
  "offices": []
}
```

`key` è il tasto predefinito che apre la Posta via gufo. È P perché O apre l’Agenda scolastica. Un tasto scelto da un giocatore nei comandi di gioco ha la precedenza su questa impostazione. Imposta la tariffa a `0` per la spedizione gratuita. Il raggio è in centimetri. Per ogni ufficio servono un ID univoco, un nome, un’area e le coordinate. Per esempio, sostituisci l’elenco vuoto con un array contenente `{ "id": "west", "label": "West Tower", "area": "Overland", "x": 100, "y": 200, "z": 300 }` e inserisci le tue coordinate.

## Gufi veri (facoltativo)

**Richiede ArcaneMP 1.20.0 o una versione successiva. Questa funzione non è ancora stata provata in una partita dal vivo.** Di default è disattivata. Per provarla, copia la sezione `delivery` qui sopra in `config/owlpost.json`, imposta `enabled` su `true` e riavvia la risorsa. I file esistenti mantengono le loro impostazioni.

Quando arriva una lettera mentre il destinatario è in gioco, un gufo può scendere in volo e atterrargli accanto. Il destinatario può aprire subito la lettera, anche se il gufo non atterra mai. Non serve un ufficio. Chi si trova nei paraggi può vedere arrivare il gufo, ma il volatile non rivela né il mittente né il contenuto della spedizione. I giocatori non possono catturarlo. Se accedi e hai lettere da leggere, compare solo il solito avviso.

| Impostazione in `delivery` | Funzione |
| --- | --- |
| `areas` | ID esatti delle mappe in cui possono comparire i gufi. Inizia con `Overland`. Prima di aggiungere altre aree, controlla le traiettorie di volo vicino a pareti, soffitti e pendii. Un elenco vuoto disattiva i voli ovunque. |
| `maxOwls` | Numero massimo di arrivi simultanei su tutto il server, compresi i gufi che stanno per comparire. Il valore predefinito è 8. |
| `lifetimeSeconds` | Di default ogni gufo scompare dopo un massimo di 12 secondi o, se avviene prima, circa tre secondi dopo l’atterraggio. |
| `cooldownSeconds` | Tempo minimo tra due arrivi per lo stesso personaggio, di norma 30 secondi. Imposta il valore su 0 per eliminare l’attesa. |

Ogni personaggio può ricevere la visita di un solo gufo alla volta. Le altre lettere arrivano normalmente senza mettere in coda altri gufi. Il gufo se ne va se il destinatario si allontana troppo, cambia zona o si disconnette. Sui server meno recenti e su quelli che non supportano i gufi in volo, la posta continua a funzionare come al solito.

## API del server

```ts
import { getOwlPost } from '@spellbox/sdk';

const post = getOwlPost();
if (post) {
  const result = await post.send({
    from: { name: 'Ministry' }, to: player.citizenId,
    subject: 'Your licence', body: 'Your licence is ready for collection.'
  });
  if (!result.ok) console.warn(result.reason);
  const unread = await post.unread(player.citizenId);
}
```

L’export `owlPost` accetta l’ID del destinatario, il testo, un oggetto facoltativo e un mittente facoltativo (ID cittadino o `{ name }`). Se ometti il mittente, la lettera arriva dall’**Ufficio di posta via gufo**. Solo un personaggio può ricevere risposte. Il campo facoltativo `items` assegna oggetti nel formato `{ name, count, metadata? }`. Usa solo dati affidabili del server. La posta di sistema è gratuita e salta il controllo della presenza in ufficio e il limite di invii del giocatore. Restano validi i limiti di testo e pile. Una lettera di sistema può superare il limite della casella se non ci sono lettere lette da eliminare.

Il bus condiviso emette `owlpost:sent(fromIdOrNull, toId, letterId)` dopo il salvataggio e `owlpost:delivered(toId, unreadCount)` alla consegna in gioco o alla notifica durante il caricamento del personaggio.

## Persistenza

Prima di salvare un pacco, la Posta via gufo preleva gli oggetti e richiede il salvataggio del personaggio. Al ritiro riserva la riga prima di aggiungere gli oggetti e salva il personaggio dopo la conferma della transazione di ritiro. Se la consegna fallisce, annulla le modifiche parziali. Il salvataggio del personaggio e la transazione della lettera sono operazioni distinte. Un arresto improvviso tra le due può causare la perdita di oggetti. Se il salvataggio del personaggio fallisce e il nucleo riprova più tardi, sul disco può restare una versione precedente della bisaccia. Esegui insieme il backup delle tabelle dei personaggi e della Posta via gufo.

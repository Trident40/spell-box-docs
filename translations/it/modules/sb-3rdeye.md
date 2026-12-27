---
source: 8c5af1fc6c
---

# sb-3rdeye

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Tieni premuto **Alt sinistro** e al centro dello schermo si apre un piccolo occhio. Guarda qualcosa e, se ci puoi fare qualcosa, l’occhio si sveglia (iride dorata, un lento anello di rune) e le opzioni scivolano fuori accanto a lui. **Clicca** per aprire il menu, poi clicca un’opzione o premi il suo numero.

Funziona su altri giocatori, PNG, creature, oggetti di scena, gli oggetti già piazzati nella mappa (panchine, forzieri, porte) e semplici punti nel mondo. Le opzioni le aggiungono le altre risorse. sb-3rdeye si occupa dell’occhio, del raggio, del menu, dei controlli sulla distanza e della sicurezza.

<figure>
  <img src="/img/eye-on-player.jpg" alt="Il terzo occhio puntato su un altro giocatore, con le sue opzioni accanto" loading="lazy">
  <figcaption>Alt premuto su un altro studente. L’occhio diventa dorato quando c’è qualcosa da fare.</figcaption>
</figure>

## Cosa puoi fare con gli altri giocatori

Già di base fa parecchio, così un server ha qualcosa fin dal primo giorno. Guarda qualcuno entro un paio di metri:

| Opzione | Chi la vede | Cosa succede |
| --- | --- | --- |
| **Presentati** | Tutti | Gli viene detto il tuo nome. Buone maniere, ed è così che i nomi girano nel RP. |
| **Mostra i documenti** | Tutti | Sul suo schermo compare una scheda: il tuo nome, da dove vieni, la tua casa e il tuo anno (studenti) o il tuo lavoro (diplomati), e il tuo livello se gira sb-leveling. |
| **Dai monete** | Chiunque abbia monete nel borsellino | Scrivi un importo (`2g 5s`) e passa da borsellino a borsellino. Di default al massimo 100 Galeoni alla volta, e se l’altro se ne va mentre stai contando, le monete restano a te. |
| **Consegna qualcosa** | Chiunque abbia qualcosa nella bisaccia | Scegli un oggetto e quanti. Passa dal dare della bisaccia stessa, quindi il peso trasportabile conta e niente può essere duplicato. Serve sb-inventory. |
| **Offrigli un lavoro** | Capi | Riceve l’offerta di lavoro e può dire sì o no. Serve sb-jobs. |
| **Gestisci dipendente** | Capi, mentre guardano un loro dipendente | Promuovilo, retrocedilo o licenzialo. Serve sb-jobs. |
| **Assegna / Togli punti alla Casa** | Prefetti (fino a 5) e staff con `school.points` (fino a 50) | Scegli quanti, di’ il perché, fatto. Finisce nel registro della Coppa delle Case. Serve sb-school. |
| **Chi è? (staff)** | Staff con `admin.lookup` | Numero di sessione, id Spell-Box, citizen id, anno o lavoro, borsellino. Funziona anche da più lontano. |

Tra presentazioni e richieste di documenti c'è una breve attesa per coppia, per evitare di sommergere lo schermo di messaggi. L'opzione resta in grigio con «Aspetta un momento» sotto. Puoi disattivare le opzioni nella configurazione una per volta o tutte insieme per usare le tue.

<figure>
  <img src="/img/eye-menu.jpg" alt="Il menu del terzo occhio aperto, con le opzioni numerate" loading="lazy">
  <figcaption>Clicca e il menu si apre. Scegli col mouse o con i tasti da 1 a 9.</figcaption>
</figure>

## Controlli

| Azione | Predefinito |
| --- | --- |
| Aprire l’occhio | Tieni premuto **Alt sinistro**. I giocatori possono cambiarlo nei Controlli del gioco, sotto il nome del tuo server. |
| Aprire il menu | **Clic sinistro** |
| Scegliere | Fai clic, premi da **1 a 9** o usa **↑/↓** (anche W/S, Tab e Maiusc+Tab) e poi **Invio**. **Home** e **Fine** vanno alla prima e all'ultima voce. Le frecce scorrono in ciclo e saltano le opzioni in grigio. |
| Chiudere | Lascia Alt, **Esc**, **clic destro** o clicca da qualsiasi altra parte |

Se guardi un obiettivo con opzioni ma troppo lontano, l'occhio si socchiude e mostra **Avvicinati** e la distanza approssimativa in metri. Sotto trovi una breve descrizione di ciò che guardi. Se ti allontani da qualcuno col menu aperto, le opzioni fuori portata diventano grigie finché non torni.

Alcune opzioni restano in grigio con la motivazione sotto («Aspetta un momento», «Non bastano i soldi»). Puoi sceglierle solo quando la causa scompare.

Mentre l’occhio è aperto viene bloccato solo il lancio degli incantesimi, così il clic non lancia anche una magia. Puoi comunque camminare e guardarti intorno. L’occhio resta chiuso mentre la bisaccia, un menu o la chat hanno la tastiera, e prima che un personaggio sia in gioco.

## Config

`config/3rdeye.json`. Ogni campo è nel [riferimento della config](/reference/config#_3rdeye-json).

| Impostazione | Predefinito | Cosa fa |
| --- | --- | --- |
| `key` | `"lalt"` | Il tasto predefinito dell’occhio. |
| `mode` | `"hold"` | `"hold"` (tieni premuto) o `"toggle"` (premi per aprire e chiudere). |
| `selectKey` | `"mouse1"` | Apre il menu. |
| `rayLength` | `1500` | Fin dove vede l’occhio, in cm. |
| `defaultDistance` | `300` | Quanto devi essere vicino per un’opzione che non specifica una distanza, in cm. |
| `traceIntervalMs` | `50` | Intervallo in ms tra i controlli dell'occhio con la visuale in movimento. |
| `idleTraceMs` | `250` | Intervallo in ms tra i controlli con la visuale ferma. |
| `freezeMovement` | `false` | Impedisce al giocatore di camminare mentre l’occhio è aperto. |
| `interactions` | | Le opzioni integrate per i giocatori: ognuna attiva o no, portata, limite di monete, limiti di punti, attesa. |

## Comandi

| Comando | Chi | Cosa fa |
| --- | --- | --- |
| `/3rdeye list` | `admin.3rdeye` | Tutto ciò che è registrato: id, tipo, risorsa, opzioni. |
| `/3rdeye debug` | `admin.3rdeye` | Scrive nella console del server cosa la gente guarda e sceglie. Mostra anche le chiavi degli oggetti della mappa. |

Gli stessi due funzionano nella console del server come `3rdeye list` e `3rdeye debug`.

## Se l’occhio non compare

- La console del server dovrebbe dire `[sb-3rdeye] ready`.
- Controlla che nient’altro sul PC del giocatore usi Alt sinistro. Oppure imposta `key` su un altro tasto (`"g"`, `"mouse4"`), o `mode` su `"toggle"`.
- L’occhio resta chiuso mentre la chat, la bisaccia o un qualsiasi menu di Spell-Box hanno la tastiera.
- L'occhio interroga il server solo sui tipi di obiettivi con opzioni registrate (giocatori, PNG, oggetti del livello, zone...). È normale che sul pavimento vuoto senza opzioni non invii nulla.
- Nessuna opzione su qualcuno? Attiva `/3rdeye debug`, guardalo e tieni d’occhio la console. `0 option(s)` vuol dire che non corrispondeva niente: troppo lontano, oppure ogni `canInteract` ha detto di no.

## Per gli sviluppatori

Con l'[API del terzo occhio](/api/thirdeye) aggiungi opzioni a giocatori, PNG, creature, elementi di scena, oggetti della mappa e zone. Ogni opzione può essere eseguita sul server, generare un evento o far aprire al client la tua schermata. Passa `{ resource: 'your-resource' }` per rimuovere le opzioni automaticamente quando la risorsa si ferma. Puoi anche [mostrarle in grigio con una motivazione](/api/thirdeye#greyed-out-options) invece di nasconderle.

Evento: `3rdeye:selected`.

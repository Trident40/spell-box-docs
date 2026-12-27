---
source: 5fa2de6493
---

# sb-characters

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Scelta e creazione del personaggio. All’ingresso o dopo `/logout` trovi le carte dei personaggi a schermo intero con l’ultimo già selezionato. Scegli con frecce, numeri, Home/Fine o mouse. Per eliminare premi ✕ o `Delete` e ripeti entro quattro secondi. La creazione ha quattro fasi. Dopo identità, aspetto e Smistamento arriva la lettera di Hogwarts o del Ministero se il server permette agli studenti adulti di saltare la scuola.

<figure>
  <img src="/img/character-select.jpg" alt="Scelta del personaggio" loading="lazy">
  <figcaption>Scelta del personaggio.</figcaption>
</figure>

## Lo specchio

In **Il tuo aspetto** il centro dello schermo diventa uno specchio a figura intera. La telecamera mostra ogni modifica sul personaggio in tempo reale. Trascina o tieni premuto `Q` / `E` per ruotarlo, scorri per avvicinarti al volto o scegli *Sorprendimi*. Con *Annulla* (o `Ctrl+Z`, fino a 40 passaggi) torni indietro. *Ricomincia da capo* ripristina l’aspetto iniziale.

<figure>
  <img src="/img/looking-glass.jpg" alt="Lo specchio, mentre si sceglie un taglio di capelli" loading="lazy">
  <figcaption>Si scelgono i capelli allo specchio.</figcaption>
</figure>

Quello che puoi cambiare viene dall’editor del gioco stesso, quindi le nuove opzioni compaiono da sole quando ArcaneMP le aggiunge:

- **Corporatura**: il corpo e il punto di partenza
- **Viso**, **Carnagione**, **Occhi**, **Sopracciglia**, **Segni**
- **Capelli**: stile più colore, dai colori predefiniti del gioco o qualsiasi colore ti piaccia
- **Barba** e **Occhiali**
- **Voce**: voce uno o due e il tono, con una frase di prova
- **Ultimi ritocchi**: tutto il resto che offre il gioco

L’aspetto finito viene inviato insieme al nuovo personaggio e salvato da `sb-core`. Vedi [aspetto](/core/characters#looks) per come viene salvato e come cambiarlo dopo.

## Lo Smistamento e la lettera

<figure>
  <img src="/img/sorting.jpg" alt="Il passo dello Smistamento" loading="lazy">
  <figcaption>Lo Smistamento.</figcaption>
</figure>

A seconda di `sorting` in [`school.json`](/reference/config#school-json), **Lo Smistamento** mostra la decisione del Cappello Parlante, le sue domande, quattro case tra cui scegliere o un avviso che un professore ti smisterà di persona. Poi arriva la lettera. *Accetta e inizia* porta direttamente alla scelta del luogo di risveglio senza dover cliccare di nuovo sulla carta.

Con `"sorting": "quiz"` il Cappello fa una domanda alla volta. Clicca su una risposta o premi il numero corrispondente. Con *Indietro* torni alla domanda precedente. Dopo l’ultima risposta il Cappello ci pensa un po’ e annuncia la casa. Se vuoi riprovare prima che arrivi la lettera, scegli *Rimetti il Cappello*.

<figure>
  <img src="/img/sorting-quiz.jpg" alt="Una delle domande del Cappello Parlante" loading="lazy">
  <figcaption>Il Cappello ha qualche domanda per te.</figcaption>
</figure>

<figure>
  <img src="/img/sorting-verdict.jpg" alt="Il Cappello Parlante annuncia una casa" loading="lazy">
  <figcaption>Meglio…</figcaption>
</figure>

In [`sorting.json`](/modules/sb-school#the-sorting-hat-s-questions) imposti le domande e le case favorite da ogni risposta.

<figure>
  <img src="/img/letter.jpg" alt="La lettera da Hogwarts" loading="lazy">
  <figcaption>Siamo lieti di informarti...</figcaption>
</figure>

## La scena

Mentre qualcuno sceglie o crea un personaggio viene portato in un bel posto: di default la prima Fiamma della Metropolvere nella Valle di Hogwarts che il gioco conosce (il Castello di Falbarton, poi qualche altra), all’ora d’oro. Una volta scelto il personaggio va dove ha deciso di [svegliarsi](#waking-up).

Vuoi un posto tuo? Vacci con un personaggio qualsiasi e scrivi `/creatorspot` (serve il permesso `admin.creator`, che gli admin hanno). Salva il punto esatto e la direzione in cui guardi in `config/creator.json`.

## Il risveglio

Dopo aver scelto un personaggio, i giocatori decidono dove svegliarsi.

<figure>
  <img src="/img/wake-up.jpg" alt="Si sceglie dove svegliarsi" loading="lazy">
  <figcaption>Dove vuoi svegliarti?</figcaption>
</figure>

- **Dove ti eri fermato.** Spell-Box si ricorda dove si trovava ogni personaggio nel mondo aperto. Annota la sua posizione ogni pochi secondi e la salva ogni minuto e quando esce. Dungeon e altre mappe non vengono ricordati, quindi chi esce mentre è dentro uno di questi si sveglia dove era l’ultima volta all’aperto.
- **La tua sala comune**, per gli studenti già smistati.
- **Qualsiasi posto che hai impostato**: una Fiamma della Metropolvere per nome, oppure un punto esatto. Di base c’è Hogsmeade per tutti e la Sala Grande per gli studenti.

Per ogni personaggio è preselezionato l’ultimo luogo di risveglio. I numeri scelgono subito, Backspace o Esc torna ai personaggi. Con una sola scelta salti la schermata. Chi è in cella o ad Azkaban tramite [sb-auror](/modules/sb-auror) torna direttamente in cella. Compaiono solo le Fiamme della Metropolvere che il gioco trova sulla mappa.

Il gioco posa il personaggio sul pavimento subito sotto il punto scelto e lo trattiene lì finché la stanza non è caricata. Così funzionano anche i punti ai piani alti del castello, come dormitori, torri e sale comuni. Chi si è disconnesso a cavallo di una scopa cade a terra senza subire danni.

Dalla chat, `/play <slot>` lo fa svegliare dove si era fermato, e `/play <slot> <where>` sceglie un altro posto tramite il suo id: `last`, `common_room` o uno dei tuoi che non sia una Fiamma della Metropolvere.

### Impostare i posti

Vai nel posto e scrivi `/spawnspot add <id> <name>`, per esempio `/spawnspot add leaky_cauldron The Leaky Cauldron`. Salva il punto e la direzione in cui guardi in `config/spawns.json`. `/spawnspot list` li mostra e `/spawnspot remove <id>` ne toglie uno. Serve il permesso `admin.spawns`, che gli admin hanno.

Un posto può essere riservato agli studenti o ai diplomati, a certi lavori (un posto all’Ufficio Auror per `auror`) o agli account con un certo permesso. È tutto in [`spawns.json`](/reference/config#spawns-json).

Le ultime posizioni stanno in una tabella tutta loro, `sb_character_spawns`, una riga per personaggio.

## Allineare la telecamera

Lo specchio sta al centro dello schermo e la telecamera inquadra lì il personaggio. Se dietro la telecamera c’è un muro, si avvicina e allarga l’obiettivo da sola.

Se il tuo personaggio sembra fuori posto, apri l’editor in gioco e premi `F7`. Trascina i cursori finché non sta bene nello specchio, sia per *Figura intera* sia per *Primo piano*, poi premi *Copia per creator.json* e incolla il risultato in `config/creator.json`. Viene letto quando la risorsa parte.

| Campo | Significa |
| --- | --- |
| `dist` | Quanto davanti al personaggio sta la telecamera, in cm. |
| `height` | A che altezza sta la telecamera, in cm sopra l’origine del giocatore. |
| `pitch` | Inclinazione, in gradi. Un valore negativo guarda in basso. |
| `fov` | Campo visivo orizzontale, in gradi. Più è basso, più è zoomato. |
| `shift` | Sposta il personaggio a sinistra (negativo) o a destra sullo schermo, in cm. |

Il file completo è nel [riferimento della config](/reference/config#creator-json).

## Comandi

Tutti tranne `/logout` e `/spawnspot` funzionano prima di aver scelto un personaggio.

| Comando | Cosa fa |
| --- | --- |
| `/characters` | Elenca i tuoi personaggi (e apre la schermata). |
| `/newchar <first> <last> [male\|female] [mature] [house]` | Crea un personaggio dalla chat. |
| `/play <slot> [where]` | Gioca un personaggio, e se vuoi svegliati da un’altra parte (`last`, `common_room` o l’id di un posto). |
| `/deletechar <slot> confirm` | Ne elimina uno, per sempre. |
| `/logout` | Torna alla scelta del personaggio. |
| `/creatorspot` | Staff: usa il punto in cui ti trovi come scena della schermata dei personaggi. |
| `/spawnspot add <id> <name>`, `remove <id>`, `list` | Staff: imposta i posti in cui i giocatori possono svegliarsi. |
| `/sbcheck` | Dice in chat quale schermata (se ce n’è una) ha il tuo mouse e la tua tastiera. |

## Sostituirlo

`sb-core` e `sb-school` gestiscono slot, controlli sui nomi, casa e salvataggio. Questa risorsa mostra solo le schermate e inoltra le scelte. Puoi riscriverla facilmente per cambiare stile.

Se mantieni lo script client e sostituisci solo la pagina, lo specchio ha altri tre messaggi. La pagina invia `creatorUndo` e `creatorReset` e il client risponde con `creatorHistory` (`{ undo, changed }` indica quanti passaggi puoi annullare e se l’aspetto è cambiato) per permetterti di abilitare i pulsanti.

L’elenco dei personaggi resta in cache per 30 secondi sulla schermata e scade a ogni modifica. I luoghi di risveglio si cercano una volta sola, evitando di leggere tre volte le stesse righe alla selezione. Vedi [Sostituire un modulo integrato](/build/replacing-a-module).

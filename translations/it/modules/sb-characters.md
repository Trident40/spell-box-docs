---
source: 6717b21bf6
---

# sb-characters

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Scelta e creazione del personaggio. Quando qualcuno entra (o scrive `/logout`) trova una pagina a tutto schermo con i suoi personaggi come carte. Può sceglierne uno, eliminarne uno (lo chiede due volte) o crearne uno nuovo in quattro passi: chi è, il suo aspetto, lo Smistamento e la sua lettera da Hogwarts. Oppure una lettera del Ministero, se il tuo server permette agli studenti adulti di saltare la scuola.

<figure>
  <img src="/img/character-select.jpg" alt="Scelta del personaggio" loading="lazy">
  <figcaption>Scelta del personaggio.</figcaption>
</figure>

## Lo specchio

Il passo dell’aspetto trasforma il centro dello schermo in uno specchio a figura intera e punta la telecamera del gioco sul personaggio stesso del giocatore, così ogni scelta gli compare addosso dal vivo. Trascina (o tieni premuto `Q` / `E`) per farlo girare, usa la rotellina per passare dalla figura intera a un primo piano del viso, oppure premi *Sorprendimi*.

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

Cosa mostra il passo dello Smistamento dipende da `sorting` in [`school.json`](/reference/config#school-json): la decisione del Cappello, una scelta fra quattro case, oppure un avviso che un professore li smisterà di persona. Poi arriva la lettera, e sono dentro.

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

Se c’è una sola scelta la schermata viene saltata. Anche chi è tenuto in una cella o ad Azkaban da [sb-auror](/modules/sb-auror) la salta, perché torna nella sua cella. Un posto con la Metropolvere compare solo quando il gioco del giocatore riesce a trovare quella Fiamma sulla sua mappa.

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

Le regole (slot, controlli sui nomi, la casa, il salvataggio) stanno tutte in `sb-core` e `sb-school`. Questa risorsa mostra solo le schermate e passa avanti le scelte, quindi è una bella candidata da riscrivere se vuoi un aspetto diverso. C’è una guida in [Sostituire un modulo integrato](/build/replacing-a-module).

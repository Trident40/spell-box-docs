---
source: 47a1ef1a2a
---

# sb-billboards

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Metti le tue insegne, i tuoi manifesti, avvisi e tabelloni in tempo reale ovunque nel mondo. Solo per lo staff.

Piazzarne uno è come costruire in un gioco survival: apri il pannello, scegli cosa va sul tabellone, premi **Place in the world**, e un contorno dorato luminoso segue il tuo mirino. Si appiattisce sui muri, sta in piedi sui pavimenti e pende dai soffitti. Giralo con la rotellina del mouse, ridimensionalo, alzalo o abbassalo di poco, clicca, ed è su per tutti. Mentre miri vedi anche la mesh vera con l’immagine già sopra (quella la vedi solo tu).

Sotto il cofano ogni tabellone è una mesh che il server genera per tutti, e il gioco di ogni giocatore ci dipinge sopra l’immagine con l’API `Billboards` di ArcaneMP (1.18.2+). Il materiale mantiene l’illuminazione del gioco, così sembra che stia lì da sempre.

<figure>
  <img src="/img/billboard-placing.jpg" alt="Si piazza un tabellone: la barra dei controlli" loading="lazy">
  <figcaption>Si piazza un tabellone. La barra dice a cosa è attaccato e quanto è grande.</figcaption>
</figure>

## Cosa può mostrare un tabellone

| Tipo | Cos’è | Formati |
| --- | --- | --- |
| **Design** | Uno dei tabelloni integrati, compilato dal pannello: Notice (avviso), Wanted poster (manifesto da ricercato), Shop sign (insegna di negozio), prima pagina della Gazzetta del Profeta, classifica della Coppa delle Case (in tempo reale). Sono animati (luce di candela sulla pergamena, foglia d’oro che cattura la luce, foto che si muovono, sabbia che scende nelle clessidre delle case). Togli la spunta ad *Animated* per averne uno fermo. | - |
| **Link a un’immagine** | Una tua immagine dal web, tramite link. Funzionano anche i link alle pagine di Imgur (per un album, apri l’immagine e copia il suo link). | PNG, JPEG, **GIF (animate)**, WebP, SVG, AVIF, BMP. I `.gifv` di Imgur e le brevi clip `mp4`/`webm` girano in loop senza audio. |
| **Immagine del server** | Un file in `sb-billboards/images/` sul tuo server. Dopo averne aggiunto uno riavvia la risorsa. | PNG, JPEG, BMP (è quello che il gioco carica come texture semplice, quindi qui niente GIF animate: per quelle usa un link a un’immagine) |
| **Pagina web** | Qualsiasi pagina `https://`, disegnata dal vivo. Nessuno può cliccarci. | Qualsiasi cosa faccia la pagina |

<figure>
  <img src="/img/billboard-designs.jpg" alt="I cinque design integrati dei tabelloni" loading="lazy">
  <figcaption>I design integrati: Notice, Wanted poster, Gazzetta del Profeta, Shop sign e la Coppa delle Case in tempo reale.</figcaption>
</figure>

La forma dell’immagine conta: un’immagine 2:1 su un’insegna 2:1 sta bene, una quadrata viene tagliata (o bordata, se scegli *Whole picture*).

## Modelli dei tabelloni (leggi prima questo)

Un tabellone ha bisogno di una mesh del gioco che possa portare un’immagine: un’insegna, un quadro, un manifesto. Spell-Box non include nessun percorso di mesh, perché preferisco che tu scelga quelle che esistono davvero nella tua build invece di fidarti di un’ipotesi. Ci vogliono dieci secondi:

1. `/billboard` → **Models** → **Pick from the world**.
2. Mira a un’insegna o a un quadro che fa parte del mondo (un riquadro blu mostra cosa hai preso) e clicca.
3. Dagli un nome e premi **Save model**.

Spell-Box legge la mesh e le sue dimensioni dal gioco e indovina in che direzione è rivolta. Se un tabellone piazzato viene fuori al contrario, premi **Flip** sul modello; se l’immagine non compare, prova gli altri nomi di texture (`Diffuse Map` sulle insegne, `Diffuse` sui quadri) o lo slot 1. Correggere un modello sposta ogni tabellone che lo usa, così non devi mai rifarli.

<figure>
  <img src="/img/billboard-model.jpg" alt="Si modifica un modello di tabellone" loading="lazy">
  <figcaption>Un modello preso dal mondo. Flip sistema quello che viene fuori al contrario.</figcaption>
</figure>

Puoi anche mettere i modelli in `config/billboards.json`, se li vuoi sotto controllo di versione.

## Controlli mentre piazzi

| Tasto | Cosa fa |
| --- | --- |
| Tasto sinistro / Invio | Lo mette su |
| Shift + tasto sinistro | Lo mette su e ne piazza un altro uguale |
| Rotellina del mouse, Q / E | Ruota (tieni premuto Shift per 1°) |
| Z / X | Più piccolo / più grande |
| R / F | Alza / abbassa (Shift per 1 cm) |
| G | Aggancio alle superfici sì/no (se è spento lo tiene sospeso in aria davanti a te) |
| T | Azzera rotazione e altezza |
| Tieni premuto Alt | Cammina in giro senza uscire dallo strumento |
| Tasto destro / Backspace | Annulla |

Mentre piazzi il tuo personaggio non si muove e non lancia incantesimi (la telecamera sì), così i clic non sparano magie contro il muro.

## Il pannello

`/billboard` lo apre. **Boards** elenca tutto ciò che è su, dal più vicino, con Edit, Move e Take down. **New board** è dove ne compili uno e lo vedi dal vivo prima che venga messo su. **Models** è l’elenco delle mesh che i tabelloni possono usare.

<figure>
  <img src="/img/billboard-panel.jpg" alt="Il pannello dei tabelloni" loading="lazy">
  <figcaption>/billboard: ogni tabellone, dal più vicino.</figcaption>
</figure>

<figure>
  <img src="/img/billboard-edit.jpg" alt="Si modifica un tabellone con l’anteprima dal vivo" loading="lazy">
  <figcaption>Si modifica un tabellone, con l’anteprima dal vivo a destra.</figcaption>
</figure>

## Comandi

| Comando | Chi | Cosa fa |
| --- | --- | --- |
| `/billboard` (anche `/billboards`, `/bb`) | `admin.billboards` | Apre il pannello. Se prima guardi un tabellone, si apre direttamente su quello. |
| `sbbillboards list` | console del server | Ogni tabellone con il suo id |
| `sbbillboards remove <id>` | console del server | Ne toglie uno |

Il ruolo `admin` ha già `admin.*`, quindi gli admin ce l’hanno.

## Config

`config/billboards.json` (scritto con i valori predefiniti al primo avvio):

| Impostazione | Predefinito | Cosa fa |
| --- | --- | --- |
| `maxBoards` | `200` | Il massimo di tabelloni sul server. Il gioco di ogni giocatore disegna al massimo 256 texture personalizzate, contando tutte le risorse. |
| `allowImageLinks` | `true` | Lo staff può usare immagini tramite link. |
| `allowUrls` | `true` | Lo staff può mettere pagine web esterne sui tabelloni. |
| `streamRange` | `30000` | I giocatori entro questa distanza (cm) ricevono la mesh di un tabellone. |
| `drawDistance` | `20000` | Oltre questa distanza (cm) i giocatori smettono di disegnare un tabellone. `0` non smette mai. |
| `webRange` | `3000` | I tabelloni dal vivo (design, link a immagini, pagine web) girano solo per i giocatori entro questa distanza (cm). Ogni tabellone dal vivo è un piccolo browser in background, quindi tienila contenuta. Le immagini del server la ignorano. |
| `collision` | `true` | I giocatori urtano contro i tabelloni. |
| `ghostMesh` | `true` | Mostra a chi piazza la mesh vera mentre mira, non solo il contorno. |
| `houseCupSeconds` | `60` | Ogni quanto i tabelloni della Coppa delle Case controllano la classifica. `0` lo disattiva. |
| `models` | `{}` | Modelli dei tabelloni per nome: `{ "mesh", "slot", "parameter", "size": { "width", "height", "depth" }, "pivotUp", "faceYaw", "material"? }` |

I tabelloni e i modelli scelti in gioco stanno nel database (`sb_billboards`, `sb_billboard_models`). Il riferimento completo della config è nella [pagina della config](/reference/config#billboards-json).

## Per gli sviluppatori

Anche altre risorse possono mettere su tabelloni, modificarli e toglierli. Vedi [l’API Billboards](/api/billboards).

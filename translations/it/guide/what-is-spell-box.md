---
source: 71355b862c
---

# Cos’è Spell-Box?

Spell-Box è un framework di roleplay per [ArcaneMP](https://github.com/arcane-mp), la mod multigiocatore di Hogwarts Legacy. Lo metti nella cartella `resources` del tuo server e hai la base per un vero server RP: account, personaggi, denaro, oggetti, lavori, una scuola, una banca e un’API su cui costruire il resto del server.

Volevo qualcosa che *sembrasse* davvero Hogwarts. Così in Spell-Box ogni personaggio inizia come studente. Vieni smistato, vai a lezione, impari incantesimi superando le lezioni, vinci (o perdi...) punti per la tua casa e sostieni i G.U.F.O. e i M.A.G.O. Una volta diplomato ti lasci Hogwarts alle spalle e inizia la vita da adulto: un lavoro, uno stipendio, una camera blindata alla Gringott.

E i risultati degli esami ti seguono. Vuoi diventare Auror? Meglio avere buoni M.A.G.O. in Difesa, Incantesimi, Pozioni e Trasfigurazione.

## Cosa c’è nella scatola

- **Account tutti suoi.** Ogni giocatore riceve un id Spell-Box permanente (tipo `SB-7KQ2MX`) e, se vuoi, un accesso a schermo intero con password e PIN prima della scelta del personaggio. Se perdi il PC, i tuoi personaggi restano.
- **Personaggi.** Più di uno per account, ognuno col suo aspetto, creati in un editor del personaggio dal vivo.
- **Vita scolastica.** Smistamento, una giornata scolastica che va avanti da sola, un percorso dorato verso ogni lezione, lezioni che insegnano incantesimi, punti della casa, la Coppa delle Case, esami e diploma. Tutti e sette gli anni stanno in un giorno o due di gioco.
- **Vita da adulti.** Lavori con gradi, stipendio e turni, una bacheca dei lavori, capi che gestiscono il loro posto di lavoro, bande, una camera blindata alla Gringott e oggetti in una bisaccia.
- **Livelli.** Ogni personaggio sale da 1 a 100 giocando davvero (il tempo AFK non conta), con un momento di salita di livello che vale l’attesa.
- **Vero denaro magico.** Galeoni, Falci e Zellini (17 Falci fanno un Galeone, 29 Zellini una Falce). Tutto viene salvato in Zellini così niente si arrotonda in modo strano, e ogni movimento di denaro viene registrato.
- **Parla la lingua dei tuoi giocatori.** Inglese, tedesco, olandese, spagnolo, francese, italiano, ungherese, polacco, portoghese, thailandese, turco e norvegese, a scelta di ogni giocatore. Vedi [Lingue](/core/languages).
- **Un’API per sviluppatori che è un piacere usare.** Prendi un giocatore, dagli dei soldi, assegnagli un lavoro, ascolta gli eventi. Tutto è tipizzato.
- **Fatto per server grandi.** MySQL / MariaDB con pool di connessioni, salvataggi a blocchi e migrazioni fatte bene. 300 personaggi si salvano in molto meno di un decimo di secondo su un MariaDB standard.

## Tante risorse, non un blocco unico

C’è un nucleo che tiene le cose importanti, e tutto il resto è una risorsa a sé che gli sta sopra. Non ti piace la schermata dei personaggi? Sostituisci `sb-characters`. Hai un server solo per adulti? Lascia fuori `sb-school`. Vuoi il tuo sistema di lavori? Butta `sb-jobs` e scrivi il tuo sulla stessa API.

| Risorsa | Cosa fa |
| --- | --- |
| [`sb-core`](/modules/sb-core) | Il cuore: account, personaggi, denaro, oggetti, dati dei lavori, permessi, il database e l’API. Tutto il resto ha bisogno di questa. |
| [`sb-ui`](/modules/sb-ui) | L’HUD (salute, fiato, borsellino, posizione, orologio e la lezione in corso), notifiche, menu, inserimento di testo e barra di avanzamento. |
| [`sb-login`](/modules/sb-login) | La schermata a tutto schermo di accesso, registrazione e PIN. |
| [`sb-characters`](/modules/sb-characters) | La scelta del personaggio e l’editor dello specchio. |
| [`sb-school`](/modules/sb-school) | Hogwarts: lo Smistamento, le lezioni, gli esami, i punti della casa e il diploma. |
| [`sb-spells`](/modules/sb-spells) | Quali incantesimi conosce ogni personaggio, e il blocco di quelli che non conosce. |
| [`sb-jobs`](/modules/sb-jobs) | Turni e stipendio, la bacheca dei lavori del Ministero e i capi che gestiscono il posto di lavoro. |
| [`sb-gringotts`](/modules/sb-gringotts) | La banca: depositi, prelievi, bonifici tra camere blindate, estratti conto. |
| [`sb-inventory`](/modules/sb-inventory) | La bisaccia (**I**): oggetti, i vestiti che indossi, una barra rapida, bauli, forzieri e il terreno. |
| [`sb-leveling`](/modules/sb-leveling) | Livelli da 1 a 100, guadagnati col tempo passato davvero a giocare. |
| [`sb-billboards`](/modules/sb-billboards) | Insegne, manifesti, avvisi e bacheche in tempo reale ovunque nel mondo, messi dallo staff. |
| [`sb-shops`](/modules/sb-shops) | Banconi dei negozi: negozi del Ministero, negozi gestiti da un lavoro e locali che i giocatori comprano con un atto e gestiscono da sé, con cassa, personale e una lista "compriamo". |
| [`sb-3rdeye`](/modules/sb-3rdeye) | Tieni premuto Alt sinistro e guarda qualcuno o qualcosa per vedere cosa puoi farci: presentarti, mostrare i documenti, dare monete o oggetti, offrire un lavoro, dare punti della casa. |
| [`sb-auror`](/modules/sb-auror) | Auror e la Pattuglia della Squadra Speciale Magica: Incarcerous, scortare, perquisizioni, bacchette, celle, Azkaban, multe, mandati, fedine penali e manifesti da ricercato, tutto dall’Ufficio Auror. |
| [`sb-admin`](/modules/sb-admin) | Il menu dello staff (F7) e un pannello web: ban, avvisi, segnalazioni, spettatore, noclip, una console dal vivo e ruoli dello staff. |

Nessuna mette le mani nel codice di un’altra. Parlano con `sb-core` solo tramite la sua API pubblica e gli eventi, che è esattamente la stessa API che ricevono le tue risorse.

## Come leggere questa documentazione

Dipende da chi sei:

- **Gestisci un server.** Inizia da [Installazione](/guide/installation), poi [La prima ora sul tuo server](/guide/first-hour). Il [riferimento della config](/reference/config) e i [comandi](/reference/commands) sono le due pagine su cui tornerai sempre.
- **Vuoi sapere come funziona.** [Il quadro generale](/core/overview) e il resto di quella sezione percorrono il nucleo un pezzo alla volta.
- **Stai creando una risorsa.** Vai dritto a [La tua prima risorsa](/build/your-first-resource). La [sezione API](/api/) è l’elenco completo di tutto ciò che puoi chiamare.

::: tip Cosa ti serve
Un server ArcaneMP in versione 1.18.2 o più recente, Node 22.5 o più recente per gli script del server, e MySQL 8+ o MariaDB 10.6+. Tutto qui.
:::

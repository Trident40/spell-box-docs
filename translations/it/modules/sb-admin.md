---
source: 926e16cca2
---

# sb-admin

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span><span class="tag staff">Staff</span></div>

Tutto quello che serve al tuo staff, in due posti: un menu in gioco (**F7**) e un pannello web nel browser. Ban, avvisi, kick, note, segnalazioni dei giocatori, modifica dei personaggi (anno scolastico, casa, esami, lavoro, nome e altro), spettatore, noclip, una console dal vivo, ruoli dello staff e riavvii del server. Tutto finisce in un’unica cronologia per giocatore, così chi è di turno dopo vede cosa è successo prima.

## Il menu dello staff

Premi **F7** o scrivi `/admin`. A sinistra si apre un pannello con sei schede (il lato dello staff è in inglese, quindi qui sotto trovi i nomi come li vedi):

| Scheda | Cosa c’è |
| --- | --- |
| **Home** | Attiva o disattiva Noclip, Invisibile, Modalità dio e numeri di sessione sopra le teste. Curati, teletrasportati al segnaposto sulla mappa o copia la posizione. **Segnalazioni in attesa** mostra le ultime tre ancora aperte, ciascuna con il pulsante *Me ne occupo*. |
| **Players** | Tutti quelli online con ping e lavoro. Clicca su uno per aprire la sua scheda. |
| **Segnalazioni** | I messaggi inviati con `/report`. Prendine uno in carico per avvisare la squadra e il giocatore. Chiudilo con una nota per avvisare di nuovo il giocatore. |
| **History** | Ogni ban, avviso, kick, nota e modifica al personaggio, con ricerca. C’è un filtro per i ban ancora in vigore. |
| **Log** | Cosa ha fatto il resto dello staff, dal vivo. |
| **Server** | Annunci, riavvii programmati, ora del gioco e meteo. |

I tasti da `1` a `6` cambiano scheda e `/` porta alla ricerca dei giocatori. **Esc** esce prima dalla casella attiva, poi chiude il menu alla seconda pressione. Il menu si adatta agli schermi 1440p e 4K.

La scheda del giocatore sta accanto al menu. In alto ci sono i pulsanti: messaggio, vai da lui, portalo qui, rimandalo indietro, spettatore, congela e cura, poi tutto quello che serve per [modificare il suo personaggio](#editing-a-character), poi avviso, kick, ban e nota. Sotto ci sono i suoi dati (id Spell-Box, ping, mappa, personaggio, denaro, pagella scolastica, livello, incantesimi, IP e posizione) e tutta la sua cronologia.

I pulsanti compaiono solo per quello che il tuo ruolo permette. Un moderatore non vede Ban, per esempio.

### Cosa vede il giocatore

- **Gli avvisi** non sono solo una riga in chat. Al centro del suo schermo compare un riquadro, e deve tenerlo davanti per qualche secondo (`warns.holdSeconds`) e cliccare *Ho capito*. Se era offline, lo aspetta al prossimo accesso. La cronologia mostra se l’ha visto.
- **Congela** gli impedisce di muoversi e mette una piccola barra in cima al suo schermo, così sa perché.
- **Annunci** e **messaggi dallo staff** compaiono in cima allo schermo e finiscono in chat.
- **Kick** e **ban** mostrano il motivo nella schermata di disconnessione del gioco. Un ban mostra anche il suo id, quando finisce e il tuo link per il ricorso, se ne hai impostato uno.

Tutto questo è tradotto nella [lingua](/core/languages) del giocatore. Il lato dello staff è in inglese.

### Spettatore

La tua telecamera scivola dietro al giocatore, ovunque vada. **Backspace** (o di nuovo `/spectate`) la ferma e ti rimette dov’eri. Mentre sei spettatore nessuno può vederti.

### Noclip

**F8** o `/noclip`. Vola attraverso i muri:

| Tasto | Cosa fa |
| --- | --- |
| W A S D | Muoviti nella direzione in cui guarda la telecamera |
| Spazio | Su |
| Ctrl | Giù |
| Shift | Veloce |
| Alt | Lento |

Mentre è attivo nessun altro può vederti, nessuno ti urta e niente ti fa male. Disattivalo e vieni appoggiato a terra sotto il punto in cui sei.

F7 e F8 si possono cambiare nei Controlli del gioco (sotto il nome del tuo server).

## Il pannello web

Il pannello web gira dentro sb-admin stesso. Non c’è nient’altro da installare.

**Accesso:** scrivi `/panel` in gioco. Ricevi in chat un link monouso (e te lo ritrovi anche negli appunti). Aprilo nel browser e sei dentro, nessuna password da custodire. La primissima volta, prima che qualcuno abbia un ruolo, scrivi invece `sbadmin web` nella console del server. Ti dà un codice con accesso completo.

**Aprirlo all’esterno:** ascolta sulla porta **40125**. Apri quella porta sulla tua macchina (TCP), oppure mettilo dietro un reverse proxy e imposta `web.publicUrl` così i link puntano all’indirizzo giusto.

| Pagina | Cosa c’è |
| --- | --- |
| **Dashboard** | Giocatori online, un grafico dei giocatori nelle ultime 24 ore, il picco, memoria, CPU, segnalazioni aperte, ban in vigore e le ultime azioni dello staff. |
| **Players** | Tutti quelli online. Clicca su uno per la stessa scheda che hai in gioco. La ricerca trova anche gli account offline, così puoi bannare o annotare qualcuno che non è connesso. |
| **Reports** | Come in gioco, con un contatore dal vivo nella barra laterale. |
| **History** | Ogni ban, avviso, kick, nota e modifica al personaggio. |
| **Live console** | Il log del server mentre succede, e una casella per eseguire comandi della console (serve `admin.console`). |
| **Staff activity** | Chi ha fatto cosa, dal gioco, dal pannello o dalla console. |
| **Staff roles** | Chi ha quale ruolo. Assegna ruoli o toglili (serve `admin.roles`). |
| **Server** | Annunci, riavvio tra qualche minuto, kick per tutti, ora del gioco e meteo. |

Il browser riceve direttamente gli aggiornamenti del cruscotto, del contatore delle segnalazioni e della console in tempo reale. I dati del cruscotto arrivano ogni 10 secondi senza interrogazioni continue.

La **console in tempo reale** filtra per livello e testo, completa i comandi con **Tab** e conserva la cronologia quando ricarichi. Se scorri verso l'alto appare un pulsante per le nuove righe senza riportarti in fondo. Ovunque nel pannello, `/` porta alla ricerca e da **Alt+1** ad **Alt+8** cambi pagina.

Una sessione dura `web.sessionHours` ore (12). Il pannello verifica `admin.panel` ogni 15 secondi. Se revochi il ruolo, al controllo successivo termina l'accesso e si chiudono subito i relativi flussi, come alla disconnessione. I tentativi di accesso sono limitati per IP. Solo chi ha `admin.ban` vede gli IP e gli ID hardware.

### Come si protegge il pannello

- Il pannello controlla `Origin` e `Sec-Fetch-Site` e rifiuta richieste da altri siti perché non possano usare la sessione di un membro della squadra.
- Invia le modifiche in JSON (altrimenti `415`). Oltre 64 KB di contenuto ricevi `413`. Ogni sessione ammette 120 modifiche al minuto, poi restituisce `429` con `Retry-After`.
- Ogni risposta ha intestazioni di sicurezza più restrittive. Se `web.publicUrl` inizia con `https://`, il cookie di sessione riceve l'attributo `Secure` e il pannello invia HSTS.
- Il pannello si fida di `X-Forwarded-For` solo se `web.publicUrl` è impostato e la richiesta proviene dallo stesso computer (il tuo proxy inverso). Altrimenti usa l'indirizzo che vede direttamente.
- I file del pannello vengono memorizzati nella cache con un ETag e inviati compressi con Brotli o gzip per aprirlo rapidamente anche con una connessione lenta.

::: details Se usi l'API del pannello
Il flusso in tempo reale invia `hello` alla connessione, `logs` (più righe della console invece della singola riga di `log`), `stats` (dati del cruscotto ogni 10 secondi) e `counts` (segnalazioni aperte). `GET /api/counts` restituisce gli stessi conteggi e `GET /api/dashboard?points=N` aggiunge gli ultimi `N` punti del grafico dei giocatori. Nel gioco le callback `sb-admin:open` e `sb-admin:refresh` ora includono `latestReports`.
:::

## Modificare un personaggio

Apri la scheda di qualcuno e la parte centrale è tutta dedicata al suo personaggio. Funziona su chiunque abbia un personaggio in gioco, dal menu F7 o dal pannello web.

| Gruppo | Pulsanti | Permesso |
| --- | --- | --- |
| **Personaggio** | Nome e dati (nome e cognome, strega o mago, data di nascita, nazionalità). Scelta del personaggio: lo salva e lo rimanda all’elenco dei suoi personaggi. | `admin.character` |
| **Hogwarts** | Anno (da 1 a 7), Casa (o non smistato), Diploma / Ritorno a Hogwarts, Esami (imposta o cancella qualsiasi G.U.F.O. o M.A.G.O.), Punti della casa, Ruolo scolastico (prefetto, caposcuola, capitano di Quidditch o uno che scrivi tu) | `admin.school` |
| **Magia** | Incantesimi (insegnane uno o toglilo), Livello (imposta un livello, o dai o togli XP) | `admin.spells`, `admin.level` |
| **Lavoro** | Lavoro (qualsiasi lavoro in `jobs.json`, qualsiasi grado), Togli lavoro, In/Fuori servizio, Gruppo (compare quando hai impostato delle bande) | `admin.jobs` |
| **Denaro e oggetti** | Denaro (dai, togli o imposta un conto a un certo importo), Oggetto (dai o togli) | `admin.money`, `admin.items` |

Sono forzature dello staff, quindi le regole della scuola e dei lavori non si mettono in mezzo. Puoi mettere uno del secondo anno al sesto, scrivere un M.A.G.O. per qualcuno che non l’ha mai sostenuto, rimandare a scuola un diplomato o fare di uno del primo anno un Auror. Alcune cose valgono comunque: il grado di un lavoro deve esistere, i nomi seguono le stesse regole dell’editor del personaggio, e i punti della casa vanno solo agli studenti smistati (contano per la Coppa delle Case).

Cosa fa ogni modifica dietro le quinte:

- **Anno** sposta le sue lezioni sulle materie del nuovo anno e fa ripartire il conteggio delle lezioni verso l’anno successivo. Per un diplomato cambia solo l’ultimo anno sulla sua pagella.
- **Diploma** chiude le sue lezioni e i suoi ruoli scolastici, come uscire tramite sb-school. **Ritorno a Hogwarts** lo rende di nuovo studente nell’anno indicato sulla sua pagella. Lavoro e denaro restano come sono.
- **Casa** passa dallo Smistamento, quindi chi ascolta `player:sorted` lo viene a sapere. I punti che ha guadagnato restano alla sua vecchia casa.
- **Togli lavoro** lo rimette sul lavoro predefinito (`jobs.default` in core.json, `unemployed` di base).
- **Impostare un livello** salta le ricompense di livello. Dare XP fa partire il passaggio di livello come al solito.

Per la maggior parte delle modifiche il giocatore riceve un piccolo avviso sullo schermo ("Un membro dello staff ti ha spostato al 4° anno"), nella sua lingua. Incantesimi, punti della casa e XP lo avvisano già da soli.

Ogni modifica viene scritta due volte. Compare dal vivo nella scheda **Log**, e viene salvata nella fedina del giocatore come **modifica** con un id `E-`, che dice com’era prima e dopo (`year 2 → 6`, `Unemployed → Auror · Head Auror`). Così resta lì anche dopo un riavvio, è sulla sua scheda accanto ad avvisi e ban, e la scheda History può filtrare solo le modifiche.

## Ban

```
/ban 4 3d Duping Galleons through the satchel
/ban SB-7KQ2MX perm Hacking
/unban B-7KQ2MX Appeal accepted
```

I tempi sono `30m`, `6h`, `3d`, `2w`, `1mo` o `perm`. Puoi bannare qualcuno offline tramite il suo id Spell-Box, dalla chat o dalla ricerca del pannello web.

Ogni ban, avviso, kick, nota e modifica al personaggio riceve un id breve: `B-` per i ban, `W-` avvisi, `K-` kick, `N-` note, `E-` modifiche. I giocatori lo citano quando fanno ricorso, e `/unban` lo accetta.

I ban restano attaccati all’account Spell-Box. Con `bans.matchHardware` attivo (il predefinito) restano attaccati anche all’id hardware del PC, così un account nuovo non basta ad aggirarli. Se un giocatore bannato si presenta con un nuovo account, quell’account viene aggiunto al ban. `bans.matchIp` fa lo stesso con gli indirizzi IP. Di default è disattivato, perché la gente condivide case, reti universitarie e operatori telefonici.

Il proprietario del server non può essere cacciato, bannato o congelato da nessun altro.

## Segnalazioni

Qualsiasi giocatore può scrivere:

```
/report someone is flying a broom through the library
/report 4 keeps casting Depulso at people in Hogsmeade
```

Un numero iniziale identifica il giocatore. La squadra online riceve subito la segnalazione in entrambi i pannelli. Se non c'è nessuno, resta salvata in Segnalazioni e in **Segnalazioni in attesa** nella Home. Il giocatore viene avvisato quando qualcuno se ne occupa. Due persone non possono chiudere la stessa segnalazione, perché una segnalazione chiusa non si può richiudere. Un'attesa (`reports.cooldownSeconds`) evita lo spam.

## Riavvii

`/restartin 15` (o la scheda Server) fa partire un conto alla rovescia e avvisa tutti sullo schermo ai minuti indicati in `restarts.warnAt`. A zero vengono salvati tutti e, con `restarts.exit` attivo, il processo del server si ferma, così il tuo host o il tuo gestore di processi lo fa ripartire. `/restartin cancel` lo annulla.

Per i riavvii giornalieri, metti degli orari in `restarts.times`, tipo `["06:00", "18:00"]` (secondo l’orologio del server).

## Ruoli

I ruoli stanno in `core.json` di sb-core ([Permessi](/core/permissions)). Di base:

- `owner` e `admin` possono fare tutto quello che c’è qui.
- `moderator` copre il lavoro di tutti i giorni: il menu, i giocatori, kick, avvisi, note, cronologia, segnalazioni, messaggi, spettatore, congelare, teletrasporto, cure, noclip e id. Niente ban, denaro, oggetti, modifiche ai personaggi o controlli del server.

Ogni permesso che usa sb-admin è nella [pagina dei permessi](/reference/permissions).

## Comandi

`<id>` è il numero di sessione del giocatore (lo vede con `/id`). La maggior parte dei comandi accetta anche un id Spell-Box. Gli importi si scrivono tipo `5g 3s`.

| Comando | Permesso |
| --- | --- |
| `/admin` | `admin.panel` |
| `/panel` | `admin.web` |
| `/kick <id> <reason>` | `admin.kick` |
| `/warn <id> <reason>` | `admin.warn` |
| `/ban <id> <time> <reason>` | `admin.ban` |
| `/unban <ban id> [reason]` | `admin.ban` |
| `/note <id> <text>` | `admin.notes` |
| `/dm <id> <message>` | `admin.dm` |
| `/announce <message>` | `admin.announce` |
| `/goto <id>`, `/bring <id>`, `/sendback <id>` | `admin.teleport` |
| `/tp <x> <y> <z>`, `/tpm` (il tuo segnalino sulla mappa) | `admin.teleport` |
| `/spectate [id]` | `admin.spectate` |
| `/freeze <id>` | `admin.freeze` |
| `/heal [id]` | `admin.heal` |
| `/invisible`, `/god` | `admin.ghost` |
| `/ids` | `admin.ids` |
| `/settime <hour> [minute]`, `/setweather <name>` | `admin.world` |
| `/restartin <minutes> [reason]`, `/restartin cancel` | `admin.server` |
| `/givemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/takemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/setmoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/giveitem <id> <item> [count]` | `admin.items` |
| `/takeitem <id> <item> [count]` | `admin.items` |
| `/setyear <id> <1-7>` | `admin.school` |
| `/sethouse <id> <house or none>` | `admin.school` |
| `/setstage <id> student\|graduate` | `admin.school` |
| `/setexam <id> owl\|newt <subject> <O\|E\|A\|P\|D\|T\|none>` | `admin.school` |
| `/removejob <id>` | `admin.jobs` |
| `/setname <id> <first name> <last name>` | `admin.character` |
| `/charselect <id>` | `admin.character` |
| `/getloc [note]` | `admin.getloc` |
| `/noclip` | `admin.noclip` |
| `/report [id] <what happened>` | tutti |

Il denaro dato, tolto o impostato dallo staff finisce nel registro del denaro segnato come concessione, rimozione o impostazione da admin, così è facile distinguerlo da quello che i giocatori hanno guadagnato.

Per impostare un lavoro, un gruppo o un livello dalla chat ci sono ancora `/setjob`, `/setgang` (sb-jobs) e `/setlevel`, `/givexp` (sb-leveling). `/setjob` dalla chat controlla i requisiti del lavoro, la scheda del giocatore no.

Se sb-school gestisce la giornata scolastica, dopo un `/settime` il suo orologio si riprende l’ora al tick successivo.

### `/getloc`

Stampa dove ti trovi e in che direzione guardi, scritto come le config di Spell-Box vogliono un punto:

```json
"position": { "x": 1200, "y": -340, "z": 85 }, "yaw": 90
```

Te lo ritrovi subito negli appunti, e finisce anche nella console del server, con la tua nota se ne hai scritta una. Così puoi andare in giro a segnare punti (`/getloc owlery door`, `/getloc three broomsticks bar`) e copiarli dal log più tardi.

## Console del server

```
sbadmin players
sbadmin kick <who> <reason>
sbadmin warn <who> <reason>
sbadmin ban <who> <time> <reason>
sbadmin unban <ban id>
sbadmin bans
sbadmin announce <text>
sbadmin restart <minutes>|cancel
sbadmin web
sbadmin role add <who> <role>
sbadmin role remove <who> <role>
```

`<who>` è un id Spell-Box, un nome account o un numero di sessione.

## Config

`config/admin.json` viene scritto la prima volta che il server parte. Ogni impostazione è nella [pagina della config](/reference/config#sb-admin).

## Per le tue risorse

Un anticheat, un bot di Discord o qualsiasi altra cosa può bannare, avvisare e leggere la cronologia tramite l’[API di admin](/api/admin). Ogni azione dello staff lancia anche [`admin:action`](/reference/events#admin), e ogni segnalazione lancia `admin:report`.

## Dove stanno gli altri comandi dello staff

I comandi dello staff stanno nel modulo a cui appartengono, così hai solo quelli di ciò che stai usando:

| Per | Guarda in |
| --- | --- |
| Account: sblocco, reset, scollegamento | [sb-core](/modules/sb-core#commands) |
| Scuola: lezioni, punti, esami, Smistamento | [sb-school](/modules/sb-school#commands) |
| Incantesimi: insegnare e dimenticare | [sb-spells](/modules/sb-spells#commands) |
| Lavori e bande: `/setjob`, `/setgang` | [sb-jobs](/modules/sb-jobs#commands) |
| La schermata dei personaggi: `/creatorspot` | [sb-characters](/modules/sb-characters#commands) |

Oppure vedili tutti in un’unica pagina: [Comandi](/reference/commands).

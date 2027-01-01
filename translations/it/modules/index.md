---
source: 4abad7a456
---

# I moduli

Spell-Box è fatto di sedici risorse. Una è il nucleo, le altre quindici gli stanno sopra. Usale tutte per l’esperienza completa, oppure scegli quelle che ti servono.

<div class="cards">
  <a class="card" href="./sb-core"><b>sb-core</b><span>Il cuore di tutto. Account, personaggi, denaro, il database e l’API. Obbligatorio.</span></a>
  <a class="card" href="./sb-ui"><b>sb-ui</b><span>L’HUD (salute, fiato, borsellino, orologio, la lezione in corso), notifiche, menu, inserimento di testo e barra di avanzamento.</span></a>
  <a class="card" href="./sb-login"><b>sb-login</b><span>Il cancello del castello: accesso, registrazione e tastierino del PIN.</span></a>
  <a class="card" href="./sb-characters"><b>sb-characters</b><span>La scelta del personaggio e l’editor dello specchio.</span></a>
  <a class="card" href="./sb-school"><b>sb-school</b><span>Lo Smistamento, le lezioni, i punti della casa, gli esami e il diploma.</span></a>
  <a class="card" href="./sb-sorting"><b>sb-sorting</b><span>Il Cappello Parlante assegna la Casa a sorte, con domande o a scelta. Puoi richiedere il materiale scolastico.</span></a>
  <a class="card" href="./sb-spells"><b>sb-spells</b><span>Quali incantesimi conosce ogni personaggio, e il blocco di tutti gli altri.</span></a>
  <a class="card" href="./sb-jobs"><b>sb-jobs</b><span>Servizio, stipendi, la bacheca del lavoro del Ministero e i capi.</span></a>
  <a class="card" href="./sb-gringotts"><b>sb-gringotts</b><span>La banca: depositi, prelievi, bonifici, estratti conto.</span></a>
  <a class="card" href="./sb-inventory"><b>sb-inventory</b><span>La bisaccia: oggetti, vestiti, una barra rapida, bauli e forzieri.</span></a>
  <a class="card" href="./sb-leveling"><b>sb-leveling</b><span>Livelli da 1 a 100 dal tempo passato davvero a giocare, con un vero momento di salita di livello.</span></a>
  <a class="card" href="./sb-billboards"><b>sb-billboards</b><span>Insegne, manifesti e bacheche in tempo reale ovunque nel mondo, piazzati dallo staff con una sagoma fantasma.</span></a>
  <a class="card" href="./sb-owlpost"><b>sb-owlpost</b><span>Scrivi lettere ovunque e spedisci pacchi da un ufficio di posta via gufo.</span></a>
  <a class="card" href="./sb-mirrors"><b>sb-mirrors</b><span>Scambia nomi, lascia messaggi e rispondi per iscritto.</span></a>
  <a class="card" href="./sb-ministry"><b>sb-ministry</b><span>Rilascia e verifica licenze di Materializzazione, volo su scopa e commercio.</span></a>
  <a class="card" href="./sb-shops"><b>sb-shops</b><span>Banconi dove comprare e vendere: negozi del Ministero, negozi gestiti da un lavoro e locali che i giocatori comprano con un atto.</span></a>
  <a class="card" href="./sb-3rdeye"><b>sb-3rdeye</b><span>Tieni premuto Alt sinistro, guarda qualcuno o qualcosa, scegli cosa fare. Interazioni tra giocatori incluse.</span></a>
  <a class="card" href="./sb-auror"><b>sb-auror</b><span>Auror e la Pattuglia: Incarcerous, perquisizioni, celle, Azkaban, multe, mandati e fedine penali.</span></a>
  <a class="card" href="./sb-admin"><b>sb-admin</b><span>Il menu dello staff (F7) e un pannello web: ban, avvisi, segnalazioni, spettatore, noclip, una console dal vivo e ruoli dello staff.</span></a>
</div>

## Cosa succede se ne lascio fuori uno?

Tutto tranne `sb-core` è facoltativo, e gli altri sono scritti per cavarsela quando un vicino non c’è.

| Senza | Perdi | Da sapere |
| --- | --- | --- |
| `sb-ui` | HUD (salute, fiato, borsello, orologio, indicatore), notifiche, menu, campi di inserimento e barre di avanzamento. | Chi apre un menu riceve `null` dopo due minuti. `sb-jobs`, `sb-gringotts` e `sb-shops` dipendono da una risorsa chiamata `sb-ui` e non partono senza. Se usi la tua interfaccia, mantieni nome ed export. |
| `sb-login` | La pagina di accesso. | Imposta anche `accounts.login` a `false` in `core.json`, altrimenti i giocatori non avranno niente con cui accedere. |
| `sb-characters` | La scelta del personaggio e l’editor. | Ti serve *qualcosa* per scegliere un personaggio. Scrivine uno tuo su `sb.characters`. |
| `sb-school` | Tutto ciò che riguarda Hogwarts. | Imposta `characters.startingStage` a `"graduate"` per un server solo per adulti. |
| `sb-sorting` | Il Cappello Parlante, `/sort`, `/supplies` | Gli studenti arrivano senza Casa. Usa `/sortplayer` o una cerimonia personalizzata. |
| `sb-spells` | Il tracciamento e il blocco degli incantesimi. | Tutti possono lanciare tutto, e le lezioni smettono di insegnare incantesimi. |
| `sb-jobs` | Servizio, stipendi, la bacheca dei lavori, gli strumenti per i capi. | I lavori esistono ancora come dati nel nucleo, quindi `player.setJob` funziona ancora. |
| `sb-gringotts` | Comandi bancari e pagina dello sportello. | I saldi delle camere blindate restano, manca solo lo sportello. |
| `sb-inventory` | La schermata della bisaccia, i vestiti, i nascondigli e `/give`. | Gli oggetti esistono ancora e si possono usare tramite l’API. |
| `sb-leveling` | I livelli, la barra dell’esperienza, `/level` e il momento della salita di livello. | Tutti contano come livello 1, quindi i lavori che chiedono un `requires.level` più alto restano irraggiungibili. |
| `sb-billboards` | Le bacheche nel mondo e `/billboard`. | Nient’altro lo usa. Le bacheche già piazzate restano salvate per quando torna. |
| `sb-owlpost` | Lettere e ritiro dei pacchi. | Le lettere e i pacchi salvati restano in attesa del riavvio del modulo. |
| `sb-mirrors` | Scambia nomi, lascia messaggi e rispondi per iscritto. | Le chiamate terminano. Contatti e messaggi restano salvati. |
| `sb-ministry` | Rilascia e verifica licenze di Materializzazione, volo su scopa e commercio. | I dati restano salvati ma il registro non è disponibile. |
| `sb-shops` | Banconi dei negozi, casse, atti e `/shop`. | Nient’altro ne ha bisogno. Negozi, merce e casse restano salvati per quando torna. |
| `sb-3rdeye` | L’occhio, e le opzioni incluse per i giocatori (presentarsi, documenti, monete, oggetti, offerte di lavoro, punti della casa). | `/give`, `/hire`, `/prefect` e gli altri comandi fanno ancora le stesse cose. Le risorse che aggiungono opzioni all’occhio le saltano quando `getThirdEye()` è `undefined`. |
| `sb-auror` | Le forze dell’ordine: immobilizzare, l’Ufficio Auror, celle, Azkaban, multe, mandati e fedine penali. | I lavori di Auror e Pattuglia esistono ancora e vengono pagati, solo che non possono arrestare nessuno. Le altre risorse controllano prima `getAuror()`. |
| `sb-admin` | Il menu dello staff, il pannello web, ban, avvisi, segnalazioni e i comandi dello staff di quella pagina. | Dovrai mettere a mano il tuo id Spell-Box in `permissions.owners`, e i ruoli si potranno assegnare solo modificando il database. |

## Chi ha bisogno di chi

Ogni modulo dipende da `sb-core`. Oltre a questo:

- Qualsiasi cosa apra un menu o una barra di avanzamento vuole `sb-ui` per disegnarli.
- `sb-jobs`, `sb-gringotts` e `sb-shops` hanno pagine in stile Spell-Box e richiedono `sb-ui` in esecuzione. Si avviano automaticamente dopo.
- `sb-school` insegna gli incantesimi tramite `sb-spells`, quando c’è.
- Le opzioni per i giocatori di `sb-3rdeye` si appoggiano a `sb-inventory`, `sb-jobs` e `sb-school`, e ognuna compare solo quando il modulo che le serve è in esecuzione.
- `sb-jobs` versa gli stipendi nella camera blindata che `sb-gringotts` sia in esecuzione o no.
- `sb-shops` riempie gli scaffali dalla bisaccia di `sb-inventory`, prende i pagamenti dalla camera blindata tramite i conti di `sb-gringotts`, gestisce i negozi di mestiere dai lavori di `sb-jobs` e mette i suoi banconi sull’occhio di `sb-3rdeye` (`/shop` funziona anche senza).
- `sb-billboards` riempie le bacheche della Coppa delle Case da `sb-school`, quando c’è.
- `sb-auror` mette le sue opzioni su `sb-3rdeye`, perquisisce tramite `sb-inventory`, prende le multe dalla camera blindata tramite `sb-gringotts`, appende i manifesti da ricercato sulle bacheche di `sb-billboards` e scrive nel log di `sb-admin`, ognuna di queste cose solo quando quel modulo è in esecuzione.

Nessuno importa il codice di un altro. Quando uno ne usa un altro, passa dall’API pubblica e prima controlla che ci sia, esattamente come [dovrebbero fare le tue risorse](/build/your-first-resource#using-the-other-modules).

## Ogni modulo ha la sua config

I moduli che hanno impostazioni scrivono una cartella `config/` dentro la propria cartella la prima volta che girano. Ogni file e ogni campo è nel [riferimento della config](/reference/config).

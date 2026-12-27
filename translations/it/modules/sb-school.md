---
source: 2ce8184ddc
---

# sb-school

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Hogwarts. Ogni nuovo personaggio arriva al primo anno e viene smistato. Da lì è una giornata scolastica viva: campanelle, lezioni in aule vere, pranzo in Sala Grande, coprifuoco nella tua sala comune. Strada facendo gli studenti raccolgono incantesimi, punti della casa, G.U.F.O. e M.A.G.O., poi si diplomano e passano alla vita da adulti.

La scuola è il primo capitolo, non tutto il libro. Di base uno studente fa tutti e sette gli anni in circa 8-10 ore di gioco, cioè un giorno o due per la maggior parte delle persone. Ogni dettaglio di questo ritmo sta nella config.

I risultati degli esami restano al personaggio come suo [registro di Hogwarts](#hogwarts-records), così i [lavori](/core/jobs-and-gangs#requirements) possono richiederli e i datori di lavoro possono consultarli. L’Ufficio Auror vuole dei M.A.G.O. decenti.

::: tip Niente scuola sul tuo server?
Lascia fuori questa risorsa e imposta `characters.startingStage` a `"graduate"` in `core.json` di `sb-core`. Tutti partono da adulti.
:::

## Le domande del Cappello Parlante

Di solito il Cappello decide da solo (`"sorting": "random"`). Imposta `"sorting": "quiz"` in `school.json` perché faccia prima qualche domanda nell’editor del personaggio. Poi annuncia la casa indicata dalle risposte. Fino a quel momento nessuno vede la propria casa.

Le domande si trovano in `config/sorting.json`. Al primo avvio il file viene creato con otto domande di partenza. Ecco un esempio.

```json
{
  "id": "table",
  "question": "Four things sit on a table. Which do you reach for?",
  "answers": [
    { "text": "A sword with a nicked blade", "houses": { "Gryffindor": 1 } },
    { "text": "A warm loaf, enough to share", "houses": { "Hufflepuff": 1 } },
    { "text": "A book with no title", "houses": { "Ravenclaw": 1 } },
    { "text": "A silver ring that fits perfectly", "houses": { "Slytherin": 1 } }
  ]
}
```

- `id` è un nome breve a tua scelta, composto da lettere minuscole, numeri e `_`. Deve essere univoco.
- `answers` accetta da 2 a 6 risposte. `houses` indica quanti punti vale una risposta per ogni casa. La stessa risposta può favorire due case, per esempio `{ "Gryffindor": 2, "Slytherin": 1 }`.
- Vince la casa che alla fine ha più punti. Se due case sono prime a pari merito, il Cappello sceglie fra le due.

`sortingQuiz.questions` in `school.json` stabilisce quante domande riceve ogni nuovo personaggio (6 di default). Vengono estratte a caso dal file, quindi raramente due giocatori ricevono le stesse domande. Scrivine quante ne vuoi.

Ecco cosa conviene sapere.

- Il server calcola il punteggio. La pagina riceve solo domande e risposte, senza sapere quali case favoriscano. Il personaggio entra nella casa annunciata dal Cappello.
- Se nel file nessuna risposta assegna punti a una casa, sb-school non si avvia e ti dice quale casa manca. Così non rischi di escluderla senza accorgertene.
- Le domande incluse sono disponibili in tutte e dodici le lingue. Quelle che riscrivi appaiono così come le hai scritte.
- Anche i diplomati creati con `allowMatureStudents` rispondono alle domande. È così che il Cappello ricorda a quale casa appartenevano.
- Se crei un personaggio senza l’editor (con `/newchar` in chat), salti le domande e il Cappello decide da solo.

## La giornata scolastica

Una giornata scolastica è un ciclo di blocchi che si ripete a ogni ora, così quando qualcuno entra c’è sempre una lezione in arrivo. La giornata predefinita dura 4 ore:

| Blocco | Tempo reale | Orologio del gioco | Sala Grande |
| --- | --- | --- | --- |
| 5 lezioni, 15 min l’una | 75 min | dalle 08:00 alle 12:00 | colazione |
| Pranzo | 30 min | dalle 12:00 alle 13:00 | pranzo |
| 5 lezioni, 15 min l’una | 75 min | dalle 13:00 alle 17:00 | piatti in tavola |
| Tempo libero | 30 min | dalle 17:00 alle 21:00 | cena |
| Coprifuoco | 30 min | dalle 21:00 alle 08:00 | sparecchiata |

L’orologio del gioco va di pari passo. ArcaneMP lascia al server il controllo del sole, quindi le lezioni del mattino sono alla luce del giorno e il coprifuoco è davvero di notte, per tutti. Le tavole della Sala Grande sono apparecchiate di conseguenza. Visto che la giornata dura 4 ore, si allinea all’orologio reale: un nuovo giorno inizia a mezzanotte, alle 4, alle 8 e così via (spostalo con `day.startsAt`).

::: warning L’orologio del gioco vale per tutto il server
Gli adulti in giro per Hogsmeade vedono lo stesso sole degli studenti. Se preferisci gestire giorno e notte a modo tuo, imposta `day.syncGameClock` a `false`.
:::

Sotto il borsellino nell’HUD gli studenti vedono l’attività con il conto alla rovescia. Prima lezione e aula («inizia tra», poi «ancora»), quindi Pranzo, Tempo libero o Coprifuoco. La scheda indica «Vai a aula di Incantesimi» e, all’arrivo, «Al tuo posto» con l’argomento. Nelle ore libere indica la prossima lezione secondo l’orologio del castello («Prossima: Pozioni alle 14:00»). Tutti vedono l’ora accanto alla posizione. Entrambe le informazioni arrivano da `sb-school` tramite [`player.ui.track`](/api/player#player-ui-track) e l’orologio di sb-ui.

### Gruppi

Centinaia di studenti non ci stanno tutti in un’aula di Incantesimi, quindi ogni anno è diviso in **gruppi** secondo le classiche coppie di case: Grifondoro con Serpeverde, Tassorosso con Corvonero. Sono 14 gruppi sui sette anni. Cambia le coppie in `day.pairings`; una casa lasciata fuori da tutte le coppie ha un gruppo tutto suo.

A ogni ora di lezione, l’orario fa ruotare ogni anno tra le sue materie. Un’aula ospita un anno alla volta, e di default entrambe le metà di un anno la condividono (`day.sectionsPerRoom: 2`), proprio come nei libri. Se per un anno non c’è niente di libero, quel gruppo ha un’ora libera: un buon momento per la biblioteca.

`/timetable` mostra sezione, ora di gioco e prossime lezioni. » indica la fascia attuale.

### Le lezioni vanno avanti da sole

Quando suona la campanella, ogni studente che ha lezione viene avvisato di dove si tiene e gli viene mostrata la strada. I primi 3 minuti servono per arrivarci (`day.walkMinutes`). Poi la lezione inizia, le frasi del professore compaiono man mano (`theory` in `subjects.json`), e alla fine chi è rimasto riceve i suoi punti della casa e la lezione.

Non serve che qualcuno sia online per insegnare. Quando un professore *è* online, può prendere in mano qualsiasi lezione (vedi [Professori](#professors)).

Disattiva le lezioni automatiche con `day.autoLessons: false` se vuoi lezioni solo quando le tiene lo staff. Disattiva l’intera giornata scolastica con `day.enabled: false` e torni alle lezioni tenute dallo staff più gli extra fissi di `timetable`.

### Essere in aula

Ogni materia ha un **luogo**: un’aula, la Serra Tre, il campo da Quidditch per Volo, la cima della Torre di Astronomia. Uno studente che si trova dentro quel luogo mentre c’è la sua lezione viene segnato presente in automatico. Niente da scrivere.

- **In ritardo:** arrivi più di 2 minuti dopo l’inizio della lezione (`classes.lateAfterMinutes`) e vieni segnato in ritardo. Di default niente punti di presenza (`classes.latePoints`).
- **Uscire prima:** uno studente deve passare in aula la maggior parte della lezione (`classes.minPresence`, 60%), altrimenti non conta.
- **Classi piene:** una classe prende 40 studenti (`classes.seats`). Chi arriva dopo viene mandato in biblioteca a recuperare.

Funziona ancora anche `/attend`. Devi essere in aula per usarlo (`classes.attendInRoom`).

### Pranzo e coprifuoco

A pranzo gli studenti vengono indirizzati alla Sala Grande. Al coprifuoco vengono rimandati nella loro sala comune. Dopo cinque minuti (`curfew.graceMinutes`), chi gira ancora per i corridoi è **fuori dal letto**. Prefetti e staff possono vedere chi è con `/outofbed`, e sta a loro decidere cosa succede dopo. Imposta `curfew.autoPoints` se preferisci che il castello tolga punti da solo.

Astronomia si tiene di notte all’inizio del coprifuoco, un anno a notte a rotazione. Alla fine gli studenti ricevono il tempo di tolleranza e il percorso verso la sala comune prima di essere considerati fuori dal letto.

## Trovare la strada per la lezione

A ogni campanella, uno studente riceve il **percorso dorato delle missioni** del gioco fino alla sua prossima aula, sulla mappa e sulla minimappa, con un indicatore e la distanza sulla bussola. Sparisce quando arriva.

- `/nextclass` dice cosa c’è dopo e mostra il percorso.
- `/nextclass library`, `/nextclass great_hall` o `/nextclass common` traccia il percorso verso quei posti.
- `/nextclass off` disattiva i percorsi automatici per quello studente; `/nextclass on` li riattiva.
- `/pointme` lancia l’Incanto Quattro Punti: la bacchetta dice da che parte girarsi, quanto è lontano e quanti piani più su o più giù.

Se il gioco si rifiuta di disegnare un percorso, lo studente riceve invece le indicazioni dell’Incanto Quattro Punti.

## Preparare le aule

Quasi sempre non devi fare niente. Ogni aula e tutte e quattro le sale comuni arrivano già piazzate in `config/places.json`, grazie ai dati delle stanze del gioco stesso: un punto in ogni stanza verso cui porta il percorso, e la forma reale della stanza, così "a lezione" e "a letto" vogliono dire dentro i muri, non vicino a un puntino sulla mappa.

Due luoghi non sono in quei dati: la **Sala Grande** e la **Biblioteca**. Mettiti al centro di ognuna in gioco e scrivi

```
/place set great_hall
/place set library 25
```

Questo salva subito la tua posizione in `config/places.json`. Il numero è un raggio in metri. Se il gioco ha un suo nome per il punto in cui ti trovi, viene salvato anche quello, e chiunque il gioco metta in quella stanza conta come dentro, qualunque sia il raggio.

| Id del luogo | Dove | Già piazzato |
| --- | --- | --- |
| l’id di una materia (`charms`, `defence`, `transfiguration`, `potions`, `herbology`, `history_of_magic`, `flying`, `astronomy`, `care_of_magical_creatures`, `arithmancy`, `divination`) | l’aula di quella materia | sì |
| `great_hall` | pranzo | no, usa `/place set` |
| `library` | `/study` ed esercitazioni | no, usa `/place set` |
| `common_gryffindor`, `common_hufflepuff`, `common_ravenclaw`, `common_slytherin` | coprifuoco | sì |

### Spostare una lezione altrove

- `/place set <id> [radius]` la mette dove ti trovi.
- `/place use <id> <game room>` la fa puntare a un’altra stanza del gioco, tipo `/place use arithmancy HOG_Class_MuggleStudies`.
- `/place rooms [filter]` elenca le stanze del gioco: ogni aula (compresi Alchimia, Babbanologia, Musica, Storia dell’Arte e la stanza delle punizioni), i loro ingressi, dove sta ogni professore e le sale comuni. `/place rooms class` restringe l’elenco.
- `/place clear <id>` la riporta alla stanza del gioco (o toglie l’impostazione per Sala Grande e Biblioteca).
- `/place list` mostra ogni luogo e cosa usa.
- `/place here` ti dice in quali luoghi ti trovi.

Ti serve il permesso `school.places`. Admin e presidi ce l’hanno tramite `school.*`.

Hai già un server con un `places.json` di una versione precedente? sb-school compila le stanze del gioco per ogni luogo che nessuno aveva impostato, e lascia stare quelli che hai impostato tu. Niente da cancellare.

### Usare invece /getloc

Preferisci modificare il file? `/getloc` (di [`sb-admin`](/modules/sb-admin)) copia la tua posizione negli appunti esattamente nel formato che usa `places.json`. Incollala nella voce del luogo e togli il suo `volume`, se ce l’ha (un luogo con un `volume` conta chiunque sia dentro quel volume, non intorno alla posizione):

```json
"charms": {
  "label": "the Charms Classroom",
  "position": { "x": 123456, "y": -98765, "z": -4321 }, "yaw": 90,
  "radius": 12,
  "region": ""
}
```

Riavvia `sb-school` perché legga il file.

## Imparare gli incantesimi

Ogni incantesimo appartiene alla materia in cui viene insegnato, nell’anno in cui di solito si impara. Lumos e Wingardium Leviosa sono Incantesimi del primo anno, Expelliarmus è Difesa del secondo anno, Evanesco è Trasfigurazione del quinto anno. Spell-Box si rifiuta di partire se un incantesimo viene insegnato in due materie.

Impararne uno richiede due passi:

1. **Teoria.** Segui la lezione in aula. Alla fine hai la teoria.
2. **Pratica.** Compare la lezione del gioco in cui si traccia il movimento della bacchetta. Traccialo bene e conosci l’incantesimo. Se sbagli, riprova più tardi con `/practice`, in quell’aula o in biblioteca.

Le lezioni senza incantesimo (gran parte di Pozioni ed Erbologia, per esempio) si superano con la sola teoria. Per gli incantesimi per cui il gioco non ha una lezione con la bacchetta, la pratica è invece una breve barra "esercitazione".

Hai perso una lezione? `/study <subject>` in biblioteca ti fa studiare la tua prossima lezione di quella materia. Ci vogliono 3 minuti, non dà punti della casa e ha un tempo di attesa (`learning.studyMinutes`, `learning.studyCooldownMinutes`). Dopo, esercitati come al solito.

Una lezione automatica insegna sempre a ogni studente la *sua* prossima lezione, anche quelle degli anni precedenti. Nessuno resta indietro.

Disattiva la pratica con `learning.practice: false` e basta la teoria per imparare l’incantesimo.

## Passare da un anno all’altro

Con `progression.mode: "auto"` (predefinito) passi all’anno successivo dopo 4 lezioni nell’anno (`progression.classesPerYear`). Dopo ogni lezione e con `/school` vedi i progressi («2 lezioni su 4 fatte al 3° anno.»). Poi succede questo.

- Alla fine del **quinto anno** sostiene i **G.U.F.O.**, e alla fine del **settimo anno** i **M.A.G.O.**, in ogni materia che segue. Il voto dipende da quanto di quella materia ha padroneggiato: il 90% delle sue lezioni vale una O, il 70% una E, il 50% una A, e così via fino alla T. Un voto già dato da un professore con `/exam` viene mantenuto. I risultati arrivano via gufo. (`progression.autoExams`)
- Dopo il settimo anno si **diploma** in automatico, purché rispetti le regole di `graduation` (`progression.autoGraduate`).
- Dal quinto anno, uno studente che ne ha abbastanza può scrivere `/leaveschool` e passare subito alla vita da adulto, senza M.A.G.O. (`progression.leaveFromYear`, `0` per disattivarlo).

Imposta `progression.mode` a `"staff"` e solo `/advanceyear` fa avanzare gli studenti, alla vecchia maniera.

## Professori

Un professore è chiunque abbia il ruolo `professor` (dalla console del server: `sbadmin role add <SB-id> professor`). Questo dà `/class`, `/points`, `/passlesson` e `/exam`.

Un professore può tenere una lezione quando vuole:

1. `/class start charms lumos` apre Incantesimi, con la lezione di Lumos. Se proprio adesso è in corso la lezione automatica di Incantesimi dell’orario, il professore la prende in mano e gli studenti già seduti restano seduti. Ogni studente che segue Incantesimi viene avvisato e gli viene mostrata la strada.
2. Gli studenti in aula vengono fatti sedere man mano che arrivano, oppure scrivono `/attend`.
3. `/class end charms pass` congeda la classe. Tutti quelli rimasti ricevono i punti di presenza. Con `pass` hanno fatto la teoria, quindi le lezioni di incantesimi passano alla pratica e le altre sono superate. Lascia fuori `pass` per una lezione in cui nessuno ce l’ha fatta davvero.

`/class list` mostra cosa è in corso, comprese le lezioni automatiche. Se il professore esce a metà lezione, la sua classe si chiude e basta.

Durante le lezioni di Difesa che insegnano un incantesimo, il tavolo da duello sale dal pavimento dell’aula (`day.duelingTable`).

## Registri di Hogwarts

Ogni personaggio si porta dietro per tutta la vita il suo registro di Hogwarts: casa, fin dove è arrivato, G.U.F.O., M.A.G.O., incantesimi padroneggiati e lezioni frequentate. È salvato nel database, quindi si può consultare anche quando è offline.

- `/transcript <id>` recupera il registro di qualcuno. Funziona per lo staff, per il capo di qualsiasi lavoro e per chiunque sia in servizio in un lavoro elencato in `transcripts.readers` (di default l’Ufficio Auror, la Pattuglia della Squadra Speciale Magica e il Ministero). Il registro compare su una scheda e in chat, e il personaggio viene avvisato che qualcuno l’ha chiesto (`transcripts.notify`).
- `/showrecord <id>` porge il tuo registro a qualcuno, per un colloquio di lavoro.

`<id>` è un numero di sessione, un id Spell-Box o un citizen id (per qualcuno che è offline).

## Le clessidre

Le quattro clessidre giganti nella Sala d’Ingresso mostrano a tutti gli stessi punti delle Case del server. Molte assegnazioni simultanee (quaranta studenti a fine lezione) muovono le clessidre una volta e generano una scrittura per Casa. Di norma valgono solo i punti di Spell-Box. Imposta `hourglasses.gameAwards` su `"count"` per includere quelli del gioco, per esempio da missioni in solitaria.

Quando un trimestre finisce con un vincitore chiaro, i suoi stendardi vengono appesi in Sala Grande.

## La Coppa delle Case

I punti si sommano nel corso di un trimestre. Quando il trimestre è finito, qualcuno con `school.housecup` (il preside o un admin) scrive `/housecup end`. Il vincitore viene annunciato a tutti quelli online, il risultato viene salvato, le clessidre si svuotano e ogni casa riparte da zero.

`/housecup` mostra la classifica di questo trimestre e gli ultimi vincitori.

## Prefetti

Dai a uno studente il ruolo scolastico `prefect`:

```
/schoolrole <id> add prefect
```

I prefetti possono dare o togliere qualche punto con `/prefect` (mai a se stessi, bel tentativo), dare punizioni e controllare `/outofbed` al coprifuoco. Solo lo staff può togliere una punizione.

## Materie e lezioni

`config/subjects.json` contiene le materie: in quali anni si insegnano, se sono obbligatorie (tutti sono iscritti), se si tengono solo di notte, e le lezioni di ognuna.

```json
"charms": {
  "label": "Charms",
  "years": [1, 2, 3, 4, 5, 6, 7],
  "core": true,
  "lessons": [
    {
      "id": "lumos", "label": "Wand-Lighting Charm", "year": 1, "grantsSpell": "Lumos",
      "theory": ["Wands up, everyone. A clear, steady voice: Lumos.", "And to put it out again, Nox. Lovely."]
    }
  ]
}
```

- `grantsSpell` è l’incantesimo che la lezione insegna, tramite [`sb-spells`](/modules/sb-spells), con il nome che gli dà il gioco.
- `theory` è quello che dice il professore durante una lezione automatica, una riga alla volta (fino a tre).
- `"night": true` su una materia vuol dire che si insegna solo durante il coprifuoco (Astronomia).

Di base hai Incantesimi, Difesa contro le Arti Oscure, Trasfigurazione, Pozioni, Erbologia, Storia della Magia, Volo, Astronomia, e le materie facoltative Cura delle Creature Magiche, Aritmanzia e Divinazione. Le facoltative si aprono al terzo anno e gli studenti le scelgono con `/enroll`. Aggiungi una materia e dalle un luogo in `places.json` (oppure usa `/place set` o `/place use`).

Gli id delle materie sono quelli che i lavori usano nei loro requisiti, quindi `"newts": { "defence": "E" }` indica la materia `defence`.

## Config

`config/school.json`:

| Impostazione | Predefinito | Cosa fa |
| --- | --- | --- |
| `sorting` | `"random"` | `random`: decide il Cappello alla creazione. `quiz`: il Cappello pone [le sue domande](#the-sorting-hat-s-questions) nell’editor e decide in base alle risposte. `choice`: i giocatori scelgono nell’editor. `staff`: un professore li smista con `/sortplayer`. |
| `sortingQuiz.questions` | `6` | Con `quiz`, numero di domande per ogni nuovo personaggio, estratte a caso da `sorting.json`. Con `0` vengono poste tutte. |
| `sortingQuiz.shuffle` | `true` | Con `quiz`, cambia ogni volta l’ordine sia delle domande sia delle risposte. |
| `allowMatureStudents` | `false` | Permette ai nuovi personaggi di saltare la scuola e partire già diplomati. |
| `studentAllowance` | `"5s"` | Paghetta per gli studenti... |
| `allowanceMinutes` | `15` | ...pagata con questa frequenza. |
| `graduation.minYear` | `7` | L’anno che devono raggiungere per diplomarsi. |
| `graduation.minNewtPasses` | `0` | M.A.G.O. superati necessari per diplomarsi. |
| `progression.mode` | `"auto"` | `auto`: gli studenti avanzano da soli. `staff`: solo `/advanceyear`. |
| `progression.classesPerYear` | `4` | Lezioni che uno studente frequenta prima di passare all’anno successivo. |
| `progression.autoExams` | `true` | Dà i voti di G.U.F.O. e M.A.G.O. in base alle lezioni padroneggiate. |
| `progression.autoGraduate` | `true` | Diploma automatico dopo il settimo anno. |
| `progression.leaveFromYear` | `5` | L’anno da cui funziona `/leaveschool`. `0` lo disattiva. |
| `maxPointsPerAward` | `50` | Il massimo di punti che un solo `/points` può dare o togliere. |
| `day.enabled` | `true` | Il ciclo della giornata scolastica. Se è spento: lezioni solo quando le tiene lo staff. |
| `day.classMinutes` | `15` | Un’ora di lezione, da campanella a campanella. |
| `day.walkMinutes` | `3` | Tempo per arrivare dopo la campanella, prima che inizi la lezione. |
| `day.blocks` | vedi sopra | I blocchi della giornata, in ordine. `{ "type": "classes", "count": 5, "from": "08:00", "meal": "breakfast" }` oppure `{ "type": "lunch" \| "free" \| "curfew", "minutes": 30, "from": "12:00" }`. `from` è l’ora in gioco in cui inizia il blocco. |
| `day.startsAt` | `"00:00"` | L’ora reale in cui inizia un ciclo. |
| `day.syncGameClock` | `true` | Fa seguire alla giornata scolastica l’orologio del gioco e le tavole della Sala Grande. |
| `day.pairings` | G+S, H+R | Case che seguono le lezioni insieme. |
| `day.sectionsPerRoom` | `2` | Gruppi (dello stesso anno) che un’aula ospita insieme. |
| `day.autoLessons` | `true` | Le lezioni vanno avanti da sole quando nessun professore le prende. |
| `day.duelingTable` | `true` | Fa salire il tavolo da duello durante le lezioni di incantesimi di Difesa. |
| `timetable` | `[]` | Lezioni extra a orari fissi, nell’ora locale del server. |
| `classes.attendancePoints` | `5` | Punti della casa per ogni studente che resta fino alla fine. |
| `classes.latePoints` | `0` | Punti per chi arriva in ritardo, al loro posto. Un valore negativo toglie punti. |
| `classes.lateAfterMinutes` | `2` | Minuti dall’inizio della lezione dopo i quali un arrivo è in ritardo. |
| `classes.minPresence` | `0.6` | Parte della lezione che uno studente deve passare in aula. |
| `classes.seats` | `40` | Studenti per lezione. `0` è senza limite. |
| `classes.attendInRoom` | `true` | `/attend` funziona solo in aula (una volta impostata). |
| `classes.reminderMinutes` | `5` | Preavviso prima di una lezione fissa di `timetable`. `0` lo disattiva. |
| `learning.practice` | `true` | Gli incantesimi richiedono pratica dopo la teoria. |
| `learning.practiceCooldownSeconds` | `60` | Tempo tra un tentativo di pratica e l’altro. |
| `learning.studyMinutes` | `3` | Quanto dura `/study`. |
| `learning.studyCooldownMinutes` | `20` | Tempo tra due sessioni di `/study`. |
| `guidance.auto` | `true` | Gli studenti ricevono il percorso dorato a ogni campanella, al pranzo e al coprifuoco. |
| `curfew.graceMinutes` | `5` | Minuti dall’inizio del coprifuoco prima che qualcuno sia fuori dal letto. |
| `curfew.autoPoints` | `0` | Punti che il castello toglie per essere fuori dal letto, una volta a notte. `0` lascia fare ai prefetti. |
| `hourglasses.enabled` | `true` | Le clessidre della Sala d’Ingresso seguono i punti del server. |
| `hourglasses.gameAwards` | `"refuse"` | `refuse` (rifiuta) o `count` (conta) i punti dati dal gioco stesso. |
| `transcripts.readers` | `["auror", "mlep", "ministry"]` | Lavori che possono usare `/transcript` su chiunque mentre sono in servizio. Lo possono fare anche i capi di qualsiasi lavoro. |
| `transcripts.notify` | `true` | Avvisa il personaggio quando qualcuno recupera il suo registro. |
| `prefects.roles` | `["prefect", "head_student"]` | Ruoli scolastici che contano come prefetti. |
| `prefects.maxPoints` | `5` | Il massimo di punti che un prefetto può dare o togliere in una volta. |

Una lezione fissa extra nell’orario è fatta così. Aggiungi `years` per una lezione che seguono solo alcuni anni:

```json
{ "day": "saturday", "time": "18:00", "subject": "flying", "room": "the Quidditch pitch", "years": [1] }
```

`config/places.json` contiene i [luoghi](#setting-up-the-classrooms): `label`, `position` (o `null`), `yaw`, `radius` in metri, `region`, il nome della stanza nel gioco, e `volume`, la forma della stanza (aule e sale comuni arrivano con entrambi).

## Comandi

| Comando | Chi |
| --- | --- |
| `/school` | Studenti: il tuo registro, cosa è pronto da esercitare e le lezioni frequentate. |
| `/timetable` | L’ora a Hogwarts, il tuo gruppo e le tue prossime lezioni. |
| `/nextclass [off\|on\|<place>]` | Studenti: il percorso dorato fino alla prossima lezione (o a un luogo). |
| `/pointme` | Studenti: da che parte è la prossima lezione. |
| `/attend [subject]` | Studenti: prendi posto in una lezione in corso. |
| `/practice [spell]` | Studenti: esercita un incantesimo di cui hai fatto la teoria. |
| `/study <subject>` | Studenti: recupera una lezione in biblioteca. |
| `/leaveschool confirm` | Studenti, dal quinto anno: lascia Hogwarts in anticipo. |
| `/subjects`, `/enroll <subject>` | Studenti: vedi le materie e iscriviti. |
| `/sort <house>` | Studenti, solo con `"sorting": "choice"`. |
| `/showrecord <id>` | Tutti: porgi a qualcuno il tuo registro di Hogwarts. |
| `/transcript <id>` | Staff, capi dei lavori e `transcripts.readers` in servizio. |
| `/outofbed` | Prefetti e `school.teach`: chi è fuori dopo il coprifuoco. |
| `/housepoints` | Tutti: la classifica. |
| `/housecup` | Tutti: la classifica di questo trimestre e i vincitori passati. |
| `/prefect <id> <+/-n> <reason>` | Prefetti. |
| `/detention <id> <reason>` | Prefetti e `school.teach`. |
| `/detention clear <id>` | `school.teach` |
| `/class start <subject> [lesson]`, `/class end <subject> [pass]`, `/class list` | `school.teach` |
| `/points <id> <+/-n> <reason>` | `school.points` |
| `/passlesson <id> <subject> <lesson>` | `school.teach` |
| `/exam <id> owl\|newt <subject> <grade>` | `school.exam` |
| `/advanceyear <id>`, `/graduate <id>` | `school.teach` |
| `/sortplayer <id> <house>` | `school.teach` |
| `/schoolrole <id> add\|remove <role>` | `school.teach` |
| `/place set <id> [radius]`, `/place clear <id>`, `/place list`, `/place here` | `school.places` |
| `/housecup end` | `school.housecup` |

`<id>` è un numero di sessione (da `/id`) o un id Spell-Box.

## Per gli sviluppatori

```ts
import { getSchool } from '@spellbox/sdk';

const school = getSchool();
school?.awardPoints(player, 10, 'won the duelling club');
school?.guide(player, 'next');            // the gold route to their next class
const record = await school?.transcript(citizenId);
```

Lancia `player:sorted`, `player:lessonPassed`, `player:examRecorded`, `player:yearAdvanced`, `player:graduated`, `school:classStarted`, `school:classEnded` e `school:houseCupWon` sul bus condiviso.

Anche la giornata scolastica, le prossime lezioni, i percorsi, i luoghi e i registri sono nell’API, così potresti costruirci sopra una vera schermata dell’orario, un ufficio archivi del Ministero o una sala dei trofei. È tutto nella [pagina dell’API della scuola](/api/school).

---
source: eb18e49486
---

# sb-auror

Legge e ordine per la tua città. Gli Auror e la Pattuglia della Squadra Speciale Magica possono legare le persone con Incarcerous, portarle via per il braccio, perquisirle, prendergli la bacchetta e poi decidere cosa succede nell’**Ufficio Auror**: un’ammonizione, una multa, una cella o un periodo ad Azkaban. Tutto finisce in una fedina penale che resta nel database, e i manifesti da ricercato compaiono da soli sui tuoi tabelloni di sb-billboards.

Richiede [sb-core](/modules/sb-core). Diventa molto meglio con [sb-3rdeye](/modules/sb-3rdeye) (tutta la parte pratica sta lì), [sb-inventory](/modules/sb-inventory) (perquisizioni e sequestri), [sb-gringotts](/modules/sb-gringotts) (multe che pescano dalla camera blindata) e [sb-billboards](/modules/sb-billboards) (manifesti da ricercato).

## Chi può fare cosa

Di default due lavori di `jobs.json` sono forze dell’ordine. Ogni potere si sblocca a un certo grado, e puoi spostarli tutti in `config/auror.json`:

| Potere | Ufficio Auror | Pattuglia della Squadra Speciale Magica |
| --- | --- | --- |
| Immobilizzare, scortare, perquisire, celle, multe, fedine | Auror in addestramento (0) | Mago di pattuglia (0) |
| Prendere una bacchetta | Auror in addestramento (0) | Mago di pattuglia anziano (1) |
| Mandare ad Azkaban | Auror (1) | mai |
| Emettere mandati | Auror anziano (2) | Capitano di pattuglia (2) |
| Concedere la grazia per un fascicolo | Capo dell’Ufficio Auror (3) | mai |

Gli agenti devono essere in servizio (`/duty`), a meno che tu non disattivi `dutyRequired`. Il grado più alto di ogni corpo è il suo capo, quindi assume, licenzia e promuove dal solito [menu del capo](/modules/sb-jobs#running-a-workplace).

## In strada

Punta il terzo occhio su qualcuno a portata:

- **Incarcerous (immobilizza)**: un breve incantesimo, poi le corde. Non può camminare, lanciare incantesimi o toccare la sua bisaccia. Se esce dal gioco mentre è legato, torna legato dov’era.
- **Relashio (libera)**: via le corde.
- **Portalo via per il braccio**: ti cammina dietro finché non lo lasci.
- **Perquisiscilo**: vedi il suo borsellino e la sua bisaccia. Il contrabbando (di default un Manufatto maledetto) può essere sequestrato come prova. Gli agenti anziani possono sequestrare qualsiasi cosa.
- **Confisca la bacchetta / Restituisci la bacchetta**: niente bacchetta, niente incantesimi.
- **Apri un fascicolo / Controlla la fedina**: entra direttamente nell’Ufficio con lui già selezionato.

Chi è legato può premere **Spazio** per divincolarsi. Ci vogliono pochi secondi e funziona una volta su cinque, con una pausa tra un tentativo e l’altro. Nessuno può divincolarsi mentre viene scortato. Gli agenti in servizio vicini (entro 50 m) vengono avvisati quando qualcuno si libera. Non ti piace? Imposta `restrain.struggle` a `false`.

Ci sono anche dei comandi, per quando l’occhio non è a portata di mano: `/incarcerous <id>`, `/relashio <id>`, `/escort <id>`, `/search <id>` e `/backup`, che manda un Patronus a ogni agente in servizio e mette un segnalino sulla loro mappa.

## L’Ufficio Auror

**F5** (o `/auror`) lo apre per gli agenti. I giocatori possono cambiare il tasto nei Controlli del gioco.

- **Fascicolo**: scegli il sospettato (chiunque sia in città, o un citizen id per chi non c’è), spunta i capi d’accusa, aggiungi note e scegli: ammonizione, multa, cella o Azkaban. La multa e il tempo si sommano dai capi d’accusa. Le multe escono prima dal borsellino e poi dalla camera blindata. Quello che non riesce a pagare viene annotato nel fascicolo.
- **Ricercati**: i mandati aperti come manifesti di pergamena. Emettine uno nuovo con un motivo e una ricompensa facoltativa, oppure ritirane uno. Aprire un fascicolo contro qualcuno esegue i suoi mandati.
- **Fedine**: ogni fascicolo e mandato di una persona, con il totale delle multe e delle condanne ad Azkaban. I Capi dell’Ufficio possono concedere la grazia per un fascicolo qui: resta archiviato, segnato come graziato, e se la persona è ancora dentro la fa uscire.
- **Custodia**: tutti quelli in cella o ad Azkaban, quanto gli manca e un pulsante per rilasciarli in anticipo.

## Celle e Azkaban

Il tempo scorre solo mentre il prigioniero è in città, così nessuno sconta la pena stando offline. Chi si allontana troppo viene riportato indietro. Quando il tempo è finito viene liberato al punto di rilascio.

Lo staff imposta i posti in gioco. Mettiti dove lo vuoi e scrivi:

```
/aurorplace azkaban                 where Azkaban prisoners are kept
/aurorplace release                 where people are let out
/aurorplace cell <name> [label]     a holding cell (add as many as you like)
/aurorplace remove <name>
/aurorplace list
```

Finché Azkaban e un punto di rilascio non esistono, l’Ufficio non ci manda nessuno e lo dice. Una condanna in cella va in quella più vuota.

Lo staff con `admin.auror` ha anche `/release <id>` (fuori dalla custodia, via le corde, bacchetta restituita) e `/clearrecord <id or citizen id>` (concede la grazia per ogni fascicolo sulla sua fedina e chiude i suoi mandati).

## Manifesti da ricercato

Se gira sb-billboards, ogni tabellone il cui nome contiene `wanted` mostra i mandati aperti come manifesti, e un avviso "nessun ricercato" quando non ce ne sono. Cambia la parola con `billboards.match`.

## Config

`config/auror.json` viene scritto la prima volta che il server parte. Le parti che toccherai più probabilmente sono qui sotto, e ogni campo è nel [riferimento della config](/reference/config#auror-json).

| Impostazione | Predefinito | Cosa fa |
| --- | --- | --- |
| `key` | `"f5"` | Apre l’Ufficio. F9 e F12 non si possono usare. |
| `dutyRequired` | `true` | Funziona solo in servizio. |
| `forces` | auror, mlep | Quali lavori sono forze dell’ordine e il grado a cui si sblocca ogni potere. |
| `reach` | `250` | Quanto vicino devi essere per le azioni pratiche, in cm. |
| `restrain.castMs` | `1500` | Quanto dura Incarcerous. |
| `restrain.struggle` / `breakChance` / `struggleCooldown` | `true` / `0.2` / `30` | Divincolarsi per liberarsi. |
| `restrain.keepOnLogout` | `true` | Uscire dal gioco non ti slega. |
| `search.contraband` | `["dark_artefact"]` | Oggetti che qualsiasi agente può sequestrare. |
| `search.seizeAnythingFrom` | `2` | Il grado che può sequestrare qualsiasi cosa. `-1` per nessuno. |
| `cells.maxMinutes` / `defaultMinutes` | `15` / `5` | Limiti delle celle. |
| `azkaban.maxMinutes` | `60` | La condanna più lunga ad Azkaban. |
| `fines.max` | `"1000g"` | La multa più alta per un fascicolo. |
| `fines.mode` | `"vanish"` | `"vanish"` toglie le multe dal gioco, `"treasury"` le tiene in un tesoro del Ministero che l’Ufficio può vedere. |
| `fines.fromVault` | `true` | Prende il resto dalla Gringott quando il borsellino è vuoto. |
| `charges` | 12 capi d’accusa | Ogni capo d’accusa con la sua multa e i minuti di Azkaban. Aggiungi i tuoi. |
| `warrants.maxReward` | `"500g"` | La ricompensa più alta per un mandato. |
| `billboards.enabled` / `match` | `true` / `"wanted"` | Manifesti sui tabelloni di sb-billboards. |
| `backup.seconds` | `180` | Per quanto resta sulla mappa un segnalino di rinforzi. |

## Per gli sviluppatori

Altre risorse arrivano a tutto questo tramite [`getAuror()`](/api/auror): controllare se qualcuno è legato, aprire un fascicolo, emettere un mandato, leggere una fedina. Gli [eventi](/reference/events#auror) ti dicono quando qualcuno viene immobilizzato, accusato, rinchiuso o rilasciato.

Ogni azione di un agente finisce anche nel registro delle attività di [sb-admin](/modules/sb-admin), tramite [`getAdmin().log()`](/api/admin#log).

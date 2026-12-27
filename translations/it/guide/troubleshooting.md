---
source: de94a3c320
---

# Qualcosa si è rotto

I soliti sospetti, e cosa fare con ognuno.

## sb-core dice che non riesce ad accedere a MySQL

È normale alla prima installazione, come spiega il [passaggio 3 dell'installazione](/guide/installation#_3-start-once-it-s-meant-to-complain). Il messaggio indica il codice MySQL e il suo significato più comune.

| Codice | Causa probabile |
| --- | --- |
| `ER_ACCESS_DENIED_ERROR` | Nome utente o password errati, oppure l'utente non può collegarsi da questo computer. |
| `ER_BAD_DB_ERROR` | Il database non esiste ancora. Prima crealo. |
| `ER_DBACCESS_DENIED_ERROR` | L'utente esiste ma non ha accesso al database. Concedigli `GRANT ALL` su quel database. |
| `ECONNREFUSED` | Nessun servizio in ascolto a quell'indirizzo e porta. MySQL è in esecuzione? |
| `ENOTFOUND` | Il nome host non si risolve. Controlla che `host` sia scritto correttamente. |
| `ETIMEDOUT` | Connessione scaduta. Controlla il firewall e l'host. |

Gli errori persistenti, come password errata, database mancante o nome host sbagliato, interrompono subito i tentativi. Negli altri casi controlla il blocco `database.mysql` in `sb-core/config/core.json`.

- La password è giusta? Il `change-me` predefinito è solo un segnaposto.
- MySQL è su un’altra macchina? Allora l’utente deve essere autorizzato dall’indirizzo del server di gioco, non solo da `localhost`.
- Riesci a connetterti con gli stessi dati da riga di comando? `mysql -u spellbox -p spellbox`

## "config/whatever.json is invalid"

Spell-Box controlla ogni file di config all’avvio e si rifiuta di partire con uno rotto. È voluto: meglio un messaggio chiaro all’avvio che un bug strano tre ore dopo. Il messaggio dice il file e il campo esatto:

```
config/core.json is invalid:
  - characters.maxCharacters: Too big: expected number to be <=10
```

Sistema quel campo e riavvia. Se dice che il file "is not valid JSON", probabilmente hai una virgola di troppo alla fine o una virgoletta mancante.

## Un’altra risorsa dice che sb-core non è in esecuzione

Tre cose da controllare:

1. La cartella si chiama esattamente `sb-core`.
2. `sb-core` stesso è partito. Scorri in su nella console, il suo errore sarà sopra questo.
3. Se è la *tua* risorsa, `sb-core` è nelle sue `resourceDependencies`. Vedi [La tua prima risorsa](/build/your-first-resource#_1-set-up).

## "These resources aren't Spell-Box x.y.z"

`sb-core` ha trovato una cartella `sb-*` di un’altra versione. Mischiare versioni può causare bug strani, perché le risorse si aspettano le novità l’una dell’altra. Sostituisci `dist/` e `package.json` di quella risorsa con quelli della versione di `sb-core`, poi riavvia. Vedi [Aggiornare](/guide/updating#versions).

## A un giocatore è comparso un riquadro rosso nell’angolo

È il [riquadro errori](/core/error-box): uno script si è rotto e Spell-Box glielo sta dicendo. Chiedigli di premere **F10**, cliccare sull’errore e incollartelo. Il rapporto ha un riferimento tipo `S-Q4XH2P` o `C-7K2M9Q`; scrivi `sberrors S-Q4XH2P` nella console del server per l’errore completo con lo stack.

Vuoi vederne uno senza che niente sia rotto? `/testerror`.

## Il cursore di un giocatore resta bloccato sullo schermo

Scrivi questo nella **console del server**:

```
sbcheck
```

Oppure `sbcheck 3` solo per il giocatore con numero di sessione 3. Chiede al suo gioco chi ha mouse e tastiera e stampa la risposta in parole semplici: quale schermata è aperta, se una pagina chiusa ha ancora il focus su una casella di testo, e se qualche risorsa tiene un blocco dei controlli. I giocatori possono scrivere `/sbcheck` in chat per lo stesso rapporto.

Le schermate di Spell-Box passano tutte dal [gestore del focus](/core/focus-manager), che restituisce sempre l’input. Se il rapporto dice che c’è un blocco dei controlli, è un’altra risorsa del tuo server, perché Spell-Box non ne prende mai.

## Un giocatore ha dimenticato il PIN o la password

PIN dimenticato: può risolverlo da solo. Nella schermata del PIN c’è un link *Hai dimenticato il PIN?*, e con la password ne imposta uno nuovo.

Dimenticati tutti e due, o account bloccato:

```
sbaccount unlock <who>
sbaccount reset <who>
```

`unlock` toglie un blocco. `reset` cancella password e PIN, e la prossima volta che entra da un PC già collegato all’account ne sceglie di nuovi. Altro sulla [pagina degli account](/core/accounts#staff-tools).

## Un comando dello staff dice che non ho il permesso

Scrivi `/id` e controlla che l’id Spell-Box corrisponda a quello in `permissions.owners`, o che il ruolo che ti hanno dato includa davvero il permesso che il comando vuole. Il [riferimento dei permessi](/reference/permissions) elenca cosa serve a ogni comando.

## Un comando dice "Pick a character first"

La maggior parte dei comandi ha bisogno di un personaggio in gioco. Quelli che funzionano nella schermata dei personaggi sono segnati nella [pagina dei comandi](/reference/commands).

## Ancora bloccato?

Scrivi `sberrors` nella console per gli ultimi errori. Poi imposta `"logLevel": "debug"` in `core.json`, riavvia e leggi cosa stampa `sb-core` mentre succede il problema. Poi apri una issue con quel log, la tua versione di ArcaneMP e cosa stavi facendo, oppure portalo sul [Discord di Spell-Box](https://discord.gg/tkCjNeGZY6).

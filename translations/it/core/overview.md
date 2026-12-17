---
source: 5dc1f0ab66
---

# Il quadro generale

Prima dei dettagli, ecco tutto quanto in una pagina sola. Se in questa sezione leggi una pagina sola, che sia questa.

## Un nucleo e un anello di moduli

```
                    ┌───────────────────────────────────────────────┐
                    │                    sb-core                    │
                    │  accounts · characters · money · items        │
                    │  jobs & gangs data · permissions · database   │
                    │  events · callbacks · commands · focus        │
                    └───────────────────────┬───────────────────────┘
                                            │  the public API
      ┌──────────┬───────────┬──────────┬───┴──────┬───────────┬──────────┬──────────┐
   sb-ui    sb-login   sb-characters  sb-school  sb-spells   sb-jobs  sb-gringotts  ...
                                                                              your resources
```

`sb-core` possiede i dati e le regole. A parte il [riquadro errori](/core/error-box) non disegna niente, e di suo aggiunge pochissimo gameplay. Le schermate, la scuola, gli stipendi, la banca e gli strumenti dello staff vivono ognuno nella propria risorsa, e ognuna è costruita sulla stessa API che viene data a te.

Non è uno slogan, è una regola che viene fatta rispettare: nel repo c’è un test che fallisce se un modulo importa il codice di un altro modulo. L’unico modo in cui possono parlarsi è lo stesso che hai tu.

## Di cosa si occupa il nucleo

| Cosa | In breve | Approfondisci |
| --- | --- | --- |
| Account | Ogni giocatore riceve un id Spell-Box permanente, un numero di sessione per questa visita e (se vuoi) un accesso con password e PIN. | [Account e id](/core/accounts) |
| Personaggi | Più di uno per account. Ognuno è un `citizenId`, una fase della vita, un fascicolo scolastico, un lavoro, denaro, oggetti e un aspetto. | [Personaggi](/core/characters) |
| Denaro | Galeoni, Falci e Zellini, salvati come Zellini interi, con un registro di ogni movimento. | [Denaro](/core/money) |
| Oggetti | L’elenco degli oggetti, gli slot, l’impilamento e cosa succede quando se ne usa uno. | [Oggetti](/core/items) |
| Lavori e bande | Gli elenchi e i loro gradi, e le regole su chi può avere cosa. | [Lavori e bande](/core/jobs-and-gangs) |
| Permessi | Ruoli fatti di schemi di permessi, assegnati agli account. | [Permessi](/core/permissions) |
| Comunicazione | Un bus di eventi condiviso, callback dal client al server, invii dal server al client, comandi in chat e in console. | [Eventi e callback](/core/events-and-callbacks) |
| Input | Un unico gestore decide quale schermata ha mouse e tastiera. | [Il gestore del focus](/core/focus-manager) |
| Archiviazione | MySQL con un pool, salvataggi a blocchi e migrazioni per ogni risorsa. | [Il database](/core/database) |

## Il viaggio di un giocatore nel sistema

Seguire un giocatore da quando entra a quando gioca mostra come i pezzi si passano il testimone:

1. **Si connette.** `sb-core` gli dà un numero di sessione e cerca (o crea) il suo account Spell-Box.
2. **Il cancello.** Se l’accesso è attivo, `sb-login` mostra la schermata di accesso a tutto schermo. Tutti i controlli avvengono in `sb-core`; il modulo è solo la pagina.
3. **Parte `account:connected`.** Ha fatto l’accesso. `sb-characters` lo sente e mostra la scelta del personaggio.
4. **Sceglie o crea un personaggio.** `sb-characters` chiama `sb.characters.select(...)` o `create(...)`. Per un personaggio nuovo girano prima gli hook di creazione, ed è lì che `sb-school` lo smista e lo iscrive alle materie del primo anno.
5. **Parte `player:loaded`.** Il personaggio è in gioco. `sb-ui` disegna l’HUD, `sb-spells` applica i blocchi degli incantesimi e arriva il turno delle tue risorse.
6. **Gioca.** Ogni modifica passa da un metodo del giocatore (`player.money.add`, `player.setJob`, ...), che la valida, la sincronizza col suo client e lancia un evento.
7. **Esce, oppure `/logout`.** Il personaggio viene salvato e parte `player:unloaded`.

I personaggi in gioco vengono anche salvati ogni minuto in un unico blocco, quindi un crash ti costa al massimo un minuto.

## Server e client

Ogni risorsa può avere uno script server (gira nel Node.js del server), uno script client (gira nel gioco del giocatore) e delle pagine web (l’interfaccia). Spell-Box tiene volutamente stretto il traffico tra queste parti:

- **Dal server al client** si passa da un unico canale. Chiami `player.push('my:event', data)` e ascolti sul client con `getSpellBoxClient().on('my:event', ...)`.
- **Dal client al server** si passa dalle callback, che hanno un rate limit e vengono validate: `callbacks.trigger('my:thing', input)`.
- **I dati del personaggio** vengono sincronizzati in automatico col suo client, quindi il codice client può semplicemente leggere `getPlayerData()`.

La regola dietro a tutto: **il server decide, il client mostra.** Prezzi, importi e permessi vengono sempre calcolati sul server.

## Una trappola da conoscere subito

ArcaneMP *copia* i valori quando passano da una risorsa all’altra. Fanno il viaggio solo le proprietà proprie di un oggetto, quindi metodi di classe e getter dall’altra parte spariscono, e modificare la tua copia non cambia l’originale.

Spell-Box è costruito tenendone conto, quindi quasi sempre non te ne accorgi nemmeno. Ma è il motivo per cui un paio di chiamate dell’API ti chiedono di **restituire** la cosa che hai modificato:

```ts
player.updateSchool((school) => { school.year = 3; return school; });
```

Ed è il motivo per cui `sb.database.db` è un query builder che vive dentro la *tua* risorsa. Ne parliamo meglio in [Il database](/core/database).

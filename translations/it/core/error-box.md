---
source: 74ae856ccf
---

# Il riquadro errori

Quando uno script si rompe, nessuno dovrebbe tirare a indovinare. Spell-Box mostra subito l’errore al giocatore, in un riquadro rosso nell’angolo in alto a sinistra, e gli dà un modo per copiarlo tutto con un clic e mandartelo.

<img src="/img/error-boxes.jpg" alt="Riquadri errori rossi nell’angolo in alto a sinistra" loading="lazy">

Ogni riquadro dice quale risorsa si è rotta, dove (uno script client, uno script server o una pagina dell’interfaccia), l’errore e un breve riferimento tipo `C-7K2M9Q`. La console del tuo server stampa lo stesso errore con lo stesso riferimento, così un giocatore può incollarti "C-7K2M9Q" e tu puoi trovarlo.

## Copiare un errore

I riquadri non prendono mai il mouse, quindi non possono intralciare il gioco. Per cliccarne uno, il giocatore preme **F10** (o scrive `/errors`) e si apre il registro errori:

<img src="/img/error-log.jpg" alt="Il registro errori, con un errore copiato e uno che mostra il suo stack" loading="lazy">

Cliccando un errore si copia negli appunti un rapporto come questo:

````
```
Spell-Box error report (C-7K2M9Q)
Where:   sb-inventory, client script (satchel)
Error:   TypeError: Cannot read properties of undefined (reading 'slot')
Seen:    4 times, first 2026-12-17 00:58:12, last 2026-12-17 00:59:40
Player:  session 4, SB-7KQ2MX, character CIT10293
Version: Spell-Box 0.2.28, ArcaneMP 1.18.2
Stack:
  at useItem (sb-inventory/dist/client.js:212:18)
  at Object.use (sb-inventory/dist/client.js:240:5)
```
````

Il blocco di codice si incolla facilmente su Discord. **Copia tutto** copia tutti gli errori del registro, **Dettagli** mostra lo stack e **Esc** o un altro tocco di F10 chiude il registro.

Con **↑** e **↓** scorri gli errori, con **Home** e **Fine** vai al primo e all'ultimo. **Invio** copia l'errore selezionato, **→** e **←** mostrano o nascondono i dettagli. I giocatori possono riassegnare il tasto in Comandi, sotto il nome del tuo server. Il menu di pausa resta bloccato finché il registro è aperto, quindi Esc chiude solo il registro.

## Cosa viene intercettato

Tutto, in ogni risorsa `sb-*`, senza che tu debba fare niente:

| Dove | Cosa |
| --- | --- |
| Script client | Tutto ciò che viene registrato con `console.error`, handler di `Events.on` che lanciano un errore o vengono rifiutati, timer che lanciano un errore. |
| Pagine dell’interfaccia | Errori di script e promise rifiutate non gestite in qualsiasi pagina costruita su `@spellbox/ui-kit`. |
| Script server | Comandi, callback, listener di `sb.on`, timer di `sb.every`, tutto ciò che viene registrato con `sb.logger(...).error`, ed errori che nessuno ha intercettato. |

Un errore del server che riguarda un giocatore (il suo comando si è rotto, la sua callback è fallita) va a quel giocatore. Uno che non riguarda nessuno, come un timer, va allo staff online.

Anche le tue risorse possono unirsi con una riga. Vedi [intercettare i tuoi errori](#your-own-resources) qui sotto.

## Tenere basso il rumore

- Lo stesso errore ripetuto è lo stesso riquadro, con un contatore (`×20`), non venti riquadri.
- I riquadri svaniscono dopo `fadeSeconds` (12 di default). Una linea sottile in basso mostra quanto manca.
- Si vedono solo `maxOnScreen` riquadri (3) alla volta, il più nuovo in cima. Quelli più vecchi restano nel registro.
- La console stampa un errore al massimo una volta al minuto, poi dice quante altre volte è successo.
- Un client può mandare solo un certo numero di errori al secondo, e mai lo stesso più di due volte al minuto.

## Cosa i giocatori non vedono mai

Gli errori possono contenere cose che nessuno fuori dal tuo server dovrebbe leggere, quindi ci sono due livelli.

**Gli errori del server vengono riassunti per i giocatori.** Di default un giocatore che non è dello staff vede "Qualcosa è andato storto sul server" con il riferimento e il comando che si è rotto, mai il testo dell’errore o lo stack. Lo staff, e tu, vedete quello vero.

**Tutto ciò che vede un giocatore viene ripulito.** I percorsi delle cartelle del server vengono accorciati alla risorsa (`sb-core/dist/server.js:120`), e password, token, stringhe di connessione (`mysql://user:pass@...`), hash salvati e indirizzi IP vengono oscurati. Vale anche per lo staff.

L’errore completo, non ripulito, sta solo nella console del tuo server.

## Impostazioni

Sotto `errors` in `sb-core/config/core.json`:

```json
"errors": {
  "enabled": true,
  "show": "everyone",
  "serverDetail": "staff",
  "serverErrorsToStaff": true,
  "logClientErrors": true,
  "fadeSeconds": 12,
  "maxOnScreen": 3
}
```

| Impostazione | Predefinito | Cosa fa |
| --- | --- | --- |
| `enabled` | `true` | Accende o spegne tutto. |
| `show` | `"everyone"` | Chi vede i riquadri e il registro: `everyone`, `staff` (giocatori con `admin.errors`) oppure `off`. La tua console riceve comunque ogni errore. |
| `serverDetail` | `"staff"` | Chi vede il testo vero degli errori del server. `everyone` lo mostra, ripulito, anche ai giocatori. |
| `serverErrorsToStaff` | `true` | Gli errori del server che non riguardano un singolo giocatore vanno allo staff online. |
| `logClientErrors` | `true` | Stampa nella tua console gli errori client e delle pagine dei giocatori, con chi li ha avuti. |
| `fadeSeconds` | `12` | Quanto resta un riquadro, fino a 600. `0` lo tiene finché non si apre il registro. |
| `maxOnScreen` | `3` | Riquadri sullo schermo alla volta, da 1 a 8. |

"Staff" vuol dire il permesso `admin.errors`. Ce l’hanno i proprietari e il ruolo predefinito `admin`.

## Comandi

| Comando | Chi | Cosa fa |
| --- | --- | --- |
| `/errors` | Chiunque | Apre il tuo registro errori. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | Crea un errore di prova innocuo, così vedi che tutto funziona. Senza argomento fa tutti e tre. |
| `sberrors` | Console del server | Gli ultimi 15 errori con i loro riferimenti. |
| `sberrors <ref>` | Console del server | Un errore completo, stack compreso. |

## Le tue risorse

**Script client:** una riga in cima a tutto.

```ts
import { catchErrors } from '@spellbox/sdk';
catchErrors('honeydukes');
```

Ora i tuoi errori compaiono con l’etichetta `honeydukes`. Non cambia niente nel modo in cui gira il tuo codice: gli errori vengono rilanciati esattamente come prima. Restituisce una funzione per gli errori che intercetti tu e vuoi mostrare lo stesso:

```ts
const report = catchErrors('honeydukes');
report({ message: 'The shop had no stock list', context: 'shop' });
```

**Pagine:** se la tua pagina usa `@spellbox/ui-kit` e la apri con [`createManagedView`](/api/views-and-focus), i suoi errori vengono già intercettati.

**Script server:** gli errori nei tuoi comandi, nelle callback e nei listener di `sb.on` vengono segnalati per te, e così tutto ciò che registri con `sb.logger('honeydukes').error('restock failed', err)`. Per tutto il resto:

```ts
sb.errors.report(err, { source: player.source, context: 'restock' });
```

Con `source` lo vede quel giocatore. Senza, lo vede lo staff. Restituisce il riferimento.

In quel file non usi l’API di Spell-Box? `reportServerError('honeydukes', err)` dall’SDK fa la stessa cosa, e non fa niente se `sb-core` non è in esecuzione.

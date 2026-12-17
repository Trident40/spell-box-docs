---
source: 29f588f251
---

# Il gestore del focus

È la parte del nucleo che decide quale schermata ha mouse e tastiera. Se non costruisci mai una tua web view puoi saltare questa pagina. Se lo fai, leggila per prima. Ti risparmierà un pomeriggio d’inferno.

## Il problema che risolve

ArcaneMP permette a qualsiasi risorsa di dare il focus a una web view, che così riceve il cursore e la tastiera. Il focus è facile da prendere e facilissimo da dimenticarsi di restituire. Basta un "unfocus" saltato in un ramo del codice, e il giocatore si ritrova nel castello con un cursore sullo schermo e un personaggio che non si muove.

Con quindici risorse che aprono tutte delle schermate, "per favore ricordatevi tutti di togliere il focus" non è un piano. Quindi in Spell-Box nessuno dà il focus a niente da solo. Ogni schermata lo chiede a un unico gestore, e il gestore si riprende sempre l’input.

## Le regole

**Una sola view ha l’input alla volta.** Se ci sono due schermate aperte, ce l’ha quella con lo `zIndex` più alto. Quando quella si chiude, l’altra se lo riprende.

**L’input torna sempre al gioco.** Quando si chiude l’ultima schermata, ogni view di Spell-Box perde il focus, e poi di nuovo qualche altra volta nei secondi successivi, nel caso il gioco se lo sia perso.

**Un personaggio in gioco batte una schermata pre-partita.** Accesso e scelta del personaggio sono dei "cancelli". Nel momento in cui un personaggio viene caricato, ogni cancello perde l’input, anche quelli che si sono dimenticati di chiudersi.

**Una pagina che riceve ancora input dopo essersi chiusa viene beccata.** Le pagine segnalano i tasti e i clic che ricevono. Se una pagina chiusa li riceve ancora, le viene tolto di nuovo il focus. Se continua a succedere, la view viene buttata via e ricostruita da zero.

**Niente blocchi dei controlli.** Spell-Box non chiama mai `Game.lockControls`. Una view con il focus ha già l’input, e un blocco è una cosa in più che si può dimenticare in giro.

## Cancelli e schermate

Ogni richiesta di input è di uno di due tipi:

| Tipo | Per | Cosa ha di speciale |
| --- | --- | --- |
| `'gate'` | Cose che esistono solo prima che un personaggio sia in gioco: un accesso, una scelta del personaggio. | Revocato in automatico quando un personaggio viene caricato. |
| `'screen'` | Qualsiasi cosa un giocatore apra mentre gioca: un menu, la bisaccia, il tuo negozio. | Resta finché non lo restituisci. |

## Come si usa: `createManagedView`

Non parli direttamente col gestore. Crei la tua view con `createManagedView` dall’SDK, al posto di `Web.createView`, e lei si occupa della conversazione per te.

```ts
import { createManagedView, getSpellBoxClient } from '@spellbox/sdk';

const view = createManagedView(getSpellBoxClient(), {
  resource: 'honeydukes',
  name: 'shop',
  zIndex: 30,
  url: 'fw://resources/honeydukes/dist/ui/index.html',
  onRevoked: () => view.emit('close'),   // the manager took input back, so close your screen
});

view.on('buy', ({ item }) => { /* from the page, payload already parsed */ });
view.emit('stock', stock);               // to the page, held until the page says 'ready'

view.take('screen', 'sweet shop');       // the mouse and keyboard are yours
view.give();                             // ...and back to the game. Calling it twice is fine.
```

Tutto il balletto è questo: `take` quando apri, `give` quando chiudi.

::: danger Due cose da non fare
Non chiamare `Web.focusView` da solo, e non chiamare `Game.lockControls`. Tutti e due scavalcano il gestore, ed è proprio così che i cursori restano bloccati.
:::

C’è una guida completa, compresa la parte della pagina, in [Script client e web view](/build/client-and-ui).

## Cosa deve fare la tua pagina

Due piccole cose:

1. Mandare `ready` appena è caricata. Fino ad allora, tutto quello che fai con `emit` resta in coda.
2. Usare `send` e `on` da `@spellbox/ui-kit`. Il kit fa in silenzio le segnalazioni su cui si basa il gestore: dice quando la pagina riceve un tasto o un clic, e molla qualsiasi casella di testo con il focus quando le viene detto che la schermata si è chiusa.

```ts
import { on, send } from '@spellbox/ui-kit';

on('stock', (stock) => render(stock));
send('ready');
```

## Quando un cursore resta davvero bloccato: `sbcheck`

Scrivi `sbcheck` nella console del server (oppure `sbcheck 3` per il giocatore con numero di sessione 3). Chiede al gioco del giocatore e stampa quello che trova, in parole semplici:

```
Input: HELD. honeydukes/shop holds the mouse and keyboard (screen: sweet shop).
Movement keys last reached the game: 42s ago | Control lock: no | Chat open: no
  sb-ui/hud (view 1): closed, visible, last key/click never
  honeydukes/shop (view 4): HAS INPUT, visible, last key/click 3s ago
```

Così sai subito quale risorsa ha l’input e perché. I giocatori possono scrivere `/sbcheck` in chat per lo stesso rapporto, comodo per le segnalazioni di bug.

Quando va tutto bene, lo dice:

```
Input: Spell-Box holds nothing. No screen is open, no page has the keyboard, no control lock.
```

Se segnala un blocco dei controlli, quello appartiene a una risorsa esterna a Spell-Box.

Anche i client si tengono d’occhio da soli. Se un personaggio viene caricato e qualche secondo dopo qualcosa tiene ancora l’input, il client lo dice al server e nella tua console compare un avviso senza che nessuno debba chiederlo.

## L’API di basso livello

Se stai scrivendo qualcosa di insolito e `createManagedView` non va bene, il gestore stesso è in `getSpellBoxClient().focus`: `register`, `claim`, `release`, `stray`, `unregister` e `report`. È documentato nella pagina [view gestite e focus](/api/views-and-focus#the-focus-manager). Nove volte su dieci ti serve la view gestita.

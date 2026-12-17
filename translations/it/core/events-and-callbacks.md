---
source: 230a000723
---

# Eventi, callback e invii

In Spell-Box il codice ha quattro modi per parlare con altro codice. Ognuno ha un compito solo, quindi scegliere quello giusto è facile.

| Voglio... | Usa | Direzione |
| --- | --- | --- |
| Sapere quando è successo qualcosa | Un **evento** | Server ↔ server, tra risorse |
| Chiedere qualcosa al server dal client | Una **callback** | Client → server → client |
| Dire qualcosa al client di un giocatore | Un **invio** (push) | Server → client |
| Far scrivere qualcosa a giocatori o staff | Un **comando** | Chat o console → server |

## Eventi

Il bus di eventi condiviso è il modo in cui le risorse vengono a sapere l’una dell’altra senza conoscersi. Il nucleo lancia eventi quando succede qualcosa ad account e personaggi, i moduli lanciano i loro, e tu puoi fare tutte e due le cose.

```ts
sb.on('player:loaded', (player) => {
  player.notify(`Good to see you, ${player.data.charinfo.firstName}.`);
});

sb.on('player:moneyChanged', (player, account, balance, delta, reason) => { /* ... */ });
sb.on('player:graduated', (player) => { /* sb-school */ });
sb.on('school:houseCupWon', (winners, standings) => { /* sb-school */ });
```

`sb.on` restituisce una funzione che smette di ascoltare:

```ts
const stop = sb.on('player:loaded', handler);
stop();
```

Un listener che lancia un errore viene registrato nel log e non rompe quelli degli altri. Il tuo editor completa i nomi in automatico e ti tipizza gli argomenti. L’elenco completo è nel [riferimento degli eventi](/reference/events).

### Lanciare i tuoi

È così che gli altri possono costruire sopra la *tua* risorsa. Lancia eventi sullo stesso bus e mettici davanti il nome della tua risorsa:

```ts
sb.emit('honeydukes:sold', player, 'sugar_quill', price);

// ...and in someone else's resource
sb.on('honeydukes:sold', (player, item, price) => { /* a loyalty card, maybe */ });
```

## Callback

Quando il tuo script client o la tua pagina web hanno bisogno di qualcosa dal server, lo chiedono con una callback e aspettano la risposta.

Sul server:

```ts
sb.callbacks.register('honeydukes:stock', (player) => {
  return getStock();
});
```

Sul client:

```ts
import { getSpellBoxClient } from '@spellbox/sdk';

const stock = await getSpellBoxClient().callbacks.trigger('honeydukes:stock');
```

### Sono protette per te

I client possono mandare tutto quello che vogliono, alla velocità che vogliono. Quindi ogni callback:

- **Ha un rate limit** per giocatore e per callback. Cinque al secondo, se non dici altrimenti.
- **Risponde solo a un personaggio in gioco.** Il tuo handler riceve sempre un `player` vero.
- **Viene validata**, se le dai una funzione `validate`. Fallo. Gira prima del tuo handler, e quello che restituisce è quello che riceve il tuo handler.

```ts
sb.callbacks.register('honeydukes:buy', (player, item) => buy(player, item), {
  perSecond: 2,
  validate: (input) => {
    if (typeof input !== 'string' || input.length > 40) throw new Error('bad item');
    return input;
  },
});
```

Se un handler lancia un errore, il client riceve un semplice "qualcosa è andato storto" e i dettagli restano nel log del server, dove i giocatori non possono leggerli.

::: danger Non fidarti mai di quello che arriva
L’input di una callback è qualsiasi cosa il client abbia avuto voglia di mandare. Manda *cosa vuole* (`'sugar_quill'`) e calcola *quanto costa* sul server. Non accettare mai come vero un prezzo, un importo o l’id di un altro giocatore.
:::

### Prima che venga scelto un personaggio

Le schermate che esistono prima che un personaggio sia in gioco (per esempio una tua scelta del personaggio) usano `registerPreLogin`. L’handler riceve il `source` invece di un giocatore:

```ts
sb.callbacks.registerPreLogin('mychars:list', (source) => sb.characters.list(source));
```

## Invii

Nell’altra direzione. Per mandare qualcosa al client di un giocatore:

```ts
// server
player.push('honeydukes:restocked', { item: 'sugar_quill' });

// client
getSpellBoxClient().on('honeydukes:restocked', ({ item }) => { /* ... */ });
```

Per un giocatore che non ha ancora scelto un personaggio c’è `sb.push(source, event, payload)`.

L’ordine di avvio sul client non conta: se un invio arriva prima che qualcuno sia in ascolto, l’ultimo per quell’evento viene tenuto da parte e consegnato appena qualcuno si iscrive.

I dati del personaggio non hanno bisogno di un invio. Vengono sincronizzati in automatico:

```ts
const client = getSpellBoxClient();
client.getPlayerData();                    // the latest copy, or undefined before one is picked
client.onPlayerData((data) => redraw(data)); // every time it changes
```

## Comandi

Comandi in chat per giocatori e staff:

```ts
sb.commands.register('owl', { help: '/owl <message>', graduatesOnly: true }, (player, args, source) => {
  player!.notify(`Your owl flies off with: ${args.join(' ')}`);
});
```

| Opzione | Cosa fa |
| --- | --- |
| `help` | La riga mostrata in `/help`. |
| `permission` | Solo gli account con questo permesso possono eseguirlo. |
| `studentsOnly` / `graduatesOnly` | Controlla la fase del personaggio al posto tuo. |
| `preLogin` | Funziona prima che venga scelto un personaggio. In quel caso `player` è `undefined`. |

Spell-Box fa i controlli e manda il messaggio "non puoi farlo" prima che giri il tuo handler. `/help` elenca ogni comando che un giocatore può usare, da tutte le risorse.

E per la console del server:

```ts
sb.console.register('honeydukes', (args) => {
  if (args[0] === 'restock') restock();
});
```

## Chiedere qualcosa al giocatore

Un’ultima cosa, perché è la parte più bella dell’API. Dal server puoi aprire un menu, una casella di testo o una barra di avanzamento sullo schermo di un giocatore e semplicemente fare `await` sulla risposta:

```ts
const choice = await player.ui.menu('The Leaky Cauldron', [
  { label: 'A room for the night', description: '1 Galleon', value: 'room' },
  { label: 'Butterbeer', description: '2 Sickles', value: 'butterbeer' },
]);

const name = await player.ui.input('Name your owl', 'Name');
const finished = await player.ui.progress('Brewing...', 5000);
```

Di quello che torna indietro ti puoi fidare:

- Un menu ti dà sempre e solo un `value` che hai offerto tu, oppure `null` se l’ha chiuso.
- Contano solo le risposte del giocatore a cui hai chiesto.
- Se si disconnette, tutto si risolve in `null` o `false`.

È [`sb-ui`](/modules/sb-ui) a disegnare queste cose. Su un server senza, un menu scade in `null` dopo due minuti, quindi gestisci sempre il caso "nessuna risposta".

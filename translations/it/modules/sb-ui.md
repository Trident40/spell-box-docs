---
source: 0003582e1d
---

# sb-ui

<div class="api-meta"><span class="tag client">Client</span><span class="tag">Server</span></div>

Tutto quello che vedi mentre giochi: l’HUD, le notifiche, il menu laterale, l’inserimento di testo e la barra di avanzamento. Un’unica web view nello stile mezzanotte e oro di Spell-Box. `sb-core` le dice cosa mostrare e lei rimanda indietro le risposte. La sua metà server legge solo `config/hud.json` e lo passa all’HUD di ogni giocatore.

<figure>
  <img src="/img/hud.jpg" alt="L’HUD di Spell-Box su una studentessa: posizione, orologio, cartellino col nome, borsellino, la lezione in corso, salute e fiato" loading="lazy">
  <figcaption>Una studentessa del terzo anno diretta a Incantesimi.</figcaption>
</figure>

## L’HUD

**In alto a destra**

- **Dove e quando.** Castello di Hogwarts (e quale piano), Hogsmeade o le Highlands, letti dalla minimappa del gioco. Accanto c’è l’orologio del castello, quando [`sb-school`](/modules/sb-school#the-school-day) gestisce l’ora del gioco, con un sole di giorno e una luna di notte.
- **Il cartellino col nome.** Lo stemma della casa (gli stemmi di Spell-Box, sostituibili con [`crests`](#config)), il nome, il numero di sessione (quello che la gente scrive nei comandi), poi casa e anno, oppure per gli adulti il lavoro e un’etichetta **In servizio**.
- **Il borsellino.** Galeoni, Falci e Zellini. Il denaro in entrata luccica e fluttua via come "+ 3S"; quello in uscita fa lo stesso in rosso. Gli adulti hanno sotto anche la loro camera blindata alla Gringott.
- **Il tracker.** Righe che altre risorse tengono sullo schermo con un conto alla rovescia. `sb-school` ci mette la lezione in corso, poi il pranzo, il tempo libero e il coprifuoco. Può farlo anche la tua risorsa, vedi [sotto](#putting-things-on-the-tracker).

**In basso al centro**, lontano dalla minimappa del gioco

- **Salute**, presa direttamente dal gioco. Un colpo lascia una scia chiara che si svuota dopo un attimo, le cure brillano, e a un quarto o meno il cuore batte e i bordi dello schermo pulsano di rosso.
- **Fiato** (resistenza). È di Spell-Box: correre, saltare e schivare lo consumano, e torna appena ti fermi. Se lo esaurisci resti **senza fiato**, e non puoi correre finché non ne torna circa un terzo. Quando è pieno si nasconde da solo.
- **Scopa e cavalcatura.** L’indicatore del turbo della scopa mentre voli, e la salute del tuo Ippogrifo o Thestral mentre cavalchi.
- Un piccolo marchio di Spell-Box sotto gli indicatori, oppure il nome del tuo server.

<figure>
  <img src="/img/hud-adult.jpg" alt="L’HUD di un Auror in servizio, in volo su una scopa" loading="lazy">
  <figcaption>Un Auror di pattuglia, su una scopa.</figcaption>
</figure>

Se vai a terra lo schermo si scurisce e mostra **Gravemente ferito** finché non ti rialzi. L’intero HUD scompare mentre è aperto il menu di pausa del gioco, mentre si vede la schermata dei personaggi e mentre è aperta la schermata di un’altra risorsa (la bisaccia, un negozio: qualsiasi cosa che si prenda lo schermo con `createManagedView`), e si adatta all’altezza dello schermo.

<figure>
  <img src="/img/hud-low.jpg" alt="Poca salute, senza fiato, in sella a un Thestral" loading="lazy">
  <figcaption>Poca salute e senza fiato, su un Thestral.</figcaption>
</figure>

## Config

`config/hud.json`, scritto con i valori predefiniti al primo avvio. Ogni impostazione è nel [riferimento della config](/reference/config#hud-json).

```json
{
  "health": { "show": true, "numbers": true, "lowAt": 25 },
  "stamina": { "enabled": true, "max": 100, "sprintPerSecond": 12, "jumpCost": 6, "dodgeCost": 10, "regenPerSecond": 18, "regenDelay": 1.2, "windedBelow": 30 },
  "mounts": true,
  "location": true,
  "clock": true,
  "tracker": true,
  "session": true,
  "brand": { "show": true, "text": "" },
  "scale": 1,
  "vitals": "bottom-centre",
  "crests": "crests/{house}.webp",
  "hideGameHud": []
}
```

Alcune che vale la pena conoscere:

- `brand.text` è dove va il nome del tuo server.
- `stamina.enabled: false` toglie l’indicatore del fiato e restituisce la corsa al gioco.
- `vitals: "bottom-left"` sposta gli indicatori nell’angolo, se i tuoi giocatori disattivano la minimappa.
- `crests` indica da dove vengono gli stemmi delle case, con `{house}` dentro. Il predefinito sono i quattro stemmi inclusi in `dist/ui/crests/` di sb-ui (la scelta e la creazione del personaggio usano le stesse immagini). Metti i tuoi file al loro posto, oppure fallo puntare a un indirizzo. Se un’immagine non si carica, compare uno scudo disegnato.
- `hideGameHud` nasconde pezzi dell’HUD del gioco stesso mentre giochi. Quando un personaggio viene caricato, la console del client elenca i nomi che il gioco conosce.

## Come si usa

Di solito non chiami `sb-ui` direttamente. Chiami il giocatore dal server, e `sb-ui` è quello che lo disegna:

```ts
player.notify('The owl post has arrived.', 'info');

const pick = await player.ui.menu('Honeydukes', [
  { label: 'Sugar Quill', description: '3 Sickles', value: 'sugar_quill' },
  { label: 'Chocolate Frog', description: '5 Sickles', value: 'chocolate_frog' },
], 'Sweets for every occasion');

const name = await player.ui.input('Name your owl', 'Name', 'Hedwig');
const done = await player.ui.progress('Wrapping it up...', 3000);
```

Dal codice client, usa direttamente il suo export:

```ts
import { getSpellBoxUi } from '@spellbox/sdk';

getSpellBoxUi()?.notify('Sweets!', 'success');
```

Tutto ciò che c’è nell’export sta nella [pagina dell’API della UI](/api/ui).

### Mettere qualcosa nel tracker

```ts
player.ui.track('honeydukes:shift', {
  title: 'Shift at Honeydukes',
  detail: 'Restock the shelves',
  icon: 'briefcase',
  endsInMs: 20 * 60_000,
});

player.ui.track('honeydukes:shift', null); // take it off
```

Stessa chiave, stessa riga: se la rimandi, la sostituisce. Con `startsInMs` conta alla rovescia fino all’inizio, poi fino alla fine, e sparisce un attimo dopo essere finita. L’icona può essere uno qualsiasi dei [glifi](/build/glyphs) di Spell-Box, per nome (`bell`, `book`, `goblet`, `hourglass`, `case`, `potion`...); un nome che non conosce mostra la stella. Si vedono fino a quattro righe alla volta.

## I pezzi

| Pezzo | A cosa serve |
| --- | --- |
| HUD | Chi sei, il borsellino, la salute, il fiato, dove sei, l’ora e cosa c’è in corso. Si aggiorna da solo. |
| Notifiche | Avvisi a comparsa in tre gusti: `info`, `success` ed `error`. |
| Menu | Un elenco con un titolo. Il giocatore ne sceglie una voce o lo chiude. |
| Inserimento di testo | Una riga di testo con un’etichetta. |
| Barra di avanzamento | Una barra a tempo che il giocatore può annullare. |

## Fallo tuo

Puoi cambiarne lo stile, oppure buttarla e scriverne una tua. Se la sostituisci, tieni l’export `ui` (`notify`, `menu`, `input`, `progress`, `cancelProgress`, `track`) così tutto il resto continua a funzionare, e ascolta questi messaggi dal client di `sb-core`:

| Messaggio | Cosa fare |
| --- | --- |
| `notify` | Mostra un avviso: `{ message, kind }`. |
| `ui` | Il server aspetta un menu, un inserimento di testo o una barra di avanzamento. Rispondi con `getSpellBoxClient().respond(id, value)`. |
| `characters` | La scelta del personaggio è aperta, quindi nascondi il tuo HUD. |
| `hud:track` | Una riga del tracker: `{ key, title, detail?, icon?, startsInMs?, endsInMs? }`, oppure `{ key, off: true }`. |
| `hud:clock` | L’ora del gioco: `{ minute, perSecond }`, minuti dopo la mezzanotte e minuti di gioco per ogni secondo reale. |
| `sb-ui:hud` | La config di sb-ui e il numero di sessione del giocatore. |

I dati del giocatore arrivano tramite `getSpellBoxClient().onPlayerData(...)`.

```ts
const client = getSpellBoxClient();

client.on('notify', ({ message, kind }) => showToast(message, kind));
client.on('ui', async (request) => {
  // request is { id, kind: 'menu' | 'input' | 'progress', ...whatever that kind needs }
  const answer = await drawIt(request);
  client.respond(request.id, answer);
});
client.onPlayerData((data) => drawHud(data));
```

Crea la tua view con [`createManagedView`](/build/client-and-ui) così l’input viene gestito come si deve.

---
source: 124a6b6adf
---

# sb-ui

<div class="api-meta"><span class="tag client">Client</span><span class="tag">Server</span></div>

Tutto quello che vedi mentre giochi: l’HUD, le notifiche, il menu laterale, l’inserimento di testo e la barra di avanzamento. Un’unica web view nello stile mezzanotte e oro di Spell-Box. `sb-core` le dice cosa mostrare e lei rimanda indietro le risposte. Il server invia a ogni giocatore le impostazioni del suo HUD e filtra l’elenco di chi parla nelle vicinanze.

<figure>
  <img src="/img/hud.jpg" alt="L’HUD di Spell-Box su una studentessa: posizione, orologio, cartellino col nome, borsellino, la lezione in corso, salute e fiato" loading="lazy">
  <figcaption>Una studentessa del terzo anno diretta a Incantesimi.</figcaption>
</figure>

## L’HUD

**In alto a destra**

- **Luogo e ora.** La minimappa indica il castello di Hogwarts con il piano, Hogsmeade o le Highlands. Quando [`sb-school`](/modules/sb-school#the-school-day) gestisce il tempo, accanto compare l’orologio del castello con sole o luna che si alternano all’alba e al tramonto.
- **Il cartellino col nome.** Vedi il nome, il numero di sessione (quello che scrivi nei comandi) e, sotto, una riga discreta. Per gli studenti indica casa e anno («Corvonero · 3° anno»), per gli adulti il lavoro e l’etichetta **In servizio**. Rivorresti lo stemma? Con [`house.style`](#the-house-line) puoi aggiungerne uno piccolo accanto alla riga.
- **Il borsello.** Galeoni, Falci e Zellini. Il contatore sale all’incasso e la differenza fluttua via («+ 3S»). Quando spendi scende in rosso. Gli adulti vedono sotto la camera blindata della Gringott.
- **Il registro.** Le risorse mostrano righe con conto alla rovescia. `sb-school` indica lezione, pranzo, tempo libero e coprifuoco. Le righe scorrono in entrata e in uscita. Aggiungi le tue come spiegato [sotto](#putting-things-on-the-tracker).

**In basso al centro**, lontano dalla minimappa del gioco

- **I tuoi incantesimi.** Sopra la barra della salute trovi i quattro incantesimi assegnati, in una piccola fila con il numero del set accanto (da I a IV). Durante il tempo di recupero l’incantesimo si attenua e una linea sottile sotto l’icona si riempie di nuovo. La fila sostituisce il rombo degli incantesimi del gioco, [nascosto di default](#the-game-s-own-hud).
- **Salute**, presa direttamente dal gioco. Un colpo lascia una scia chiara che si svuota dopo un attimo, le cure brillano, e a un quarto o meno il cuore batte e i bordi dello schermo pulsano di rosso.
- **Fiato** (resistenza). È di Spell-Box: correre, saltare e schivare lo consumano, e torna appena ti fermi. Se lo esaurisci resti **senza fiato**, e non puoi correre finché non ne torna circa un terzo. Quando è pieno si nasconde da solo.
- **Scopa e cavalcatura.** L’indicatore del turbo della scopa mentre voli, e la salute del tuo Ippogrifo o Thestral mentre cavalchi.
- Un piccolo marchio di Spell-Box sotto gli indicatori, oppure il nome del tuo server.

<figure>
  <img src="/img/hud-adult.jpg" alt="L’HUD di un Auror in servizio, in volo su una scopa" loading="lazy">
  <figcaption>Un Auror di pattuglia, su una scopa.</figcaption>
</figure>

A terra lo schermo si oscura e mostra **Gravemente ferito** finché ti rialzi. La scheda si attenua e resta solo la salute. Fiato, scopa e cavalcatura spariscono. L’HUD scompare in pausa, alla scelta del personaggio o quando una schermata come la bisaccia o il negozio usa `createManagedView`. Un menu laterale sposta la scheda, un campo di testo attenua l’HUD. Le dimensioni seguono l’altezza dello schermo e, se stretto, anche la larghezza.

A piedi, con salute e fiato pieni e senza novità nel borsello o nel registro, indicatori e scheda si attenuano dopo `fadeWhenIdle` secondi. Ricompaiono al primo cambiamento.

La barra di avanzamento resta sopra gli indicatori e sale con loro in sella. Le notifiche identiche ancora visibili mostrano un contatore (×3).

<figure>
  <img src="/img/hud-low.jpg" alt="Poca salute, senza fiato, in sella a un Thestral" loading="lazy">
  <figcaption>Poca salute e senza fiato, su un Thestral.</figcaption>
</figure>

## Chat vocale

Quando parli, sotto la scheda del tuo personaggio appare un’onda sonora dorata. Se il gioco comunica la portata della tua voce, vedi anche la dicitura Sussurro, Voce normale o Grido. L’elenco sottostante mostra fino a quattro persone che parlano nelle vicinanze, a partire dalla più vicina. Per comparire, i personaggi devono trovarsi nella tua stessa zona e nel tuo stesso mondo virtuale. Devi anche essere nel raggio della loro voce e poterli sentire. Chi hai silenziato non compare nell’elenco.

Entrambe le opzioni sono attive di default, anche con una versione precedente di `config/hud.json`. Imposta `voice.nearby` su `false` per nascondere i nomi o `voice.show` su `false` per nascondere l’intero indicatore. Queste impostazioni riguardano solo l’HUD.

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
  "house": { "style": "text" },
  "spells": "auto",
  "voice": { "show": true, "nearby": true },
  "hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false },
  "fadeWhenIdle": 12
}
```

Alcune che vale la pena conoscere:

- `brand.text` è dove va il nome del tuo server.
- `stamina.enabled: false` toglie l’indicatore del fiato e restituisce la corsa al gioco.
- `vitals: "bottom-left"` sposta gli indicatori nell’angolo, se i tuoi giocatori disattivano la minimappa.
- `house.style` stabilisce come mostrare la casa di uno studente. Puoi scegliere fra `"text"`, `"crest"` e `"off"`. Vedi [la riga della casa](#the-house-line).
- `crests` indica il percorso degli stemmi delle case per `house.style: "crest"`. Deve contenere `{house}`. Di default sb-ui usa i quattro stemmi inclusi in `dist/ui/crests/`, gli stessi della scelta e della creazione del personaggio. Sostituiscili con i tuoi file oppure indica un indirizzo. Se un’immagine non si carica, compare uno scudo disegnato.
- `hideGameHud` nasconde la barra della salute e il rombo degli incantesimi del gioco perché li sostituisce Spell-Box. Vedi [l’HUD del gioco](#the-game-s-own-hud).
- `spells` controlla la fila degli incantesimi assegnati. Con `"auto"` compare quando il gioco nasconde il suo rombo. Con `true` la mostri sempre e con `false` la nascondi sempre.
- `fadeWhenIdle` stabilisce quanti secondi di calma precedono l’attenuazione (da 0 a 600). Con `0` la scheda e gli indicatori restano ben visibili.

### La riga della casa

Chi ha provato il cartellino ha trovato lo stemma grande un po’ invadente. Ora la casa occupa una sola riga sotto il nome.

| `house.style` | Cosa vede uno studente |
| --- | --- |
| `"text"` (predefinito) | `Ravenclaw · Year 3` e una striscia sottile del colore della casa lungo il bordo del cartellino. |
| `"crest"` | La stessa riga con un piccolo stemma accanto. |
| `"off"` | Solo `Year 3`, senza indicazioni sulla casa. |

Prima dello Smistamento compare `Year 1 · awaiting the Sorting`. Gli adulti hanno finito la scuola. Per loro la riga indica il lavoro (o «Tra un lavoro e l'altro»), mai la casa, qualunque stile tu scelga.

<figure>
  <img src="/img/hud-house.png" alt="Il cartellino con la casa su una riga di testo e la variante con un piccolo stemma accanto" loading="lazy">
  <figcaption>"text" a sinistra, "crest" a destra.</figcaption>
</figure>

### L’HUD del gioco

Gli indicatori e la fila degli incantesimi di Spell-Box sostituiscono la barra della salute e il rombo degli incantesimi del gioco. Per questo gli elementi originali sono nascosti di default.

```json
"hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false }
```

- `health` e `spells` sono indipendenti. Disattiva `spells` per ripristinare il rombo del gioco. Con `"spells": "auto"` la fila di Spell-Box scompare, così non li vedi mai entrambi.
- `groups` nasconde altri elementi se ne indichi il nome esatto usato dal gioco.
- `useGameSettings` è una soluzione di riserva, disattivata di default. Trovi i dettagli qui sotto.

Il gioco raggruppa gli elementi dell’HUD e decide quali gruppi esistono e come si chiamano. sb-ui chiede l’elenco al gioco e nasconde i gruppi il cui nome richiama la barra della salute o il rombo degli incantesimi. Lascia intatti quelli che sembrano riguardare la barra di un nemico, la lezione di incantesimi, la ruota degli strumenti o la minimappa. sb-ui applica questa regola senza modificare le opzioni dell’HUD del giocatore. Quando il giocatore si disconnette, il gioco la rimuove.

Al caricamento del personaggio, la console del client indica quali gruppi ha trovato e quali ha nascosto.

```
[sb-ui] the game's HUD groups: Minimap, PlayerHealth, SpellLoadout, ... Hidden: PlayerHealth, SpellLoadout.
```

Se nessun nome sembra corrispondere alla barra della salute o agli incantesimi, la stessa riga lo segnala. Scegli i nomi corretti dall’elenco e inseriscili in `groups`. Se il gioco non ha gruppi per questi elementi, `"useGameSettings": true` li disattiva nelle opzioni dell’HUD del giocatore e ripristina le opzioni quando il personaggio esce. Di default questa funzione è disattivata perché il gioco potrebbe salvare le opzioni mentre sono modificate.

::: tip Se aggiorni dalla versione 0.2.36 o da una precedente
Nel tuo `hud.json` trovi `"hideGameHud": []`. L’elenco vuoto era il valore predefinito e ora corrisponde al nuovo comportamento predefinito. La barra della salute e gli incantesimi del gioco restano nascosti. Se avevi inserito dei nomi di gruppi, vengono nascosti ancora solo quei gruppi. Per lasciare intatto l’HUD del gioco, imposta `"hideGameHud": { "health": false, "spells": false }`.
:::

### Prestazioni

L’HUD legge il gioco dieci volte al secondo durante uno scatto, mentre riprendi fiato, in sella o subito dopo un colpo. Altrimenti cinque volte e ancora meno in pausa. Il fiato segue il tempo reale tra le letture, indipendentemente dai fotogrammi al secondo.

La pagina riceve solo le modifiche e aggiorna gli elementi esistenti. Le animazioni cambiano posizione e opacità senza sfocare lo sfondo. Se ricostruita, recupera subito indicatori, impostazioni e registro.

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
| Notifiche | Quattro tipi, `info`, `success`, `warning` (o `warn`) e `error`. Le ripetizioni durante la visualizzazione appaiono come ×2, ×3. |
| Menu | Elenco con titolo. Scegli con mouse, frecce, Inizio/Fine e Invio o chiudi l’elenco. |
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

---
source: 28c8d38c4b
---

# Personaggi

Il personaggio è quello che un giocatore gioca davvero. Un account può averne più di uno (tre di default, fino a dieci se alzi `characters.maxCharacters`).

## L’id cittadino

Ogni personaggio ha un **id cittadino** permanente, otto caratteri tipo `AB12CD34`. Non cambia mai e non viene mai riusato.

È questo l’id da mettere nelle tue tabelle. Non il numero di sessione e non `source`: tutti e due appartengono a una connessione e più avanti indicano qualcun altro.

```ts
const player = sb.getPlayer(source);            // by connection
const same = sb.getPlayerByCitizenId('AB12CD34'); // by character, if they're in play

// Works whether they're online or not
const who = await sb.characters.lookup('AB12CD34');
// -> { citizenId: 'AB12CD34', name: 'Hermione Granger', stage: 'graduate' }
```

## Di cosa è fatto un personaggio

`player.data` contiene tutto di lui. È in sola lettura; per cambiare qualcosa usi i metodi del giocatore.

| Campo | Cosa contiene |
| --- | --- |
| `citizenId` | L’id permanente del personaggio. |
| `accountId` | L’id Spell-Box dell’account a cui appartiene. |
| `source` | La sua connessione in questo momento. |
| `charinfo` | Nome e cognome, data di nascita, genere, nazionalità. |
| `stage` | `'student'` o `'graduate'`. Vedi sotto, conta parecchio. |
| `school` | Casa, anno, materie, lezioni superate, risultati dei G.U.F.O. e dei M.A.G.O., punti della casa, ruoli scolastici. Resta per tutta la vita. |
| `job` / `gang` | Nome, etichetta, grado, paga, in servizio, capo. |
| `money` | `purse` e `gringotts`, in Zellini. |
| `items` | La sua bisaccia, slot per slot. |
| `metadata` | Un contenitore per qualsiasi cosa le tue risorse vogliano ricordare. |
| `appearance` | Il suo aspetto: viso, capelli, pelle, voce. |

La forma esatta di ognuno è nella [pagina dei tipi](/api/types#playerdata).

## Studente o diplomato

È l’idea su cui si regge tutto il framework. Ogni personaggio si trova in una di due fasi:

- **`student`**: è a Hogwarts. Ha una casa, un anno e delle materie. Ha un borsellino ma non ha ancora una camera blindata.
- **`graduate`**: se n’è andato. Si aprono lavori, stipendi, la banca e la bacheca dei lavori.

Un sacco di cose controllano la fase al posto tuo. I comandi possono essere `studentsOnly` o `graduatesOnly`. I lavori possono richiedere `stage: 'graduate'`. Il denaro versato nella camera blindata di uno studente finisce invece nel suo borsellino.

```ts
if (player.data.stage === 'student') {
  player.notify(`Shouldn't you be in ${player.data.school.house} tower by now?`);
}
```

Il passaggio dall’una all’altra è il diploma, che gestisce [`sb-school`](/modules/sb-school). Il fascicolo scolastico resta sul personaggio anche dopo, ed è così che un lavoro può chiedere dei M.A.G.O. anni più tardi.

## Modificare un personaggio

Ogni modifica passa da un metodo. Ognuno valida quello che hai chiesto, aggiorna il personaggio, sincronizza il suo client e lancia un evento.

```ts
player.money.add('purse', coins(5), 'found it down the back of a sofa');
player.items.add('chocolate_frog', 3);
player.setJob('auror', 0);     // { ok: false, reason: 'You need at least E in your Defence...' }
player.setDuty(true);
player.metadata.set('quidditch:position', 'seeker');
player.notify('Welcome to the team!', 'success');
```

I metodi che possono essere rifiutati per un motivo valido restituiscono un `Result`: o `{ ok: true }` o `{ ok: false, reason }`, dove `reason` è già scritto per essere letto dal giocatore. Quindi puoi fare così:

```ts
const result = player.setJob('healer', 0);
if (!result.ok) player.notify(result.reason, 'error');
```

Tutto quello che puoi chiamare è nella [pagina dell’API del giocatore](/api/player).

## Metadata: i tuoi appunti su un personaggio

`metadata` è dove la tua risorsa si ricorda cose su un personaggio senza bisogno di una tabella tutta sua. Viene salvato insieme al personaggio.

```ts
player.metadata.set('ollivanders:wand', 'wand_holly');
const wand = player.metadata.get<string>('ollivanders:wand');
```

Metti il nome della tua risorsa davanti alle chiavi, così due risorse non litigano mai per la stessa. Per qualsiasi cosa grossa, o che ti serve cercare tra tanti personaggi, crea invece [una tabella tua](/build/database).

## L’aspetto

Ogni personaggio ha il suo viso, i suoi capelli, la sua pelle e la sua voce, creati allo [specchio](/modules/sb-characters#the-looking-glass). `sb-core` rimette l’aspetto ogni volta che il personaggio viene giocato.

I vestiti non fanno parte dell’aspetto. Vengono dall’equipaggiamento del personaggio, così un aspetto non può mai regalare a nessuno delle vesti gratis.

L’aspetto cambia tramite codice, che è proprio quello che vuoi per un barbiere, uno specchio o una Pozione Polisucco che svanisce:

```ts
const look = player.appearance.get();
if (look) {
  player.appearance.set({ ...look, presets: { ...look.presets, hairStyle: 'HairFemale040' } });
}
```

`sb-core` ripulisce ogni aspetto prima di salvarlo, così la spazzatura da un client non arriva mai al tuo database.

::: info Tenere le modifiche segnalate dal gioco
Di default un aspetto cambia solo tramite `appearance.set`. Se preferisci tenere le modifiche che segnala il gioco stesso, imposta `characters.keepGameLookChanges` a `true` in `core.json`. È disattivato perché altrimenti un client manomesso potrebbe riscriversi il viso per sempre.
:::

## Il ciclo di vita, e dove puoi agganciarti

| Momento | Evento | Utile per |
| --- | --- | --- |
| Accesso fatto, ancora nessun personaggio | `account:connected` | Mostrare una tua schermata dei personaggi |
| Un personaggio è appena stato creato | `character:created` | Gufi di benvenuto, impostazioni una tantum |
| Un personaggio è entrato in gioco | `player:loaded` | Quasi tutto: ripristinare lo stato, salutarlo |
| Un personaggio è uscito dal gioco | `player:unloaded` | Fare ordine in tutto ciò che stavi tenendo d’occhio |

Per cambiare con cosa parte un personaggio nuovo di zecca, o per rifiutarlo, usa un hook di creazione. Gira prima che il personaggio venga salvato:

```ts
sb.characters.onCreate((draft, input) => {
  if (input.lastName.toLowerCase() === 'voldemort') return 'We do not say that name here.';
  draft.items.push({ slot: 1, name: 'chocolate_frog', count: 3, metadata: {} });
  return draft;
});
```

Restituisci una stringa per rifiutare il personaggio con quel messaggio. Altrimenti restituisci la bozza. Quel `return draft` è importante, perché la tua risorsa riceve una copia.

Le schermate per tutto questo sono [`sb-characters`](/modules/sb-characters). La logica sotto (`sb.characters.list / create / select / remove / logout`) sta nel nucleo, ed è per questo che puoi [sostituire le schermate](/build/replacing-a-module) senza riscrivere le regole.

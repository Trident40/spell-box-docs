---
source: 07bf43cde6
---

# sb-sorting

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Il Cappello Parlante assegna la Casa a sorte, con domande o a scelta. Puoi richiedere il materiale scolastico.

[sb-school](/modules/sb-school) conserva la Casa. Senza questo modulo facoltativo gli studenti arrivano senza Casa e lo staff può organizzare la cerimonia.

Servono `sb-core`, `sb-ui` e `sb-school`. Inserisci `sb-sorting` dopo `sb-school`.

## Lo Smistamento

- `"random"` — A sorte, per impostazione predefinita.
- `"quiz"` — Le risposte determinano la Casa, svelata alla fine.
- `"choice"` — Sceglie lo studente.
- `"off"` — Disattiva lo Smistamento senza eliminare la cartella.

- `"creation"` — Durante la [creazione del personaggio](/modules/sb-characters), di norma.
- `"arrival"` — All’arrivo, dopo un avviso, con `/sort`.

Con `/newchar` il Cappello decide senza domande. Ricorda anche la Casa dei diplomati creati con `allowMatureStudents`. Ogni assegnazione passa da `sb-school` e attiva `player:sorted`.

## Smistamento in gioco

Chi è senza Casa può usare `/sort`. Decide il server. Se la scelta è libera funziona anche `/sort ravenclaw`.

### La schermata

La spunta indica che hai la quantità richiesta. Compra il resto e torna con `/sort`. Indossa il Cappello o scegli uno stendardo, leggi le qualità e conferma. Rispondi con un clic o con **1–6**. Puoi tornare indietro prima dell’ultima risposta. Usa **Tab** e **Invio**. **Esc** chiude senza annullare il verdetto.

<figure>
  <img src="/img/sitting-supplies.webp" alt="Materiale scolastico" loading="lazy">
  <figcaption>Materiale scolastico</figcaption>
</figure>

<figure>
  <img src="/img/sitting-choice.webp" alt="Scegli la tua Casa" loading="lazy">
  <figcaption>Scegli la tua Casa</figcaption>
</figure>

<figure>
  <img src="/img/sitting-question.webp" alt="Rispondi alle domande del Cappello per scoprire la tua Casa." loading="lazy">
  <figcaption>Rispondi alle domande del Cappello per scoprire la tua Casa.</figcaption>
</figure>

## Le domande del Cappello

Al primo avvio trovi otto domande in `config/questions.json`.

```json
{
  "id": "table",
  "question": "Su un tavolo ci sono quattro oggetti. Quale prendi?",
  "answers": [
    { "text": "Una spada dalla lama scheggiata", "houses": { "Gryffindor": 1 } },
    { "text": "Una pagnotta calda, abbastanza da dividere", "houses": { "Hufflepuff": 1 } },
    { "text": "Un libro senza titolo", "houses": { "Ravenclaw": 1 } },
    { "text": "Un anello d'argento che calza alla perfezione", "houses": { "Slytherin": 1 } }
  ]
}
```

Ogni `id` è unico (minuscole, cifre e trattino basso). Inserisci da 2 a 6 risposte. Una può favorire più Case, come `{"Gryffindor":2,"Slytherin":1}`. Vince il punteggio più alto, con sorteggio in caso di parità.

Solo il server conosce i punti. Se una Casa non può riceverne, l’avvio si interrompe e indica quale. Aggiungi tutte le domande che vuoi. Quelle incluse sono in dodici lingue. I tuoi testi restano invariati.

## Prima il materiale scolastico

Attiva `supplies.required` per imporre gli acquisti.

```json
"supplies": {
  "required": true,
  "items": [
    { "item": "quill", "count": 1 },
    { "item": "parchment", "count": 3 },
    { "item": "ink_bottle", "count": 1 }
  ]
}
```

Il registro segnala il passaggio ad `arrival` perché nella creazione manca la bisaccia. A ogni accesso senza Casa viene ricordato cosa manca. Il Cappello non consuma nulla.

Usa [oggetti validi](/reference/config#items-json). Il registro segnala i nomi sconosciuti. Penna, pergamena e inchiostro sono nella cartoleria di [sb-shops](/modules/sb-shops). [Posiziona](/guide/setting-up-locations) il negozio vicino a un punto di ingresso perché manca la sala comune.

## Configurazione

`config/sorting.json` · `config/questions.json`

- `mode = "random"` — Sorte, domande, scelta o disattivato.
- `when = "creation"` — Creazione o arrivo.
- `quiz.questions = 6` — Domande casuali per sessione, 0 per tutte.
- `quiz.shuffle = true` — Mescola domande e risposte.
- `supplies.required = false` — Richiede il materiale all’arrivo.
- `supplies.items` (`quill`, `parchment`, `ink_bottle`) — Una penna, una pergamena e un calamaio. Ignorato se facoltativo.

## Comandi

- `/sort` — Apre lo Smistamento per chi è senza Casa. A scelta libera accetta `/sort <house>`.
- `/supplies` — Tutti possono vedere elenco e quantità.
- `/sortplayer <id> <house>` — Lo staff assegna o cambia la Casa.

## Aggiornamento da 0.2.38 o prima

Copia `sb-sorting` in `resources` e inseriscilo dopo `sb-school`. Al primo avvio importa `sorting` e `sortingQuiz` da `sb-school/config/school.json` e le domande da `sb-school/config/sorting.json`. Il valore `staff` diventa `off`. Controlla il registro.

Poi valgono solo i due nuovi file. Puoi eliminare le vecchie domande e opzioni. Senza modulo gli studenti arrivano senza Casa. Rimuovi le vecchie opzioni per evitare l’avviso.

```
[sb-school] school.json still has "sorting": "random", but the Sorting Hat is its own resource now: sb-sorting. It isn't running, so new students arrive unsorted and staff sort them with /sortplayer <id> <house>. ...
```

## La tua cerimonia

Ometti il modulo o scegli `off`. Ogni caricamento senza Casa attiva `player:needsSorting`. `getSchool().sort(player, house)` imposta anche la Casa nel gioco e attiva `player:sorted`.

```ts
import { getSchool, waitForSpellBox } from '@spellbox/sdk';

waitForSpellBox().then((sb) => {
  sb.on('player:needsSorting', (player) => {
    player.notify('Primo anno, alle otto in Sala Grande per lo Smistamento.', 'info');
  });

  sb.commands.register('sorthat', { help: '/sorthat <id> <house>', permission: 'school.teach' }, (_staff, args, source) => {
    const student = sb.getPlayer(Number(args[0]));
    const house = ['Gryffindor', 'Hufflepuff', 'Ravenclaw', 'Slytherin'].find((h) => h.toLowerCase() === args[1]?.toLowerCase());
    if (!student || !house) return sb.sendChat(source, '/sorthat <id> <house>');
    const result = getSchool()?.sort(student, house as 'Gryffindor');
    if (result && !result.ok) sb.sendChat(source, result.reason);
  });
});
```

Il creatore annuncia un professore. Per annunciare il Cappello usa `sb.characters.setOption('sorting', 'arrival')`.

## Per chi sviluppa

`getSorting()` restituisce l’interfaccia o `undefined` se manca il modulo.

```ts
import { getSorting } from '@spellbox/sdk';

const sorting = getSorting();
sorting?.mode();                // 'random' | 'quiz' | 'choice' | 'off'
sorting?.when();                // 'creation' | 'arrival'
sorting?.supplies(player);      // [{ item, label, need, have }] | []
sorting?.hasSupplies(player);   // boolean
sorting?.open(player);          // /sort → Result
```

Usa `hasSupplies` in negozio e `open` su uno sgabello tramite [sb-3rdeye](/modules/sb-3rdeye). Nessun evento proprio. Ascolta [player:sorted](/reference/events#school).

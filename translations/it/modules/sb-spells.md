---
source: b723fe07b2
---

# sb-spells

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Tiene traccia di quali incantesimi conosce ogni personaggio. Gli studenti imparano gli incantesimi in [`sb-school`](/modules/sb-school#learning-spells): la teoria in classe, poi la pratica con la lezione di tracciamento della bacchetta del gioco stesso. Supera la pratica e l’incantesimo è tuo. Gli incantesimi ottenuti in qualsiasi altro modo (`/teachspell`, il tuo codice) fanno partire la lezione del gioco quando vengono imparati, per gli incantesimi per cui ArcaneMP ne ha una.

Anche qualsiasi altra cosa può insegnare incantesimi: un libro, una missione, un losco insegnante privato a Hogsmeade.

```ts
import { getSpells } from '@spellbox/sdk';

getSpells()?.grant(player, 'Accio');
```

## Il blocco degli incantesimi

Di default un personaggio può lanciare solo ciò che ha davvero imparato. `sb-spells` usa per questo i blocchi degli incantesimi del gioco stesso, quindi un incantesimo che non conosci semplicemente non c’è, proprio come all’inizio del gioco in singolo.

Un incantesimo revocato si blocca di nuovo e sparisce dai set del personaggio. Appare «Accio è svanito dalla tua memoria.» Cambiando personaggio si bloccano gli incantesimi che conosceva solo il precedente. Se il gioco sta caricando, i blocchi scattano appena è pronto.

Quando impari un incantesimo parte la lezione del gioco. Tre incantesimi di un libro partono in sequenza. Durante una scena o con un menu aperto la lezione aspetta che finiscano.

È questo che rende la scuola *importante*. Uno del primo anno non può davvero lanciare Stupeficium finché qualcuno non glielo insegna.

## I nomi degli incantesimi

Gli incantesimi si chiamano come li chiama il gioco: `Lumos`, `Accio`, `Levioso`, `WingardiumLeviosa`, `Reparo`, `Protego`, `Stupefy`, `Expelliarmus`, `PetrificusTotalus`, `Incendio`, `Evanesco` e così via. Usa gli stessi nomi in `subjects.json`, in `starterSpells` e nel codice.

I comandi dello staff ignorano le maiuscole. `/teachspell 3 accio` insegna lo stesso Accio della lezione di Incantesimi, senza doppioni.

## Config

`config/spells.json`:

| Impostazione | Predefinito | Cosa fa |
| --- | --- | --- |
| `lockSpells` | `true` | Disattivalo per far lanciare tutto a tutti. Gli incantesimi vengono comunque tracciati. |
| `starterSpells` | `[]` | Incantesimi che ogni nuovo personaggio conosce già, tipo `["Lumos"]`. |

## Comandi

| Comando | Chi |
| --- | --- |
| `/spells` | Chiunque: gli incantesimi che conosci. |
| `/teachspell <id> <spell>` | `school.teach` |
| `/forgetspell <id> <spell>` | `school.teach` |

## Per gli sviluppatori

```ts
const spells = getSpells();

spells?.list(player);               // ['Lumos', 'Levioso']
spells?.has(player, 'Accio');       // false
spells?.grant(player, 'Accio');     // true (false if they already knew it)
spells?.grant(player, 'Accio', { lesson: false });  // skip the game's lesson
spells?.revoke(player, 'Accio');
```

Lancia `player:spellLearned` e `player:spellForgotten`:

```ts
sb.on('player:spellLearned', (player, spell) => {
  if (spell === 'Expelliarmus') player.notify('The duelling club would like a word.');
});
```

Altro nella [pagina dell’API degli incantesimi](/api/spells).

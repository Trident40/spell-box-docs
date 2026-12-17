---
source: 230a000723
---

# Events, callbacks & pushes

Code kan in Spell-Box op vier manieren met andere code praten. Elk heeft één taak, dus de juiste kiezen is makkelijk.

| Ik wil... | Gebruik | Richting |
| --- | --- | --- |
| Weten wanneer er iets gebeurde | Een **event** | Server ↔ server, tussen resources |
| De server iets vragen vanaf de client | Een **callback** | Client → server → client |
| De client van één speler iets vertellen | Een **push** | Server → client |
| Spelers of het team iets laten typen | Een **commando** | Chat of console → server |

## Events

Via de gedeelde eventbus horen resources over elkaar zonder van elkaar te weten. De kern vuurt events af als er iets met accounts en personages gebeurt, de modules vuren hun eigen af, en jij kunt allebei.

```ts
sb.on('player:loaded', (player) => {
  player.notify(`Good to see you, ${player.data.charinfo.firstName}.`);
});

sb.on('player:moneyChanged', (player, account, balance, delta, reason) => { /* ... */ });
sb.on('player:graduated', (player) => { /* sb-school */ });
sb.on('school:houseCupWon', (winners, standings) => { /* sb-school */ });
```

`sb.on` geeft je een functie terug waarmee je stopt met luisteren:

```ts
const stop = sb.on('player:loaded', handler);
stop();
```

Een listener die een fout gooit, wordt gelogd en breekt die van anderen niet. Je editor vult de namen voor je aan en kent de types van de argumenten. De volledige lijst staat in het [eventsoverzicht](/reference/events).

### Je eigen events afvuren

Zo kunnen anderen op *jouw* resource bouwen. Vuur events af op dezelfde bus en zet de naam van je resource ervoor:

```ts
sb.emit('honeydukes:sold', player, 'sugar_quill', price);

// ...and in someone else's resource
sb.on('honeydukes:sold', (player, item, price) => { /* a loyalty card, maybe */ });
```

## Callbacks

Als je clientscript of webpagina iets van de server nodig heeft, vraagt hij het met een callback en wacht hij op het antwoord.

Op de server:

```ts
sb.callbacks.register('honeydukes:stock', (player) => {
  return getStock();
});
```

Op de client:

```ts
import { getSpellBoxClient } from '@spellbox/sdk';

const stock = await getSpellBoxClient().callbacks.trigger('honeydukes:stock');
```

### Ze worden voor je bewaakt

Clients kunnen alles sturen wat ze willen, zo snel als ze willen. Daarom is elke callback:

- **Rate-limited** per speler en per callback. Vijf per seconde, tenzij je iets anders zegt.
- **Alleen beantwoord voor een personage in het spel.** Je handler krijgt altijd een echte `player`.
- **Gevalideerd**, als je hem een `validate`-functie geeft. Doe dat. Die draait vóór je handler, en wat hij teruggeeft is wat je handler krijgt.

```ts
sb.callbacks.register('honeydukes:buy', (player, item) => buy(player, item), {
  perSecond: 2,
  validate: (input) => {
    if (typeof input !== 'string' || input.length > 40) throw new Error('bad item');
    return input;
  },
});
```

Gooit een handler een fout, dan krijgt de client een simpel "er ging iets mis" en blijven de details in je serverlog, waar spelers ze niet kunnen lezen.

::: danger Vertrouw nooit wat er binnenkomt
De input van een callback is wat de client maar zin had om te sturen. Stuur *wat hij wil* (`'sugar_quill'`) en reken *wat het kost* uit op de server. Neem nooit een prijs, een bedrag of het id van een andere speler voor waar aan.
:::

### Voordat er een personage gekozen is

Schermen die bestaan voordat er een personage in het spel is (bijvoorbeeld je eigen personagekeuze) gebruiken `registerPreLogin`. De handler krijgt dan de `source` in plaats van een speler:

```ts
sb.callbacks.registerPreLogin('mychars:list', (source) => sb.characters.list(source));
```

## Pushes

De andere kant op. Zo stuur je iets naar de client van één speler:

```ts
// server
player.push('honeydukes:restocked', { item: 'sugar_quill' });

// client
getSpellBoxClient().on('honeydukes:restocked', ({ item }) => { /* ... */ });
```

Voor een speler die nog geen personage gekozen heeft, is er `sb.push(source, event, payload)`.

De opstartvolgorde op de client maakt niet uit: komt een push binnen voordat er iets luistert, dan wordt de laatste voor dat event bewaard en doorgegeven zodra iemand zich aanmeldt.

De data van het personage zelf heeft geen push nodig. Die wordt automatisch gesynchroniseerd:

```ts
const client = getSpellBoxClient();
client.getPlayerData();                    // the latest copy, or undefined before one is picked
client.onPlayerData((data) => redraw(data)); // every time it changes
```

## Commando's

Chatcommando's voor spelers en het team:

```ts
sb.commands.register('owl', { help: '/owl <message>', graduatesOnly: true }, (player, args, source) => {
  player!.notify(`Your owl flies off with: ${args.join(' ')}`);
});
```

| Optie | Doet |
| --- | --- |
| `help` | De regel die in `/help` staat. |
| `permission` | Alleen accounts met dit recht kunnen het gebruiken. |
| `studentsOnly` / `graduatesOnly` | Checkt de fase van het personage voor je. |
| `preLogin` | Werkt al voordat er een personage gekozen is. `player` is dan `undefined`. |

Spell-Box doet de controles en stuurt het bericht "dat mag je niet" voordat je handler draait. `/help` toont elk commando dat een speler mag gebruiken, uit elke resource.

En voor de serverconsole:

```ts
sb.console.register('honeydukes', (args) => {
  if (args[0] === 'restock') restock();
});
```

## De speler iets vragen

Nog eentje, want dit is het leukste deel van de API. Vanaf de server kun je een menu, een tekstvak of een voortgangsbalk op het scherm van een speler openen en gewoon met `await` op het antwoord wachten:

```ts
const choice = await player.ui.menu('The Leaky Cauldron', [
  { label: 'A room for the night', description: '1 Galleon', value: 'room' },
  { label: 'Butterbeer', description: '2 Sickles', value: 'butterbeer' },
]);

const name = await player.ui.input('Name your owl', 'Name');
const finished = await player.ui.progress('Brewing...', 5000);
```

Wat terugkomt, kun je vertrouwen:

- Een menu geeft je alleen een `value` die je zelf aanbood, of `null` als hij het sloot.
- Alleen antwoorden van de speler die je het vroeg tellen.
- Verbreekt hij de verbinding, dan wordt alles `null` of `false`.

[`sb-ui`](/modules/sb-ui) tekent dit allemaal. Op een server zonder die module valt een menu na twee minuten terug op `null`, dus vang altijd "geen antwoord" af.

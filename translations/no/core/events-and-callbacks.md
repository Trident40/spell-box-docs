---
source: 230a000723
---

# Hendelser, callbacks og push

Det finnes fire måter kode kan snakke med annen kode på i Spell-Box. Hver av dem har én jobb, så det er lett å velge riktig.

| Jeg vil... | Bruk | Retning |
| --- | --- | --- |
| Vite når noe har skjedd | En **hendelse** | Server ↔ server, på tvers av ressurser |
| Spørre serveren om noe fra klienten | En **callback** | Klient → server → klient |
| Fortelle klienten til én spiller noe | En **push** | Server → klient |
| La spillere eller staben skrive noe | En **kommando** | Chat eller konsoll → server |

## Hendelser

Den felles hendelsesbussen er måten ressurser hører om hverandre på uten å kjenne til hverandre. Kjernen utløser hendelser når noe skjer med kontoer og karakterer, modulene utløser sine egne, og du kan gjøre begge deler.

```ts
sb.on('player:loaded', (player) => {
  player.notify(`Good to see you, ${player.data.charinfo.firstName}.`);
});

sb.on('player:moneyChanged', (player, account, balance, delta, reason) => { /* ... */ });
sb.on('player:graduated', (player) => { /* sb-school */ });
sb.on('school:houseCupWon', (winners, standings) => { /* sb-school */ });
```

`sb.on` gir tilbake en funksjon som slutter å lytte:

```ts
const stop = sb.on('player:loaded', handler);
stop();
```

En lytter som kaster en feil blir logget og ødelegger ikke for noen andre. Editoren din fullfører navnene og typer argumentene for deg. Hele listen står i [hendelsesoppslaget](/reference/events).

### Utløse dine egne

Det er slik andre kan bygge videre på *din* ressurs. Utløs hendelser på den samme bussen og sett navnet på ressursen din foran:

```ts
sb.emit('honeydukes:sold', player, 'sugar_quill', price);

// ...and in someone else's resource
sb.on('honeydukes:sold', (player, item, price) => { /* a loyalty card, maybe */ });
```

## Callbacks

Når klientskriptet eller nettsiden din trenger noe fra serveren, spør den med en callback og venter på svaret.

På serveren:

```ts
sb.callbacks.register('honeydukes:stock', (player) => {
  return getStock();
});
```

På klienten:

```ts
import { getSpellBoxClient } from '@spellbox/sdk';

const stock = await getSpellBoxClient().callbacks.trigger('honeydukes:stock');
```

### De er beskyttet for deg

Klienter kan sende hva de vil, så fort de vil. Så hver callback er:

- **Rate limited** per spiller og per callback. Fem i sekundet med mindre du sier noe annet.
- **Besvart bare for en karakter i spill.** Handleren din får alltid en ekte `player`.
- **Validert**, hvis du gir den en `validate`-funksjon. Gjør det. Den kjører før handleren din, og det den returnerer er det handleren din får.

```ts
sb.callbacks.register('honeydukes:buy', (player, item) => buy(player, item), {
  perSecond: 2,
  validate: (input) => {
    if (typeof input !== 'string' || input.length > 40) throw new Error('bad item');
    return input;
  },
});
```

Hvis en handler kaster en feil, får klienten et enkelt "noe gikk galt", og detaljene blir værende i serverloggen din, der spillerne ikke kan lese dem.

::: danger Stol aldri på det som kommer inn
Input til en callback er det klienten hadde lyst til å sende. Send *hva de vil ha* (`'sugar_quill'`) og regn ut *hva det koster* på serveren. Godta aldri en pris, et beløp eller ID-en til en annen spiller som et faktum.
:::

### Før en karakter er valgt

Skjermer som finnes før en karakter er i spill (for eksempel ditt eget karaktervalg) bruker `registerPreLogin`. Handleren får `source` i stedet for en spiller:

```ts
sb.callbacks.registerPreLogin('mychars:list', (source) => sb.characters.list(source));
```

## Push

Den andre veien. For å sende noe til klienten til én spiller:

```ts
// server
player.push('honeydukes:restocked', { item: 'sugar_quill' });

// client
getSpellBoxClient().on('honeydukes:restocked', ({ item }) => { /* ... */ });
```

For en spiller som ikke har valgt karakter ennå, finnes `sb.push(source, event, payload)`.

Startrekkefølgen på klienten spiller ingen rolle: kommer en push før noe lytter, blir den siste for den hendelsen tatt vare på og levert så snart noen abonnerer.

Karakterens egne data trenger ingen push. De synkroniseres automatisk:

```ts
const client = getSpellBoxClient();
client.getPlayerData();                    // the latest copy, or undefined before one is picked
client.onPlayerData((data) => redraw(data)); // every time it changes
```

## Kommandoer

Chatkommandoer for spillere og stab:

```ts
sb.commands.register('owl', { help: '/owl <message>', graduatesOnly: true }, (player, args, source) => {
  player!.notify(`Your owl flies off with: ${args.join(' ')}`);
});
```

| Valg | Gjør |
| --- | --- |
| `help` | Linjen som vises i `/help`. |
| `permission` | Bare kontoer med denne tillatelsen kan kjøre den. |
| `studentsOnly` / `graduatesOnly` | Sjekker stadiet til karakteren for deg. |
| `preLogin` | Virker før en karakter er valgt. `player` er da `undefined`. |

Spell-Box gjør sjekkene og sender "det kan du ikke"-meldingen før handleren din kjører. `/help` lister hver kommando en spiller har lov til å bruke, fra alle ressurser.

Og for serverkonsollen:

```ts
sb.console.register('honeydukes', (args) => {
  if (args[0] === 'restock') restock();
});
```

## Spørre spilleren om noe

Én til, fordi det er den fineste delen av API-et. Fra serveren kan du åpne en meny, et tekstfelt eller en fremdriftslinje på skjermen til en spiller og bare `await` svaret:

```ts
const choice = await player.ui.menu('The Leaky Cauldron', [
  { label: 'A room for the night', description: '1 Galleon', value: 'room' },
  { label: 'Butterbeer', description: '2 Sickles', value: 'butterbeer' },
]);

const name = await player.ui.input('Name your owl', 'Name');
const finished = await player.ui.progress('Brewing...', 5000);
```

Det som kommer tilbake kan du stole på:

- En meny gir deg bare en `value` du tilbød, eller `null` hvis de lukket den.
- Svar teller bare fra spilleren du spurte.
- Hvis de kobler fra, blir alt til `null` eller `false`.

[`sb-ui`](/modules/sb-ui) er det som tegner disse. På en server uten den går en meny ut på tid til `null` etter to minutter, så håndter alltid "ikke noe svar".

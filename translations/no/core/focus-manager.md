---
source: 29f588f251
---

# Fokusbehandleren

Dette er delen av kjernen som bestemmer hvilken skjerm som har musen og tastaturet. Lager du aldri din egen web view, kan du hoppe over denne siden. Gjør du det, les den først. Den sparer deg for en grusom ettermiddag.

## Problemet den løser

ArcaneMP lar hvilken som helst ressurs gi fokus til en web view, og det gir den siden musepekeren og tastaturet. Fokus er lett å ta og veldig lett å glemme å gi tilbake. Én glemt "unfocus" i én kodebane, og spilleren står i slottet med en musepeker på skjermen og en karakter som ikke vil flytte seg.

Med femten ressurser som alle åpner skjermer, er "alle må huske å fjerne fokus" ingen plan. Så i Spell-Box gir ingen fokus til noe selv. Hver skjerm spør én behandler, og behandleren tar alltid input tilbake.

## Reglene

**Én view har input om gangen.** Er to skjermer åpne, har den med høyest `zIndex` input. Når den lukkes, får den andre det tilbake.

**Input kommer alltid tilbake til spillet.** Når den siste skjermen lukkes, mister hver Spell-Box-view fokus, og så igjen noen ganger til i løpet av de neste sekundene i tilfelle spillet ikke fikk det med seg.

**En karakter i spill slår en skjerm fra før spillet.** Innlogging og karaktervalg er "porter". I det øyeblikket en karakter lastes, mister hver port input, også en som glemte å lukke seg selv.

**En side som fortsatt får input etter at den er lukket, blir tatt.** Sidene rapporterer tastetrykkene og klikkene de får. Hvis en lukket side fortsatt får dem, mister den fokus igjen. Fortsetter det, kastes viewen og bygges på nytt fra bunnen.

**Ingen kontrollåser.** Spell-Box kaller aldri `Game.lockControls`. En view med fokus har allerede input, og en lås er bare én ting til som kan bli liggende igjen.

## Porter og skjermer

Hvert krav på input er av én av to typer:

| Type | For | Hva som er spesielt |
| --- | --- | --- |
| `'gate'` | Ting som bare finnes før en karakter er i spill: en innlogging, et karaktervalg. | Trekkes tilbake automatisk når en karakter lastes. |
| `'screen'` | Alt en spiller åpner mens de spiller: en meny, vesken, butikken din. | Beholdes til du gir det tilbake. |

## Bruke den: `createManagedView`

Du snakker ikke med behandleren direkte. Du lager viewen din med `createManagedView` fra SDK-en, i stedet for `Web.createView`, og den tar seg av samtalen for deg.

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

Det er hele dansen: `take` når du åpner, `give` når du lukker.

::: danger To ting du ikke skal gjøre
Ikke kall `Web.focusView` selv, og ikke kall `Game.lockControls`. Begge går rundt behandleren, og begge er nøyaktig slik musepekere setter seg fast.
:::

Det finnes en full gjennomgang, også av sidedelen, i [Klientskript og web views](/build/client-and-ui).

## Hva siden din må gjøre

To små ting:

1. Send `ready` når den har lastet. Inntil da blir alt du sender med `emit` satt i kø.
2. Bruk `send` og `on` fra `@spellbox/ui-kit`. Kittet tar seg stille av rapporteringen behandleren er avhengig av: det sier fra når siden får et tastetrykk eller et klikk, og det slipper et tekstfelt med fokus når det får beskjed om at skjermen er lukket.

```ts
import { on, send } from '@spellbox/ui-kit';

on('stock', (stock) => render(stock));
send('ready');
```

## Når en musepeker faktisk setter seg fast: `sbcheck`

Skriv `sbcheck` i serverkonsollen (eller `sbcheck 3` for spilleren med øktnummer 3). Den spør spillet til spilleren og skriver ut det den finner, med vanlige ord:

```
Input: HELD. honeydukes/shop holds the mouse and keyboard (screen: sweet shop).
Movement keys last reached the game: 42s ago | Control lock: no | Chat open: no
  sb-ui/hud (view 1): closed, visible, last key/click never
  honeydukes/shop (view 4): HAS INPUT, visible, last key/click 3s ago
```

Det forteller deg med en gang hvilken ressurs som har input og hvorfor. Spillere kan skrive `/sbcheck` i chatten for den samme rapporten, og det er kjekt til feilrapporter.

Når alt er i orden, sier den det:

```
Input: Spell-Box holds nothing. No screen is open, no page has the keyboard, no control lock.
```

Hvis den rapporterer en kontrollås, tilhører den en ressurs utenfor Spell-Box.

Klientene holder også øye med seg selv. Hvis en karakter lastes og noe fortsatt holder input noen sekunder senere, sier klienten fra til serveren, og en advarsel dukker opp i konsollen din uten at noen har spurt.

## Lavnivå-API-et

Skriver du noe uvanlig og `createManagedView` ikke passer, ligger selve behandleren på `getSpellBoxClient().focus`: `register`, `claim`, `release`, `stray`, `unregister` og `report`. Den er dokumentert på siden [managed views og fokus](/api/views-and-focus#the-focus-manager). Ni av ti ganger vil du ha den styrte viewen.

---
source: 29f588f251
---

# De focusmanager

Dit is het deel van de kern dat beslist welk scherm de muis en het toetsenbord heeft. Bouw je nooit een eigen webview, dan kun je deze pagina overslaan. Doe je dat wel, lees hem dan eerst. Het scheelt je een vreselijke middag.

## Het probleem dat hij oplost

Met ArcaneMP kan elke resource een webview focussen, en dan krijgt die pagina de cursor en het toetsenbord. Focus pak je makkelijk en vergeet je heel makkelijk terug te geven. Eén gemiste "unfocus" in één codepad, en de speler staat in het kasteel met een cursor op zijn scherm en een personage dat niet wil bewegen.

Met vijftien resources die allemaal schermen openen is "denk er allemaal aan om te unfocussen" geen plan. Dus in Spell-Box focust niemand zelf iets. Elk scherm vraagt het aan één manager, en de manager neemt de invoer altijd weer terug.

## De regels

**Eén view heeft tegelijk de invoer.** Staan er twee schermen open, dan heeft het scherm met de hoogste `zIndex` hem. Sluit dat scherm, dan krijgt het andere hem terug.

**De invoer gaat altijd terug naar het spel.** Als het laatste scherm sluit, wordt elke view van Spell-Box ge-unfocust, en daarna nog een paar keer in de seconden erna, voor het geval het spel het miste.

**Een personage in het spel gaat voor een scherm van vóór het spel.** Inloggen en de personagekeuze zijn "poorten". Zodra er een personage laadt, raakt elke poort de invoer kwijt, ook een die vergat zichzelf te sluiten.

**Een pagina die na het sluiten nog invoer krijgt, wordt betrapt.** Pagina's melden welke toetsen en klikken ze binnenkrijgen. Krijgt een gesloten pagina die nog steeds, dan wordt hij opnieuw ge-unfocust. Blijft het gebeuren, dan wordt de view weggegooid en vers opnieuw opgebouwd.

**Geen besturingsvergrendeling.** Spell-Box roept nooit `Game.lockControls` aan. Een gefocuste view heeft de invoer al, en een vergrendeling is nog iets dat kan blijven hangen.

## Poorten en schermen

Elke claim op de invoer is van een van twee soorten:

| Soort | Voor | Wat er speciaal aan is |
| --- | --- | --- |
| `'gate'` | Dingen die alleen bestaan voordat er een personage in het spel is: een login, een personagekeuze. | Wordt automatisch ingetrokken als er een personage laadt. |
| `'screen'` | Alles wat een speler tijdens het spelen opent: een menu, de tas, je winkel. | Blijft staan tot je hem teruggeeft. |

## Zo gebruik je hem: `createManagedView`

Je praat niet rechtstreeks met de manager. Je maakt je view met `createManagedView` uit de SDK, in plaats van `Web.createView`, en die voert het gesprek voor je.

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

Dat is het hele dansje: `take` als je opent, `give` als je sluit.

::: danger Twee dingen die je niet moet doen
Roep `Web.focusView` niet zelf aan, en roep `Game.lockControls` niet aan. Allebei gaan ze om de manager heen, en allebei zijn ze precies de manier waarop cursors blijven hangen.
:::

Er is een volledige uitleg, ook van de kant van de pagina, in [Clientscripts & webviews](/build/client-and-ui).

## Wat je pagina moet doen

Twee kleine dingen:

1. Stuur `ready` zodra hij geladen is. Tot dan komt alles wat je `emit` in een wachtrij.
2. Gebruik `send` en `on` uit `@spellbox/ui-kit`. De kit doet stilletjes de meldingen waar de manager op leunt: hij zegt wanneer de pagina een toets of klik krijgt, en hij laat elk gefocust tekstvak los als hij hoort dat het scherm gesloten is.

```ts
import { on, send } from '@spellbox/ui-kit';

on('stock', (stock) => render(stock));
send('ready');
```

## Als een cursor toch blijft hangen: `sbcheck`

Typ `sbcheck` in de serverconsole (of `sbcheck 3` voor de speler met sessienummer 3). Het vraagt het spel van de speler wat er aan de hand is en print wat het vindt, in gewone woorden:

```
Input: HELD. honeydukes/shop holds the mouse and keyboard (screen: sweet shop).
Movement keys last reached the game: 42s ago | Control lock: no | Chat open: no
  sb-ui/hud (view 1): closed, visible, last key/click never
  honeydukes/shop (view 4): HAS INPUT, visible, last key/click 3s ago
```

Dan weet je meteen welke resource de invoer heeft en waarom. Spelers kunnen `/sbcheck` in de chat typen voor hetzelfde rapport, handig voor bugmeldingen.

Als alles in orde is, zegt het dat ook:

```
Input: Spell-Box holds nothing. No screen is open, no page has the keyboard, no control lock.
```

Meldt het een besturingsvergrendeling, dan hoort die bij een resource buiten Spell-Box.

De clients houden zichzelf ook in de gaten. Laadt er een personage en houdt iets een paar seconden later nog steeds de invoer vast, dan meldt de client dat aan de server en verschijnt er een waarschuwing in je console zonder dat iemand erom vraagt.

## De low-level-API

Schrijf je iets ongewoons en past `createManagedView` niet, dan vind je de manager zelf op `getSpellBoxClient().focus`: `register`, `claim`, `release`, `stray`, `unregister` en `report`. Die staat beschreven op de pagina [Beheerde views & focus](/api/views-and-focus#the-focus-manager). Negen van de tien keer wil je gewoon de beheerde view.

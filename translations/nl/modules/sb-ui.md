---
source: 0003582e1d
---

# sb-ui

<div class="api-meta"><span class="tag client">Client</span><span class="tag">Server</span></div>

Alles wat je ziet terwijl je speelt: de HUD, de meldingen, het zijmenu, de tekstinvoer en de voortgangsbalk. Eén webview in de middernacht-en-goud-stijl van Spell-Box. `sb-core` vertelt hem wat hij moet laten zien en hij stuurt de antwoorden terug. De serverkant leest alleen `config/hud.json` en geeft dat door aan de HUD van elke speler.

<figure>
  <img src="/img/hud.jpg" alt="De Spell-Box-HUD bij een leerling: locatie, klok, naamkaart, beurs, de les die bezig is, gezondheid en adem" loading="lazy">
  <figcaption>Een derdejaars op weg naar Bezweringen.</figcaption>
</figure>

## De HUD

**Rechtsboven**

- **Waar en wanneer.** Kasteel Zweinstein (en welke verdieping), Zweinsveld of de Hooglanden, afgelezen van de minimap van het spel. Ernaast de kasteelklok, als [`sb-school`](/modules/sb-school#the-school-day) de tijd in het spel regelt, met een zon overdag en een maan 's nachts.
- **De naamkaart.** Het afdelingswapen (de eigen wapens van Spell-Box, te vervangen met [`crests`](#config)), de naam, het sessienummer (het nummer dat mensen in commando's typen), en dan afdeling en jaar, of voor volwassenen hun baan en een label **In dienst**.
- **De beurs.** Galjoenen, Sikkels en Knoeten. Geld dat binnenkomt glinstert en zweeft weg als "+ 3S"; geld dat eruit gaat doet hetzelfde in rood. Volwassenen zien hun kluis bij Goudgrijp eronder.
- **De tracker.** Regels die andere resources met een aftelling op het scherm houden. `sb-school` zet daar de les die bezig is, daarna lunch, vrije tijd en avondklok. Jouw resource kan dat ook, zie [hieronder](#putting-things-on-the-tracker).

**Midden onder**, uit de buurt van de minimap van het spel

- **Gezondheid**, rechtstreeks uit het spel. Een klap laat een bleek spoor achter dat na een tel wegzakt, genezen gloeit op, en op een kwart of minder klopt het hart en pulseren de randen van het scherm rood.
- **Adem** (uithoudingsvermogen). Van Spell-Box zelf: sprinten, springen en ontwijken kosten adem, en die komt terug zodra je stopt. Raakt hij op, dan ben je **buiten adem** en kun je niet sprinten tot er ongeveer een derde terug is. Hij verdwijnt vanzelf als hij vol is.
- **Bezem en rijdier.** De boostmeter van de bezem terwijl je vliegt, en de gezondheid van je Hippogrief of Terzieler terwijl je rijdt.
- Een klein Spell-Box-teken onder de meters, of de naam van je server.

<figure>
  <img src="/img/hud-adult.jpg" alt="De HUD bij een Schouwer in dienst, op een bezem" loading="lazy">
  <figcaption>Een Schouwer op patrouille, op een bezem.</figcaption>
</figure>

Ga je neer, dan wordt het scherm donker en staat er **Zwaargewond** tot je weer overeind bent. De hele HUD vervaagt zolang het pauzemenu van het spel open is, zolang het personagescherm te zien is, en zolang het scherm van een andere resource open staat (de tas, een winkel: alles wat het scherm claimt met `createManagedView`). Hij schaalt mee met de hoogte van het scherm.

<figure>
  <img src="/img/hud-low.jpg" alt="Weinig gezondheid, buiten adem, op een Terzieler" loading="lazy">
  <figcaption>Bijna geen gezondheid meer en buiten adem, op een Terzieler.</figcaption>
</figure>

## Config

`config/hud.json`, bij de eerste start geschreven met de standaardwaarden. Elke instelling staat in de [config-naslag](/reference/config#hud-json).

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

Een paar die handig zijn om te weten:

- In `brand.text` zet je de naam van je server.
- `stamina.enabled: false` haalt de ademmeter weg en geeft het sprinten terug aan het spel.
- `vitals: "bottom-left"` zet de meters in de hoek, voor als je spelers de minimap uitzetten.
- `crests` is waar de afdelingswapens vandaan komen, met `{house}` erin. Standaard zijn dat de vier wapens die in `dist/ui/crests/` van sb-ui zitten (personagekeuze en de editor gebruiken dezelfde afbeeldingen). Zet je eigen bestanden eroverheen, of laat het naar een webadres wijzen. Laadt een afbeelding niet, dan verschijnt er een getekend schild.
- `hideGameHud` verbergt onderdelen van de eigen HUD van het spel tijdens het spelen. Als een personage laadt, somt de clientconsole de namen op die het spel kent.

## Hoe je het gebruikt

Meestal roep je `sb-ui` helemaal niet aan. Je roept de speler aan vanaf de server, en `sb-ui` is wat het tekent:

```ts
player.notify('The owl post has arrived.', 'info');

const pick = await player.ui.menu('Honeydukes', [
  { label: 'Sugar Quill', description: '3 Sickles', value: 'sugar_quill' },
  { label: 'Chocolate Frog', description: '5 Sickles', value: 'chocolate_frog' },
], 'Sweets for every occasion');

const name = await player.ui.input('Name your owl', 'Name', 'Hedwig');
const done = await player.ui.progress('Wrapping it up...', 3000);
```

Vanuit clientcode gebruik je de export direct:

```ts
import { getSpellBoxUi } from '@spellbox/sdk';

getSpellBoxUi()?.notify('Sweets!', 'success');
```

Alles wat op de export zit, staat op de [UI-API-pagina](/api/ui).

### Dingen op de tracker zetten

```ts
player.ui.track('honeydukes:shift', {
  title: 'Shift at Honeydukes',
  detail: 'Restock the shelves',
  icon: 'briefcase',
  endsInMs: 20 * 60_000,
});

player.ui.track('honeydukes:shift', null); // take it off
```

Zelfde sleutel, zelfde regel: stuur je hem nog een keer, dan vervangt hij de oude. Met `startsInMs` telt hij af naar het begin en daarna naar het einde, en kort nadat hij afloopt verdwijnt hij. Het icoon kan elk van de [glyphs](/build/glyphs) van Spell-Box zijn, op naam (`bell`, `book`, `goblet`, `hourglass`, `case`, `potion`...); een naam die hij niet kent toont de ster. Er staan maximaal vier regels tegelijk.

## De onderdelen

| Onderdeel | Waar het voor is |
| --- | --- |
| HUD | Wie je bent, je beurs, gezondheid, adem, waar je bent, de tijd en wat er bezig is. Werkt zichzelf bij. |
| Meldingen | Pop-ups in drie smaken: `info`, `success` en `error`. |
| Menu | Een lijst met een titel. De speler kiest er één of sluit hem. |
| Invoer | Eén regel tekst met een label. |
| Voortgangsbalk | Een balk met een timer die de speler kan annuleren. |

## Maak het je eigen

Je kunt hem een andere stijl geven, of hem weggooien en je eigen schrijven. Vervang je hem, houd dan de `ui`-export (`notify`, `menu`, `input`, `progress`, `cancelProgress`, `track`) zodat al het andere blijft werken, en luister naar deze pushes van de client van `sb-core`:

| Push | Wat je doet |
| --- | --- |
| `notify` | Toon een pop-up: `{ message, kind }`. |
| `ui` | De server wacht op een menu, invoer of voortgangsbalk. Antwoord met `getSpellBoxClient().respond(id, value)`. |
| `characters` | De personagekeuze is open, dus verberg je HUD. |
| `hud:track` | Een trackerregel: `{ key, title, detail?, icon?, startsInMs?, endsInMs? }`, of `{ key, off: true }`. |
| `hud:clock` | De tijd in het spel: `{ minute, perSecond }`, minuten na middernacht en spelminuten per echte seconde. |
| `sb-ui:hud` | De eigen config van sb-ui en het sessienummer van de speler. |

De data van de speler komt binnen via `getSpellBoxClient().onPlayerData(...)`.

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

Maak je view met [`createManagedView`](/build/client-and-ui) zodat de invoer goed wordt afgehandeld.

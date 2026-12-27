---
source: 124a6b6adf
---

# sb-ui

<div class="api-meta"><span class="tag client">Client</span><span class="tag">Server</span></div>

Alles wat je ziet terwijl je speelt: de HUD, de meldingen, het zijmenu, de tekstinvoer en de voortgangsbalk. Eén webview in de middernacht-en-goud-stijl van Spell-Box. `sb-core` vertelt hem wat hij moet laten zien en hij stuurt de antwoorden terug. De server stuurt elke speler de eigen HUD-instellingen en filtert de lijst met sprekers in de buurt.

<figure>
  <img src="/img/hud.jpg" alt="De Spell-Box-HUD bij een leerling: locatie, klok, naamkaart, beurs, de les die bezig is, gezondheid en adem" loading="lazy">
  <figcaption>Een derdejaars op weg naar Bezweringen.</figcaption>
</figure>

## De HUD

**Rechtsboven**

- **Plaats en tijd.** De minikaart toont kasteel Zweinstein met verdieping, Zweinsveld of de Hooglanden. Als [`sb-school`](/modules/sb-school#the-school-day) de speltijd regelt, zie je daarnaast de kasteelklok met zon of maan. Ze wisselen bij zonsopgang en zonsondergang.
- **De naamkaart.** Onder de naam en het sessienummer (dat je in commando’s typt) staat één subtiele regel. Bij leerlingen zie je de afdeling en het jaar (‘Ravenklauw · Jaar 3’), bij volwassenen hun beroep en het label **In dienst**. Wil je het wapen terug? Met [`house.style`](#the-house-line) verschijnt er een klein wapen naast de regel.
- **De beurs.** Galjoenen, Sikkels en Knoeten. Bij inkomsten loopt de teller op en zweeft het verschil weg als ‘+ 3S’. Bij uitgaven telt hij af in rood. Volwassenen zien daaronder hun kluis bij Goudgrijp.
- **De tracker.** Andere modules tonen regels met een afteller. `sb-school` toont de les, lunch, vrije tijd en avondklok. Regels schuiven in en uit. [Hieronder](#putting-things-on-the-tracker) lees je hoe je eigen regels toevoegt.

**Midden onder**, uit de buurt van de minimap van het spel

- **Je spreuken.** De vier geselecteerde spreuken staan in een klein rijtje boven de gezondheidsbalk, met de spreukenset (I tot IV) ernaast. Terwijl een spreuk afkoelt, wordt die donkerder en loopt er een dun balkje onder vol. Dit rijtje vervangt de spreukenruit van het spel, die [standaard verborgen is](#the-game-s-own-hud).
- **Gezondheid**, rechtstreeks uit het spel. Een klap laat een bleek spoor achter dat na een tel wegzakt, genezen gloeit op, en op een kwart of minder klopt het hart en pulseren de randen van het scherm rood.
- **Adem** (uithoudingsvermogen). Van Spell-Box zelf: sprinten, springen en ontwijken kosten adem, en die komt terug zodra je stopt. Raakt hij op, dan ben je **buiten adem** en kun je niet sprinten tot er ongeveer een derde terug is. Hij verdwijnt vanzelf als hij vol is.
- **Bezem en rijdier.** De boostmeter van de bezem terwijl je vliegt, en de gezondheid van je Hippogrief of Terzieler terwijl je rijdt.
- Een klein Spell-Box-teken onder de meters, of de naam van je server.

<figure>
  <img src="/img/hud-adult.jpg" alt="De HUD bij een Schouwer in dienst, op een bezem" loading="lazy">
  <figcaption>Een Schouwer op patrouille, op een bezem.</figcaption>
</figure>

Als je neervalt wordt het scherm donker en zie je **Zwaargewond** tot je opstaat. Het kaartje vervaagt en alleen je gezondheid blijft zichtbaar. Adem, bezem en rijdier verdwijnen tijdelijk. Het HUD verdwijnt bij pauze, personagekeuze en schermen zoals tas en winkel die `createManagedView` gebruiken. Een zijmenu schuift de naamkaart weg en een tekstveld dimt het HUD. De grootte volgt de schermhoogte en op smalle schermen ook de breedte.

Bij volle gezondheid en adem, zonder rijdier of vlucht en zonder nieuws in beurs of tracker vervagen de meters en naamkaart na `fadeWhenIdle` seconden. Zodra iets verandert komen ze terug.

De voortgangsbalk staat boven de meters en schuift mee omhoog tijdens het rijden. Identieke meldingen krijgen een teller (×3) zolang de eerste zichtbaar is.

<figure>
  <img src="/img/hud-low.jpg" alt="Weinig gezondheid, buiten adem, op een Terzieler" loading="lazy">
  <figcaption>Bijna geen gezondheid meer en buiten adem, op een Terzieler.</figcaption>
</figure>

## Spraakchat

Als je praat, verschijnt er een gouden geluidsgolf onder je naamkaart. Als het spel doorgeeft hoe ver je stem reikt, zie je ook ‘Fluisteren’, ‘Gewone stem’ of ‘Roepen’. In de lijst eronder zie je maximaal vier sprekers in de buurt. Wie het dichtst bij je staat, staat bovenaan. Je ziet alleen personages in jouw gebied en virtuele wereld die binnen bereik zijn en die je kunt horen. Sprekers die je hebt gedempt, verschijnen niet in de lijst.

Beide instellingen staan standaard aan, ook met een oudere versie van `config/hud.json`. Zet `voice.nearby` op `false` om de namen te verbergen of `voice.show` op `false` om de hele indicator te verbergen. Deze instellingen hebben alleen invloed op de HUD.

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
  "house": { "style": "text" },
  "spells": "auto",
  "voice": { "show": true, "nearby": true },
  "hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false },
  "fadeWhenIdle": 12
}
```

Een paar die handig zijn om te weten:

- In `brand.text` zet je de naam van je server.
- `stamina.enabled: false` haalt de ademmeter weg en geeft het sprinten terug aan het spel.
- `vitals: "bottom-left"` zet de meters in de hoek, voor als je spelers de minimap uitzetten.
- `house.style` bepaalt hoe de afdeling van een leerling wordt weergegeven. Kies uit `"text"`, `"crest"` of `"off"`. Zie [de afdelingsregel](#the-house-line).
- `crests` geeft het pad naar de afdelingswapens aan voor `house.style: "crest"`. In dat pad staat `{house}`. Standaard gebruikt sb-ui de vier wapens uit `dist/ui/crests/`. Bij het kiezen en maken van je personage zie je dezelfde afbeeldingen. Vervang de bestanden door je eigen afbeeldingen of geef een webadres op. Als een afbeelding niet laadt, verschijnt er een getekend schild.
- `hideGameHud` verbergt de gezondheidsbalk en de spreukenruit van het spel omdat onze eigen meters en spreuken die vervangen. Zie [de eigen HUD van het spel](#the-game-s-own-hud).
- `spells` regelt ons rijtje geselecteerde spreuken. Met `"auto"` verschijnt het zodra de spreuken van het spel verborgen zijn. Met `true` zie je het altijd en met `false` nooit.
- `fadeWhenIdle` bepaalt na hoeveel rustige seconden de meters en kaart vervagen (0 tot 600). Met `0` blijven ze volledig zichtbaar.

### De afdelingsregel

Testers vonden het grote wapen op de naamkaart wat te opvallend. Daarom staat de afdeling nu op één regel onder de naam.

| `house.style` | Wat een leerling ziet |
| --- | --- |
| `"text"` (standaard) | `Ravenclaw · Year 3` en een dunne strook in de afdelingskleur langs de rand van de kaart. |
| `"crest"` | Dezelfde regel met een klein wapen ernaast. |
| `"off"` | Alleen `Year 3`, zonder de afdeling. |

Voor de Sorteerceremonie staat er `Year 1 · awaiting the Sorting`. Volwassenen zijn van school af. Welke stijl je ook kiest, op hun kaart staat hun beroep (of ‘Tussen twee banen’) en nooit hun afdeling.

<figure>
  <img src="/img/hud-house.png" alt="De naamkaart met de afdeling als tekstregel en met een klein wapen ernaast" loading="lazy">
  <figcaption>Links ‘text’, rechts ‘crest’.</figcaption>
</figure>

### De eigen HUD van het spel

Onze meters en het rijtje spreuken vervangen de gezondheidsbalk en de spreukenruit van het spel. Daarom zijn die standaard verborgen.

```json
"hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false }
```

- Je kunt `health` en `spells` afzonderlijk instellen. Zet je `spells` uit, dan komt de spreukenruit van het spel terug. Met `"spells": "auto"` verdwijnt ons rijtje dan vanzelf, zodat je de spreuken maar één keer ziet.
- Met `groups` verberg je andere onderdelen. Gebruik de exacte groepsnamen uit het spel.
- `useGameSettings` is een alternatief dat standaard uitstaat. Hieronder lees je er meer over.

Het spel tekent de HUD in groepen met een naam en bepaalt zelf welke groepen er zijn. sb-ui vraagt de lijst op en verbergt groepen waarvan de naam naar de gezondheidsbalk of de spreukenruit verwijst. Groepen waarvan de naam duidt op een gezondheidsbalk van een vijand, een spreukenles, het gereedschapswiel of de minikaart blijven ongemoeid. sb-ui verbergt de groepen tijdelijk zonder de HUD-instellingen van de speler te wijzigen. Het spel heft dit op zodra de verbinding wordt verbroken.

Bij het laden van een personage laat de clientconsole zien welke groepen sb-ui heeft gevonden en verborgen.

```
[sb-ui] the game's HUD groups: Minimap, PlayerHealth, SpellLoadout, ... Hidden: PlayerHealth, SpellLoadout.
```

Als geen enkele naam in de lijst op de gezondheidsbalk of de spreuken wijst, staat dat op dezelfde regel. Kies de juiste namen uit de lijst en zet ze in `groups`. Heeft het spel er echt geen groep voor, dan schakelt `"useGameSettings": true` de onderdelen uit via de HUD-instellingen van de speler. Zodra het personage vertrekt, worden de instellingen hersteld. Deze optie staat standaard uit omdat het spel de tijdelijk gewijzigde instellingen kan opslaan.

::: tip Updaten vanaf 0.2.36 of eerder
In je `hud.json` staat `"hideGameHud": []`. Die lege lijst was de oude standaard en volgt nu de nieuwe standaard. De gezondheidsbalk en de spreuken van het spel zijn dus verborgen. Had je zelf groepsnamen ingevuld, dan blijven alleen die groepen verborgen. Wil je de HUD van het spel precies zo laten als hij is? Gebruik dan `"hideGameHud": { "health": false, "spells": false }`.
:::

### Licht en snel

Het HUD leest het spel tien keer per seconde tijdens sprinten, op adem komen, rijden of vlak na een treffer. Anders vijf keer en tijdens pauze nog minder. Adem volgt de verstreken tijd tussen metingen en blijft onafhankelijk van de beeldsnelheid.

De pagina ontvangt alleen wijzigingen en werkt bestaande onderdelen bij. Animaties verschuiven of vervagen ze zonder achtergrondvervaging achter de kaart. Bij herbouw ontvangt de pagina meteen de meters, instellingen en tracker.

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
| Meldingen | Vier soorten berichten, `info`, `success`, `warning` (of `warn`) en `error`. Herhalingen tijdens de weergave krijgen ×2, ×3 enzovoort. |
| Menu | Een lijst met titel. Kies met muis, pijlen, Home/End en Enter of sluit het menu. |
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

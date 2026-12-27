---
source: 8c5af1fc6c
---

# sb-3rdeye

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Hou **linker-Alt** ingedrukt en er gaat een klein oog open in het midden van je scherm. Kijk naar iets en, als je er iets mee kunt doen, wordt het oog wakker (gouden iris, een langzame ring van runen) en schuiven de opties ernaast tevoorschijn. **Klik** om het menu te openen, klik dan op een optie of druk op het nummer ervan.

Het werkt op andere spelers, NPC's, beesten, props, de objecten die de map zelf heeft geplaatst (bankjes, kisten, deuren) en gewone plekken in de wereld. Andere resources voegen de opties toe. sb-3rdeye regelt het oog, de straal, het menu, de afstandscontroles en de beveiliging.

<figure>
  <img src="/img/eye-on-player.jpg" alt="Het derde oog op een andere speler, met de opties ernaast" loading="lazy">
  <figcaption>Alt ingedrukt bij een andere leerling. Het oog wordt goud als er iets te doen is.</figcaption>
</figure>

## Wat je met andere spelers kunt doen

Standaard kan het al een flink aantal dingen, zodat een server vanaf dag één iets heeft. Kijk naar iemand binnen een paar meter:

| Optie | Wie ziet hem | Wat er gebeurt |
| --- | --- | --- |
| **Stel jezelf voor** | Iedereen | De ander hoort je naam. Goede manieren, en zo gaan namen rond in RP. |
| **Laat je papieren zien** | Iedereen | Er verschijnt een kaart op zijn scherm: je naam, waar je vandaan komt, je afdeling en jaar (leerlingen) of je baan (afgestudeerden), en je level als sb-leveling draait. |
| **Geld geven** | Iedereen met geld in zijn beurs | Typ een bedrag (`2g 5s`) en het gaat van beurs naar beurs. Standaard hooguit 100 Galjoenen per keer, en loopt de ander weg terwijl je het uittelt, dan blijft het bij jou. |
| **Iets overhandigen** | Iedereen met iets in zijn tas | Kies een voorwerp en zeg hoeveel. Het gaat via de eigen geeffunctie van de tas, dus draaggewicht telt mee en niets kan gedupliceerd worden. Heeft sb-inventory nodig. |
| **Bied een baan aan** | Bazen | De ander krijgt het baanaanbod en kan ja of nee zeggen. Heeft sb-jobs nodig. |
| **Medewerker beheren** | Bazen die naar hun eigen personeel kijken | Promoveren, degraderen of ontslaan. Heeft sb-jobs nodig. |
| **Afdelingspunten geven / aftrekken** | Klassenoudsten (tot 5) en teamleden met `school.points` (tot 50) | Kies hoeveel, zeg waarom, klaar. Komt in het register van de Afdelingsbeker. Heeft sb-school nodig. |
| **Wie is dit? (staf)** | Teamleden met `admin.lookup` | Sessienummer, Spell-Box-id, citizen-id, jaar of baan, beurs. Werkt ook van verder weg. |

Voor voorstellen en papieren tonen geldt per duo een korte wachttijd, zodat niemand andermans scherm kan volspammen. De optie blijft grijs in de lijst met ‘Wacht even’ eronder. Je kunt in de configuratie elke optie apart uitschakelen of allemaal tegelijk als je eigen opties wilt gebruiken.

<figure>
  <img src="/img/eye-menu.jpg" alt="Het menu van het derde oog open, met genummerde opties" loading="lazy">
  <figcaption>Klik en het menu gaat open. Kies met de muis of met 1 tot 9.</figcaption>
</figure>

## Besturing

| Actie | Standaard |
| --- | --- |
| Het oog openen | Hou **linker-Alt** ingedrukt. Spelers kunnen de toets verzetten bij Besturing in het spel, onder de naam van je server. |
| Het menu openen | **Linkermuisklik** |
| Kiezen | Klik, druk op **1 t/m 9** of gebruik **↑/↓** (ook W/S, Tab en Shift+Tab) en dan **Enter**. Met **Home** en **End** ga je naar de eerste en laatste optie. De pijlen gaan rond en slaan grijze opties over. |
| Sluiten | Laat Alt los, **Esc**, **rechtermuisklik**, of klik ergens anders |

Kijk je naar iets met opties dat te ver weg is, dan gaat het oog half open met **Kom dichterbij** en een schatting in meters. Eronder staat waar je naar kijkt. Loop je met het menu open bij iemand weg, dan worden opties buiten bereik grijs tot je terugkomt.

Sommige opties blijven grijs in het menu met een reden eronder (‘Wacht even’, ‘Niet genoeg geld’). Je kunt ze pas kiezen als die reden vervalt.

Zolang het oog open is, wordt alleen het uitspreken van spreuken tegengehouden, zodat je klik niet ook een spreuk afvuurt. Je kunt nog steeds lopen en rondkijken. Het oog blijft dicht zolang de tas, een menu of de chat het toetsenbord heeft, en voordat er een personage in het spel is.

## Config

`config/3rdeye.json`. Elk veld staat in het [configoverzicht](/reference/config#_3rdeye-json).

| Instelling | Standaard | Wat het doet |
| --- | --- | --- |
| `key` | `"lalt"` | De standaardtoets voor het oog. |
| `mode` | `"hold"` | `"hold"` of `"toggle"`. |
| `selectKey` | `"mouse1"` | Opent het menu. |
| `rayLength` | `1500` | Hoe ver het oog kijkt, in cm. |
| `defaultDistance` | `300` | Hoe dichtbij je moet zijn voor een optie die zelf niets opgeeft, in cm. |
| `traceIntervalMs` | `50` | Tijd tussen controles van het oog bij een bewegende camera, in ms. |
| `idleTraceMs` | `250` | Tijd tussen controles bij stilstaande camera, in ms. |
| `freezeMovement` | `false` | Laat de speler niet lopen zolang het oog open is. |
| `interactions` | | De ingebouwde spelersopties: elk aan of uit, bereik, geldlimiet, puntenlimieten, cooldown. |

## Commando's

| Commando | Wie | Doet |
| --- | --- | --- |
| `/3rdeye list` | `admin.3rdeye` | Alles wat geregistreerd is: id, soort, resource, opties. |
| `/3rdeye debug` | `admin.3rdeye` | Logt in de serverconsole waar mensen naar kijken en wat ze kiezen. Toont ook de sleutels van de eigen objecten van de map. |

Dezelfde twee werken in de serverconsole als `3rdeye list` en `3rdeye debug`.

## Als het oog niet verschijnt

- De serverconsole hoort `[sb-3rdeye] ready` te melden.
- Check of niets anders op de pc van de speler linker-Alt gebruikt. Of zet `key` op iets anders (`"g"`, `"mouse4"`), of `mode` op `"toggle"`.
- Het oog blijft dicht zolang de chat, de tas of een menu van Spell-Box het toetsenbord heeft.
- Het oog vraagt de server alleen naar soorten doelen met geregistreerde opties (spelers, NPC's, levelobjecten, zones enz.). Over een kale vloer zonder opties stuurt het zoals verwacht niets.
- Niets bij iemand? Zet `/3rdeye debug` aan, kijk naar hem en hou de console in de gaten. `0 option(s)` betekent dat er niets paste: te ver weg, of elke `canInteract` zei nee.

## Voor ontwikkelaars

Met de [API voor het derde oog](/api/thirdeye) geef je spelers, NPC's, fabeldieren, rekwisieten, kaartobjecten en zones eigen opties. Elke optie kan op de server draaien, een gebeurtenis starten of de client je eigen scherm laten openen. Geef `{ resource: 'your-resource' }` mee om de opties automatisch te verwijderen zodra je resource stopt. Je kunt ook [een grijze optie met uitleg](/api/thirdeye#greyed-out-options) tonen in plaats van die te verbergen.

Event: `3rdeye:selected`.

---
source: fd9f9c5a67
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

Voorstellen en papieren hebben een korte cooldown per tweetal, zodat niemand andermans scherm kan volspammen. Elke optie kan in de config uit, of allemaal tegelijk als je liever je eigen meebrengt.

<figure>
  <img src="/img/eye-menu.jpg" alt="Het menu van het derde oog open, met genummerde opties" loading="lazy">
  <figcaption>Klik en het menu gaat open. Kies met de muis of met 1 tot 9.</figcaption>
</figure>

## Besturing

| Actie | Standaard |
| --- | --- |
| Het oog openen | Hou **linker-Alt** ingedrukt. Spelers kunnen de toets verzetten bij Besturing in het spel, onder de naam van je server. |
| Het menu openen | **Linkermuisklik** |
| Kiezen | Klik erop, of **1 tot 9**, of **↑/↓** (of W/S) en dan **Enter** |
| Sluiten | Laat Alt los, **Esc**, **rechtermuisklik**, of klik ergens anders |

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
- Niets bij iemand? Zet `/3rdeye debug` aan, kijk naar hem en hou de console in de gaten. `0 option(s)` betekent dat er niets paste: te ver weg, of elke `canInteract` zei nee.

## Voor ontwikkelaars

Met de [API van het derde oog](/api/thirdeye) zet je je eigen opties op spelers, NPC's, beesten, props, de objecten van de map en zones. Elke optie kan op de server draaien, een event afvuren of de client van de speler vertellen dat hij je eigen scherm moet openen. Geef `{ resource: 'your-resource' }` mee en je opties ruimen zichzelf op als je resource stopt.

Event: `3rdeye:selected`.

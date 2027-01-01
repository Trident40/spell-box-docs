---
source: 4abad7a456
---

# De modules

Spell-Box bestaat uit zestien resources. Eén is de kern, en de andere vijftien zitten daarbovenop. Draai ze allemaal voor de volledige ervaring, of kies zelf wat je wilt.

<div class="cards">
  <a class="card" href="./sb-core"><b>sb-core</b><span>Het hart ervan. Accounts, personages, geld, de database en de API. Verplicht.</span></a>
  <a class="card" href="./sb-ui"><b>sb-ui</b><span>De HUD (gezondheid, adem, beurs, klok, de les die bezig is), meldingen, menu's, tekstinvoer en een voortgangsbalk.</span></a>
  <a class="card" href="./sb-login"><b>sb-login</b><span>De kasteelpoort: inloggen, registreren en het pincodepaneel.</span></a>
  <a class="card" href="./sb-characters"><b>sb-characters</b><span>De personagekeuze en de personage-editor in de spiegel.</span></a>
  <a class="card" href="./sb-school"><b>sb-school</b><span>De Indeling, lessen, afdelingspunten, examens en afstuderen.</span></a>
  <a class="card" href="./sb-sorting"><b>sb-sorting</b><span>De Sorteerhoed kiest een afdeling door loting, met vragen of op verzoek. Je kunt schoolspullen verplicht stellen.</span></a>
  <a class="card" href="./sb-spells"><b>sb-spells</b><span>Welke spreuken elk personage kent, en de rest op slot.</span></a>
  <a class="card" href="./sb-jobs"><b>sb-jobs</b><span>Dienst, loon, het vacaturebord van het Ministerie en bazen.</span></a>
  <a class="card" href="./sb-gringotts"><b>sb-gringotts</b><span>De bank: storten, opnemen, overboeken, afschriften.</span></a>
  <a class="card" href="./sb-inventory"><b>sb-inventory</b><span>De tas: voorwerpen, kleding, een snelbalk, hutkoffers en kisten.</span></a>
  <a class="card" href="./sb-leveling"><b>sb-leveling</b><span>Levels 1 tot 100 door tijd die je echt speelt, met een fatsoenlijk level-up-moment.</span></a>
  <a class="card" href="./sb-billboards"><b>sb-billboards</b><span>Borden, posters en live borden overal in de wereld, door het team geplaatst met een spookcontour.</span></a>
  <a class="card" href="./sb-owlpost"><b>sb-owlpost</b><span>Schrijf overal brieven en verstuur pakjes vanuit een uilenpostkantoor.</span></a>
  <a class="card" href="./sb-mirrors"><b>sb-mirrors</b><span>Wissel namen uit, laat berichten achter en antwoord schriftelijk.</span></a>
  <a class="card" href="./sb-ministry"><b>sb-ministry</b><span>Geef vergunningen voor Verschijnselen, bezems en handel uit en controleer ze.</span></a>
  <a class="card" href="./sb-shops"><b>sb-shops</b><span>Toonbanken om aan te kopen en verkopen: winkels van het Ministerie, winkels van een baan, en panden die spelers kopen met een akte.</span></a>
  <a class="card" href="./sb-3rdeye"><b>sb-3rdeye</b><span>Hou linker-Alt ingedrukt, kijk naar iemand of iets, kies wat je wilt doen. Inclusief interacties tussen spelers.</span></a>
  <a class="card" href="./sb-auror"><b>sb-auror</b><span>Schouwers en de Patrouille: Incarcerous, fouilleren, cellen, Azkaban, boetes, arrestatiebevelen en strafbladen.</span></a>
  <a class="card" href="./sb-admin"><b>sb-admin</b><span>Het teammenu (F7) en een webpaneel: bans, waarschuwingen, meldingen, meekijken, noclip, een live console en teamrollen.</span></a>
</div>

## Wat gebeurt er als ik er een weglaat?

Alles behalve `sb-core` is optioneel, en de andere modules zijn zo geschreven dat ze zich redden als een buurman er niet is.

| Zonder | Je verliest | Goed om te weten |
| --- | --- | --- |
| `sb-ui` | De HUD (gezondheid, adem, geldbuidel, klok, tracker), meldingen, menu's, invoer en voortgangsbalken. | Wie een menu opent, krijgt na twee minuten `null` terug. `sb-jobs`, `sb-gringotts` en `sb-shops` starten niet zonder een resource met de naam `sb-ui`. Houd bij je eigen interface dezelfde naam en export aan. |
| `sb-login` | De inlogpagina. | Zet dan ook `accounts.login` op `false` in `core.json`, anders hebben spelers niets om mee in te loggen. |
| `sb-characters` | De personagekeuze en de editor. | Je hebt *iets* nodig om een personage te kiezen. Schrijf je eigen versie tegen `sb.characters`. |
| `sb-school` | Alles van Zweinstein. | Zet `characters.startingStage` op `"graduate"` voor een server met alleen volwassenen. |
| `sb-sorting` | De Sorteerhoed, `/sort`, `/supplies` | Leerlingen hebben nog geen afdeling. Gebruik `/sortplayer` of een eigen ceremonie. |
| `sb-spells` | Het bijhouden en vergrendelen van spreuken. | Iedereen kan alles uitspreken, en lessen leren geen spreuken meer. |
| `sb-jobs` | Dienst, loon, het vacaturebord, de tools voor bazen. | Banen bestaan nog steeds als data in de kern, dus `player.setJob` werkt gewoon. |
| `sb-gringotts` | De bankopdrachten en de loketpagina. | De kluissaldi blijven bestaan, alleen het loket ontbreekt. |
| `sb-inventory` | Het tasscherm, kleding, opslag en `/give`. | Voorwerpen bestaan nog steeds en kunnen via de API gebruikt worden. |
| `sb-leveling` | Levels, de XP-balk, `/level` en het level-up-moment. | Iedereen telt als level 1, dus banen die een hogere `requires.level` vragen, zijn onbereikbaar. |
| `sb-billboards` | Borden in de wereld en `/billboard`. | Niets anders gebruikt het. Borden die al hangen, blijven bewaard voor als het terug is. |
| `sb-owlpost` | Brieven en pakjes ophalen. | Bewaarde brieven en pakjes wachten tot de module weer draait. |
| `sb-mirrors` | Wissel namen uit, laat berichten achter en antwoord schriftelijk. | Oproepen stoppen. Contacten en berichten blijven bewaard. |
| `sb-ministry` | Geef vergunningen voor Verschijnselen, bezems en handel uit en controleer ze. | De gegevens blijven bewaard. Het register is niet beschikbaar. |
| `sb-shops` | Toonbanken, kassa's, aktes en `/shop`. | Niets anders heeft het nodig. Winkels, voorraad en kassa's blijven bewaard voor als het terug is. |
| `sb-3rdeye` | Het oog, en de ingebouwde spelersopties (voorstellen, papieren, geld, voorwerpen, baanaanbiedingen, afdelingspunten). | `/give`, `/hire`, `/prefect` en de andere commando's doen nog steeds hetzelfde werk. Resources die opties aan het oog toevoegen, slaan die over als `getThirdEye()` `undefined` is. |
| `sb-auror` | Wetshandhaving: vastbinden, het Schouwersbureau, cellen, Azkaban, boetes, arrestatiebevelen en strafbladen. | De banen Schouwer en Patrouille bestaan nog steeds en worden betaald, ze kunnen alleen niemand arresteren. Andere resources checken eerst `getAuror()`. |
| `sb-admin` | Het teammenu, het webpaneel, bans, waarschuwingen, meldingen en de teamcommando's op die pagina. | Je moet je Spell-Box-id dan met de hand in `permissions.owners` zetten, en rollen kun je alleen uitdelen door de database aan te passen. |

## Wie heeft wie nodig

Elke module hangt af van `sb-core`. Verder:

- Alles wat een menu of voortgangsbalk opent, wil dat `sb-ui` het tekent.
- `sb-jobs`, `sb-gringotts` en `sb-shops` hebben eigen pagina's in Spell-Box-stijl en vereisen dat `sb-ui` draait. Ze starten vanzelf daarna.
- `sb-school` leert spreuken via `sb-spells` als die er is.
- De spelersopties van `sb-3rdeye` leunen op `sb-inventory`, `sb-jobs` en `sb-school`, en elke optie verschijnt alleen als de module die ze nodig heeft draait.
- `sb-jobs` betaalt loon in de kluis, of `sb-gringotts` nu draait of niet.
- `sb-shops` vult schappen vanuit de tas van `sb-inventory`, neemt betalingen uit de kluis via de rekeningen van `sb-gringotts`, runt vakwinkels vanuit banen van `sb-jobs`, en zet zijn toonbanken op het oog van `sb-3rdeye` (`/shop` werkt ook zonder).
- `sb-billboards` vult borden van de Afdelingsbeker vanuit `sb-school` als die er is.
- `sb-auror` zet zijn opties op `sb-3rdeye`, fouilleert via `sb-inventory`, int boetes uit de kluis via `sb-gringotts`, hangt opsporingsposters op borden van `sb-billboards` en schrijft naar het log van `sb-admin`, elk alleen als die module draait.

Geen van de modules importeert code van een andere. Waar de een de ander gebruikt, gaat dat via de publieke API en wordt eerst gecheckt of hij er is, precies zoals [jouw resources dat horen te doen](/build/your-first-resource#using-the-other-modules).

## Elke module heeft zijn eigen config

Modules met instellingen schrijven de eerste keer dat ze draaien een map `config/` in hun eigen resourcemap. Elk bestand en elk veld staat in het [configoverzicht](/reference/config).

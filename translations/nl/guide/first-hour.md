---
source: 2a79e5fe18
---

# Het eerste uur op je server

Je bent geïnstalleerd en je bent eigenaar. Dit zou ik als volgende doen, ongeveer in deze volgorde.

## Bepaal hoe de Indeling werkt

Open `sb-school/config/school.json`. De instelling `sorting` is de grote:

| Waarde | Wat er gebeurt |
| --- | --- |
| `"random"` | De Hoed beslist als het personage wordt gemaakt. Dit is de standaard. |
| `"quiz"` | De Sorteerhoed stelt in de editor een paar vragen en deelt spelers in op basis van hun antwoorden. Pas als de Hoed de afdeling omroept, weten ze waar ze terechtkomen. |
| `"choice"` | Spelers kiezen zelf hun afdeling in de editor. |
| `"staff"` | Nieuwe leerlingen komen ongesorteerd binnen en een professor deelt ze persoonlijk in met `/sortplayer`. Heerlijk voor een echte ceremonie. |

Bij `"quiz"` kun je de vragen herschrijven in `sb-school/config/sorting.json`. Zie [de vragen van de Sorteerhoed](/modules/sb-school#the-sorting-hat-s-questions).

Nu je daar toch bent: met `allowMatureStudents` kunnen nieuwe personages school overslaan en als afgestudeerde beginnen. Standaard staat het uit.

Draai je een server helemaal zonder school? Laat `sb-school` weg en zet `characters.startingStage` op `"graduate"` in `sb-core/config/core.json`. Iedereen begint dan als volwassene.

## Geef je team hun rollen

Rollen staan in `core.json`. Standaard krijg je deze:

| Rol | Mag |
| --- | --- |
| `owner` | Alles. |
| `admin` | Elk `admin.*`- en `school.*`-commando. |
| `headmaster` | Alles wat met de school te maken heeft, ook de Afdelingsbeker afsluiten. |
| `professor` | Lessen geven, punten geven en afnemen, examens noteren. |
| `prefect` | Punten geven en afnemen. |
| `moderator` | Dagelijks team: het teammenu, kicks, waarschuwingen, notities, meldingen, meekijken, bevriezen, teleporteren, genezen en noclip. Geen bans, geld of voorwerpen. |

Deel ze uit vanuit de serverconsole. `<who>` kan een Spell-Box-id zijn, een accountnaam, of het sessienummer van iemand die online is:

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

Je kunt aanpassen wat elke rol mag, of je eigen rollen verzinnen. Dat staat allemaal op de [rechtenpagina](/core/permissions).

## Kies een plek voor het personagescherm

Terwijl iemand een personage kiest of maakt, staat hij ergens mooi (standaard buiten in Hogwarts Valley tijdens het gouden uur). Wil je je eigen plek, loop er dan in het spel heen, kijk de kant op die zij op moeten kijken, en typ:

```
/creatorspot
```

Klaar. Het wordt opgeslagen in `sb-characters/config/creator.json`.

## Markeer de Grote Zaal en de Bibliotheek

Zweinstein loopt vanzelf: een schooldag met bellen, lessen, lunch en avondklok herhaalt zich elke 4 uur, en leerlingen krijgen de weg naar elke les te zien met de gouden route van het spel. Elk lokaal en elke leerlingenkamer weet al waar hij is, dankzij de eigen kamergegevens van het spel, dus hier is weinig te doen.

Twee ruimtes staan niet in die gegevens: de Grote Zaal (lunch) en de Bibliotheek (`/study`). Loop naar allebei (noclip helpt), ga in het midden staan en typ:

```
/place set great_hall 30
/place set library 25
```

Het getal is de straal in meters. `/place list` laat zien wat er nog ontbreekt, en de serverconsole somt ze ook op bij het opstarten. Wil je een les in een ander lokaal? `/place use` en de volledige lijst staan op de [sb-school-pagina](/modules/sb-school#setting-up-the-classrooms).

Zolang de Grote Zaal en de Bibliotheek niet zijn ingesteld, gaan lunch en studeren gewoon door. Leerlingen worden er alleen niet heen geleid.

## Bekijk de economie

Een paar getallen die je moet kennen voordat spelers gaan verdienen:

| Instelling | Waar | Standaard |
| --- | --- | --- |
| Startgeld | `core.json` → `characters.startingMoney` | 20 Galjoenen in de beurs |
| Zakgeld voor leerlingen | `school.json` → `studentAllowance` | 5 Sikkels elke 15 minuten |
| Lonen | `sb-core/config/jobs.json`, per rang | 10 tot 100 Galjoenen per uitbetaling |
| Hoe vaak loon wordt betaald | `sb-jobs/config/jobs.json` → `paycheckMinutes` | 15 |
| Overboekingskosten Goudgrijp | `gringotts.json` → `transferFee` | 1% |

Overal waar de config geld wil, kun je een gewoon getal schrijven (dat zijn Galjoenen) of het uitschrijven: `"25g"`, `"5s"`, `"2g 8s 14k"`.

## Beslis over spreukvergrendeling

Standaard kan een personage alleen spreuken gebruiken die het echt geleerd heeft, net zoals spreuken in het singleplayerspel worden vrijgespeeld. Wil je liever dat iedereen vanaf dag één alles kan, zet dan `lockSpells` op `false` in `sb-spells/config/spells.json`. Of kies het midden en geef elk nieuw personage er een paar mee met `starterSpells`.

## Probeer het als speler

Eerlijk gezegd is het beste wat je nu kunt doen er één keer doorheen spelen:

1. Maak een personage en ga door de Indeling.
2. `/timetable` om je groep en de volgende les te zien, dan `/nextclass` en volg de gouden route.
3. Loop naar binnen en je zit. Blijf voor de les en teken de toverstokbeweging na als de oefening verschijnt.
4. Geef jezelf de professorrol en neem een les over met `/class start charms lumos`, dan `/class end charms pass`.
5. `/graduate <id>` jezelf, en probeer dan `/jobs`, `/gringotts` en de tas op **I**.

Elk commando staat op de [commandopagina](/reference/commands).

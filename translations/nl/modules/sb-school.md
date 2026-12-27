---
source: 2ce8184ddc
---

# sb-school

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Zweinstein. Elk nieuw personage komt binnen als eerstejaars en wordt ingedeeld. Vanaf dan is het een levende schooldag: bellen, lessen in echte lokalen, lunch in de Grote Zaal, avondklok in je leerlingenkamer. Onderweg verzamelen leerlingen spreuken, afdelingspunten, SLIJMBALlen en PUISTen, en daarna studeren ze af en begint het volwassen leven.

School is het eerste hoofdstuk, niet het hele boek. Standaard komt een leerling in ongeveer 8 tot 10 uur spelen door alle zeven jaren heen, voor de meeste mensen een dag of twee. Dat hele tempo staat in de config.

Examenresultaten blijven aan het personage hangen als zijn [Zweinstein-dossier](#hogwarts-records), zodat [banen](/core/jobs-and-gangs#requirements) erom kunnen vragen en werkgevers ze kunnen opzoeken. Het Schouwersbureau wil fatsoenlijke PUISTen zien.

::: tip Geen school op je server?
Laat deze resource weg en zet `characters.startingStage` op `"graduate"` in `core.json` van `sb-core`. Iedereen begint dan als volwassene.
:::

## De vragen van de Sorteerhoed

Standaard beslist de Hoed zelf (`"sorting": "random"`). Zet `"sorting": "quiz"` in `school.json`. Dan stelt de Hoed eerst een paar vragen in de personage-editor. Daarna roept hij de afdeling om die het best bij de antwoorden past. Pas dan zien de spelers hun afdeling.

De vragen staan in `config/sorting.json`. Bij de eerste start krijg je alvast acht vragen. Zo ziet er eentje uit.

```json
{
  "id": "table",
  "question": "Four things sit on a table. Which do you reach for?",
  "answers": [
    { "text": "A sword with a nicked blade", "houses": { "Gryffindor": 1 } },
    { "text": "A warm loaf, enough to share", "houses": { "Hufflepuff": 1 } },
    { "text": "A book with no title", "houses": { "Ravenclaw": 1 } },
    { "text": "A silver ring that fits perfectly", "houses": { "Slytherin": 1 } }
  ]
}
```

- `id` is een korte, unieke naam die je zelf kiest. Je kunt kleine letters, cijfers en `_` gebruiken.
- In `answers` zet je 2 tot 6 antwoorden. Met `houses` geef je aan hoeveel punten elke afdeling voor een antwoord krijgt. Eén antwoord kan twee afdelingen punten opleveren, bijvoorbeeld `{ "Gryffindor": 2, "Slytherin": 1 }`.
- De afdeling met de meeste punten wint. Staan twee afdelingen samen bovenaan, dan kiest de Hoed tussen die twee.

Met `sortingQuiz.questions` in `school.json` bepaal je hoeveel vragen elk nieuw personage krijgt (standaard 6). De Hoed trekt ze willekeurig uit het bestand, dus twee spelers krijgen zelden dezelfde reeks. Schrijf er zoveel je wilt.

Dit is ook handig om te weten.

- De server telt de punten. De pagina ontvangt alleen de vragen en antwoorden. Welke afdeling voor een antwoord punten krijgt, blijft geheim. Het personage komt bij de afdeling die de Hoed heeft omgeroepen.
- Als geen enkel antwoord in je bestand een bepaalde afdeling punten oplevert, start sb-school niet en krijg je te zien om welke afdeling het gaat. Zo blijft die niet ongemerkt leeg.
- De meegeleverde vragen zijn er in alle twaalf talen. Herschrijf je een vraag, dan verschijnt die precies zoals je hem hebt geschreven.
- Ook afgestudeerden die je met `allowMatureStudents` maakt, krijgen de vragen. Zo herinnert de Hoed zich bij welke afdeling ze zaten.
- Maak je een personage zonder de editor (met `/newchar` in de chat), dan sla je de vragen over en beslist de Hoed zelf.

## De schooldag

Een schooldag is een cyclus van blokken die de klok rond herhaalt, dus wanneer iemand ook inlogt, er komt altijd een les aan. De standaarddag duurt 4 uur:

| Blok | Echte tijd | Klok in het spel | Grote Zaal |
| --- | --- | --- | --- |
| 5 lessen van 15 min | 75 min | 08:00 tot 12:00 | ontbijt |
| Lunch | 30 min | 12:00 tot 13:00 | lunch |
| 5 lessen van 15 min | 75 min | 13:00 tot 17:00 | borden klaar |
| Vrije tijd | 30 min | 17:00 tot 21:00 | avondeten |
| Avondklok | 30 min | 21:00 tot 08:00 | afgeruimd |

De eigen klok van het spel loopt mee. Met ArcaneMP kan de server de zon besturen, dus ochtendlessen zijn bij daglicht en de avondklok is echt 's nachts, voor iedereen. De tafels in de Grote Zaal worden erop gedekt. Omdat de dag 4 uur duurt, loopt hij gelijk met de echte klok: een nieuwe dag begint om middernacht, 4 uur, 8 uur enzovoort (verschuif dat met `day.startsAt`).

::: warning De klok in het spel geldt voor de hele server
Volwassenen in Zweinsveld zien dezelfde zon als de leerlingen. Wil je liever je eigen dag en nacht, zet `day.syncGameClock` dan op `false`.
:::

Onder de beurs zien leerlingen op de HUD wat er gaande is met een afteller. Eerst les en lokaal (‘begint over’, dan ‘nog’), daarna Lunch, Vrije tijd of Avondklok. De kaart toont ‘Ga naar het lokaal voor Bezweringen’ en eenmaal binnen ‘Op je plek’ met het lesonderwerp. In een tussenuur of vrije tijd staat er wat volgt volgens de kasteelklok (‘Hierna: Toverdranken om 14:00’). Iedereen ziet die klok naast de locatie. Beide komen van `sb-school` via [`player.ui.track`](/api/player#player-ui-track) en de klok van sb-ui.

### Groepen

Honderden leerlingen passen niet allemaal in één lokaal voor Bezweringen, dus elk jaar wordt opgedeeld in **groepen** volgens de klassieke afdelingsparen: Griffoendor met Zwadderich, Huffelpuf met Ravenklauw. Dat zijn 14 groepen over de zeven jaren. Verander de paren in `day.pairings`; een afdeling die in geen enkel paar staat, krijgt een eigen groep.

Bij elk lesuur draait het rooster elk jaar door zijn vakken heen. Een lokaal heeft één jaar tegelijk, en standaard delen beide helften van een jaar het (`day.sectionsPerRoom: 2`), precies zoals in de boeken. Is er voor een jaar niets vrij, dan krijgt die groep een tussenuur: een goed moment voor de bibliotheek.

`/timetable` toont je groep, de speltijd en de komende lessen. » markeert het huidige tijdvak.

### Lessen lopen vanzelf

Als de bel gaat, hoort elke leerling met een les waar die is en krijgt hij de weg te zien. De eerste 3 minuten zijn om te lopen (`day.walkMinutes`). Dan begint de les, de zinnen van de professor verschijnen terwijl hij loopt (`theory` in `subjects.json`), en aan het eind krijgt iedereen die gebleven is zijn afdelingspunten en de les.

Er hoeft niemand online te zijn om les te geven. Is er *wel* een professor online, dan kan die elke les overnemen (zie [Professoren](#professors)).

Zet lessen die vanzelf lopen uit met `day.autoLessons: false` als je alleen lessen wilt als het team ze geeft. Zet de hele schooldag uit met `day.enabled: false` en je bent terug bij lessen van het team plus de vaste extra's uit `timetable`.

### In het lokaal zijn

Elk vak heeft een **plek**: een lokaal, Kas Drie, het Zwerkbalveld voor Vliegles, de top van de Astronomietoren. Een leerling die binnen die plek staat als zijn les bezig is, wordt automatisch aanwezig gemeld. Niets te typen.

- **Te laat:** kom je meer dan 2 minuten na het begin binnen (`classes.lateAfterMinutes`), dan word je als te laat genoteerd. Standaard geen aanwezigheidspunten (`classes.latePoints`).
- **Eerder weggaan:** een leerling moet het grootste deel van de les in het lokaal zijn (`classes.minPresence`, 60%), anders telt het niet.
- **Volle lessen:** een les heeft plek voor 40 leerlingen (`classes.seats`). Wie daarna komt, wordt naar de bibliotheek gestuurd om het in te halen.

`/attend` werkt ook nog. Daarvoor moet je wel in het lokaal zijn (`classes.attendInRoom`).

### Lunch en avondklok

Bij de lunch worden leerlingen naar de Grote Zaal gewezen. Bij de avondklok worden ze teruggestuurd naar hun eigen leerlingenkamer. Na vijf minuten (`curfew.graceMinutes`) is iedereen die nog door de gangen zwerft **uit bed**. Klassenoudsten en het team zien wie dat zijn met `/outofbed`, en het is aan hen wat er dan gebeurt. Zet `curfew.autoPoints` als je liever hebt dat het kasteel zelf punten aftrekt.

Astronomie begint bij de avondklok, elke nacht een ander leerjaar. Na afloop krijgen leerlingen de gebruikelijke uitlooptijd en de route naar hun afdelingskamer voordat ze als ongeoorloofd uit bed gelden.

## De weg naar je les vinden

Bij elke bel krijgt een leerling de eigen **gouden missieroute** van het spel naar zijn volgende lokaal, op de kaart en de minimap, met een markering en de afstand op het kompas. Hij verdwijnt zodra de leerling er is.

- `/nextclass` zegt wat er hierna komt en zet de route klaar.
- `/nextclass library`, `/nextclass great_hall` of `/nextclass common` geeft een route naar die plekken.
- `/nextclass off` zet de automatische routes uit voor die leerling; `/nextclass on` zet ze terug.
- `/pointme` spreekt de Wijs-me-spreuk uit: de toverstok zegt welke kant je op moet, hoe ver het is en hoeveel verdiepingen omhoog of omlaag.

Weigert het spel ooit een route te tekenen, dan krijgt de leerling in plaats daarvan de aanwijzingen van Wijs me.

## De lokalen instellen

Meestal hoeft dat niet. Elk lokaal en alle vier de leerlingenkamers staan al klaar in `config/places.json`, op basis van de eigen kamergegevens van het spel: een plek in elke kamer waar de route naartoe leidt, en de echte vorm van de kamer, zodat "in de les" en "in bed" betekenen binnen de muren, niet in de buurt van een stip op de kaart.

Twee plekken staan niet in die gegevens: de **Grote Zaal** en de **Bibliotheek**. Ga in het spel in het midden van allebei staan en typ

```
/place set great_hall
/place set library 25
```

Dat slaat je positie meteen op in `config/places.json`. Het getal is een straal in meters. Heeft het spel een eigen naam voor de plek waar je staat, dan wordt die ook opgeslagen, en iedereen die het spel in die kamer zet, telt als binnen, wat de straal ook is.

| Plek-id | Waar | Staat al klaar |
| --- | --- | --- |
| een vak-id (`charms`, `defence`, `transfiguration`, `potions`, `herbology`, `history_of_magic`, `flying`, `astronomy`, `care_of_magical_creatures`, `arithmancy`, `divination`) | het lokaal van dat vak | ja |
| `great_hall` | lunch | nee, gebruik `/place set` |
| `library` | `/study`, en oefenen | nee, gebruik `/place set` |
| `common_gryffindor`, `common_hufflepuff`, `common_ravenclaw`, `common_slytherin` | avondklok | ja |

### Een les ergens anders heen verplaatsen

- `/place set <id> [radius]` zet hem waar je staat.
- `/place use <id> <game room>` laat hem naar een andere kamer van het spel wijzen, zoals `/place use arithmancy HOG_Class_MuggleStudies`.
- `/place rooms [filter]` somt de kamers van het spel op: elk lokaal (ook Alchemie, Dreuzelkunde, Muziek, Kunstbeschouwing en Strafwerk), hun deuropeningen, waar elke professor staat, en de leerlingenkamers. `/place rooms class` maakt de lijst korter.
- `/place clear <id>` zet hem terug op de eigen kamer van het spel (of haalt de Grote Zaal en de Bibliotheek weg).
- `/place list` toont elke plek en wat die gebruikt.
- `/place here` vertelt je in welke plekken je staat.

Je hebt het recht `school.places` nodig. Admins en schoolhoofden hebben het via `school.*`.

Draai je al een server met een `places.json` uit een oudere versie? sb-school vult de kamers van het spel in voor elke plek die niemand had ingesteld, en laat de plekken die jij instelde met rust. Niets te verwijderen.

### Toch liever /getloc

Pas je liever het bestand aan? `/getloc` (van [`sb-admin`](/modules/sb-admin)) kopieert je positie naar het klembord in precies het formaat dat `places.json` gebruikt. Plak het in het item van de plek, en haal de `volume` eruit als die er is (een plek met een `volume` telt iedereen binnen die doos, niet rond de positie):

```json
"charms": {
  "label": "the Charms Classroom",
  "position": { "x": 123456, "y": -98765, "z": -4321 }, "yaw": 90,
  "radius": 12,
  "region": ""
}
```

Herstart `sb-school` zodat hij het bestand oppikt.

## Spreuken leren

Elke spreuk hoort bij het vak waarin hij wordt onderwezen, in het jaar waarin je hem meestal leert. Lumos en Wingardium Leviosa zijn Bezweringen in het eerste jaar, Expelliarmus is Verweer in het tweede jaar, Evanesco is Gedaanteverwisselingen in het vijfde jaar. Spell-Box weigert te starten als één spreuk bij twee vakken wordt onderwezen.

Een spreuk leren gaat in twee stappen:

1. **Theorie.** Zit de les in het lokaal uit. Aan het eind heb je de theorie.
2. **Oefenen.** De eigen toverstokles van het spel verschijnt. Teken hem goed na en je kent de spreuk. Gaat het mis, probeer het dan later nog eens met `/practice`, in dat lokaal of in de bibliotheek.

Lessen zonder spreuk (het meeste van Toverdranken en Kruidenkunde, bijvoorbeeld) haal je op de theorie alleen. Voor spreuken waar het spel geen toverstokles voor heeft, is oefenen in plaats daarvan een korte balk met "aan het oefenen".

Een les gemist? Met `/study <subject>` in de bibliotheek lees je je in op je volgende les in dat vak. Het duurt 3 minuten, geeft geen afdelingspunten en heeft een cooldown (`learning.studyMinutes`, `learning.studyCooldownMinutes`). Daarna oefen je zoals gewoonlijk.

Een les die vanzelf loopt, leert elke leerling altijd zijn *eigen* volgende les, ook uit eerdere jaren. Niemand raakt achterop.

Zet oefenen uit met `learning.practice: false`, dan leert de theorie alleen al de spreuk.

## Door de jaren heen

Met `progression.mode: "auto"` (standaard) ga je na 4 gevolgde lessen in je jaar over (`progression.classesPerYear`). Na elke les en via `/school` zie je de voortgang (‘2 van 4 lessen gedaan in jaar 3.’). Daarna gaat het zo.

- Aan het eind van **jaar 5** doet hij zijn **SLIJMBALlen**, en aan het eind van **jaar 7** zijn **PUISTen**, in elk vak dat hij volgt. Het cijfer hangt af van hoeveel van dat vak hij beheerst: 90% van de lessen is een O, 70% een E, 50% een A, en zo verder omlaag tot T. Een cijfer dat een professor al gaf met `/exam` blijft staan. De uitslagen komen per uil. (`progression.autoExams`)
- Na jaar 7 **studeert** hij automatisch **af**, zolang hij aan de regels van `graduation` voldoet (`progression.autoGraduate`).
- Vanaf jaar 5 kan een leerling die er genoeg van heeft `/leaveschool` typen en meteen het volwassen leven in, zonder PUISTen (`progression.leaveFromYear`, `0` om het uit te zetten).

Zet `progression.mode` op `"staff"` en alleen `/advanceyear` laat leerlingen overgaan, op de ouderwetse manier.

## Professoren

Een professor is iedereen met de rol `professor` (vanuit de serverconsole: `sbadmin role add <SB-id> professor`). Die geeft `/class`, `/points`, `/passlesson` en `/exam`.

Een professor kan les geven wanneer hij maar wil:

1. `/class start charms lumos` opent Bezweringen, met de les over Lumos. Is de les Bezweringen uit het rooster die vanzelf loopt nu bezig, dan neemt de professor hem over en blijven de leerlingen die al zitten gewoon zitten. Elke leerling met Bezweringen hoort het en krijgt de weg te zien.
2. Leerlingen in het lokaal gaan zitten zodra ze binnenkomen, of typen `/attend`.
3. `/class end charms pass` sluit de les af. Iedereen die gebleven is, krijgt aanwezigheidspunten. Met `pass` hebben ze de theorie gehad, dus spreuklessen gaan door naar oefenen en de rest is gehaald. Laat `pass` weg bij een les waar het niemand echt lukte.

`/class list` laat zien wat er bezig is, ook lessen die vanzelf lopen. Logt de professor midden in de les uit, dan gaat zijn les gewoon dicht.

Tijdens lessen Verweer die een spreuk leren, komt de duelleertafel uit de vloer van het lokaal omhoog (`day.duelingTable`).

## Zweinstein-dossiers

Elk personage draagt zijn hele leven zijn Zweinstein-dossier bij zich: afdeling, hoe ver hij kwam, SLIJMBALlen, PUISTen, beheerste spreuken en bijgewoonde lessen. Het staat in de database, dus je kunt het ook opzoeken als hij offline is.

- `/transcript <id>` haalt iemands dossier op. Dat werkt voor het team, de baas van elke baan, en iedereen die in dienst is bij een baan uit `transcripts.readers` (standaard het Schouwersbureau, de Magische Wetshandhavingspatrouille en het Ministerie). Het dossier verschijnt op een kaart en in de chat, en het personage hoort dat iemand ernaar vroeg (`transcripts.notify`).
- `/showrecord <id>` geeft je eigen dossier aan iemand, voor een sollicitatiegesprek.

`<id>` is een sessienummer, een Spell-Box-id of een citizen-id (voor iemand die offline is).

## De zandlopers

De vier reusachtige zandlopers in de Entreehal tonen iedereen dezelfde afdelingspunten van de server. Bij veel punten tegelijk (veertig leerlingen klaar met de les) bewegen ze één keer en schrijft de database één keer per afdeling. Standaard tellen alleen Spell-Box-punten. Zet `hourglasses.gameAwards` op `"count"` om ook punten van het spel zelf, bijvoorbeeld uit een solo-opdracht, mee te tellen.

Eindigt een periode met een duidelijke winnaar, dan gaan hun vaandels omhoog in de Grote Zaal.

## De Afdelingsbeker

Punten tellen op over een periode. Is de periode voorbij, dan typt iemand met `school.housecup` (het schoolhoofd of een admin) `/housecup end`. De winnaar wordt aan iedereen online bekendgemaakt, de uitslag wordt opgeslagen, de zandlopers lopen leeg en elke afdeling begint weer bij nul.

`/housecup` toont de stand van deze periode en de laatste paar winnaars.

## Klassenoudsten

Geef een leerling de schoolrol `prefect`:

```
/schoolrole <id> add prefect
```

Klassenoudsten kunnen een paar punten geven of afnemen met `/prefect` (nooit aan zichzelf, leuk geprobeerd), strafwerk uitdelen en bij de avondklok `/outofbed` checken. Alleen het team kan iemand van strafwerk afhalen.

## Vakken en lessen

In `config/subjects.json` staan de vakken: welke jaren ze krijgen, of ze verplicht zijn (iedereen is ingeschreven), of ze alleen 's nachts zijn, en de lessen in elk vak.

```json
"charms": {
  "label": "Charms",
  "years": [1, 2, 3, 4, 5, 6, 7],
  "core": true,
  "lessons": [
    {
      "id": "lumos", "label": "Wand-Lighting Charm", "year": 1, "grantsSpell": "Lumos",
      "theory": ["Wands up, everyone. A clear, steady voice: Lumos.", "And to put it out again, Nox. Lovely."]
    }
  ]
}
```

- `grantsSpell` is de spreuk die de les leert, via [`sb-spells`](/modules/sb-spells), met de eigen naam die het spel ervoor gebruikt.
- `theory` is wat de professor zegt tijdens een les die vanzelf loopt, één regel tegelijk (maximaal drie).
- `"night": true` op een vak betekent dat het alleen tijdens de avondklok gegeven wordt (Astronomie).

Standaard krijg je Bezweringen, Verweer tegen de Zwarte Kunsten, Gedaanteverwisselingen, Toverdranken, Kruidenkunde, Geschiedenis van de Toverkunst, Vliegles, Astronomie, en de keuzevakken Verzorging van Fabeldieren, Voorspellend Rekenen en Waarzeggerij. Keuzevakken gaan open in het derde jaar en leerlingen kiezen ze met `/enroll`. Voeg een vak toe en geef het een plek in `places.json` (of gebruik `/place set` of `/place use`).

De vak-id's zijn dezelfde die banen in hun eisen gebruiken, dus `"newts": { "defence": "E" }` betekent het vak `defence`.

## Config

`config/school.json`:

| Instelling | Standaard | Wat het doet |
| --- | --- | --- |
| `sorting` | `"random"` | `random`: de Hoed beslist bij het aanmaken. `quiz`: de Hoed stelt [zijn vragen](#the-sorting-hat-s-questions) in de editor en beslist op basis van de antwoorden. `choice`: spelers kiezen in de editor. `staff`: een professor deelt ze in met `/sortplayer`. |
| `sortingQuiz.questions` | `6` | Bij `quiz` het aantal vragen dat de Hoed per nieuw personage willekeurig uit `sorting.json` trekt. Met `0` stelt hij alle vragen. |
| `sortingQuiz.shuffle` | `true` | Bij `quiz` krijgen de vragen en de antwoorden elke keer een andere volgorde. |
| `allowMatureStudents` | `false` | Laat nieuwe personages school overslaan en als afgestudeerde beginnen. |
| `studentAllowance` | `"5s"` | Zakgeld voor leerlingen... |
| `allowanceMinutes` | `15` | ...zo vaak uitbetaald. |
| `graduation.minYear` | `7` | Jaar dat ze moeten halen om af te studeren. |
| `graduation.minNewtPasses` | `0` | Gehaalde PUISTen die nodig zijn om af te studeren. |
| `progression.mode` | `"auto"` | `auto`: leerlingen gaan vanzelf over. `staff`: alleen `/advanceyear`. |
| `progression.classesPerYear` | `4` | Lessen die een leerling bijwoont voordat hij een jaar omhoog gaat. |
| `progression.autoExams` | `true` | SLIJMBALlen en PUISTen beoordelen op de beheerste lessen. |
| `progression.autoGraduate` | `true` | Automatisch afstuderen na jaar 7. |
| `progression.leaveFromYear` | `5` | Jaar vanaf wanneer `/leaveschool` werkt. `0` zet het uit. |
| `maxPointsPerAward` | `50` | Het meeste dat één `/points` kan geven of afnemen. |
| `day.enabled` | `true` | De cyclus van de schooldag. Uit: alleen lessen als het team ze geeft. |
| `day.classMinutes` | `15` | Eén lesuur, van bel tot bel. |
| `day.walkMinutes` | `3` | Looptijd na de bel, voordat de les begint. |
| `day.blocks` | zie hierboven | De blokken van de dag, op volgorde. `{ "type": "classes", "count": 5, "from": "08:00", "meal": "breakfast" }` of `{ "type": "lunch" \| "free" \| "curfew", "minutes": 30, "from": "12:00" }`. `from` is de tijd in het spel waarop het blok begint. |
| `day.startsAt` | `"00:00"` | Echte tijd van de dag waarop een cyclus begint. |
| `day.syncGameClock` | `true` | Stuur de klok van het spel en de tafels in de Grote Zaal aan vanuit de schooldag. |
| `day.pairings` | G+Z, H+R | Afdelingen die samen les hebben. |
| `day.sectionsPerRoom` | `2` | Groepen (van hetzelfde jaar) die één lokaal tegelijk kan hebben. |
| `day.autoLessons` | `true` | Lessen lopen vanzelf als er geen professor is die ze overneemt. |
| `day.duelingTable` | `true` | Laat de duelleertafel omhoogkomen tijdens spreuklessen Verweer. |
| `timetable` | `[]` | Extra lessen op vaste tijden, in de lokale tijd van de server. |
| `classes.attendancePoints` | `5` | Afdelingspunten voor elke leerling die tot het eind blijft. |
| `classes.latePoints` | `0` | Punten voor wie te laat is, in plaats daarvan. Negatief trekt punten af. |
| `classes.lateAfterMinutes` | `2` | Minuten na het begin van de les voordat iemand te laat is. |
| `classes.minPresence` | `0.6` | Deel van de les dat een leerling in het lokaal moet zijn. |
| `classes.seats` | `40` | Leerlingen per les. `0` is geen limiet. |
| `classes.attendInRoom` | `true` | `/attend` werkt alleen in het lokaal (zodra dat is ingesteld). |
| `classes.reminderMinutes` | `5` | Seintje vooraf bij een vaste les uit `timetable`. `0` zet het uit. |
| `learning.practice` | `true` | Spreuken moeten na de theorie geoefend worden. |
| `learning.practiceCooldownSeconds` | `60` | Tijd tussen twee oefenpogingen. |
| `learning.studyMinutes` | `3` | Hoe lang `/study` duurt. |
| `learning.studyCooldownMinutes` | `20` | Tijd tussen twee keer `/study`. |
| `guidance.auto` | `true` | Leerlingen krijgen de gouden route bij elke bel, de lunch en de avondklok. |
| `curfew.graceMinutes` | `5` | Minuten na het begin van de avondklok voordat iemand uit bed is. |
| `curfew.autoPoints` | `0` | Punten die het kasteel aftrekt voor uit bed zijn, één keer per nacht. `0` laat het aan de klassenoudsten over. |
| `hourglasses.enabled` | `true` | De zandlopers in de Ontvangsthal volgen de punten van de server. |
| `hourglasses.gameAwards` | `"refuse"` | De eigen punten van het spel weigeren (`refuse`) of meetellen (`count`). |
| `transcripts.readers` | `["auror", "mlep", "ministry"]` | Banen die in dienst van iedereen een `/transcript` kunnen opvragen. Bazen van elke baan kunnen het ook. |
| `transcripts.notify` | `true` | Laat het personage weten als zijn dossier wordt opgevraagd. |
| `prefects.roles` | `["prefect", "head_student"]` | Schoolrollen die als klassenoudste tellen. |
| `prefects.maxPoints` | `5` | Het meeste dat een klassenoudste in één keer kan geven of afnemen. |

Een vaste extra les in het rooster ziet er zo uit. Voeg `years` toe voor een les die maar een paar jaren krijgen:

```json
{ "day": "saturday", "time": "18:00", "subject": "flying", "room": "the Quidditch pitch", "years": [1] }
```

In `config/places.json` staan de [plekken](#setting-up-the-classrooms): `label`, `position` (of `null`), `yaw`, `radius` in meters, `region`, de eigen kamernaam van het spel, en `volume`, de vorm van de kamer (lokalen en leerlingenkamers hebben ze allebei standaard).

## Commando's

| Commando | Wie |
| --- | --- |
| `/school` | Leerlingen: je dossier, wat klaar is om te oefenen en bijgewoonde lessen. |
| `/timetable` | De tijd op Zweinstein, je groep en je volgende lessen. |
| `/nextclass [off\|on\|<place>]` | Leerlingen: de gouden route naar je volgende les (of een plek). |
| `/pointme` | Leerlingen: welke kant je op moet naar je volgende les. |
| `/attend [subject]` | Leerlingen: neem plaats in een les die bezig is. |
| `/practice [spell]` | Leerlingen: oefen een spreuk waarvan je de theorie hebt gehad. |
| `/study <subject>` | Leerlingen: haal een les in in de bibliotheek. |
| `/leaveschool confirm` | Leerlingen, vanaf jaar 5: Zweinstein eerder verlaten. |
| `/subjects`, `/enroll <subject>` | Leerlingen: vakken bekijken en je inschrijven. |
| `/sort <house>` | Leerlingen, alleen met `"sorting": "choice"`. |
| `/showrecord <id>` | Iedereen: geef iemand je Zweinstein-dossier. |
| `/transcript <id>` | Het team, bazen van banen, en `transcripts.readers` die in dienst zijn. |
| `/outofbed` | Klassenoudsten en `school.teach`: wie er na de avondklok uit bed is. |
| `/housepoints` | Iedereen: de stand. |
| `/housecup` | Iedereen: de stand van deze periode en eerdere winnaars. |
| `/prefect <id> <+/-n> <reason>` | Klassenoudsten. |
| `/detention <id> <reason>` | Klassenoudsten en `school.teach`. |
| `/detention clear <id>` | `school.teach` |
| `/class start <subject> [lesson]`, `/class end <subject> [pass]`, `/class list` | `school.teach` |
| `/points <id> <+/-n> <reason>` | `school.points` |
| `/passlesson <id> <subject> <lesson>` | `school.teach` |
| `/exam <id> owl\|newt <subject> <grade>` | `school.exam` |
| `/advanceyear <id>`, `/graduate <id>` | `school.teach` |
| `/sortplayer <id> <house>` | `school.teach` |
| `/schoolrole <id> add\|remove <role>` | `school.teach` |
| `/place set <id> [radius]`, `/place clear <id>`, `/place list`, `/place here` | `school.places` |
| `/housecup end` | `school.housecup` |

`<id>` is een sessienummer (van `/id`) of een Spell-Box-id.

## Voor ontwikkelaars

```ts
import { getSchool } from '@spellbox/sdk';

const school = getSchool();
school?.awardPoints(player, 10, 'won the duelling club');
school?.guide(player, 'next');            // the gold route to their next class
const record = await school?.transcript(citizenId);
```

Het vuurt `player:sorted`, `player:lessonPassed`, `player:examRecorded`, `player:yearAdvanced`, `player:graduated`, `school:classStarted`, `school:classEnded` en `school:houseCupWon` af op de gedeelde bus.

De schooldag, volgende lessen, routes, plekken en dossiers zitten ook in de API, dus je kunt er een echt roosterscherm, een archiefkantoor van het Ministerie of een prijzenkast bovenop bouwen. Alles staat op de [school-API-pagina](/api/school).

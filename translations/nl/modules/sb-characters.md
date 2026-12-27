---
source: 5fa2de6493
---

# sb-characters

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Personages kiezen en maken. Bij binnenkomst of na `/logout` verschijnen je personages als kaarten op het hele scherm. Het laatst gespeelde is geselecteerd. Kies met pijltjes, cijfers, Home/End of muis. Druk om te verwijderen op ✕ of `Delete` en binnen vier seconden nogmaals. Je maakt een personage in vier stappen. Na identiteit, uiterlijk en sortering krijg je een brief van Zweinstein, of van het Ministerie als oudere leerlingen de school mogen overslaan.

<figure>
  <img src="/img/character-select.jpg" alt="Personagekeuze" loading="lazy">
  <figcaption>Personagekeuze.</figcaption>
</figure>

## De spiegel

Bij **Je uiterlijk** wordt het midden van het scherm een passpiegel. De camera toont alles meteen op je personage. Sleep of houd `Q` / `E` ingedrukt om te draaien, scrol van volledig beeld naar het gezicht of kies *Verras me*. Met *Ongedaan maken* (of `Ctrl+Z`, tot 40 stappen) draai je wijzigingen terug. *Opnieuw beginnen* herstelt het oorspronkelijke uiterlijk.

<figure>
  <img src="/img/looking-glass.jpg" alt="De spiegel, waarin een kapsel gekozen wordt" loading="lazy">
  <figcaption>Haar kiezen in de spiegel.</figcaption>
</figure>

Wat je kunt veranderen, komt uit de eigen editor van het spel, dus nieuwe opties verschijnen vanzelf als ArcaneMP ze toevoegt:

- **Bouw**: lichaam en de startpreset
- **Gezicht**, **Huidskleur**, **Ogen**, **Wenkbrauwen**, **Kenmerken**
- **Haar**: kapsel plus kleur, uit de presets van het spel of elke kleur die je wilt
- **Gezichtshaar** en **Bril**
- **Stem**: stem één of twee en de toonhoogte, met een voorbeeldzin
- **Laatste details**: alles wat het spel verder aanbiedt

Het afgewerkte uiterlijk wordt met het nieuwe personage meegestuurd en door `sb-core` opgeslagen. Zie [uiterlijk](/core/characters#looks) voor hoe het bewaard wordt en hoe je het later verandert.

## De Sorteerceremonie en de brief

<figure>
  <img src="/img/sorting.jpg" alt="De stap van de Sorteerceremonie" loading="lazy">
  <figcaption>De Sorteerceremonie.</figcaption>
</figure>

Afhankelijk van `sorting` in [`school.json`](/reference/config#school-json) toont **De Sorteerceremonie** de beslissing van de Sorteerhoed, zijn vragen, vier afdelingen om uit te kiezen of een melding dat een docent je persoonlijk indeelt. Daarna komt de brief. *Accepteren en beginnen* gaat direct naar de keuze van je ontwaakplek, zonder extra klik op de kaart.

Met `"sorting": "quiz"` stelt de Hoed de vragen een voor een. Klik op een antwoord of druk op de bijbehorende cijfertoets. Met *Terug* ga je naar de vorige vraag. Na het laatste antwoord denkt de Hoed even na en roept hij je afdeling om. Wil je het vóór de brief nog eens proberen? Kies dan *De Hoed nog eens opzetten*.

<figure>
  <img src="/img/sorting-quiz.jpg" alt="Een van de vragen van de Sorteerhoed" loading="lazy">
  <figcaption>De Hoed heeft een paar vragen.</figcaption>
</figure>

<figure>
  <img src="/img/sorting-verdict.jpg" alt="De Sorteerhoed roept een afdeling om" loading="lazy">
  <figcaption>Dan wordt het…</figcaption>
</figure>

In [`sorting.json`](/modules/sb-school#the-sorting-hat-s-questions) stel je de vragen in en bepaal je bij welke afdeling elk antwoord past.

<figure>
  <img src="/img/letter.jpg" alt="De brief van Zweinstein" loading="lazy">
  <figcaption>Met genoegen bevestigen we...</figcaption>
</figure>

## Het decor

Terwijl iemand een personage kiest of maakt, wordt hij naar een mooie plek gebracht om te staan: standaard de eerste Floo Flame in de Zweinsteinvallei die het spel kent (Falbarton Castle, en daarna nog een paar andere), op het gouden uur. Zodra hij een personage kiest, gaat hij naar de plek waar hij koos [wakker te worden](#waking-up).

Wil je je eigen plek? Loop er met een willekeurig personage naartoe en typ `/creatorspot` (daarvoor heb je het recht `admin.creator` nodig, en dat hebben admins). Het bewaart de precieze plek en de kant waar je naar kijkt in `config/creator.json`.

## Wakker worden

Na het kiezen van een personage kiezen spelers waar ze wakker worden.

<figure>
  <img src="/img/wake-up.jpg" alt="Kiezen waar je wakker wordt" loading="lazy">
  <figcaption>Waar wil je wakker worden?</figcaption>
</figure>

- **Waar je gebleven was.** Spell-Box onthoudt waar elk personage in de open wereld was. Het noteert zijn plek om de paar seconden en schrijft die elke minuut weg, en ook als hij vertrekt. Kerkers en andere maps worden niet onthouden, dus wie daarbinnen uitlogt, wordt wakker waar hij het laatst buiten was.
- **Je leerlingenkamer**, voor leerlingen die al ingedeeld zijn.
- **Elke plek die je zelf instelt**: een Floo Flame op naam, of een precieze plek. Standaard is dat Zweinsveld voor iedereen en de Grote Zaal voor leerlingen.

De vorige ontwaakplek is per personage voorgeselecteerd. Cijfers kiezen meteen, Backspace of Esc brengt je terug. Bij één optie vervalt het scherm. Gevangenen van [sb-auror](/modules/sb-auror) in een cel of Azkaban keren direct naar hun cel terug. Een Floo-plek verschijnt alleen als het spel de bijbehorende vlam op de kaart vindt.

Spelers komen op de vloer direct onder hun ontwaakplek terecht. Het spel houdt ze daar tot het vertrek geladen is. Zo werken ook plekken hoog in het kasteel, zoals een slaapzaal, een toren of een leerlingenkamer. Wie op een bezem uitlogde, valt naar de grond zonder valschade.

Vanuit de chat laat `/play <slot>` hem wakker worden waar hij gebleven was, en kiest `/play <slot> <where>` een andere plek op id: `last`, `common_room` of een van jouw plekken die geen Floo is.

### Plekken instellen

Loop naar de plek en typ `/spawnspot add <id> <name>`, bijvoorbeeld `/spawnspot add leaky_cauldron The Leaky Cauldron`. Het bewaart de plek en de kant waar je naar kijkt in `config/spawns.json`. `/spawnspot list` toont ze en `/spawnspot remove <id>` haalt er een weg. Je hebt het recht `admin.spawns` nodig, en dat hebben admins.

Een plek kan bewaard worden voor leerlingen of afgestudeerden, voor bepaalde banen (een plek bij het Schouwersbureau voor `auror`), of voor accounts met een bepaald recht. Alles staat in [`spawns.json`](/reference/config#spawns-json).

Laatste locaties staan in een eigen tabel, `sb_character_spawns`, één rij per personage.

## De camera goed zetten

De spiegel staat in het midden van het scherm en de camera kadreert het personage daar. Staat er een muur achter de camera, dan schuift hij vanzelf naar voren en zet hij de lens wijder.

Staat je personage er scheef in, open dan de editor in het spel en druk op `F7`. Sleep de schuifjes tot hij mooi in de spiegel staat, zowel voor *Ten voeten uit* als voor *Close-up*, druk dan op *Kopiëren voor creator.json* en plak het resultaat in `config/creator.json`. Het wordt ingelezen als de resource start.

| Veld | Betekent |
| --- | --- |
| `dist` | Hoe ver voor het personage de camera staat, in cm. |
| `height` | Hoe hoog de camera staat, in cm boven het nulpunt van de speler. |
| `pitch` | Kanteling, in graden. Negatief kijkt omlaag. |
| `fov` | Horizontaal gezichtsveld, in graden. Lager is verder ingezoomd. |
| `shift` | Schuift het personage naar links (negatief) of rechts op het scherm, in cm. |

Het hele bestand staat in het [configoverzicht](/reference/config#creator-json).

## Commando's

Op `/logout` en `/spawnspot` na werken ze allemaal al voordat je een personage gekozen hebt.

| Commando | Doet |
| --- | --- |
| `/characters` | Toont je personages (en opent het scherm). |
| `/newchar <first> <last> [male\|female] [mature] [house]` | Maak een personage vanuit de chat. |
| `/play <slot> [where]` | Speel een personage, en word eventueel ergens anders wakker (`last`, `common_room` of het id van een plek). |
| `/deletechar <slot> confirm` | Verwijder er een, voorgoed. |
| `/logout` | Terug naar de personagekeuze. |
| `/creatorspot` | Team: gebruik de plek waar je staat als decor voor het personagescherm. |
| `/spawnspot add <id> <name>`, `remove <id>`, `list` | Team: stel de plekken in waar spelers wakker kunnen worden. |
| `/sbcheck` | Zegt in de chat welk scherm (als er een is) je muis en toetsenbord heeft. |

## Vervangen

`sb-core` en `sb-school` regelen slots, naamcontroles, afdeling en opslaan. Deze resource toont alleen de schermen en stuurt keuzes door. Voor een andere stijl kun je hem makkelijk herschrijven.

Behoud je het clientscript en vervang je alleen de pagina, dan zijn er drie extra spiegelberichten. De pagina stuurt `creatorUndo` en `creatorReset`. De client antwoordt met `creatorHistory` (`{ undo, changed }` geeft aan hoeveel stappen terug kunnen en of het uiterlijk veranderd is). Zo kun je de knoppen activeren.

De personagelijst blijft op dit scherm 30 seconden in de cache en vervalt direct bij wijzigingen. Ontwaakplekken worden één keer opgezocht, zodat kiezen niet driemaal dezelfde rijen leest. Zie [Een ingebouwde module vervangen](/build/replacing-a-module).

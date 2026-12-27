---
source: 71355b862c
---

# Wat is Spell-Box?

Spell-Box is een roleplay-framework voor [ArcaneMP](https://github.com/arcane-mp), de multiplayer-mod voor Hogwarts Legacy. Je zet het in de `resources`-map van je server en je hebt de basis voor een echte RP-server: accounts, personages, geld, voorwerpen, banen, een school, een bank en een API om de rest van je server op te bouwen.

Ik wilde iets dat echt *voelt* als Zweinstein. Dus in Spell-Box begint elk personage als leerling. Je wordt ingedeeld, gaat naar de les, leert spreuken door lessen te halen, wint (of verliest...) punten voor je afdeling en doet je SLIJMBALlen en PUISTen. Als je afstudeert laat je Zweinstein achter je en begint het volwassen leven: een baan, loon, een kluis bij Goudgrijp.

En je examenresultaten gaan met je mee. Wil je Schouwer worden? Dan heb je beter goede PUISTen in Verweer, Bezweringen, Toverdranken en Gedaanteverwisselingen.

## Wat er in de doos zit

- **Eigen accounts.** Elke speler krijgt een vast Spell-Box-id (zoals `SB-7KQ2MX`) en, als je dat wilt, een volledig inlogscherm met wachtwoord en pincode vóór de personagekeuze. Gaat je pc stuk, dan heb je je personages nog steeds.
- **Personages.** Meerdere per account, elk met een eigen uiterlijk, gemaakt in een live personage-editor.
- **Schoolleven.** Indeling, een schooldag die vanzelf loopt, een gouden route naar elke les, lessen die spreuken leren, afdelingspunten, de Afdelingsbeker, examens en afstuderen. Alle zeven jaren passen in een dag of twee spelen.
- **Volwassen leven.** Banen met rangen, loon en dienst, een banenbord, bazen die hun werkplek runnen, bendes, een kluis bij Goudgrijp en voorwerpen in een tas.
- **Levels.** Elk personage klimt van 1 naar 100 door echt te spelen (AFK-tijd telt niet), met een level-up-moment dat het wachten waard is.
- **Echt tovenaarsgeld.** Galjoenen, Sikkels en Knoeten (17 Sikkels in een Galjoen, 29 Knoeten in een Sikkel). Alles wordt in Knoeten opgeslagen zodat er nooit iets raar wordt afgerond, en elke geldbeweging wordt gelogd.
- **Spreekt de taal van je spelers.** Engels, Duits, Nederlands, Spaans, Frans, Italiaans, Hongaars, Pools, Portugees, Thai, Turks en Noors, per speler te kiezen. Zie [Talen](/core/languages).
- **Een dev-API waar je echt blij van wordt.** Pak een speler, geef hem geld, geef hem een baan, luister naar events. Alles is getypeerd.
- **Gebouwd voor grote servers.** MySQL / MariaDB met een connection pool, gebundelde opslag en nette migraties. 300 personages slaan op in ruim minder dan een tiende seconde op een standaard MariaDB.

## Een stel resources, geen grote klont

Er is een kern met de belangrijke dingen, en al het andere is een eigen resource die erbovenop zit. Vind je het personagescherm niet mooi? Vervang `sb-characters`. Draai je een server alleen voor volwassenen? Laat `sb-school` gewoon weg. Wil je je eigen banensysteem? Gooi `sb-jobs` eruit en schrijf de jouwe tegen dezelfde API.

| Resource | Wat het doet |
| --- | --- |
| [`sb-core`](/modules/sb-core) | Het hart: accounts, personages, geld, voorwerpen, baangegevens, rechten, de database en de API. Al het andere heeft deze nodig. |
| [`sb-ui`](/modules/sb-ui) | De HUD (gezondheid, adem, beurs, locatie, klok en de les die bezig is), meldingen, menu's, tekstinvoer en voortgangsbalk. |
| [`sb-login`](/modules/sb-login) | Het volledige scherm voor inloggen, registreren en de pincode. |
| [`sb-characters`](/modules/sb-characters) | Personagekeuze en de spiegel-editor. |
| [`sb-school`](/modules/sb-school) | Zweinstein: de Indeling, lessen, examens, afdelingspunten en afstuderen. |
| [`sb-spells`](/modules/sb-spells) | Welke spreuken elk personage kent, en de rest op slot zetten. |
| [`sb-jobs`](/modules/sb-jobs) | Dienst en loon, het banenbord van het Ministerie, en bazen die hun werkplek runnen. |
| [`sb-gringotts`](/modules/sb-gringotts) | De bank: storten, opnemen, overboekingen tussen kluizen, afschriften. |
| [`sb-inventory`](/modules/sb-inventory) | De tas (**I**): voorwerpen, kleding die je draagt, een sneltoetsbalk, hutkoffers, kisten en de grond. |
| [`sb-leveling`](/modules/sb-leveling) | Levels 1 tot 100, verdiend met tijd die je echt speelt. |
| [`sb-billboards`](/modules/sb-billboards) | Borden, posters, mededelingen en live borden overal in de wereld, opgehangen door het team. |
| [`sb-shops`](/modules/sb-shops) | Winkeltoonbanken: winkels van het Ministerie, winkels die een baan runt, en panden die spelers met een akte kopen en zelf runnen, met kassa, personeel en een inkooplijst. |
| [`sb-3rdeye`](/modules/sb-3rdeye) | Houd linker Alt ingedrukt en kijk naar iemand of iets om te zien wat je ermee kunt: jezelf voorstellen, je papieren laten zien, geld of voorwerpen geven, een baan aanbieden, afdelingspunten geven. |
| [`sb-auror`](/modules/sb-auror) | Schouwers en de Magische Wetshandhavingspatrouille: Incarcerous, meevoeren, fouilleren, toverstokken, cellen, Azkaban, boetes, arrestatiebevelen, strafbladen en opsporingsposters, allemaal vanuit het Schouwerskantoor. |
| [`sb-admin`](/modules/sb-admin) | Het teammenu (F7) en een webpaneel: bans, waarschuwingen, meldingen, meekijken, noclip, een live console en teamrollen. |

Geen van hen grijpt in elkaars code. Ze praten alleen met `sb-core` via de publieke API en events, en dat is precies dezelfde API die jouw eigen resources krijgen.

## Hoe je deze docs leest

Hangt ervan af wie je bent:

- **Je runt een server.** Begin met [Installeren](/guide/installation), dan [Het eerste uur op je server](/guide/first-hour). De [config-naslag](/reference/config) en de [commando's](/reference/commands) zijn de twee pagina's waar je steeds naar terugkomt.
- **Je wilt weten hoe het werkt.** [Het grote plaatje](/core/overview) en de rest van die sectie lopen de kern stuk voor stuk door.
- **Je bouwt een resource.** Ga meteen naar [Je eerste resource](/build/your-first-resource). De [API-sectie](/api/) is de volledige lijst van alles wat je kunt aanroepen.

::: tip Wat je nodig hebt
Een ArcaneMP-server met versie 1.18.2 of nieuwer, Node 22.5 of nieuwer voor de serverscripts, en MySQL 8+ of MariaDB 10.6+. Dat is alles.
:::

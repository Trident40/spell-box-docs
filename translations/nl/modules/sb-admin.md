---
source: 926e16cca2
---

# sb-admin

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span><span class="tag staff">Team</span></div>

Alles wat je team nodig heeft, op twee plekken: een menu in het spel (**F7**) en een webpaneel in je browser. Bans, waarschuwingen, kicks, notities, meldingen van spelers, personages bewerken (schooljaar, afdeling, examens, baan, naam en meer), meekijken, noclip, een live console, teamrollen en serverherstarts. Alles komt in één geschiedenis per speler, zodat wie de volgende dienst heeft kan zien wat er eerder gebeurd is.

## Het teammenu

Druk op **F7** of typ `/admin`. Links opent een paneel met zes tabbladen. De teamkant is Engels, dus de namen hieronder zijn zoals je ze in het spel ziet:

| Tabblad | Wat erop staat |
| --- | --- |
| **Start** | Schakel Noclip, Onzichtbaar, Godmodus en sessienummers boven hoofden in of uit. Genees jezelf, teleporteer naar je kaartmarkering of kopieer je positie. **Wachtende meldingen** toont de drie nieuwste open meldingen, elk met de knop *Oppakken*. |
| **Players** | Iedereen die online is, met ping en baan. Klik op iemand om zijn kaart te openen. |
| **Meldingen** | Wat spelers via `/report` stuurden. Pak een melding op zodat je team en de speler weten dat je ermee bezig bent. Sluit ze met een notitie en de speler krijgt opnieuw bericht. |
| **History** | Elke ban, waarschuwing, kick, notitie en personagewijziging, doorzoekbaar. Er is een filter voor bans die nog gelden. |
| **Log** | Wat de rest van het team deed, live. |
| **Server** | Mededelingen, geplande herstarts, tijd en weer in het spel. |

Met `1` t/m `6` wissel je van tabblad en met `/` ga je naar de spelerszoekfunctie. **Esc** verlaat eerst het actieve tekstvak en sluit daarna het menu. Het menu schaalt goed op 1440p en 4K.

De spelerskaart staat naast het menu. Bovenaan zitten de knoppen: bericht, ernaartoe gaan, hierheen halen, terugsturen, meekijken, bevriezen en genezen, dan alles voor [het personage bewerken](#editing-a-character), en dan waarschuwen, kicken, bannen en notitie. Daaronder staan de gegevens (Spell-Box-id, ping, kaart, personage, geld, schooldossier, level, spreuken, IP en positie) en de hele geschiedenis.

Knoppen verschijnen alleen voor wat je rol toestaat. Een moderator ziet bijvoorbeeld geen Ban.

### Wat de speler ziet

- **Waarschuwingen** zijn niet zomaar een chatregel. Er verschijnt een vak midden in het scherm, en de speler moet het een paar seconden uitzitten (`warns.holdSeconds`) en op *Ik begrijp het* klikken. Was hij offline, dan wacht het op hem de volgende keer dat hij joint. In de geschiedenis zie je of hij het gezien heeft.
- **Bevriezen** houdt hem op zijn plek en zet een balkje bovenaan zijn scherm, zodat hij weet waarom.
- **Mededelingen** en **berichten van het team** verschijnen bovenaan het scherm en komen in de chat.
- **Kicks** en **bans** tonen de reden op het verbindingsscherm van het spel. Een ban toont ook zijn id, wanneer hij afloopt, en je link om bezwaar te maken als je die hebt ingesteld.

Dat is allemaal vertaald naar de [taal](/core/languages) van de speler. De teamkant is Engels.

### Meekijken

Je camera glijdt achter de speler aan, waar hij ook gaat. **Backspace** (of nog een keer `/spectate`) stopt het en zet je terug waar je was. Terwijl je meekijkt, kan niemand je zien.

### Noclip

**F8** of `/noclip`. Vlieg door muren:

| Toets | Doet |
| --- | --- |
| W A S D | Bewegen in de richting waar de camera naar kijkt |
| Spatie | Omhoog |
| Ctrl | Omlaag |
| Shift | Snel |
| Alt | Langzaam |

Zolang het aan staat, kan niemand je zien, botst niemand tegen je op en kan niets je pijn doen. Zet je het uit, dan word je neergezet op de grond onder je.

F7 en F8 kun je aanpassen onder Besturing in het spel (onder de naam van je server).

## Het webpaneel

Het webpaneel draait binnen sb-admin zelf. Je hoeft niets anders te installeren.

**Inloggen:** typ `/panel` in het spel. Je krijgt een eenmalige link in de chat (en op je klembord). Open hem in je browser en je bent binnen, zonder wachtwoorden om bij te houden. De allereerste keer, voordat iemand een rol heeft, typ je in plaats daarvan `sbadmin web` in de serverconsole. Dat geeft een code met volledige toegang.

**Openzetten:** het luistert op poort **40125**. Open die poort op je machine (TCP), of zet hem achter een reverse proxy en stel `web.publicUrl` in, zodat de links naar het juiste adres wijzen.

| Pagina | Wat erop staat |
| --- | --- |
| **Dashboard** | Spelers online, een spelersgrafiek van 24 uur, de piek, geheugen, CPU, open meldingen, bans die gelden en de nieuwste teamacties. |
| **Players** | Iedereen die online is. Klik op iemand voor dezelfde kaart als in het spel. Zoeken vindt ook offline accounts, dus je kunt iemand bannen of een notitie geven die er niet is. |
| **Reports** | Hetzelfde als in het spel, met een live badge in de zijbalk. |
| **History** | Elke ban, waarschuwing, kick, notitie en personagewijziging. |
| **Live console** | De serverlog terwijl het gebeurt, en een vak om consolecommando's in te draaien (vraagt `admin.console`). |
| **Staff activity** | Wie wat deed, vanuit het spel, het paneel of de console. |
| **Staff roles** | Wie welke rol heeft. Deel rollen uit of neem ze af (vraagt `admin.roles`). |
| **Server** | Mededelingen doen, over een paar minuten herstarten, iedereen kicken, tijd en weer in het spel. |

Het dashboard, de meldingenteller en de liveconsole krijgen wijzigingen rechtstreeks in de browser, de dashboardcijfers elke 10 seconden. Herhaald opvragen is overbodig.

De **liveconsole** filtert op niveau en tekst, vult opdrachten aan met **Tab** en bewaart je opdrachtgeschiedenis bij herladen. Scrol je omhoog, dan verschijnt een knop voor nieuwe regels zonder dat je terug omlaag springt. In het hele paneel ga je met `/` naar het zoekvak en wissel je met **Alt+1** t/m **Alt+8** van pagina.

Een sessie duurt `web.sessionHours` uur (12). Elke 15 seconden controleert het paneel `admin.panel`. Neem je iemands rol af, dan stopt de toegang bij de volgende controle en sluiten alle bijbehorende livestreams meteen, net als bij afmelden. Inlogpogingen zijn per IP beperkt. Alleen met `admin.ban` zie je IP-adressen en hardware-ID's.

### Hoe het paneel zichzelf beveiligt

- Het paneel controleert `Origin` en `Sec-Fetch-Site` en weigert verzoeken van andere websites, zodat die de sessie van je teamlid niet kunnen gebruiken.
- Stuur wijzigingen als JSON (anders `415`). Boven 64 KB krijg je `413`. Per sessie mag je 120 wijzigingen per minuut doen, daarna krijg je `429` met `Retry-After`.
- Elk antwoord heeft strengere beveiligingsheaders. Begint `web.publicUrl` met `https://`, dan krijgt de sessiecookie het kenmerk `Secure` en stuurt het paneel HSTS.
- Het paneel vertrouwt `X-Forwarded-For` alleen als `web.publicUrl` is ingesteld en het verzoek van dezelfde computer komt (je reverse proxy). Anders gebruikt het het adres dat het zelf ziet.
- De bestanden van het paneel worden met een ETag gecachet en gecomprimeerd verstuurd (Brotli of gzip). Zo opent het ook bij een trage verbinding snel.

::: details Voor wie met de API van het paneel werkt
De livestream stuurt bij verbinding `hello`, daarna `logs` (meerdere consoleregels in plaats van één met `log`), `stats` (dashboardcijfers elke 10 seconden) en `counts` (open meldingen). `GET /api/counts` geeft dezelfde aantallen terug en `GET /api/dashboard?points=N` voegt de laatste `N` punten van de spelersgrafiek toe. In het spel bevatten de callbacks `sb-admin:open` en `sb-admin:refresh` nu ook `latestReports`.
:::

## Een personage bewerken

Open iemands kaart en het midden ervan draait helemaal om zijn personage. Het werkt bij iedereen met een personage in het spel, vanuit het F7-menu of het webpaneel.

| Groep | Knoppen | Recht |
| --- | --- | --- |
| **Character** | Naam en gegevens (voor- en achternaam, heks of tovenaar, geboortedatum, nationaliteit). De personagekeuze slaat het personage op en stuurt de speler terug naar zijn lijst met personages. | `admin.character` |
| **Hogwarts** | Jaar (1 tot 7), afdeling (of ongesorteerd), afstuderen / terug naar Zweinstein, examens (elke SLIJMBAL of PUIST instellen of wissen), afdelingspunten, schoolrol (klassenoudste, hoofdleerling, aanvoerder van het Zwerkbalteam of een die je zelf typt) | `admin.school` |
| **Magic** | Spreuken (er een leren of afnemen), level (een level instellen, of XP geven of afnemen) | `admin.spells`, `admin.level` |
| **Work** | Baan (elke baan in `jobs.json`, elke rang), baan weghalen, in/uit dienst, groep (verschijnt als je bendes hebt ingesteld) | `admin.jobs` |
| **Money & items** | Geld (geven, afnemen of een rekening op een bedrag zetten), voorwerp (geven of afnemen) | `admin.money`, `admin.items` |

Dit zijn teamoverrides, dus de regels van de school en de banen zitten niet in de weg. Je kunt een tweedejaars in jaar 6 zetten, een PUIST opschrijven voor iemand die het examen nooit heeft gedaan, een afgestudeerde terug naar school sturen of een eerstejaars Schouwer maken. Een paar dingen gelden nog wel: de rang van een baan moet bestaan, namen volgen dezelfde regels als in de personage-editor, en afdelingspunten gaan alleen naar gesorteerde leerlingen (ze tellen mee voor de Afdelingsbeker).

Wat elke wijziging eronder doet:

- **Jaar** zet hun lessen over naar de vakken van het nieuwe jaar en begint de telling van lessen naar het volgende jaar opnieuw. Bij een afgestudeerde verandert het alleen het laatste jaar in hun dossier.
- **Afstuderen** beëindigt hun lessen en schoolrollen, net als vertrekken via sb-school. **Terug naar Zweinstein** maakt ze weer leerling in het jaar dat in hun dossier staat. Hun baan en geld blijven zoals ze zijn.
- **Afdeling** gaat via de Indeling, dus alles wat naar `player:sorted` luistert, hoort ervan. Punten die ze verdiend hebben blijven bij hun oude afdeling.
- **Baan weghalen** zet ze terug op de standaardbaan (`jobs.default` in core.json, standaard `unemployed`).
- **Een level instellen** slaat de beloningen voor de level-up over. XP geven speelt de level-up gewoon af.

De speler krijgt bij de meeste wijzigingen een kleine melding op het scherm ("Een teamlid heeft je naar jaar 4 verplaatst"), in zijn eigen taal. Spreuken, afdelingspunten en XP melden zichzelf al.

Elke wijziging wordt twee keer vastgelegd. Hij verschijnt live in het tabblad **Log**, en hij wordt op het dossier van de speler opgeslagen als **edit** met een `E-`-id, met wat het ervoor en erna was (`year 2 → 6`, `Unemployed → Auror · Head Auror`). Zo staat het er na een herstart nog, staat het op zijn kaart naast zijn waarschuwingen en bans, en kan het tabblad History op alleen wijzigingen filteren.

## Bans

```
/ban 4 3d Duping Galleons through the satchel
/ban SB-7KQ2MX perm Hacking
/unban B-7KQ2MX Appeal accepted
```

Tijden zijn `30m`, `6h`, `3d`, `2w`, `1mo` of `perm`. Je kunt iemand die offline is bannen met zijn Spell-Box-id, vanuit de chat of via de zoekfunctie van het webpaneel.

Elke ban, waarschuwing, kick, notitie en personagewijziging krijgt een kort id: `B-` voor bans, `W-` voor waarschuwingen, `K-` voor kicks, `N-` voor notities, `E-` voor wijzigingen. Spelers noemen het als ze bezwaar maken, en `/unban` neemt het aan.

Bans hangen aan het Spell-Box-account. Met `bans.matchHardware` aan (de standaard) hangen ze ook aan het hardware-id van de pc, zodat een nieuw account er niet omheen komt. Duikt een gebande speler op met een nieuw account, dan wordt dat account aan de ban toegevoegd. `bans.matchIp` doet hetzelfde met IP-adressen. Dat staat standaard uit, want mensen delen huizen, studentennetwerken en telefoonproviders.

De servereigenaar kan door niemand anders gekickt, geband of bevroren worden.

## Meldingen

Elke speler kan typen:

```
/report someone is flying a broom through the library
/report 4 keeps casting Depulso at people in Hogsmeade
```

Een nummer vooraan wijst de speler aan. Online teamleden zien de melding meteen in beide panelen. Is er niemand online, dan wordt ze bewaard onder Meldingen en op Start onder **Wachtende meldingen**. De speler hoort wanneer iemand ze oppakt. Een gesloten melding kan niet opnieuw worden gesloten, ook niet door een tweede teamlid. Een wachttijd (`reports.cooldownSeconds`) voorkomt spam.

## Herstarts

`/restartin 15` (of het tabblad Server) telt af en waarschuwt iedereen op het scherm op de minuten in `restarts.warnAt`. Bij nul wordt iedereen opgeslagen en, met `restarts.exit` aan, stopt het serverproces, zodat je host of procesmanager hem weer opstart. `/restartin cancel` blaast het af.

Voor dagelijkse herstarts zet je tijden in `restarts.times`, zoals `["06:00", "18:00"]` (de klok van de server).

## Rollen

Rollen staan in `core.json` van sb-core ([Rechten](/core/permissions)). Standaard:

- `owner` en `admin` kunnen hier alles.
- `moderator` dekt het dagelijkse werk: het menu, spelers, kicken, waarschuwen, notities, geschiedenis, meldingen, berichten, meekijken, bevriezen, teleporteren, genezen, noclip en id's. Geen bans, geld, voorwerpen, personagewijzigingen of serverbediening.

Elk recht dat sb-admin gebruikt, staat op de [rechtenpagina](/reference/permissions).

## Commando's

`<id>` is het sessienummer van de speler (dat ziet hij met `/id`). De meeste commando's nemen ook een Spell-Box-id aan. Bedragen schrijf je als `5g 3s`.

| Commando | Recht |
| --- | --- |
| `/admin` | `admin.panel` |
| `/panel` | `admin.web` |
| `/kick <id> <reason>` | `admin.kick` |
| `/warn <id> <reason>` | `admin.warn` |
| `/ban <id> <time> <reason>` | `admin.ban` |
| `/unban <ban id> [reason]` | `admin.ban` |
| `/note <id> <text>` | `admin.notes` |
| `/dm <id> <message>` | `admin.dm` |
| `/announce <message>` | `admin.announce` |
| `/goto <id>`, `/bring <id>`, `/sendback <id>` | `admin.teleport` |
| `/tp <x> <y> <z>`, `/tpm` (je kaartmarkering) | `admin.teleport` |
| `/spectate [id]` | `admin.spectate` |
| `/freeze <id>` | `admin.freeze` |
| `/heal [id]` | `admin.heal` |
| `/invisible`, `/god` | `admin.ghost` |
| `/ids` | `admin.ids` |
| `/settime <hour> [minute]`, `/setweather <name>` | `admin.world` |
| `/restartin <minutes> [reason]`, `/restartin cancel` | `admin.server` |
| `/givemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/takemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/setmoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/giveitem <id> <item> [count]` | `admin.items` |
| `/takeitem <id> <item> [count]` | `admin.items` |
| `/setyear <id> <1-7>` | `admin.school` |
| `/sethouse <id> <house or none>` | `admin.school` |
| `/setstage <id> student\|graduate` | `admin.school` |
| `/setexam <id> owl\|newt <subject> <O\|E\|A\|P\|D\|T\|none>` | `admin.school` |
| `/removejob <id>` | `admin.jobs` |
| `/setname <id> <first name> <last name>` | `admin.character` |
| `/charselect <id>` | `admin.character` |
| `/getloc [note]` | `admin.getloc` |
| `/noclip` | `admin.noclip` |
| `/report [id] <what happened>` | iedereen |

Geld dat het team geeft, afneemt of instelt, komt in het geldlog met het label admin-toekenning, -afname of -instelling, zodat je het makkelijk kunt onderscheiden van wat spelers verdiend hebben.

Om een baan, een groep of een level vanuit de chat in te stellen, zijn `/setjob`, `/setgang` (sb-jobs) en `/setlevel`, `/givexp` (sb-leveling) er nog gewoon. `/setjob` vanuit de chat checkt de eisen van de baan, de spelerskaart niet.

Regelt sb-school de schooldag, dan neemt zijn klok de tijd bij de volgende tik weer over na een `/settime`.

### `/getloc`

Print waar je staat en welke kant je op kijkt, geschreven zoals de configs van Spell-Box een plek verwachten:

```json
"position": { "x": 1200, "y": -340, "z": 85 }, "yaw": 90
```

Het staat meteen op je klembord, en het komt ook in de serverconsole, met je notitie als je die meegaf. Zo kun je rondlopen en plekken markeren (`/getloc owlery door`, `/getloc three broomsticks bar`) en ze later uit de log kopiëren.

## Serverconsole

```
sbadmin players
sbadmin kick <who> <reason>
sbadmin warn <who> <reason>
sbadmin ban <who> <time> <reason>
sbadmin unban <ban id>
sbadmin bans
sbadmin announce <text>
sbadmin restart <minutes>|cancel
sbadmin web
sbadmin role add <who> <role>
sbadmin role remove <who> <role>
```

`<who>` is een Spell-Box-id, een accountnaam of een sessienummer.

## Config

`config/admin.json` wordt geschreven de eerste keer dat de server start. Elke instelling staat op de [configpagina](/reference/config#sb-admin).

## Voor je eigen resources

Een anticheat, een Discord-bot of wat dan ook kan bannen, waarschuwen en de geschiedenis lezen via de [admin-API](/api/admin). Elke teamactie vuurt ook [`admin:action`](/reference/events#admin) af, en elke melding vuurt `admin:report` af.

## Waar de andere teamcommando's staan

Teamcommando's staan bij de module waar ze bij horen, dus je krijgt alleen die voor wat je draait:

| Voor | Kijk in |
| --- | --- |
| Accounts: ontgrendelen, resetten, ontkoppelen | [sb-core](/modules/sb-core#commands) |
| School: lessen, punten, examens, indeling | [sb-school](/modules/sb-school#commands) |
| Spreuken: leren en vergeten | [sb-spells](/modules/sb-spells#commands) |
| Banen en bendes: `/setjob`, `/setgang` | [sb-jobs](/modules/sb-jobs#commands) |
| Het personagescherm: `/creatorspot` | [sb-characters](/modules/sb-characters#commands) |

Of bekijk ze allemaal op één pagina: [Commando's](/reference/commands).

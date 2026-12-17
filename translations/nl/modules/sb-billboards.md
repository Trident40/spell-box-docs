---
source: 47a1ef1a2a
---

# sb-billboards

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Hang je eigen borden, posters, mededelingen en live borden op waar je maar wilt in de wereld. Alleen voor het team.

Er een plaatsen voelt als bouwen in een survivalgame: open het paneel, kies wat er op het bord komt, klik op **Place in the world**, en een gloeiende gouden omtrek volgt je richtkruis. Hij ligt plat tegen muren, staat rechtop op vloeren en hangt aan plafonds. Draai hem met het scrollwiel, maak hem groter of kleiner, schuif hem een stukje omhoog of omlaag, klik, en hij hangt er voor iedereen. Terwijl je richt zie je ook het echte model met de afbeelding er al op (alleen jij ziet dat).

Onder de motorkap is elk bord een mesh die de server voor iedereen spawnt, en het spel van elke speler schildert de afbeelding erop met de `Billboards`-API van ArcaneMP (1.18.2+). Het materiaal houdt de eigen belichting van het spel, dus het ziet eruit alsof het er hoort.

<figure>
  <img src="/img/billboard-placing.jpg" alt="Een bord plaatsen: de balk met besturing" loading="lazy">
  <figcaption>Een bord plaatsen. De balk zegt waar het aan vastzit en hoe groot het is.</figcaption>
</figure>

## Wat een bord kan tonen

| Soort | Wat het is | Formaten |
| --- | --- | --- |
| **Ontwerp** | Een van de ingebouwde borden, ingevuld vanuit het paneel: Notice (mededeling), Wanted poster (opsporingsposter), Shop sign (winkelbord), de voorpagina van de Daily Prophet (De Ochtendprofeet) en de stand van de House Cup (Afdelingsbeker, live). Ze zijn geanimeerd (kaarslicht op perkament, bladgoud dat het licht vangt, bewegende foto's, zand dat in de afdelingszandlopers stroomt). Vink *Animated* uit voor een stilstaand bord. | - |
| **Afbeeldingslink** | Je eigen afbeelding van internet, via een link. Imgur-paginalinks werken ook (bij een album open je de afbeelding en kopieer je de eigen link daarvan). | PNG, JPEG, **GIF (geanimeerd)**, WebP, SVG, AVIF, BMP. Imgur-`.gifv` en korte `mp4`/`webm`-clips spelen zonder geluid in een lus. |
| **Serverafbeelding** | Een bestand in `sb-billboards/images/` op je server. Herstart de resource nadat je er een hebt toegevoegd. | PNG, JPEG, BMP (dat is wat het spel als gewone textuur laadt, dus hier geen geanimeerde GIF's: gebruik daarvoor een afbeeldingslink) |
| **Webpagina** | Elke `https://`-pagina, live getekend. Niemand kan erop klikken. | Wat de pagina ook doet |

<figure>
  <img src="/img/billboard-designs.jpg" alt="De vijf ingebouwde bordontwerpen" loading="lazy">
  <figcaption>De ingebouwde ontwerpen: Notice, Wanted poster, Daily Prophet, Shop sign en de live House Cup.</figcaption>
</figure>

De vorm van de afbeelding doet ertoe: een afbeelding van 2:1 op een bord van 2:1 ziet er goed uit, een vierkante wordt bijgesneden (of krijgt balken als je *Whole picture* kiest).

## Bordmodellen (lees dit eerst)

Een bord heeft een mesh uit het spel nodig die een afbeelding kan dragen: een bord, een schilderij, een poster. Spell-Box levert zelf geen mesh-paden mee, want ik heb liever dat je er kiest die echt in jouw build bestaan dan dat je op een gok vertrouwt. Het kost tien seconden:

1. `/billboard` → **Models** → **Pick from the world**.
2. Richt op een bord of schilderij dat bij de wereld hoort (een blauw kader laat zien wat je te pakken hebt) en klik.
3. Geef het een naam en klik op **Save model**.

Spell-Box leest de mesh en zijn grootte uit het spel en gokt welke kant hij op kijkt. Komt een geplaatst bord achterstevoren uit, klik dan op **Flip** bij het model; verschijnt de afbeelding niet, probeer dan de andere textuurnamen (`Diffuse Map` op borden, `Diffuse` op schilderijen) of slot 1. Een model repareren verplaatst elk bord dat het gebruikt, dus je hoeft ze nooit opnieuw te doen.

<figure>
  <img src="/img/billboard-model.jpg" alt="Een bordmodel bewerken" loading="lazy">
  <figcaption>Een model gekozen uit de wereld. Flip repareert er een dat achterstevoren uitkomt.</figcaption>
</figure>

Je kunt modellen ook in `config/billboards.json` zetten als je ze in versiebeheer wilt hebben.

## Besturing tijdens het plaatsen

| Toets | Doet |
| --- | --- |
| Linkermuisknop / Enter | Ophangen |
| Shift + linkermuisknop | Ophangen en er nog een van hetzelfde plaatsen |
| Scrollwiel, Q / E | Draaien (houd Shift ingedrukt voor 1°) |
| Z / X | Kleiner / groter |
| R / F | Omhoog / omlaag (Shift voor 1 cm) |
| G | Vastklikken aan oppervlakken aan/uit (uit houdt hem in de lucht voor je) |
| T | Draaiing en hoogte resetten |
| Alt ingedrukt houden | Rondlopen zonder het gereedschap te verlaten |
| Rechtermuisknop / Backspace | Annuleren |

Je personage beweegt niet en spreekt geen spreuken uit terwijl je plaatst (de camera wel), dus klikken schieten geen spreuken op de muur af.

## Het paneel

`/billboard` opent het. **Boards** toont alles wat er hangt, dichtstbijzijnde eerst, met Edit, Move en Take down. Bij **New board** vul je er een in en zie je het live voordat het opgehangen wordt. **Models** is de lijst met meshes die borden kunnen gebruiken.

<figure>
  <img src="/img/billboard-panel.jpg" alt="Het borden-paneel" loading="lazy">
  <figcaption>/billboard: elk bord, dichtstbijzijnde eerst.</figcaption>
</figure>

<figure>
  <img src="/img/billboard-edit.jpg" alt="Een bord bewerken met een live voorbeeld" loading="lazy">
  <figcaption>Een bord bewerken, met een live voorbeeld rechts.</figcaption>
</figure>

## Commando's

| Commando | Wie | Wat |
| --- | --- | --- |
| `/billboard` (ook `/billboards`, `/bb`) | `admin.billboards` | Opent het paneel. Kijk eerst naar een bord en het opent meteen op dat bord. |
| `sbbillboards list` | serverconsole | Elk bord met zijn id |
| `sbbillboards remove <id>` | serverconsole | Haalt er een weg |

De rol `admin` heeft al `admin.*`, dus admins hebben het.

## Config

`config/billboards.json` (bij de eerste start geschreven met de standaardwaarden):

| Instelling | Standaard | Wat het doet |
| --- | --- | --- |
| `maxBoards` | `200` | Maximaal aantal borden op de server. Het spel van elke speler tekent hooguit 256 eigen texturen, over alle resources samen. |
| `allowImageLinks` | `true` | Het team mag afbeeldingen via een link gebruiken. |
| `allowUrls` | `true` | Het team mag externe webpagina's op borden zetten. |
| `streamRange` | `30000` | Spelers binnen deze afstand (cm) krijgen de mesh van een bord. |
| `drawDistance` | `20000` | Voorbij deze afstand (cm) tekenen spelers een bord niet meer. `0` stopt nooit. |
| `webRange` | `3000` | Live borden (ontwerpen, afbeeldingslinks, webpagina's) draaien alleen voor spelers binnen deze afstand (cm). Elk live bord is een kleine browser op de achtergrond, dus houd het bescheiden. Serverafbeeldingen negeren dit. |
| `collision` | `true` | Spelers botsen tegen borden. |
| `ghostMesh` | `true` | Laat degene die plaatst tijdens het richten de echte mesh zien, niet alleen de omtrek. |
| `houseCupSeconds` | `60` | Hoe vaak borden van de Afdelingsbeker de stand checken. `0` zet het uit. |
| `models` | `{}` | Bordmodellen op naam: `{ "mesh", "slot", "parameter", "size": { "width", "height", "depth" }, "pivotUp", "faceYaw", "material"? }` |

Borden en modellen die in het spel gekozen zijn, staan in de database (`sb_billboards`, `sb_billboard_models`). De volledige config-naslag staat op [de configpagina](/reference/config#billboards-json).

## Voor ontwikkelaars

Andere resources kunnen ook borden ophangen, aanpassen en weghalen. Zie [de Billboards-API](/api/billboards).

---
source: f9ae81db8f
---

# sb-inventory

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Je tas, je garderobe en elke hutkoffer en kist in de wereld, allemaal op één scherm. Druk op **I** (andere toets kiezen kan onder Besturing, in het blok met de naam van je server) of typ `/inventory`. Omdat de eigen inventaris van het spel geblokkeerd is, opent I de onze.

<figure>
  <img src="/img/satchel.jpg" alt="De tas, de Spiegel en een schoolkoffer" loading="lazy">
  <figcaption>De tas, de Spiegel, en een schoolkoffer aan de zijkant.</figcaption>
</figure>

Het scherm heeft drie delen:

- **De tas** links. 40 vakken, een gewichtsbalk, je beurs, een zoekvak en tabbladen om op soort te filteren (eten, toverdranken, boeken, kleding...).
- **De Spiegel** in het midden. Een live spiegelbeeld van je personage met een vak voor alles wat je kunt dragen: hoed, gezicht, hals, handschoenen, gewaad, kleding en toverstok. Sleep aan de spiegel om rond te draaien, en wissel tussen ten voeten uit, tot het middel en gezicht.
- **Het zijpaneel** rechts. Wat er bij je in de buurt is: een hutkoffer, een gedeelde kist, of de spullen die iemand op de grond heeft laten liggen. Zet dingen op de lege ruimte om ze daar achter te laten.

Onder de spiegel zit de **sneltoetsbalk**: de eerste vijf vakken van je tas, standaard op **5 6 7 8 9** (1 tot 4 spreken al je spreuken uit). Tik op een toets om te gebruiken wat er in dat vak zit, zonder iets te openen.

## Dingen verplaatsen

| Doe dit | En |
| --- | --- |
| Slepen | Verplaatsen, stapelen of wisselen. Werkt tussen tas, draagvakken, opslag en grond. |
| Shift + slepen | De helft van de stapel verplaatsen. |
| Ctrl + klik | Snel naar de andere kant (tas ↔ opslag, of aantrekken). |
| Dubbelklik | Gebruiken, aantrekken, uittrekken of oppakken. |
| Rechtsklik | Al het andere: gebruiken, dragen, splitsen, geven, laten vallen of voorgoed laten verdwijnen (*Evanesco*). |
| Sneltoets (5 t/m 9) | Met de tas open wijs je een voorwerp aan om het aan dat vak te koppelen. Elders gebruik je wat erin zit. |
| `/` of Ctrl + F | Zoek op naam, soort of beschrijving. Esc wist het veld. |

**Opruimen** naast het zoekveld voegt gelijke stapels samen en sorteert je tas op soort en naam. De snelbalk blijft intact. Het zijpaneel heeft **Alles pakken** voor alles wat past, ook delen van te zware stapels, en **Opruimen**. Bij hutkoffers en kisten voegt **Gelijke opbergen** alle passende spullen uit je tas toe aan bestaande stapels.

Tijdens het slepen toont de gewichtsbalk het resultaat, bijvoorbeeld ‘Ruimte voor nog 2 kg’ of ‘300 g te zwaar’ in rood. Ongeschikte vakken en te zware bestemmingen kleuren rood vóór je loslaat. Bij splitsen of geven kies je een aantal met onder meer **1**, **Helft** en **Alles**.

Wie dezelfde kist of spullen op de grond bekijkt, ziet wijzigingen meteen. Wat je krijgt verschijnt direct in je open tas.

<figure>
  <img src="/img/satchel-menu.jpg" alt="Rechtsklik op een mantel in de tas" loading="lazy">
  <figcaption>Rechtsklik op iets voor de volledige lijst.</figcaption>
</figure>

Alles wordt op de server gecontroleerd. De pagina vraagt alleen; sb-core beslist. Er wordt niets gedupliceerd, hoe snel iemand ook klikt, en bij geven gaat het voorwerp eerst uit jouw tas voordat het bij de ander aankomt (zijn zijn zakken vol, dan komt het meteen terug).

Wie is vastgebonden met Incarcerous ([sb-auror](/modules/sb-auror)), kan in zijn tas kijken maar niets verplaatsen, gebruiken, laten vallen, geven of aantrekken tot hij losgemaakt is. Je eigen resources kunnen hetzelfde checken met `player.metadata.get('restrained')`.

## Kleding is nu een voorwerp

De eigen pagina's Inventaris en Uitrusting van het spel zijn grijs gemaakt (`blockGameMenus`), dus de tas is de enige manier om je aan te kleden. Gewaden, hoeden, sjaals, alles is een echt voorwerp: je kunt het meenemen, ruilen, verkopen en kwijtraken.

De eerste keer dat een personage hiermee speelt, wordt alles wat hij aanheeft omgezet in voorwerpen en hem aangetrokken (`takeWornClothes`), zodat niemand naakt inlogt. Daarna is wat je draagt precies wat er in je draagvakken zit en niets anders. Verandert het spel achter onze rug om je kleding, dan krijg je je eigen kleren weer aan.

Gedragen kleding is standaard **alleen voor de looks** (`gearStats: false`): geen extra verdediging of eigenschappen van een mooie hoed. Zet het op `true` als je de uitrustingsstats van het spel terug wilt.

### wardrobe.json

`config/wardrobe.json` is de lijst met dingen die je kunt dragen. Hij wordt geschreven de eerste keer dat de server start, met een startset (schoolgewaden, afdelingssjaals, een paar hoeden, een bril, handschoenen voor Kruidenkunde enzovoort). Elk item wijst naar een GearID uit het spel:

```json
{
  "robe_traditional": { "label": "Traditional School Robe", "slot": "back", "id": "Back_001", "weight": 900 },
  "scarf_house": { "label": "Striped House Scarf", "slot": "neck", "id": "Neck_001", "weight": 200 }
}
```

De vakken zijn `head`, `face`, `neck`, `hands`, `back` (gewaden en mantels), `outfit` (het uniform of de kleding eronder) en `wand` (een toverstok*stijl*).

Weet je het id niet? Trek het in het spel aan en typ `/wardrobe worn`, of zoek met `/gearids scarf`. Daarna voegt `/wardrobe add neck Neck_014 Woollen Scarf` het voor je aan het bestand toe.

Het spel plakt soms iets achter een id (`/wardrobe worn` kan `Outfit_002_Basic` zeggen). Dat is hetzelfde stuk als `Outfit_002`, en beide schrijfwijzen werken overal. Alles wat iemand draagt en nog niet in het bestand staat, wordt vanzelf toegevoegd, met de echte naam uit het spel ("Common Victorian Garb"), dus je hoeft zelden zelf iets een naam te geven.

Je kunt ook elk voorwerp in `items.json` van sb-core een `gear`-veld geven (`{ "slot": "head", "id": "Head_015" }`), dan wordt het draagbaar. Draagbare dingen stapelen niet.

## Opslag en de grond

Ga staan waar je er een wilt en typ:

```
/stash add gryffindor_trunks 30 personal Your school trunk house=gryffindor stage=student
/stash add ministry_chest 50 shared Evidence locker job=auror
/stash add flat_wardrobe 40 personal Wardrobe stage=adult
```

`personal` betekent dat iedereen op die plek zijn eigen privékoffer krijgt. `shared` is één kist waar iedereen bij kan. `job=` en `house=` beperken hem tot een baan of een afdeling, en `stage=student` of `stage=adult` tot leerlingen of mensen die Zweinstein verlaten hebben (zo blijven slaapzaalkoffers op school en is opslag voor volwassenen voor volwassenen). Combineer ze zoals je wilt. De naam is wat je aan het eind typt, er wordt niets voor je toegevoegd. `/stash list` toont ze, `/stash remove <id>` haalt er een weg (wat erin zit blijft bewaard, dus zet je hem terug met hetzelfde id, dan komt alles terug).

Opslag staat in de database (`sb_stashes` en `sb_stash_items`). De eerste wijziging aan een koffer wordt meteen opgeslagen. Snelle vervolgwijzigingen worden na ongeveer 750 ms samen weggeschreven, ook als je vak voor vak leegt. Bij stoppen bewaart de module alles wat nog wacht. Bij uitloggen worden je eigen koffers opgeslagen en uit het geheugen gehaald. Spullen op de grond verdwijnen na `ground.minutes` minuten zonder aanraking of bij een serverherstart.

## Afbeeldingen van voorwerpen

Voor elk voorwerp probeert de tas, in deze volgorde:

1. `images/<item>.png` in de map van deze resource (zet je eigen erin, git negeert ze)
2. de `image` van het voorwerp uit `items.json`. `cdn:items/drinks/wy_bottle_of_butterbeer.webp` betekent "van de icoon-CDN"
3. voor kleding de bijpassende afbeelding op de icoon-CDN, gekozen op GearID, geslacht en afdeling
4. ons eigen lijnicoontje voor dat vak of die soort voorwerp

De afbeeldingen komen van **[hogwarts-icons](https://github.com/denizwp/hogwarts-icons) door [denizwp](https://github.com/denizwp)**. Heel veel dank aan hen voor het samenstellen en dat we het mogen gebruiken. Ze worden rechtstreeks van hun CDN geladen als de tas opengaat en er wordt niets naar deze repo gekopieerd. Zet `icons.cdn` op `""` als je ze liever niet gebruikt (of laat het naar je eigen mirror wijzen).

## Config

`config/inventory.json`:

| Instelling | Standaard | Wat het doet |
| --- | --- | --- |
| `maxWeight` | `25000` | Hoeveel een personage kan dragen, in grammen. `0` betekent geen limiet. Gedragen kleding telt niet mee. |
| `hotbar` | `5` | Hoeveel van de eerste vakken van de tas de sneltoetsbalk vormen (0 tot 10). |
| `gearStats` | `false` | `false`: kleding is alleen voor de looks. `true`: ze houdt de stats en eigenschappen van het spel. |
| `blockGameMenus` | `true` | Maak de eigen pagina's Inventaris en Uitrusting van het spel grijs. |
| `mirrorLight` | `1.8` | Hoe fel je personage in de Spiegel belicht wordt. `1` is het eigen studiolicht van het spel. |
| `takeWornClothes` | `true` | Zet bij de eerste keer laden van een personage wat hij draagt om in voorwerpen. |
| `giveReach` | `400` | Hoe dichtbij je moet zijn om iets te geven, in cm. |
| `stashReach` | `250` | Standaardbereik voor opslag die met `/stash` is geplaatst, in cm. |
| `icons.cdn` | `"https://cdn.tools.deniz.cyou/icons/"` | Waar afbeeldingen van voorwerpen vandaan komen. `""` zet het uit. |
| `ground.enabled` | `true` | Laat mensen dingen op de grond laten vallen. |
| `ground.reach` | `250` | Hoe dichtbij een stapel moet zijn om hem te zien, in cm. |
| `ground.minutes` | `30` | Onaangeraakte stapels verdwijnen na deze tijd. |
| `ground.slots` | `30` | Hoeveel er in één stapel past. |

## Commando's

| Commando | Wie | Doet |
| --- | --- | --- |
| `/inventory` | iedereen | Open de tas (I doet dat ook). |
| `/give <id> <slot> [count]` | iedereen | Geef iets aan iemand in de buurt. |
| `/stash add\|remove\|list` | `admin.stashes` | Koffers en kisten plaatsen, weghalen en opsommen. |
| `/gearids [filter]` | `admin.items` | De kleding-id's van het spel. |
| `/wardrobe add <slot> <GearID> <label>` | `admin.items` | Maak iets draagbaar. |
| `/wardrobe worn` | `admin.items` | Wat je nu aanhebt, als GearID's. |
| `/wardrobe check` | `admin.items` | Trek de kleding uit je tas opnieuw aan en zeg in de chat precies wat het spel weigerde. |

## Voor ontwikkelaars

Alles wat je toevoegt met `player.items.add` of `sb.items.define` verschijnt vanzelf in de tas. Verplaatsingen per vak zitten ook op de speler: `player.items.at(slot)`, `take(slot, count)`, `put(item, slot)` en `move(from, to, count)` (zie [de speler-API](/api/player#items)).

Heb je de tas zelf nodig, dan exporteert hij dit:

```ts
const inv = Imports('sb-inventory');

inv.equipment(player);              // { back: 'robe_traditional', neck: 'scarf_house' }
inv.equip(player, 12);              // put on what's in satchel slot 12
inv.unequip(player, 'head');        // back into the satchel
inv.weight(player);                 // grams

// A stash your resource opens itself, like a Gringotts vault or a shop's back room
inv.defineStash({ id: 'vault_713', label: 'Vault 713', personal: true, slots: 20 });
await inv.openStash(player, 'vault_713');
inv.closeStash(player, 'vault_713'); // when they walk away from the counter

inv.refresh(player);                // your resource changed their satchel: show it if it's open
await inv.flush();                  // write every trunk that's waiting to be saved
```

Met `refresh(player)` vernieuw je een open tas als je module de inhoud buiten de tas om verandert. `flush()` schrijft alle wachtende wijzigingen weg voordat je bijvoorbeeld zelf `sb_stash_items` leest.

### Een eigen tasscherm bouwen

De pagina gebruikt de servercallbacks `sb-inventory:open`, `move`, `quick`, `use`, `unequip`, `give`, `drop`, `destroy`, `side`, `sort`, `takeAll`, `stow`, `close`. Open met `{ diff: true }` om na elke actie alleen wijzigingen (`delta`) te ontvangen. Zolang het scherm open is stuurt de server ook `inventory:delta` bij een gedeelde kist of ontvangen geld. Zonder die optie bevat elk antwoord nog de hele `view`, zodat oudere schermen blijven werken. Stuur `close` bij sluiten om updates te stoppen.

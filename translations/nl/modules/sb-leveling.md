---
source: b01ca2cf27
---

# sb-leveling

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Elk personage heeft een level, van 1 tot 100, en de enige manier om omhoog te gaan is echt spelen. Niet stilstaan. Spelen.

Eén keer per minuut kijkt Spell-Box of je er echt bij was, en zo ja, dan levert die minuut XP op. Met de standaardconfig is dat ongeveer 4 uur spelen tot level 10, ruim een dag tot 25, zo'n 120 uur tot 50 en 500 uur tot de top. De eerste levels gaan snel, zodat nieuwe spelers het meteen merken. De laatste zijn voor de mensen die zo'n beetje op je server wonen.

## De level-up

Een level-up krijgt een echt moment. Een gouden zegel tekent zich over het scherm, het getal landt met een uitbarsting van vonken en een helder belletje, de camera gloeit een tel goud op, en iedereen in de buurt ziet magie om je heen uiteenspatten. Een nieuwe titel krijgt een eigen stempel, en eventuele beloningen staan eronder.

<figure>
  <img src="/img/level-up.jpg" alt="Het level-up-scherm" loading="lazy">
  <figcaption>Level 24. De vonken nemen de kleuren van je afdeling over.</figcaption>
</figure>

Elk tiende level is een mijlpaal en pakt groter uit: een extra ring, meer licht, afdelingskleuren in de gloed en een lager, voller belletje. Level-ups gebeuren waar je ook bent en nemen nooit de muis of het toetsenbord over, dus niemand blijft midden in een duel in een menu hangen.

<figure>
  <img src="/img/level-up-milestone.jpg" alt="Een mijlpaal-level-up met een nieuwe titel" loading="lazy">
  <figcaption>Level 30, een mijlpaal en een nieuwe titel.</figcaption>
</figure>

Langs de onderrand van het scherm loopt een dunne gouden XP-balk met je level links. Hij gaat opzij als de tas of een ander Spell-Box-scherm open is, en wordt grijs met de melding **Afwezig** als je tijd niet meetelt.

## /level

`/level` opent je pagina: je level en titel, de volgende titel en wanneer die komt, hoe lang het nog duurt tot het volgende level, totaal XP, speeltijd, wat je dit bezoek verdiend hebt, de titelladder en een Eregalerij met de top tien van de server.

De open pagina blijft actueel. Met `1` `2` `3` of de pijltjes wissel je van tabblad, met `Esc` sluit je de pagina. De Eregalerij toont alle titels en kroont de eerste drie. Val je buiten de top tien, dan zie je je plek eronder. Bij recente XP staat de tijd (‘2 min. geleden’). Na afwezigheid zie je ‘Welkom terug’. Snel opeenvolgende XP-meldingen worden samengevoegd.

<figure>
  <img src="/img/level-page.jpg" alt="De /level-pagina" loading="lazy">
  <figcaption>De /level-pagina.</figcaption>
</figure>

<figure>
  <img src="/img/level-titles.jpg" alt="De titelladder" loading="lazy">
  <figcaption>De titels, van Kuiken tot Legendarisch.</figcaption>
</figure>

## Waarom AFK-farmen niet werkt

Elke minuut wordt beoordeeld op twee soorten signalen:

- **Echte acties.** Praten via de microfoon, chatberichten, opdrachten, toveren, voorwerpen gebruiken, deuren of kisten openen, buit verzamelen, emotes, brouwen, kruiden verzorgen, brieven lezen, lessen, gevechten en typen of klikken in elk Spell-Box-scherm (tas, winkel, menu). Een automatische muisbeweger kan dit niet nabootsen.
- **Lichte.** Rondlopen (de server checkt zelf je positie) en rondkijken (de camera die draait).

Een minuut met een echt signaal telt altijd. Een minuut met alleen lichte signalen telt zolang je in de laatste 15 minuten iets echts gedaan hebt (`afk.proofMinutes`). Wie rondvliegt om te verkennen, blijft verdienen. Automatisch tegen een muur oplopen, rondjes rennen, een verzwaarde toets of een jiggler levert na een paar minuten niets meer op.

Drie stille minuten (`afk.awayAfterMinutes`) en je wordt als **afwezig** gemarkeerd. Doe iets echts en je bent meteen terug.

Voor spraak geldt één uitzondering. Een open microfoon bij muziek of tv zendt elke minuut onafgebroken uit. Gebeurt er `afk.proofMinutes` minuten lang niets anders, dan telt spraak pas weer zodra je iets anders doet. Gewone gesprekken met pauzes tellen altijd.

::: details Wat houdt iemand tegen om het vanaf zijn client te faken?
De client stuurt één klein rapport per minuut (hoe lang de camera draaide, hoe lang je bewoog, voice, acties). Beweging telt alleen als de server je ook heeft zien bewegen, elk getal wordt begrensd, rapporten zijn rate-limited en alleen het nieuwste telt. Commando's, voorwerpen gebruiken, lessen en de eigen events van het spel (deuren, buit, spreuken, gevechten) ziet de server rechtstreeks, dus die kun je niet verzinnen.
:::

## Het eigen level van het spel

Het spel heeft zijn eigen level en XP-balk, die in het pauzemenu staan en bepalen hoeveel gezondheid je hebt. Met `native.mirror` aan (de standaard) zet Spell-Box jouw level daar ook op, verdeeld over de kortere ladder van het spel. Een personage op level 100 staat op het hoogste level van het spel, en je gezondheid groeit mee terwijl je klimt. De eigen level-up-banner van het spel blijft stil, zodat je die van ons ziet.

## Beloningen

Geef iets op bepaalde levels via de config:

```json
"rewards": {
  "10": { "purse": "5g", "message": "The Ministry has heard of you." },
  "25": { "items": { "chocolate_frog": 3 } },
  "50": { "gringotts": "100g" }
}
```

Elke beloning wordt één keer gegeven, als het level bereikt wordt, en staat op het level-up-scherm. Leerlingen krijgen `gringotts`-beloningen in hun beurs, omdat ze nog geen kluis hebben. Andere resources kunnen hun eigen beloningen toevoegen met [`onLevelUp`](/api/leveling#onlevelup).

## Banen die een level vragen

Elke baan of bende kan een level eisen met `requires.level`. Zie [banen en bendes](/core/jobs-and-gangs#requirements).

```json
"curse_breaker": {
  "label": "Curse-Breaker",
  "open": true,
  "requires": { "stage": "graduate", "level": 20 },
  "grades": { "0": { "label": "Trainee", "pay": "30g" } }
}
```

## Config

`config/leveling.json`. Elk veld staat in de [config-naslag](/reference/config#leveling-json).

| Instelling | Standaard | Wat het doet |
| --- | --- | --- |
| `maxLevel` | `100` | Het hoogste level. |
| `hoursToMax` | `500` | Uren actief spelen van level 1 tot de top. |
| `curve` | `2` | Hoe steil de klim is. `1` laat elk level even lang duren. Hoger maakt de eerste levels sneller en de late langer. |
| `xpPerMinute` | `10` | XP voor elke actieve minuut. |
| `titles` | Kuiken ... Legendarisch | Titels per level waarop ze beginnen. |
| `afk` | | Wat telt als achter het toetsenbord zitten. |
| `native.mirror` | `true` | Toon het level op de eigen levelbalk van het spel. |
| `celebration` | | De uitbarsting, het geluid, het belletje, de gloed en de aankondigingen voor de hele server. |
| `bar` | `true` | De dunne XP-balk onderaan. |
| `rewards` | `{}` | Beloningen per level. |

## Commando's

| Commando | Wie | Doet |
| --- | --- | --- |
| `/level` | Iedereen | Je levelpagina. |
| `/leveltop` | Iedereen | De top tien in de chat. |
| `/givexp <id> <amount> [reason]` | `admin.leveling` | XP geven. Een negatief bedrag neemt het weg. |
| `/setlevel <id> <level>` | `admin.leveling` | Zet iemand aan het begin van een level. |
| `/levelfx [list \| <number> \| <path>]` | `admin.leveling` | Speel de level-up af op jezelf, met elk effect uit de catalogus van het spel. |

::: tip De uitbarsting kiezen
`celebration.effect` staat standaard op `"auto"`, dat een magisch effect uit de eigen catalogus van het spel kiest. Typ `/levelfx list` om de andere te zien, `/levelfx 4` om er een op jezelf te proberen, en zet het pad dat je mooi vindt in de config.
:::

## Voor ontwikkelaars

De [leveling-API](/api/leveling) geeft XP, past XP aan voordat het binnenkomt, haakt in op level-ups en leest het level van iedereen, online of niet. Events: `player:xpGained`, `player:levelChanged` en `player:awayChanged`.

Het level staat op het personage in de metadata (`leveling`: `{ level, xp, minutes }`), en de tabel `sb_leveling` houdt een kopie bij voor opzoekwerk en de Eregalerij.

Om de minuutcontrole licht te houden krijgt je personage tijd-XP elke vijf minuten. Niveauwisselingen, XP uit `addXp` en aanpassingen door het team gelden meteen, zodat `level` in de metadata klopt voor baaneisen. Bij vertrek wordt je ranglijstregel opgeslagen. Bij het laden telt de hoogste stand, dus tussentijds uitloggen kost niets. De Eregalerij blijft 30 seconden in de cache. Lees XP altijd via `getLeveling().get(player)`, nooit direct uit metadata.

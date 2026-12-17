---
source: eb18e49486
---

# sb-auror

Recht en orde in je stad. Schouwers en de Magische Wetshandhavingspatrouille kunnen mensen vastbinden met Incarcerous, ze bij de arm meenemen, fouilleren, hun toverstok afpakken, en dan in het **Schouwersbureau** beslissen wat er gebeurt: een waarschuwing, een boete, een cel of een tijdje Azkaban. Alles komt op een strafblad dat in de database blijft, en opsporingsposters verschijnen vanzelf op je sb-billboards-borden.

Het heeft [sb-core](/modules/sb-core) nodig. Het wordt een stuk beter met [sb-3rdeye](/modules/sb-3rdeye) (al het handwerk zit daar), [sb-inventory](/modules/sb-inventory) (fouilleren en in beslag nemen), [sb-gringotts](/modules/sb-gringotts) (boetes die uit de kluis komen) en [sb-billboards](/modules/sb-billboards) (opsporingsposters).

## Wie mag wat

Standaard zijn twee banen uit `jobs.json` wetshandhaving. Elke bevoegdheid gaat open bij een rang, en je kunt ze allemaal verschuiven in `config/auror.json`:

| Bevoegdheid | Schouwersbureau | Magische Wetshandhavingspatrouille |
| --- | --- | --- |
| Vastbinden, meevoeren, fouilleren, cellen, boetes, strafbladen | Schouwer in opleiding (0) | Patrouilletovenaar (0) |
| Een toverstok afpakken | Schouwer in opleiding (0) | Senior Patrouilletovenaar (1) |
| Naar Azkaban sturen | Schouwer (1) | nooit |
| Arrestatiebevelen uitvaardigen | Senior Schouwer (2) | Patrouillekapitein (2) |
| Een zaak gratie verlenen | Hoofd van het Schouwersbureau (3) | nooit |

Agenten moeten in dienst zijn (`/duty`), tenzij je `dutyRequired` uitzet. De hoogste rang van elke dienst is de baas, dus die neemt aan, ontslaat en promoveert via het gewone [baasmenu](/modules/sb-jobs#running-a-workplace).

## Op straat

Richt het derde oog op iemand binnen bereik:

- **Incarcerous (vastbinden)**: een korte spreuk, dan touwen. Ze kunnen niet lopen, geen spreuken uitspreken en niet aan hun tas komen. Loggen ze vastgebonden uit, dan komen ze vastgebonden terug op dezelfde plek.
- **Relashio (losmaken)**: de touwen gaan eraf.
- **Bij de arm meenemen**: ze lopen achter je aan tot je loslaat.
- **Fouilleren**: je ziet hun beurs en tas. Smokkelwaar (standaard een Vervloekt voorwerp) kun je in beslag nemen als bewijs. Hogere agenten kunnen alles in beslag nemen.
- **Toverstok in beslag nemen / Toverstok teruggeven**: geen toverstok, geen spreuken.
- **Dossier aanleggen / Strafblad bekijken**: springt meteen naar het bureau met die persoon al gekozen.

Wie vastgebonden is, kan op **Spatie** drukken om te spartelen. Dat duurt een paar seconden en lukt één keer op de vijf, met een pauze ertussen. Niemand kan spartelen terwijl hij wordt meegevoerd. Agenten in dienst in de buurt (binnen 50 m) horen het als iemand loskomt. Vind je het niks? Zet `restrain.struggle` op `false`.

Er zijn ook commando's, voor als het oog niet handig is: `/incarcerous <id>`, `/relashio <id>`, `/escort <id>`, `/search <id>`, en `/backup`, dat een Patronus stuurt naar elke agent in dienst en een markering op hun kaart zet.

## Het Schouwersbureau

**F5** (of `/auror`) opent het voor agenten. Spelers kunnen de toets verplaatsen onder Besturing in het spel.

- **Dossier**: kies de verdachte (iedereen in de stad, of een citizen-id voor iemand die er niet is), vink de aanklachten aan, voeg notities toe en kies: waarschuwing, boete, cel of Azkaban. De boete en de tijd worden opgeteld uit de aanklachten. Boetes gaan eerst uit de beurs en daarna uit de kluis. Wat ze niet kunnen betalen, wordt bij de zaak genoteerd.
- **Gezocht**: open arrestatiebevelen als perkamenten posters. Vaardig een nieuw bevel uit met een reden en eventueel een beloning, of trek er een in. Een zaak tegen iemand indienen voert zijn arrestatiebevelen uit.
- **Strafbladen**: elke zaak en elk arrestatiebevel van een persoon, met het totaal aan boetes en straffen in Azkaban. Hoofden van het bureau kunnen hier gratie verlenen voor een zaak: die blijft in het dossier, gemarkeerd als gratie verleend, en laat de persoon vrij als hij nog vastzit.
- **Hechtenis**: iedereen in een cel of in Azkaban, hoe lang ze nog hebben, en een knop om ze eerder vrij te laten.

## Cellen en Azkaban

De tijd loopt alleen af terwijl de gevangene in de stad is, dus niemand zit zijn straf uit door uit te loggen. Wie te ver wegdwaalt, wordt teruggehaald. Als de tijd om is, worden ze vrijgelaten bij het vrijlatingspunt.

Het team stelt de plekken in het spel in. Ga staan waar je het wilt hebben en typ:

```
/aurorplace azkaban                 where Azkaban prisoners are kept
/aurorplace release                 where people are let out
/aurorplace cell <name> [label]     a holding cell (add as many as you like)
/aurorplace remove <name>
/aurorplace list
```

Zolang Azkaban en een vrijlatingspunt niet bestaan, stuurt het bureau er niemand heen en zegt het dat ook. Een cel wordt de leegste die er is.

Teamleden met `admin.auror` krijgen ook `/release <id>` (uit hechtenis, touwen eraf, toverstok terug) en `/clearrecord <id or citizen id>` (verleent gratie voor elke zaak op het strafblad en sluit de arrestatiebevelen).

## Opsporingsposters

Draait sb-billboards, dan toont elk bord met `wanted` in de naam de open arrestatiebevelen als posters, en een mededeling dat niemand gezocht wordt als er geen zijn. Verander het woord met `billboards.match`.

## Config

`config/auror.json` wordt geschreven de eerste keer dat de server start. De instellingen die je waarschijnlijk aanraakt staan hieronder, en elk veld staat in de [config-naslag](/reference/config#auror-json).

| Instelling | Standaard | Wat het doet |
| --- | --- | --- |
| `key` | `"f5"` | Opent het bureau. F9 en F12 kunnen niet. |
| `dutyRequired` | `true` | Alleen werken als je in dienst bent. |
| `forces` | auror, mlep | Welke banen wetshandhaving zijn en bij welke rang elke bevoegdheid opengaat. |
| `reach` | `250` | Hoe dichtbij je moet zijn voor het handwerk, in cm. |
| `restrain.castMs` | `1500` | Hoe lang Incarcerous duurt. |
| `restrain.struggle` / `breakChance` / `struggleCooldown` | `true` / `0.2` / `30` | Je los spartelen. |
| `restrain.keepOnLogout` | `true` | Uitloggen maakt je niet los. |
| `search.contraband` | `["dark_artefact"]` | Voorwerpen die elke agent in beslag kan nemen. |
| `search.seizeAnythingFrom` | `2` | Rang die alles in beslag kan nemen. `-1` voor niemand. |
| `cells.maxMinutes` / `defaultMinutes` | `15` / `5` | Grenzen voor de cel. |
| `azkaban.maxMinutes` | `60` | Langste straf in Azkaban. |
| `fines.max` | `"1000g"` | Hoogste boete voor één zaak. |
| `fines.mode` | `"vanish"` | `"vanish"` haalt boetes uit het spel, `"treasury"` bewaart ze in een schatkist van het Ministerie die het bureau kan zien. |
| `fines.fromVault` | `true` | Haal de rest bij Goudgrijp als de beurs leeg is. |
| `charges` | 12 aanklachten | Elke aanklacht met zijn boete en minuten Azkaban. Voeg je eigen toe. |
| `warrants.maxReward` | `"500g"` | Hoogste beloning op een arrestatiebevel. |
| `billboards.enabled` / `match` | `true` / `"wanted"` | Posters op sb-billboards-borden. |
| `backup.seconds` | `180` | Hoe lang een markering voor versterking op de kaart blijft. |

## Voor ontwikkelaars

Andere resources komen bij dit alles via [`getAuror()`](/api/auror): checken of iemand vastgebonden is, een zaak indienen, een arrestatiebevel uitvaardigen, een strafblad lezen. De [events](/reference/events#auror) vertellen je wanneer iemand vastgebonden, aangeklaagd, opgesloten of vrijgelaten wordt.

Elke actie van een agent komt ook in het activiteitenlog van [sb-admin](/modules/sb-admin) terecht, via [`getAdmin().log()`](/api/admin#log).

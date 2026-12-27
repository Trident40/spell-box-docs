---
source: dbdda2ab43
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

Agenten moeten dienst hebben (`/duty`), tenzij je `dutyRequired` uitzet. De hoogste rang van elk korps geeft leiding en kan mensen aannemen, ontslaan en bevorderen via de gewone [baaspagina](/modules/sb-jobs#running-a-workplace) (`/boss`) of **Personeel** op het Schouwershoofdkwartier.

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

**F5** (of `/auror`) opent het voor agenten. Je kunt de toets bij de spelbesturing wijzigen. Met **1** tot **5** wissel je van pagina, met **/** zoek je, met **Enter** bevestig je een dialoog en met **Esc** sluit je die.

- **Dossier**. Kies een verdachte in de stad of vul voor iemand die er niet is een burger-ID of zaaknummer in. Vink aanklachten aan, maak aantekeningen en kies een waarschuwing, boete, cel of Azkaban. De boete en beide celstraffen tellen mee bij elk vinkje. Pas na controle van het **strafblad met de uitspraak** leg je de zaak vast. Ook bij afwezigheid gaat de boete eerst uit de beurs, dan uit de kluis, zo nodig uit beide. De restschuld komt in het dossier. Afwezigen kun je waarschuwen of beboeten. Voor opsluiting krijg je de optie **Geef in plaats daarvan een arrestatiebevel uit**.
- **Gezocht**: open arrestatiebevelen als perkamenten posters. Vaardig een nieuw bevel uit met een reden en eventueel een beloning, of trek er een in. Een zaak tegen iemand indienen voert zijn arrestatiebevelen uit.
- **Strafbladen**. Zoek ook afwezigen op naam, burger-ID, zaaknummer of nummer van het arrestatiebevel. Je ziet alle zaken en bevelen met totalen voor boetes, openstaande bedragen en straffen in Azkaban. De leiding kan gratie verlenen. De zaak blijft als zodanig gemarkeerd staan en wie nog vastzit komt vrij.
- **Hechtenis**: iedereen in een cel of in Azkaban, hoe lang ze nog hebben, en een knop om ze eerder vrij te laten.
- **Personeel** (alleen de korpschef). Je ziet wie er in de stad is met rang en dienststatus. Wijzig de rang van ondergeschikten, ontsla ze of bied iemand ter plaatse de laagste rang aan. Die antwoordt op het eigen scherm. De gewone functie-eisen gelden en [sb-jobs](/modules/sb-jobs) moet draaien.

## Cellen en Azkaban

De straftijd loopt alleen in de stad, dus uitloggen helpt niet. Wie te ver afdwaalt wordt teruggehaald en krijgt bericht. Na afloop kom je op het vrijlatingspunt. Bij vervroegde vrijlating tijdens afwezigheid (gratie, **Hechtenis**, `/release`) kom je daar bij terugkeer met je toverstok.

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

Het kantoor gebruikt servercallbacks. Versie 0.2.35 voegt `sb-auror:search`, `sb-auror:promote`, `sb-auror:dismiss` en `sb-auror:recruit` toe en geeft bij een strafblad ook `online` en `totals` terug. Twee migraties draaien automatisch. `006_lookups` indexeert de zoekfunctie en opsporingslijst, `007_pending` onthoudt vrijlatingen bij afwezigheid.

Elke actie van een agent komt ook in het activiteitenlog van [sb-admin](/modules/sb-admin) terecht, via [`getAdmin().log()`](/api/admin#log).

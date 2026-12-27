---
source: 6bc6db8e11
---

# sb-shops

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Toonbanken waar spelers naartoe lopen en hun Galjoenen uitgeven. Er zijn drie soorten:

- **Winkels van het Ministerie.** Het team zet ze neer en vult de schappen vanuit een prijslijst. De voorraad raakt nooit op en het geld verdwijnt uit de economie, dus ze zijn handig voor de basis: snoep, perkament, een Wiggenweld-drank of twee.
- **Vakwinkels.** Gerund door een baan uit `jobs.json` (de Apotheker, De Drie Bezemstelen, de Toverstokmaker). Iedereen met die baan vult de schappen vanuit zijn tas, de hogere rangen bepalen de prijzen en de baas strijkt de opbrengst op. Op het tabblad **Personeel** aan de toonbank kan de baas aannemen, bevorderen, terugzetten en ontslaan volgens dezelfde regels als op de pagina `/boss` van sb-jobs.
- **Aktewinkels.** Lege panden met een akte die te koop is. Wie hem koopt wordt de **Eigenaar**: die vult de winkel, bepaalt de prijzen, neemt zelf personeel aan en houdt de kassa. Hij kan de akte voor een prijs aan iemand anders doorgeven, of hem terugverkopen aan het Ministerie.

Elke verkoop in een vak- of aktewinkel gaat in de eigen kassa van de winkel, min de handelsheffing van het Ministerie (standaard 5%). De kassa heeft een kasboek, zodat de eigenaar kan zien wie wat verkocht heeft en wie er geld uit haalde.

## Aan de toonbank

Houd linker Alt ingedrukt en kijk naar de toonbank (sb-3rdeye), of ga ervoor staan en typ `/shop`.

| Optie | Wie ziet hem |
| --- | --- |
| Schappen bekijken | Iedereen (niet bij lege panden) |
| Aan de winkel verkopen | Iedereen, als de winkel iets inkoopt |
| Achterkamer | Het personeel van de winkel, en teamleden met `admin.shops` |
| Akte lezen | Iedereen, bij panden die te koop zijn |

De toonbankpagina heeft tabbladen voor alles wat je mag doen: **Schappen** (een mandje, betalen uit je beurs of je kluis bij Goudgrijp), **Inkoop**, **Achterkamer** (voorraad uit je tas, prijzen, de inkooplijst, het bordje Open/Gesloten), **Kassa**, **Personeel** en **Akte**.

Prijzen zie je in gouden Galjoenen, zilveren Sikkels en bronzen Knoeten. Het prijsveld schrijft je invoer uit (‘5 Galjoenen, 3 Sikkels’) vóór je opslaat.

Klik op een artikel voor één in je mand, Shift-klik voor vijf en rechtsklik om er één terug te leggen. Elke regel heeft **−** / **+** en een aantalveld. Je ziet hoeveel je overhoudt of tekortkomt. **Inkoop** heeft dezelfde keuzeknoppen plus **Alles**. De verkoopknop toont je opbrengst.

Met `1` tot `6` wissel je van tabblad, `/` doorzoekt de schappen en `Esc` sluit de toonbank. Alle bezoekers zien aankopen, verkopen en aanvullingen meteen in de schappen.

<figure>
  <img src="/img/shop-shelves.jpg" alt="De toonbank: schappen en een mandje" loading="lazy">
  <figcaption>De toonbank. Vul een mandje en betaal uit je beurs of je kluis.</figcaption>
</figure>

<figure>
  <img src="/img/shop-stock.jpg" alt="De achterkamer: voorraad uit je tas" loading="lazy">
  <figcaption>De achterkamer. Zet spullen uit je tas in de schappen en bepaal de prijzen.</figcaption>
</figure>

## Wie mag wat

| | Winkelhulp | Winkelier | Bedrijfsleider | Eigenaar / baas |
| --- | --- | --- | --- | --- |
| Voorraad in de schappen zetten en terugpakken | ✓ | ✓ | ✓ | ✓ |
| Prijzen en de inkooplijst instellen, het bordje omdraaien | | ✓ | ✓ | ✓ |
| De kassa en het kasboek bekijken, geld storten | | | ✓ | ✓ |
| Aannemen, bevorderen, terugzetten, ontslaan (onder eigen rang) | | | ✓ | ✓ (vakbazen via sb-jobs) |
| Geld uit de kassa halen, de akte doorgeven of verkopen | | | | ✓ |

Bij vakwinkels komen de rangen van de baan: rang 0 is winkelhulp, hogere rangen zijn winkeliers en de `isBoss`-rang van de baan is de baas. Teamleden met `admin.shops` kunnen de schappen en het personeel van elke winkel beheren, maar niemands kassa leeghalen.

Nieuw personeel begint als Winkelhulp en moet het aanbod aanvaarden. Iedereen kan opzeggen via Personeel. In vakwinkels kunnen hulpen alleen de lijst bekijken en zelf opzeggen.

Elke verkoop, uitbetaling of wijziging van een akte wordt samen met de boeking in één transactie opgeslagen. Zo kloppen kas en geschiedenis altijd. Per akte kan één aanbod openstaan.

<figure>
  <img src="/img/shop-till.jpg" alt="De kassa en het kasboek" loading="lazy">
  <figcaption>De kassa. Elke verkoop, de heffing, en wie er geld uit haalde.</figcaption>
</figure>

## Aan een winkel verkopen

Via de inkooplijst haken ambachten en brouwen aan: iemand brouwt tien Edurusdranken, verkoopt ze aan de Apotheker voor de prijs die die biedt, en de Apotheker zet ze in de verkoop. De winkel betaalt uit zijn kassa (winkels van het Ministerie betalen uit het niets), en een regel kan een limiet hebben ("wil er 10") of elke hoeveelheid aannemen.

<figure>
  <img src="/img/shop-deed.jpg" alt="Een winkelakte die te koop is" loading="lazy">
  <figcaption>Een leeg pand. Lees de akte en hij is van jou voor de prijs die erop staat.</figcaption>
</figure>

## Commando's

| Commando | Wat |
| --- | --- |
| `/shop` | Opent de toonbank waar je bij staat |
| `/myshops` | De winkels waar je werkt. Bedrijfsleiders en hoger kunnen overal bij de kassa en het personeel |
| `/shopadmin create` | Zet een winkel neer waar je staat (vraagt de soort, de prijslijst, de baan of de aktenprijs, en de naam) |
| `/shopadmin list`, `open <id>` | Elke winkel; open de achterkamer van elke winkel, waar je ook bent |
| `/shopadmin move <id>`, `rename <id> <name>`, `reach <id> <cm>`, `price <id> <amount>` | Pas een winkel aan die in het spel is neergezet |
| `/shopadmin setowner <id> <player>`, `evict <id>` | Geef iemand een akte, of neem hem terug (hij krijgt de kassa en de volledige aktenprijs, de schappen worden leeggemaakt) |
| `/shopadmin remove <id>` | Haal een winkel weg (zet eerst de Eigenaar eruit) |

Alle `/shopadmin`-commando's hebben het recht `admin.shops` nodig.

## Config

`config/shops.json`. Elk veld staat in de [config-naslag](/reference/config#shops-json).

| Instelling | Standaard | Wat het doet |
| --- | --- | --- |
| `levy` | `0.05` | Het deel van het Ministerie van elke verkoop in vak- en aktewinkels (0 tot 0.5). `0` zet het uit. |
| `deedRefund` | `0.5` | Hoeveel van de aktenprijs het Ministerie terugbetaalt als een Eigenaar zijn winkel verkoopt. |
| `maxDeeds` | `1` | Hoeveel aktes één personage kan hebben. |
| `reach` | `300` | Hoe dicht je bij de toonbank moet staan, in cm. |
| `maxPrice` | `"10000g"` | Het meeste wat iets mag kosten. |
| `maxListings` | `40` | Regels in de schappen van een winkel (en op de inkooplijst). |
| `defaultDeedPrice` | `"500g"` | Wat een nieuwe akte kost als het team niets opgeeft. |
| `catalogues` | Honeydukes, the Three Broomsticks, Scrivenshaft's, J. Pippin's Potions | Prijslijsten voor winkels van het Ministerie: `{ "label": "...", "items": { "chocolate_frog": "7s" } }`. |
| `shops` | `[]` | Winkels die in de config staan in plaats van in het spel neergezet: `{ "id", "label", "kind", "spot": { "area", "x", "y", "z" }, "catalogue" \| "job" \| "deedPrice", "reach" }`. Gebruik `/getloc` bij de toonbank voor de plek. |

Prijzen kunnen in Galjoenen, Sikkels en Knoeten: `"1g 2s 10k"`, `"7s"`, of een gewoon getal Galjoenen.

De standaardprijslijsten verkopen een paar dingen die niet in `items.json` van sb-core staan, dus sb-shops voegt ze toe: Bertie Botts Smekkies in Elke Smaak, Pepermuisjes, Zure lolly's, Kieuwkruidwater, een Inktfles, en Edurus- en Maximadrank. Een voorwerp met dezelfde naam in jouw `items.json` wint altijd.

## Voor ontwikkelaars

Andere resources kunnen schappen vullen, in kassa's storten, een verkoop tegenhouden of een prijs aanpassen. Zie de [winkel-API](/api/shops) voor de `shops`-export, en de [eventnaslag](/reference/events#shops) voor `shop:purchased`, `shop:sold` en `shop:deedChanged`.

Voor je eigen toonbank stuurt de server `shops:refresh` met de nieuwe weergave naar iedereen met die winkel open zodra schappen, kas of personeel veranderen.

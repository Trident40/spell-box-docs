---
source: 0a48a7521c
---

# sb-owlpost

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Uilen bezorgen brieven en pakjes van het ene personage bij het andere, ook als de ontvanger er even niet is.

Voor Uilenpost moeten `sb-core` en `sb-ui` draaien. Voeg `sb-inventory` toe voor pakjes en `sb-3rdeye` om de post in elk kantoor rechtstreeks bij de balie te openen.

Druk op **O** of gebruik `/owl` of `/letters` om Uilenpost te openen. Leerlingen en afgestudeerden kunnen overal lezen en schrijven. Je kunt de toets wijzigen onder Besturing.

Met `/me` vind je je eigen burger-id. Je krijgt alleen suggesties voor mensen met wie je al brieven hebt uitgewisseld.

Met een burger-id kun je een brief sturen naar iemand die niet online is. Je kunt ook de volledige naam invoeren van iemand die nu speelt of van een correspondent uit je bewaarde brieven. De spelling moet precies kloppen, maar hoofdletters maken niet uit. Zijn er twee personen met dezelfde naam, gebruik dan de burger-id op de papieren van de ontvanger. Met *Beantwoorden* gaat je antwoord naar de id van de afzender.

Een brief kost 3 Sikkels uit je beurs. Bij een uilenpostkantoor kun je maximaal vier stapels uit je tas meesturen. Je betaalt dan 12 Sikkels voor het pakje in plaats van de portokosten voor de brief. Open de brief waar je maar wilt en kies **Pakje ophalen**. Maak eerst ruimte voor het hele pakje. Haal het op voordat je de brief verwijdert.

Tijdens het spelen kondigt een uil elke bezorging aan. Als je terugkomt, krijg je één melding met het aantal ongelezen brieven in je uilenvleugel. Bij 50 brieven maakt de oudste gelezen brief zonder pakje plaats voor nieuwe post. Is er geen geschikte brief, dan houdt de afzender het portogeld en de voorwerpen.

## Commando's

| Commando | Bevoegdheid | Wat het doet |
| --- | --- | --- |
| `/owl` | Iedereen in het spel | Opent Uilenpost. |
| `/letters` | Iedereen in het spel | Hetzelfde als `/owl`. |
| `/owlpost add <label>` | `admin.owlpost` | Plaats een kantoor waar je staat. |
| `/owlpost remove <id>` | `admin.owlpost` | Verwijder een kantoor dat de staf heeft geplaatst. |
| `/owlpost list` | `admin.owlpost` | Toon alle kantoren met hun id's. |

## Een kantoor opzetten

**Standaard zijn er geen kantoren.** Geef de staf `admin.owlpost` om kantoren te beheren.

- Ga bij de balie staan en voer `/owlpost add West Tower` uit.
- Met `/owlpost list` zie je de namen en id's.
- Met `/owlpost remove <id>` verwijder je een kantoor dat de staf heeft geplaatst.

Kantoren die de staf plaatst, blijven in de database bewaard. Ze verschijnen naast de kantoren die je in `config/owlpost.json` opgeeft. Wil je een kantoor uit dat bestand verwijderen, pas dan het bestand aan. De stafcommando's laten het ongemoeid.

## Instellingen

| Optie | Standaard | Wat het doet |
| --- | --- | --- |
| `postage.letter` | `"3s"` | Portokosten voor een brief zonder pakje. |
| `postage.parcel` | `"12s"` | Portokosten voor een brief met een pakje. |
| `limits.subject` | 60 | Maximaal aantal tekens in het onderwerp. |
| `limits.body` | 1200 | Maximaal aantal tekens in een brief. |
| `limits.inbox` | 50 | Aantal brieven per personage voordat er ruimte wordt gemaakt. |
| `limits.perMinute` | 4 | Aantal brieven dat een personage per minuut kan versturen. |
| `office.radius` | 250 | Afstand tot de balie in centimeters. |
| `parcel.maxStacks` | 4 | Maximaal aantal stapels uit je tas dat een uil kan dragen. |
| `offices` | `[]` | Kantoren die de servereigenaar heeft ingesteld. |

```json
{
  "postage": { "letter": "3s", "parcel": "12s" },
  "limits": { "subject": 60, "body": 1200, "inbox": 50, "perMinute": 4 },
  "office": { "radius": 250 },
  "parcel": { "maxStacks": 4 },
  "offices": []
}
```

Gebruik `0` voor gratis verzending. De straal is in centimeters. Elk kantoor heeft een unieke id, een naam, een gebied en coördinaten nodig. Vervang bijvoorbeeld de lege lijst door een array met `{ "id": "west", "label": "West Tower", "area": "Overland", "x": 100, "y": 200, "z": 300 }` en vul je eigen coördinaten in.

## Server-API

```ts
import { getOwlPost } from '@spellbox/sdk';

const post = getOwlPost();
if (post) {
  const result = await post.send({
    from: { name: 'Ministry' }, to: player.citizenId,
    subject: 'Your licence', body: 'Your licence is ready for collection.'
  });
  if (!result.ok) console.warn(result.reason);
  const unread = await post.unread(player.citizenId);
}
```

De export `owlPost` accepteert de id van de ontvanger, de brieftekst en eventueel een onderwerp en een afzender (burger-id of `{ name }`). Laat je de afzender weg, dan verstuurt het uilenpostkantoor de brief. Alleen een personage kan als afzender antwoorden ontvangen. Via het optionele veld `items` geef je voorwerpen in de vorm `{ name, count, metadata? }`. Gebruik hiervoor alleen betrouwbare servergegevens. Systeempost kost geen porto en slaat de controle bij het kantoor en de verzendlimiet per minuut voor spelers over. De maximale tekstlengte en het maximale aantal stapels gelden wel. Als er geen gelezen brief weg kan, mag een systeembrief boven de limiet van het postvak uitkomen.

De gedeelde eventbus stuurt na het opslaan `owlpost:sent(fromIdOrNull, toId, letterId)` en bij bezorging in het spel of bij de melding tijdens het laden van het personage `owlpost:delivered(toId, unreadCount)`.

## Gegevensopslag

Voordat Uilenpost een pakje opslaat, haalt het de voorwerpen uit de tas en vraagt het om het personage op te slaan. Bij het ophalen reserveert het eerst de rij in de database en voegt het daarna de voorwerpen toe. Zodra die transactie is vastgelegd, wordt het personage opgeslagen. Mislukt de overdracht, dan worden gedeeltelijke wijzigingen teruggedraaid. Het opslaan van het personage en de transactie voor de brief zijn afzonderlijke bewerkingen. Bij een crash ertussen kunnen voorwerpen verloren gaan. Als het opslaan van het personage mislukt en de kern het later opnieuw probeert, kan er nog een oudere versie van de tas op schijf staan. Maak altijd tegelijk een back-up van de tabellen voor personages en Uilenpost.

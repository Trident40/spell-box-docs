---
source: a422737257
---

# sb-core

<div class="api-meta"><span class="tag">Verplicht</span><span class="tag server">Server</span><span class="tag client">Client</span></div>

Het hart van Spell-Box. Het beheert accounts, personages, geld, voorwerpen, de lijsten met banen en bendes, rechten en de database, en het deelt de API uit waar elke andere `sb-*`-resource (en de jouwe) op gebouwd is.

Zelf tekent het maar één ding, het [foutvak](/core/error-box), en het voegt weinig gameplay toe. Dat is expres: de schermen, de school, lonen en de teamtools zitten elk in hun eigen resource, zodat je ze allemaal kunt vervangen.

Elk onderdeel heeft een eigen pagina in [Hoe de kern werkt](/core/overview). Deze pagina is het snelle naslagwerk.

## Wat het doet

- Geeft elke speler een [Spell-Box-account](/core/accounts) en een sessienummer, en controleert zijn login.
- Laadt, bewaart en maakt [personages](/core/characters), en handhaaft de regels eromheen.
- Verschuift [geld](/core/money) en logt elke munt.
- Is eigenaar van de [voorwerpenlijst](/core/items) en de vakjes van elk personage.
- Is eigenaar van de lijsten met [banen en bendes](/core/jobs-and-gangs) en controleert de eisen.
- Controleert [rechten](/core/permissions).
- Draait de [eventbus, callbacks en commando's](/core/events-and-callbacks).
- Beslist [wie de muis en het toetsenbord heeft](/core/focus-manager).
- Toont scriptfouten van elke resource in een [rood vak met een rapport dat je kunt kopiëren](/core/error-box).
- Maakt verbinding met [de database](/core/database) en draait migraties.

## Config

Vier bestanden in `sb-core/config/`. Alle details staan in het [configoverzicht](/reference/config#sb-core).

| Bestand | Wat erin staat |
| --- | --- |
| `core.json` | Database, het inlogscherm, talen, het foutvak, de serverteller, limieten voor personages, startgeld en beginfase, geldrekeningen, de standaardbaan, rollen en eigenaren. |
| `items.json` | Elk voorwerp: label, gewicht, of het stapelt en of het gebruikt kan worden. |
| `jobs.json` | Banen, hun rangen en loon, en wat je nodig hebt om ze te krijgen. |
| `gangs.json` | Hetzelfde idee als banen, maar dan voor bendes. |

`sb-core` overschrijft deze bestanden nooit als ze eenmaal bestaan. Maak je er een stuk, dan vertelt het je bij het starten van de server precies welk veld fout is.

## Commando's

| Commando | Wie | Doet |
| --- | --- | --- |
| `/help` | Iedereen | Elk commando dat je mag gebruiken, uit elke resource. |
| `/id` | Iedereen | Je sessienummer en Spell-Box-id. |
| `/me` | Iedereen met een personage | Je personage in één oogopslag. |
| `/language [code]` | Iedereen | Kies de [taal](/core/languages) waarin Spell-Box tegen je praat. Werkt ook op het inlogscherm. |
| `/sbaccount info\|unlock\|reset\|unlink <who>` | `admin.accounts` | [Accounttools](/core/accounts#staff-tools). |
| `/errors` | Iedereen | Opent het [foutenlogboek](/core/error-box). **F10** doet hetzelfde. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | Een onschuldige testfout, om het [foutvak](/core/error-box) aan het werk te zien. |

### Serverconsole

| Commando | Doet |
| --- | --- |
| `spellbox save` | Slaat meteen alle actieve personages met onopgeslagen wijzigingen op en meldt aantal en duur. |
| `spellbox stats` | Actieve spelers, wachtrijen voor opslaan en geldlog, bijgehouden limietgroepen en geheugengebruik. |
| `spellbox players` | Toont wie er in het spel is, met sessienummers. |
| `sbaccount info\|unlock\|reset\|unlink <who>` | Dezelfde accounttools als in het spel. |
| `sbcheck [session]` | Vraagt het spel van spelers [wat hun muis en toetsenbord heeft](/core/focus-manager#when-a-cursor-does-get-stuck-sbcheck). |
| `sberrors [ref]` | De laatste [fouten](/core/error-box), of één volledig. |

## Wat je in de console ziet

Naast fouten houdt sb-core kort bij wat er op de server gebeurt.

- Welk personage voor wie laadt, wanneer die vertrekt en hoelang die speelde.
- Een waarschuwing bij traag opslaan per minuut en [elke trage query](/core/database#slow-queries).
- Het aantal opgeslagen personages bij afsluiten.
- De precieze oorzaak als [MySQL onbereikbaar is](/guide/troubleshooting#sb-core-says-it-can-t-log-in-to-mysql) of een migratie mislukt.

Een callback weigert ongeldige invoer met een korte waarschuwing in de console. Er verschijnt geen rood foutvenster.

## Wat het exporteert

Twee dingen, en die haalt de SDK met zijn hulpfuncties voor je op:

| Export | Waar | Haal je op met |
| --- | --- | --- |
| `core` | Server | [`waitForSpellBox()` / `getSpellBox()`](/api/server) |
| `client` | Client | [`getSpellBoxClient()`](/api/client) |

## Events die het afvuurt

`account:connected`, `account:disconnected`, `character:created`, `player:loaded`, `player:unloaded`, `player:moneyChanged`, `player:jobChanged`, `player:gangChanged`, `player:dutyChanged`, `player:stageChanged`, `player:itemUsed`, `player:appearanceChanged` en `player:languageChanged`. De argumenten van elk staan in het [eventsoverzicht](/reference/events).

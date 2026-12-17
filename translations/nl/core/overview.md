---
source: 5dc1f0ab66
---

# Het grote plaatje

Voor de details, eerst het geheel op één pagina. Lees je maar één pagina uit deze sectie, maak het dan deze.

## Een kern en een ring van modules

```
                    ┌───────────────────────────────────────────────┐
                    │                    sb-core                    │
                    │  accounts · characters · money · items        │
                    │  jobs & gangs data · permissions · database   │
                    │  events · callbacks · commands · focus        │
                    └───────────────────────┬───────────────────────┘
                                            │  the public API
      ┌──────────┬───────────┬──────────┬───┴──────┬───────────┬──────────┬──────────┐
   sb-ui    sb-login   sb-characters  sb-school  sb-spells   sb-jobs  sb-gringotts  ...
                                                                              your resources
```

`sb-core` is eigenaar van de data en de regels. Behalve het [foutvak](/core/error-box) tekent het niets, en het voegt zelf nauwelijks gameplay toe. De schermen, de school, lonen, de bank en de teamtools zitten elk in hun eigen resource, en die bouwen allemaal op dezelfde API die jij krijgt.

Dat is geen slogan, het wordt afgedwongen: er zit een test in de repo die faalt als een module code van een andere module importeert. Ze kunnen alleen praten zoals jij dat kunt.

## Waar de kern verantwoordelijk voor is

| Ding | Kort gezegd | Meer lezen |
| --- | --- | --- |
| Accounts | Elke speler krijgt een vast Spell-Box-id, een sessienummer voor dit bezoek en (optioneel) een login met wachtwoord en pincode. | [Accounts & id’s](/core/accounts) |
| Personages | Meerdere per account. Elk is een `citizenId`, een levensfase, een schooldossier, een baan, geld, voorwerpen en een uiterlijk. | [Personages](/core/characters) |
| Geld | Galjoenen, Sikkels en Knoeten, opgeslagen als hele Knoeten, met een log van elke beweging. | [Geld](/core/money) |
| Voorwerpen | De voorwerpenlijst, vakjes, stapelen, en wat er gebeurt als er een gebruikt wordt. | [Voorwerpen](/core/items) |
| Banen & bendes | De lijsten en hun rangen, en de regels voor wie wat mag. | [Banen & bendes](/core/jobs-and-gangs) |
| Rechten | Rollen gemaakt van rechtenpatronen, toegekend aan accounts. | [Rechten](/core/permissions) |
| Communicatie | Een gedeelde eventbus, callbacks van client naar server, pushes van server naar client, chat- en consolecommando's. | [Events & callbacks](/core/events-and-callbacks) |
| Invoer | Eén manager beslist welk scherm de muis en het toetsenbord heeft. | [De focusmanager](/core/focus-manager) |
| Opslag | MySQL met een pool, gebundelde opslag en migraties per resource. | [De database](/core/database) |

## De reis van een speler door het systeem

Als je één speler volgt van joinen tot spelen, zie je hoe de onderdelen elkaar het stokje doorgeven:

1. **Hij verbindt.** `sb-core` geeft hem een sessienummer en zoekt zijn Spell-Box-account op (of maakt het aan).
2. **De poort.** Staat de login aan, dan toont `sb-login` het volledige inlogscherm. Alle controles gebeuren in `sb-core`; de module is alleen de pagina.
3. **`account:connected` gaat af.** Hij is ingelogd. `sb-characters` hoort dat en toont de personagekeuze.
4. **Hij kiest of maakt een personage.** `sb-characters` roept `sb.characters.select(...)` of `create(...)` aan. Bij een nieuw personage draaien eerst de aanmaak-hooks, en daar deelt `sb-school` hem in en schrijft hem in voor de lessen van het eerste jaar.
5. **`player:loaded` gaat af.** Het personage is in het spel. `sb-ui` tekent de HUD, `sb-spells` zet zijn spreukvergrendelingen, en jouw resources zijn aan de beurt.
6. **Hij speelt.** Elke wijziging gaat via een methode op de speler (`player.money.add`, `player.setJob`, ...), die het valideert, naar zijn client synchroniseert en een event afvuurt.
7. **Hij vertrekt, of `/logout`.** Het personage wordt opgeslagen en `player:unloaded` gaat af.

Personages in het spel worden ook elke minuut in één keer opgeslagen, dus een crash kost je hooguit een minuut.

## Server en client

Elke resource kan een serverscript hebben (draait in de Node.js van de server), een clientscript (draait in het spel van de speler) en webpagina's (de UI). Spell-Box houdt het verkeer daartussen bewust smal:

- **Server → client** gaat over één kanaal. Je roept `player.push('my:event', data)` aan en luistert op de client met `getSpellBoxClient().on('my:event', ...)`.
- **Client → server** gaat via callbacks, die rate-limited en gevalideerd zijn: `callbacks.trigger('my:thing', input)`.
- **De data van het personage** wordt automatisch naar de eigen client gesynchroniseerd, dus clientcode kan gewoon `getPlayerData()` lezen.

De regel achter alles: **de server beslist, de client laat zien.** Prijzen, bedragen en rechten worden altijd op de server bepaald.

## Eén valkuil die je vroeg moet kennen

ArcaneMP *kopieert* waarden als ze tussen resources gaan. Alleen de eigen eigenschappen van een object gaan mee, dus klassemethodes en getters zijn aan de andere kant weg, en je kopie aanpassen verandert het origineel niet.

Spell-Box is daaromheen gebouwd, dus meestal merk je er niets van. Maar daarom vragen een paar API-aanroepen je om het ding dat je veranderd hebt **terug te geven**:

```ts
player.updateSchool((school) => { school.year = 3; return school; });
```

En daarom is `sb.database.db` een query builder die in *jouw* resource leeft. Meer daarover in [De database](/core/database).

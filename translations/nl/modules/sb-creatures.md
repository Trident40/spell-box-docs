---
source: 6314a3453a
---

# sb-creatures

<div class="api-meta"><span class="tag server">Server</span></div>

Verzorg een fabeldier bij zijn hok. Ga op maximaal drie meter van het hok staan en kijk met `/creature` hoeveel voer er nog is en hoe goed het dier geborsteld is. Beide meters beginnen op 100%. Na vier uur is het voer op en na acht uur staat de verzorgingsmeter op nul. De meters lopen ook terug als het hok leeg is.

## Verzorging

Met `sb-3rdeye` kun je naar het hok kijken en een actie kiezen. De commando’s werken ook zonder deze module.

| Command | What happens |
| Commando | Wat er gebeurt |
| `/creature feed` | Verbruikt één zak `creature_feed` en vult de voermeter. |
| `/creature groom` | Vult de verzorgingsmeter. |
| `/creature muck` | Mest het hok uit. |

Blijf bij het hok tot de taak na vier seconden klaar is. Er kan maar één persoon tegelijk bij een hok werken. Wacht een minuut voordat je daar dezelfde taak herhaalt. Met `sb-leveling` verdien je 2 XP per taak, tot 20 XP per personage per uur voordat eventuele aanpassingen worden toegepast.

## Een hok plaatsen

Start `sb-creatures` na `sb-core` en `sb-ui`. Geef je team de bevoegdheid `admin.creatures`.

1. Ga staan waar het dier moet verschijnen. Probeer `/creatureplace pen Puffskein`. Als je een onbekende soort opgeeft, laat het spel de lijst met soorten zien.
2. Met `/creatureplace list` zie je de ID’s en locaties van de hokken.
3. Met `/creatureplace remove <id>` verwijder je een hok.

Zorg dat spelers voer kunnen kopen in een winkel of laat een beheerder met de bevoegdheid `admin.items` via `/giveitem 7 creature_feed 3` drie zakken aan speler 7 geven. Een zak weegt standaard 250 g.

Zodra een speler in hetzelfde gebied en dezelfde virtuele wereld tot op 50 meter van het hok komt, verschijnt er één dier. Het verdwijnt als de laatste bezoeker vertrekt. Spelers kunnen het niet vangen. Het hok en de tijdstippen van de verzorging blijven ook na een herstart bewaard in `sb_creatures_pens`.

## Serverinstellingen

Bij de eerste start wordt `config/creatures.json` aangemaakt. Voor ontbrekende instellingen gelden de onderstaande standaardwaarden. Je bestand blijft ongewijzigd.

```json
{
  "spawnRadius": 5000,
  "reach": 300,
  "hungerHours": 4,
  "groomingHours": 8,
  "careSeconds": 4,
  "cooldownSeconds": 60,
  "xp": { "amount": 2, "hourlyCap": 20 },
  "feedItem": "creature_feed"
}
```

Afstanden zijn in centimeters. Zorg dat `reach` niet groter is dan `spawnRadius`. Zet `xp.amount` op `0` om de XP voor verzorging uit te schakelen. Als je `feedItem` wijzigt, gebruik dan de ID van een bestaand voorwerp.

Wil je voer verkopen voor één Sikkel? Voeg dan `"creature_feed": "1s"` toe aan `catalogues.hogwarts_kitchens.items` in `sb-shops/config/shops.json`. Start de hokken vóór de winkels. Laad de winkels opnieuw en gebruik `/shopadmin restock <id> hogwarts_kitchens` bij een bestaande winkel die door het Ministerie van Toverkunst is erkend.

Om hokken te plaatsen en dieren te tonen heb je ArcaneMP 1.20.0 of nieuwer nodig. Op oudere servers kun je nog steeds voor de dieren in opgeslagen hokken zorgen, de meters bekijken en rondes lopen. De dieren zijn tam en blijven in rust binnen 150 cm van het hok. Bewegingscommando’s kunnen ze buiten dat gebied brengen. De API van het spel heeft geen schakelaar voor onkwetsbaarheid of agressie.

## Rondes van de fabeldierverzorgers

Met `sb-jobs` voegt elk hok een stop toe aan de verzameling `pens` van de baan `creature_keeper`. Bestaande stops blijven staan. Bestaat de baan al maar is er geen route, dan voegt de module een controleronde met één stop toe die één Galjoen oplevert. De rondes voor je baan staan los van de verzorging van het dier. Als je een ronde afrondt, verbruik je geen voer en vul je de meters niet aan.

Serverscripts kunnen de huidige hokken en meterstanden opvragen met `getCreatures()?.pens()` uit `@spellbox/sdk`.

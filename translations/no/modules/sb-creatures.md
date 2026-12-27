---
source: 6314a3453a
---

# sb-creatures

<div class="api-meta"><span class="tag server">Server</span></div>

Ta deg av en magisk skapning ved bingen. Still deg høyst tre meter unna og bruk `/creature` for å se hvor mye mat som er igjen, og hvor godt stelt skapningen er. Begge målerne starter på 100 %. Maten tar slutt etter fire timer, og måleren for stell går ned til null etter åtte timer. Tiden går selv når bingen er tom.

## Stell

Med `sb-3rdeye` kan du se på bingen og velge en handling. Kommandoene virker også uten denne modulen.

| Kommando | Hva som skjer |
| --- | --- |
| `/creature feed` | Bruker én pose `creature_feed` og fyller matmåleren. |
| `/creature groom` | Fyller måleren for stell. |
| `/creature muck` | Møkker ut av bingen. |

Bli ved bingen i de fire sekundene oppgaven tar. Bare én person kan jobbe ved samme binge om gangen. Vent ett minutt før du gjentar samme oppgave der. Med `sb-leveling` får du 2 XP per oppgave, opptil 20 XP per karakter i timen før eventuelle justeringer.

## Sett opp en binge

Start `sb-creatures` etter `sb-core` og `sb-ui`. Gi staben tillatelsen `admin.creatures`.

1. Still deg der skapningen skal dukke opp. Prøv `/creatureplace pen Puffskein`. Skriver du inn en ukjent art, får du opp spillets artsliste.
2. Bruk `/creatureplace list` for å se ID-ene til bingene og hvor de står.
3. Bruk `/creatureplace remove <id>` for å fjerne en binge.

Legg ut fôr for salg i en butikk, eller la en administrator med `admin.items` bruke `/giveitem 7 creature_feed 3` for å gi spiller 7 tre poser fôr. En pose veier 250 g som standard.

Én skapning dukker opp når en spiller kommer innenfor 50 meter i samme område og virtuelle verden. Den forsvinner når den siste besøkende drar. Spillerne kan ikke fange den. Bingen og tidspunktene for stell blir liggende i `sb_creatures_pens` også etter omstart.

## Serverinnstillinger

Ved første oppstart opprettes `config/creatures.json`. Innstillinger som mangler, får standardverdiene nedenfor. Filen din blir stående slik du skrev den.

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

Avstander oppgis i centimeter. Pass på at `reach` ikke overstiger `spawnRadius`. Sett `xp.amount` til `0` for å slå av XP for stell. Endrer du `feedItem`, må du bruke ID-en til en eksisterende gjenstand.

Vil du selge en pose fôr for én sigd, legger du `"creature_feed": "1s"` til i `catalogues.hogwarts_kitchens.items` i `sb-shops/config/shops.json`. Start modulen for bingene før butikkmodulen. Last butikkene på nytt og bruk `/shopadmin restock <id> hogwarts_kitchens` i en eksisterende butikk drevet av departementet.

Du trenger ArcaneMP 1.20.0 eller nyere for å plassere binger og vise skapninger. På eldre servere kan du fortsatt stelle i lagrede binger, sjekke målerne og gå runder. Skapningene er tamme og holder seg innenfor 150 cm fra bingen når de er i ro. Bevegelseskommandoer kan føre dem utenfor dette området. Spillets API har ingen bryter for usårbarhet eller aggresjon.

## Røkterrunder

Med `sb-jobs` blir hver binge et nytt stopp i gruppa `pens` for jobben `creature_keeper`. De eksisterende stoppene blir stående. Hvis jobben finnes, men mangler rute, legger modulen til en kontrollrunde med ett stopp som gir én galleon. Jobbrundene og selve stellet er separate. En fullført runde bruker ikke fôr og fyller ikke målerne.

Serverskript kan lese av gjeldende binger og målere med `getCreatures()?.pens()` fra `@spellbox/sdk`.

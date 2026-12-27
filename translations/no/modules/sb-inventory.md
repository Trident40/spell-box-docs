---
source: f9ae81db8f
---

# sb-inventory

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Klient</span></div>

Vesken din, garderoben din og hver koffert og kiste i verden, alt på én skjerm. Trykk **I** (bytt tast under Kontroller, i delen med navnet på serveren din) eller skriv `/inventory`. Siden spillets eget inventar er blokkert, åpner I vårt i stedet.

<figure>
  <img src="/img/satchel.jpg" alt="Vesken, Speilet og en skolekoffert" loading="lazy">
  <figcaption>Vesken, Speilet, og en skolekoffert på siden.</figcaption>
</figure>

Skjermen har tre deler:

- **Vesken** til venstre. 40 plasser, en vektlinje, pungen din, et søkefelt og faner for å filtrere etter type (mat, eliksirer, bøker, klær...).
- **Speilet** i midten. Et levende speilbilde av karakteren din med en plass for hver ting du kan ha på deg: hatt, ansikt, hals, hansker, kappe, antrekk og tryllestav. Dra i speilet for å snu deg, og bytt mellom helfigur, midje og ansikt.
- **Sidepanelet** til høyre. Det som er i nærheten av deg: en koffert, en felles kiste, eller tingene noen har latt ligge igjen på bakken. Slipp ting på det tomme feltet for å legge dem igjen der.

Under speilet er **hurtiglinja**: de fem første plassene i vesken, bundet til **5 6 7 8 9** som standard (1 til 4 kaster allerede formlene dine). Trykk en tast for å bruke det som ligger på den plassen uten å åpne noe.

## Flytte ting rundt

| Gjør dette | Så |
| --- | --- |
| Dra | Flytt, stable eller bytt. Virker mellom vesken, plassene på speilet, gjemmesteder og bakken. |
| Shift + dra | Flytter halve stabelen. |
| Ctrl + klikk | Hurtigflytter til den andre siden (veske ↔ gjemmested, eller ta det på). |
| Dobbeltklikk | Bruk den, ta den på, ta den av, eller plukk den opp. |
| Høyreklikk | Alt annet: bruk, ta på, del, gi, slipp, eller få den til å forsvinne for godt (*Evanesco*). |
| Hurtigtast (5 til 9) | Med vesken åpen peker du på en gjenstand for å knytte den til plassen. Ellers bruker du det som ligger der. |
| `/` eller Ctrl + F | Søk etter navn, type og beskrivelse. Esc tømmer feltet. |

**Rydd** ved søkefeltet slår sammen like stabler og sorterer vesken etter type og navn. Hurtiglinja forblir uendret. Sidepanelet har **Ta alt** for alt det er plass til, også deler av en for tung stabel, og **Rydd**. I kofferter og kister legger **Legg bort like** det du bærer i tilsvarende stabler som allerede finnes der.

Mens du drar, viser vektmåleren resultatet («Plass til 2 kg til» eller «300 g for tungt» i rødt). Uegnede plasser og mål som blir for tunge, lyser rødt før du slipper. Når du deler eller gir bort, kan du velge antall med **1**, **Halvparten** og **Alle**.

Andre som ser i den samme kisten eller på de samme tingene på bakken, ser endringene med en gang. Det du får, vises straks i den åpne vesken.

<figure>
  <img src="/img/satchel-menu.jpg" alt="Høyreklikk på en kappe i vesken" loading="lazy">
  <figcaption>Høyreklikk på hva som helst for hele lista.</figcaption>
</figure>

Alt sjekkes på serveren. Siden bare spør; sb-core bestemmer. Ingenting blir duplisert, uansett hvor fort noen klikker, og når du gir noe, tas gjenstanden ut av vesken din før den når deres (er lommene deres fulle, kommer den rett tilbake).

Den som er bundet med Incarcerous ([sb-auror](/modules/sb-auror)) kan se i vesken sin, men kan ikke flytte, bruke, slippe, gi eller ta på seg noe før de er løst. Dine egne ressurser kan sjekke det samme med `player.metadata.get('restrained')`.

## Klær er gjenstander nå

Spillets egne sider for Inventar og Utstyr er grået ut (`blockGameMenus`), så vesken er den eneste måten å kle seg på. Kapper, hatter, skjerf, alt sammen, er ekte gjenstander: du kan bære dem, bytte dem, selge dem, miste dem.

Første gang en karakter spiller med dette, blir det de har på seg gjort om til gjenstander og satt på dem (`takeWornClothes`), så ingen logger inn naken. Etter det er det du har på deg det som ligger på plassene dine, og ingenting annet. Endrer spillet klærne dine bak ryggen vår, blir du satt tilbake i dine egne.

Klær du har på deg er **bare utseende** som standard (`gearStats: false`): ikke noe ekstra forsvar eller egenskaper fra en fin hatt. Sett den til `true` hvis du vil ha spillets utstyrsverdier tilbake.

### wardrobe.json

`config/wardrobe.json` er lista over ting som kan brukes som klær. Den skrives første gang serveren starter, med et startsett (skolekapper, husskjerf, noen hatter, briller, hansker til Urtologi og så videre). Hver oppføring peker på en GearID i spillet:

```json
{
  "robe_traditional": { "label": "Traditional School Robe", "slot": "back", "id": "Back_001", "weight": 900 },
  "scarf_house": { "label": "Striped House Scarf", "slot": "neck", "id": "Neck_001", "weight": 200 }
}
```

Plassene er `head`, `face`, `neck`, `hands`, `back` (kapper og kåper), `outfit` (uniformen eller antrekket under) og `wand` (en tryllestav-*stil*).

Vet du ikke ID-en? Ta den på i spillet og skriv `/wardrobe worn`, eller søk med `/gearids scarf`. Så legger `/wardrobe add neck Neck_014 Woollen Scarf` den inn i filen for deg.

Spillet legger av og til litt til på slutten av en ID (`/wardrobe worn` kan si `Outfit_002_Basic`). Det er samme plagg som `Outfit_002`, og begge skrivemåtene virker overalt. Alt noen har på seg som ikke står i filen ennå, legges til av seg selv, med det riktige navnet fra spillet ("Common Victorian Garb"), så du trenger sjelden å navngi ting selv.

Du kan også gi hvilken som helst gjenstand i `items.json` i sb-core et `gear`-felt (`{ "slot": "head", "id": "Head_015" }`), så kan den brukes som klær. Klær kan ikke stables.

## Gjemmesteder og bakken

Stå der du vil ha et og skriv:

```
/stash add gryffindor_trunks 30 personal Your school trunk house=gryffindor stage=student
/stash add ministry_chest 50 shared Evidence locker job=auror
/stash add flat_wardrobe 40 personal Wardrobe stage=adult
```

`personal` betyr at alle får sin egen private koffert på det stedet. `shared` er én kiste alle kan ta fra. `job=` og `house=` låser den til en jobb eller et hus, og `stage=student` eller `stage=adult` til elever eller til folk som har forlatt Galtvort (så sovesalskofferter blir på skolen og voksenlagring er for voksne). Bland dem som du vil. Navnet er det du skriver på slutten, ingenting legges til for deg. `/stash list` viser dem, `/stash remove <id>` fjerner et (innholdet beholdes, så setter du det tilbake med samme ID, kommer alt tilbake).

Oppbevaringssteder lagres i databasen (`sb_stashes` og `sb_stash_items`). Første endring i en koffert lagres straks. Raske endringer etterpå lagres samlet omtrent 750 ms senere, så hver plass ikke krever en egen skriving. Når ressursen stopper, lagres alt som venter. Ved utlogging lagres dine egne kofferter og fjernes fra minnet. Ting på bakken forsvinner etter `ground.minutes` minutter uten berøring eller ved omstart.

## Bilder av gjenstander {#item-pictures}

For hver gjenstand prøver vesken, i denne rekkefølgen:

1. `images/<item>.png` i mappen til denne ressursen (legg inn dine egne, de ignoreres av git)
2. gjenstandens `image` fra `items.json`. `cdn:items/drinks/wy_bottle_of_butterbeer.webp` betyr "fra ikon-CDN-en"
3. for klær, det tilsvarende bildet på ikon-CDN-en, valgt etter GearID, kjønn og hus
4. vårt eget lille strekikon for den plassen eller den typen gjenstand

Bildene kommer fra **[hogwarts-icons](https://github.com/denizwp/hogwarts-icons) av [denizwp](https://github.com/denizwp)**. Tusen takk til dem for at de satte det sammen og lar oss bruke det. De lastes rett fra CDN-en deres når vesken åpnes, og ingenting kopieres inn i dette repoet. Sett `icons.cdn` til `""` hvis du heller ikke vil bruke dem (eller pek den til ditt eget speil).

## Config

`config/inventory.json`:

| Innstilling | Standard | Hva den gjør |
| --- | --- | --- |
| `maxWeight` | `25000` | Hvor mye en karakter kan bære, i gram. `0` betyr ingen grense. Klær du har på deg teller ikke. |
| `hotbar` | `5` | Hvor mange av de første plassene i vesken som er hurtiglinja (0 til 10). |
| `gearStats` | `false` | `false`: klær er bare utseende. `true`: de beholder spillets verdier og egenskaper. |
| `blockGameMenus` | `true` | Grår ut spillets egne sider for Inventar og Utstyr. |
| `mirrorLight` | `1.8` | Hvor sterkt karakteren din er belyst i Speilet. `1` er spillets eget studiolys. |
| `takeWornClothes` | `true` | Første gang en karakter lastes, gjøres det de har på seg om til gjenstander. |
| `giveReach` | `400` | Hvor nær du må være for å gi noe til noen, i cm. |
| `stashReach` | `250` | Standard rekkevidde for gjemmesteder plassert med `/stash`, i cm. |
| `icons.cdn` | `"https://cdn.tools.deniz.cyou/icons/"` | Hvor bildene av gjenstandene lastes fra. `""` slår det av. |
| `ground.enabled` | `true` | Lar folk slippe ting på bakken. |
| `ground.reach` | `250` | Hvor nær en haug må være for at du skal se den, i cm. |
| `ground.minutes` | `30` | Hauger ingen rører forsvinner etter så lang tid. |
| `ground.slots` | `30` | Hvor mye som får plass i én haug. |

## Kommandoer

| Kommando | Hvem | Gjør |
| --- | --- | --- |
| `/inventory` | alle | Åpner vesken (det gjør I også). |
| `/give <id> <slot> [count]` | alle | Gir noe til noen i nærheten. |
| `/stash add\|remove\|list` | `admin.stashes` | Plasserer, fjerner og lister kofferter og kister. |
| `/gearids [filter]` | `admin.items` | Spillets klær-ID-er. |
| `/wardrobe add <slot> <GearID> <label>` | `admin.items` | Gjør noe om til klær. |
| `/wardrobe worn` | `admin.items` | Det du har på deg akkurat nå, som GearID-er. |
| `/wardrobe check` | `admin.items` | Tar klærne fra vesken på deg igjen og sier i chatten nøyaktig hva spillet nektet. |

## For utviklere

Alt du legger til med `player.items.add` eller `sb.items.define` dukker opp i vesken av seg selv. Flytting på plassnivå ligger også på spilleren: `player.items.at(slot)`, `take(slot, count)`, `put(item, slot)` og `move(from, to, count)` (se [spiller-API-et](/api/player#items)).

Trenger du selve vesken, eksporterer den dette:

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

`refresh(player)` oppdaterer en åpen veske når ressursen din endrer innholdet uten at vesken merker det. `flush()` lagrer ventende endringer før du selv leser `sb_stash_items`.

### Hvis du lager din egen visning av vesken

Siden bruker disse tilbakekallene til serveren: `sb-inventory:open`, `move`, `quick`, `use`, `unequip`, `give`, `drop`, `destroy`, `side`, `sort`, `takeAll`, `stow`, `close`. Åpner du med `{ diff: true }`, får du bare endringene (`delta`) etter hver handling. Serveren sender også `inventory:delta` mens siden er åpen, for eksempel når andre bruker samme kiste eller du mottar penger. Uten valget følger hele `view` med hvert svar, så eldre visninger fortsetter å virke. Send `close` når du lukker for å stoppe oppdateringene.

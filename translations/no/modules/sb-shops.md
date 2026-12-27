---
source: 6bc6db8e11
---

# sb-shops

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Klient</span></div>

Disker spillerne går bort til og bruker galleonene sine på. Det finnes tre typer:

- **Departementets butikker.** Staben setter dem opp og fyller hyllene fra en prisliste. Varene tar aldri slutt og myntene forsvinner ut av økonomien, så de passer fint til det grunnleggende: godteri, pergament, en Wiggenweld-eliksir eller to.
- **Fagbutikker.** Drevet av en jobb fra `jobs.json` (Apoteket, De tre sopelimer, Tryllestavmakeren). Alle i den jobben fyller hyllene fra vesken sin, de høyere gradene setter prisene, og sjefen tar inntektene. Fra fanen **Stab** ved disken kan sjefen ansette, forfremme, degradere og si opp etter samme regler som på siden `/boss` i sb-jobs.
- **Skjøtebutikker.** Tomme lokaler med et skjøte til salgs. Den som kjøper det blir **innehaver**: de fyller hyllene, setter prisene, ansetter sin egen stab og har kassen. De kan gi skjøtet videre til noen andre for en pris, eller selge det tilbake til Departementet.

Hvert salg i en fag- eller skjøtebutikk går inn i butikkens egen kasse, minus Departementets handelsavgift (5 % som standard). Kassen har en protokoll, så eieren kan se hvem som solgte hva og hvem som tok ut penger.

## Ved disken

Hold inne venstre Alt og se på disken (sb-3rdeye), eller stå der og skriv `/shop`.

| Valg | Hvem ser det |
| --- | --- |
| Se i hyllene | Alle (ikke i tomme lokaler) |
| Selg til butikken | Alle, når butikken kjøper noe |
| Bakrommet | Butikkens ansatte, og stab med `admin.shops` |
| Les skjøtet | Alle, i lokaler som er til salgs |

Disksiden har faner for det du har lov til: **Hyller** (en kurv, betalt fra pungen eller hvelvet ditt i Flirgots), **Vi kjøper**, **Bakrommet** (varer fra vesken, priser, "vi kjøper"-listen, Åpent/Stengt-skiltet), **Kasse**, **Stab** og **Skjøte**.

Prisene vises i gullgalleoner, sølvsigder og bronseknuter. Prisfeltet viser beløpet du skrev inn («5 galleoner, 3 sigder») før lagring.

Klikk på en vare for å legge én i kurven, hold Skift og klikk for fem, eller høyreklikk for å legge én tilbake. Hver rad har **−** / **+** og et antallsfelt. Kurven viser hvor mye du vil ha igjen eller mangler. Fanen **Vi kjøper** har samme velger med knappen **Alle**. Salgsknappen viser hva du får.

Tastene `1` til `6` bytter fane, `/` søker i hyllene og `Esc` lukker disken. Alle med disken åpen ser endringene i hyllene med én gang noen kjøper, selger eller fyller på.

<figure>
  <img src="/img/shop-shelves.jpg" alt="Disken: hyller og en kurv" loading="lazy">
  <figcaption>Disken. Fyll en kurv, og betal fra pungen eller hvelvet ditt.</figcaption>
</figure>

<figure>
  <img src="/img/shop-stock.jpg" alt="Bakrommet: varer fra vesken din" loading="lazy">
  <figcaption>Bakrommet. Sett frem ting fra vesken og bestem prisene.</figcaption>
</figure>

## Hvem kan gjøre hva

| | Butikkmedarbeider | Butikkbetjent | Butikksjef | Innehaver / sjef |
| --- | --- | --- | --- | --- |
| Sette varer i hyllene og ta dem tilbake | ✓ | ✓ | ✓ | ✓ |
| Sette priser og "vi kjøper"-listen, snu skiltet | | ✓ | ✓ | ✓ |
| Se kassen og protokollen, sette inn penger | | | ✓ | ✓ |
| Ansette, forfremme, degradere, si opp (lavere grader) | | | ✓ | ✓ (fagsjefer via sb-jobs) |
| Ta penger ut av kassen, gi videre eller selge skjøtet | | | | ✓ |

I fagbutikker kommer gradene fra jobben: grad 0 er medarbeider, høyere grader er betjenter, og jobbens `isBoss`-grad er sjefen. Stab med `admin.shops` kan styre hyllene og staben i hvilken som helst butikk, men kan ikke tømme noens kasse.

Nyansatte starter som Butikkmedarbeider og må godta tilbudet. Alle kan si opp fra fanen Stab. I fagbutikker kan medarbeiderne bare lese lista og bruke sin egen oppsigelsesknapp.

Hvert salg, hver utbetaling og hver endring av skjøtet lagres sammen med regnskapsposten i én transaksjon. Dermed stemmer alltid kassa med historikken. Bare ett tilbud kan være åpent per skjøte.

<figure>
  <img src="/img/shop-till.jpg" alt="Kassen og protokollen" loading="lazy">
  <figcaption>Kassen. Hvert salg, avgiften, og hvem som tok ut penger.</figcaption>
</figure>

## Selge til en butikk

"Vi kjøper"-listen er der håndverk og brygging kobles på: noen brygger ti Edurus-eliksirer, selger dem til Apoteket for prisen det tilbyr, og Apoteket setter dem ut for salg. Butikken betaler fra kassen sin (Departementets butikker betaler ut av løse luften), og en linje kan ha en grense ("vil ha 10") eller ta imot hvor mange som helst.

<figure>
  <img src="/img/shop-deed.jpg" alt="Et butikkskjøte til salgs" loading="lazy">
  <figcaption>Tomme lokaler. Les skjøtet, så er det ditt for prisen som står på det.</figcaption>
</figure>

## Kommandoer

| Kommando | Hvem |
| --- | --- |
| `/shop` | Åpner disken du står ved |
| `/myshops` | Butikkene du jobber i. Butikksjefer og oppover får kassen og staben fra hvor som helst |
| `/shopadmin create` | Setter opp en butikk der du står (spør om type, prisliste, jobb eller skjøtepris, og navnet) |
| `/shopadmin list`, `open <id>` | Alle butikker; åpne bakrommet i hvilken som helst butikk fra hvor som helst |
| `/shopadmin move <id>`, `rename <id> <name>`, `reach <id> <cm>`, `price <id> <amount>` | Endre en butikk som er satt opp i spillet |
| `/shopadmin setowner <id> <player>`, `evict <id>` | Gi et skjøte til noen, eller ta det tilbake (de får kassen og hele skjøteprisen, hyllene tømmes) |
| `/shopadmin remove <id>` | Ta ned en butikk (kast ut innehaveren først) |

Alle `/shopadmin`-kommandoer krever tillatelsen `admin.shops`.

## Config

`config/shops.json`. Alle feltene står i [config-oppslaget](/reference/config#shops-json).

| Innstilling | Standard | Hva den gjør |
| --- | --- | --- |
| `levy` | `0.05` | Departementets andel av hvert salg i fag- og skjøtebutikker (0 til 0,5). `0` slår den av. |
| `deedRefund` | `0.5` | Hvor mye av skjøteprisen Departementet betaler tilbake når en innehaver selger seg ut. |
| `maxDeeds` | `1` | Hvor mange skjøter én karakter kan eie. |
| `reach` | `300` | Hvor nær disken du må stå, i cm. |
| `maxPrice` | `"10000g"` | Det meste noe kan koste. |
| `maxListings` | `40` | Linjer i en butikks hyller (og på "vi kjøper"-listen). |
| `defaultDeedPrice` | `"500g"` | Hva et nytt skjøte koster når staben ikke sier noe. |
| `catalogues` | Honeydukes, De tre sopelimer, Scrivenshaft's, J. Pippin's Potions | Prislister for Departementets butikker: `{ "label": "...", "items": { "chocolate_frog": "7s" } }`. |
| `shops` | `[]` | Butikker skrevet inn i configen i stedet for satt opp i spillet: `{ "id", "label", "kind", "spot": { "area", "x", "y", "z" }, "catalogue" \| "job" \| "deedPrice", "reach" }`. Bruk `/getloc` ved disken for å finne stedet. |

Priser tar galleoner, sigder og knuter: `"1g 2s 10k"`, `"7s"`, eller et vanlig tall i galleoner.

Startprislistene selger noen ting som `items.json` i sb-core ikke har, så sb-shops legger dem til: Berti Botts bønner i alle smaker, Pepperdjevler, Syrekjærlighet, Gjelleurtvann, en blekkflaske, og Edurus- og Maxima-eliksirer. En gjenstand med samme navn i din egen `items.json` vinner alltid.

## For utviklere

Andre ressurser kan fylle hyller, betale inn i kasser, stoppe et salg eller endre en pris. Se [butikk-API-et](/api/shops) for `shops`-eksporten, og [hendelsesoppslaget](/reference/events#shops) for `shop:purchased`, `shop:sold` og `shop:deedChanged`.

Lager du din egen diskside, sender serveren `shops:refresh` med oppdatert visning til alle med butikken åpen når hyllene, kassa eller staben endres.

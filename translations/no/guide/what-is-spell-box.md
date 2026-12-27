---
source: 71355b862c
---

# Hva er Spell-Box?

Spell-Box er et rollespill-rammeverk for [ArcaneMP](https://github.com/arcane-mp), flerspillermoden for Hogwarts Legacy. Du legger det i serverens `resources`-mappe, og så har du grunnlaget for en skikkelig RP-server: kontoer, karakterer, penger, gjenstander, jobber, en skole, en bank og et API du kan bygge resten av serveren din på.

Jeg ville ha noe som faktisk *føles* som Galtvort. Så i Spell-Box starter hver karakter som elev. Du blir sortert, går på timer, lærer formler ved å bestå leksjoner, vinner (eller taper...) poeng for huset ditt og tar O.W.L. og N.E.W.T. Når du er ferdig, legger du Galtvort bak deg, og voksenlivet åpner seg: en jobb, lønn, et hvelv i Flirgots.

Og eksamensresultatene følger deg. Vil du bli Auror? Da bør du ha gode N.E.W.T. i Forsvar, Formler, Eliksirer og Transfigurasjon.

## Hva som er i boksen

- **Egne kontoer.** Hver spiller får en fast Spell-Box-ID (som `SB-7KQ2MX`) og, hvis du vil, en innlogging i fullskjerm med passord og PIN før karaktervalget. Mister du PC-en, har du fortsatt karakterene dine.
- **Karakterer.** Flere per konto, hver med sitt eget utseende, laget i en karakterskaper i sanntid.
- **Skoleliv.** Sortering, en skoledag som går av seg selv, en gullsti til hver time, timer som lærer bort formler, huspoeng, Huspokalen, eksamener og avgang. Alle sju årene får plass i en dag eller to med spilling.
- **Voksenliv.** Jobber med grader, lønn og vakt, en jobbtavle, sjefer som styrer arbeidsplassen sin, gjenger, et hvelv i Flirgots og gjenstander i en veske.
- **Nivåer.** Hver karakter klatrer fra 1 til 100 ved å faktisk spille (AFK-tid teller ikke), med et nivåopprykk som er verdt å vente på.
- **Ekte trollmannspenger.** Galleoner, sigder og knuter (17 sigder i en galleon, 29 knuter i en sigd). Alt lagres i knuter så ingenting rundes rart av, og hver pengeflytting blir logget.
- **Snakker språket til spillerne dine.** Engelsk, tysk, nederlandsk, spansk, fransk, italiensk, ungarsk, polsk, portugisisk, thai, tyrkisk og norsk, valgt per spiller. Se [Språk](/core/languages).
- **Et utvikler-API du faktisk liker.** Hent en spiller, gi dem penger, sett jobben deres, lytt på hendelser. Alt er typet.
- **Bygget for store servere.** MySQL / MariaDB med connection pool, samlede lagringer og ordentlige migreringer. 300 karakterer lagres på godt under en tiendedels sekund på en vanlig MariaDB.

## En haug ressurser, ikke én stor klump

Det er en kjerne som holder på det viktige, og alt annet er en egen ressurs oppå den. Liker du ikke hvordan karakterskjermen ser ut? Bytt ut `sb-characters`. Driver du en server bare for voksne? Bare la være å ta med `sb-school`. Vil du ha ditt eget jobbsystem? Kast `sb-jobs` og skriv ditt eget mot det samme API-et.

| Ressurs | Hva den gjør |
| --- | --- |
| [`sb-core`](/modules/sb-core) | Hjertet: kontoer, karakterer, penger, gjenstander, jobbdata, tillatelser, databasen og API-et. Alt annet trenger denne. |
| [`sb-ui`](/modules/sb-ui) | HUD-en (helse, pust, pung, sted, klokke og timen som pågår), varsler, menyer, tekstfelt og fremdriftslinje. |
| [`sb-login`](/modules/sb-login) | Fullskjermen for innlogging, registrering og PIN. |
| [`sb-characters`](/modules/sb-characters) | Karaktervalg og speilskaperen. |
| [`sb-school`](/modules/sb-school) | Galtvort: Sorteringen, timer, eksamener, huspoeng og avgang. |
| [`sb-spells`](/modules/sb-spells) | Hvilke formler hver karakter kan, og låsing av de de ikke kan. |
| [`sb-jobs`](/modules/sb-jobs) | Vakt og lønn, Departementets jobbtavle og sjefer som styrer arbeidsplassen sin. |
| [`sb-gringotts`](/modules/sb-gringotts) | Banken: innskudd, uttak, overføringer mellom hvelv, kontoutskrifter. |
| [`sb-inventory`](/modules/sb-inventory) | Vesken (**I**): gjenstander, klær du har på deg, en hurtiglinje, kofferter, kister og bakken. |
| [`sb-leveling`](/modules/sb-leveling) | Nivå 1 til 100, opptjent med tid du faktisk har spilt. |
| [`sb-billboards`](/modules/sb-billboards) | Skilt, plakater, oppslag og direktetavler hvor som helst i verden, satt opp av staben. |
| [`sb-shops`](/modules/sb-shops) | Butikkdisker: Departementets butikker, butikker drevet av en jobb, og lokaler spillere kjøper med et skjøte og driver selv, med kasse, ansatte og en "vi kjøper"-liste. |
| [`sb-3rdeye`](/modules/sb-3rdeye) | Hold inne venstre Alt og se på noen eller noe for å se hva du kan gjøre: presentere deg, vise papirene dine, gi mynter eller gjenstander, tilby en jobb, gi huspoeng. |
| [`sb-auror`](/modules/sb-auror) | Aurorer og Patruljen for magisk lovhåndhevelse: Incarcerous, føre noen bort, ransakinger, tryllestaver, arrestceller, Azkaban, bøter, arrestordrer, rulleblad og etterlysningsplakater, alt fra Aurorkontoret. |
| [`sb-admin`](/modules/sb-admin) | Stabsmenyen (F7) og et nettpanel: utestengelser, advarsler, rapporter, tilskuermodus, noclip, en direktekonsoll og stabsroller. |

Ingen av dem roter i hverandres kode. De snakker bare med `sb-core` gjennom det offentlige API-et og hendelser, og det er nøyaktig det samme API-et som dine egne ressurser får.

## Slik leser du denne dokumentasjonen

Kommer an på hvem du er:

- **Du driver en server.** Start med [Installering](/guide/installation), så [Den første timen på serveren din](/guide/first-hour). [Config-oppslaget](/reference/config) og [kommandoene](/reference/commands) er de to sidene du kommer til å gå tilbake til hele tiden.
- **Du vil vite hvordan det virker.** [Det store bildet](/core/overview) og resten av den delen går gjennom kjernen bit for bit.
- **Du bygger en ressurs.** Gå rett til [Din første ressurs](/build/your-first-resource). [API-delen](/api/) er hele listen over alt du kan kalle.

::: tip Det du trenger
En ArcaneMP-server med versjon 1.18.2 eller nyere, Node 22.5 eller nyere for serverens skript, og MySQL 8+ eller MariaDB 10.6+. Det er alt.
:::

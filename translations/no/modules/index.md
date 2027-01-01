---
source: 4abad7a456
---

# Modulene

Spell-Box er seksten ressurser. Én er kjernen, og de andre femten ligger oppå den. Kjør alle for den fulle opplevelsen, eller velg og vrak.

<div class="cards">
  <a class="card" href="./sb-core"><b>sb-core</b><span>Hjertet i det hele. Kontoer, karakterer, penger, databasen og API-et. Påkrevd.</span></a>
  <a class="card" href="./sb-ui"><b>sb-ui</b><span>HUD-en (helse, pust, pung, klokke, timen som pågår), varsler, menyer, tekstfelt og fremdriftslinje.</span></a>
  <a class="card" href="./sb-login"><b>sb-login</b><span>Slottsporten: innlogging, registrering og PIN-tastaturet.</span></a>
  <a class="card" href="./sb-characters"><b>sb-characters</b><span>Karaktervalg og speilskaperen.</span></a>
  <a class="card" href="./sb-school"><b>sb-school</b><span>Sorteringen, timer, huspoeng, eksamener og avgang.</span></a>
  <a class="card" href="./sb-sorting"><b>sb-sorting</b><span>Valghatten velger hus ved loddtrekning, spørsmål eller elevens eget valg. Du kan kreve skolesaker.</span></a>
  <a class="card" href="./sb-spells"><b>sb-spells</b><span>Hvilke formler hver karakter kan, og låsing av resten.</span></a>
  <a class="card" href="./sb-jobs"><b>sb-jobs</b><span>Vakt, lønn, Departementets jobbtavle og sjefer.</span></a>
  <a class="card" href="./sb-gringotts"><b>sb-gringotts</b><span>Banken: innskudd, uttak, overføringer, kontoutskrifter.</span></a>
  <a class="card" href="./sb-inventory"><b>sb-inventory</b><span>Vesken: gjenstander, klær, en hurtiglinje, kofferter og kister.</span></a>
  <a class="card" href="./sb-leveling"><b>sb-leveling</b><span>Nivå 1 til 100 fra tid du faktisk har spilt, med et skikkelig nivåopprykk.</span></a>
  <a class="card" href="./sb-billboards"><b>sb-billboards</b><span>Skilt, plakater og direktetavler hvor som helst i verden, satt opp av staben med et spøkelsesomriss.</span></a>
  <a class="card" href="./sb-owlpost"><b>sb-owlpost</b><span>Skriv brev hvor som helst og send pakker fra et uglepostkontor.</span></a>
  <a class="card" href="./sb-mirrors"><b>sb-mirrors</b><span>Utveksle navn, legg igjen meldinger og svar skriftlig.</span></a>
  <a class="card" href="./sb-ministry"><b>sb-ministry</b><span>Utsted og kontroller lisenser for immivering, sopelime og handel.</span></a>
  <a class="card" href="./sb-shops"><b>sb-shops</b><span>Disker å kjøpe og selge ved: Departementets butikker, butikker drevet av en jobb, og lokaler spillere kjøper med et skjøte.</span></a>
  <a class="card" href="./sb-3rdeye"><b>sb-3rdeye</b><span>Hold inne venstre Alt, se på noen eller noe, velg hva du vil gjøre. Samhandling mellom spillere er med.</span></a>
  <a class="card" href="./sb-auror"><b>sb-auror</b><span>Aurorer og Patruljen: Incarcerous, ransakinger, celler, Azkaban, bøter, arrestordrer og rulleblad.</span></a>
  <a class="card" href="./sb-admin"><b>sb-admin</b><span>Stabsmenyen (F7) og et nettpanel: utestengelser, advarsler, rapporter, tilskuermodus, noclip, en direktekonsoll og stabsroller.</span></a>
</div>

## Hva skjer hvis jeg dropper en?

Alt bortsett fra `sb-core` er valgfritt, og de andre er skrevet for å klare seg når en nabo ikke er der.

| Uten | Du mister | Verdt å vite |
| --- | --- | --- |
| `sb-ui` | HUD (helse, pust, pengepung, klokke og sporing), varsler, menyer, inntastingsfelt og fremdriftslinjer. | Alt som åpner en meny, får `null` tilbake etter to minutter. `sb-jobs`, `sb-gringotts` og `sb-shops` er avhengige av en ressurs kalt `sb-ui` og starter ikke uten den. Behold navnet og eksporten hvis du bruker ditt eget grensesnitt. |
| `sb-login` | Innloggingssiden. | Sett også `accounts.login` til `false` i `core.json`, ellers har spillerne ingenting å logge inn med. |
| `sb-characters` | Karaktervalget og skaperen. | Du trenger *noe* for å velge en karakter. Skriv ditt eget mot `sb.characters`. |
| `sb-school` | Alt som har med Galtvort å gjøre. | Sett `characters.startingStage` til `"graduate"` for en server bare for voksne. |
| `sb-sorting` | Valghatten, `/sort`, `/supplies` | Elevene kommer uten hus. Bruk `/sortplayer` eller din egen seremoni. |
| `sb-spells` | Sporing og låsing av formler. | Alle kan kaste alt, og timene slutter å lære bort formler. |
| `sb-jobs` | Vakt, lønn, jobbtavlen, sjefsverktøy. | Jobber finnes fortsatt som data i kjernen, så `player.setJob` virker fortsatt. |
| `sb-gringotts` | Bankkommandoene og skrankesiden. | Saldoene i hvelvene finnes fortsatt, men du har ingen skranke å gå til. |
| `sb-inventory` | Veskeskjermen, klær, lagre og `/give`. | Gjenstander finnes fortsatt og kan brukes gjennom API-et. |
| `sb-leveling` | Nivåer, XP-linjen, `/level` og nivåopprykket. | Alle regnes som nivå 1, så jobber som krever en høyere `requires.level` er utenfor rekkevidde. |
| `sb-billboards` | Tavler i verden og `/billboard`. | Ingenting annet bruker den. Tavler som allerede er satt opp forblir lagret til den er tilbake. |
| `sb-owlpost` | Brev og henting av pakker. | Lagrede brev og pakker venter til modulen starter igjen. |
| `sb-mirrors` | Utveksle navn, legg igjen meldinger og svar skriftlig. | Samtaler avsluttes. Kontakter og meldinger beholdes. |
| `sb-ministry` | Utsted og kontroller lisenser for immivering, sopelime og handel. | Oppføringene beholdes. Registeret er utilgjengelig. |
| `sb-shops` | Butikkdisker, kasser, skjøter og `/shop`. | Ingenting annet trenger den. Butikker, varer og kasser forblir lagret til den er tilbake. |
| `sb-3rdeye` | Øyet, og de innebygde spillervalgene (presentere deg, papirer, mynter, gjenstander, jobbtilbud, huspoeng). | `/give`, `/hire`, `/prefect` og de andre kommandoene gjør fortsatt den samme jobben. Ressurser som legger til valg i øyet hopper over dem når `getThirdEye()` er `undefined`. |
| `sb-auror` | Lovhåndhevelse: pågripelser, Aurorkontoret, celler, Azkaban, bøter, arrestordrer og rulleblad. | Auror- og patruljejobbene finnes fortsatt og får lønn, de kan bare ikke arrestere noen. Andre ressurser sjekker `getAuror()` først. |
| `sb-admin` | Stabsmenyen, nettpanelet, utestengelser, advarsler, rapporter og stabskommandoene på den siden. | Du må legge Spell-Box-ID-en din i `permissions.owners` for hånd, og roller kan bare deles ut ved å redigere databasen. |

## Hvem trenger hvem

Hver modul er avhengig av `sb-core`. Utover det:

- Alt som åpner en meny eller en fremdriftslinje vil ha `sb-ui` til å tegne den.
- `sb-jobs`, `sb-gringotts` og `sb-shops` har egne sider i Spell-Box-stil og trenger at `sb-ui` kjører. De starter automatisk etter den.
- `sb-school` lærer bort formler gjennom `sb-spells` når den er der.
- Spillervalgene i `sb-3rdeye` lener seg på `sb-inventory`, `sb-jobs` og `sb-school`, og hvert av dem dukker bare opp når modulen det trenger kjører.
- `sb-jobs` betaler lønn inn i hvelvet enten `sb-gringotts` kjører eller ikke.
- `sb-shops` fyller hyllene fra vesken i `sb-inventory`, tar betaling fra hvelvet gjennom kontoene i `sb-gringotts`, driver fagbutikker fra jobber i `sb-jobs`, og setter diskene sine på øyet i `sb-3rdeye` (`/shop` virker uten den).
- `sb-billboards` fyller Huspokal-tavler fra `sb-school` når den er der.
- `sb-auror` setter valgene sine på `sb-3rdeye`, ransaker gjennom `sb-inventory`, tar bøter fra hvelvet gjennom `sb-gringotts`, henger etterlysningsplakater på tavler fra `sb-billboards` og skriver til loggen i `sb-admin`, hver bare når den modulen kjører.

Ingen av dem importerer koden til hverandre. Der én bruker en annen, går det gjennom det offentlige API-et og sjekker at den er der først, på samme måte som [ressursene dine bør gjøre](/build/your-first-resource#using-the-other-modules).

## Hver modul har sin egen config

Moduler som har innstillinger skriver en `config/`-mappe inne i sin egen ressursmappe første gang de kjører. Hver fil og hvert felt står i [config-oppslaget](/reference/config).

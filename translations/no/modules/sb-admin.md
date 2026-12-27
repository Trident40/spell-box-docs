---
source: 926e16cca2
---

# sb-admin

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Klient</span><span class="tag staff">Stab</span></div>

Alt staben din trenger, på to steder: en meny i spillet (**F7**) og et nettpanel i nettleseren. Utestengelser, advarsler, kick, notater, spillerrapporter, redigering av karakterer (årstrinn, hus, eksamener, jobb, navn og mer), tilskuermodus, noclip, en direktekonsoll, stabsroller og omstarter av serveren. Alt havner i én historikk per spiller, så den som har neste vakt kan se hva som skjedde før dem.

## Stabsmenyen

Trykk **F7** eller skriv `/admin`. Et panel åpner seg til venstre med seks faner. Stabssiden er på engelsk, så fanene heter det samme som her:

| Fane | Hva som er der |
| --- | --- |
| **Hjem** | Slå av og på Noclip, Usynlig, Gudemodus og øktnumre over hodene. Helbred deg selv, teleporter til kartmerket ditt eller kopier posisjonen din. **Ventende rapporter** viser de tre nyeste åpne rapportene, hver med knappen *Ta den*. |
| **Players** | Alle som er pålogget, med ping og jobb. Klikk på en for å åpne kortet deres. |
| **Rapporter** | Det spillerne sendte med `/report`. Ta en rapport så laget og spilleren får vite at du følger opp. Lukk den med en merknad, så får spilleren beskjed igjen. |
| **History** | Hver utestengelse, advarsel, kick, hvert notat og hver karakterendring, søkbart. Det er et filter for utestengelser som fortsatt gjelder. |
| **Log** | Hva resten av staben gjør, direkte. |
| **Server** | Kunngjøringer, planlagte omstarter, tid og vær i spillet. |

Tastene `1` til `6` bytter fane, og `/` går til spillersøket. **Esc** går først ut av det aktive tekstfeltet og lukker menyen neste gang du trykker. Menyen skalerer riktig på 1440p- og 4K-skjermer.

Spillerkortet står ved siden av menyen. Øverst er knappene: melding, gå til, hent, send tilbake, tilskuermodus, frys og helbred, så alt for å [redigere karakteren](#editing-a-character), så advarsel, kick, utestengelse og notat. Under det står detaljene deres (Spell-Box-ID, ping, kart, karakter, penger, skolehistorikk, nivå, formler, IP og posisjon) og hele historikken deres.

Knapper vises bare for det rollen din har lov til. En moderator ser for eksempel ikke Ban.

### Hva spilleren ser

- **Advarsler** er ikke bare en linje i chatten. En boks dukker opp midt på skjermen deres, og de må vente gjennom den i noen sekunder (`warns.holdSeconds`) og klikke *Jeg forstår*. Var de avlogget, venter den på dem neste gang de kobler til. Historikken viser om de har sett den.
- **Frys** stopper dem fra å bevege seg og setter en liten linje øverst på skjermen så de vet hvorfor.
- **Kunngjøringer** og **meldinger fra staben** dukker opp øverst på skjermen og havner i chatten.
- **Kick** og **utestengelser** viser grunnen på spillets frakoblingsskjerm. En utestengelse viser også ID-en sin, når den slutter, og lenken for å klage hvis du har satt en.

Alt dette er oversatt til spillerens [språk](/core/languages). Stabssiden er på engelsk.

### Tilskuermodus

Kameraet ditt glir etter spilleren, uansett hvor de går. **Backspace** (eller `/spectate` igjen) stopper det og setter deg tilbake der du var. Mens du er tilskuer, kan ingen se deg.

### Noclip

**F8** eller `/noclip`. Fly gjennom vegger:

| Tast | Gjør |
| --- | --- |
| W A S D | Beveg deg dit kameraet ser |
| Mellomrom | Opp |
| Ctrl | Ned |
| Shift | Fort |
| Alt | Sakte |

Mens den er på, kan ingen andre se deg, ingen støter borti deg og ingenting skader deg. Slår du den av, blir du satt ned på bakken under der du er.

F7 og F8 kan byttes i spillets Kontroller (under navnet på serveren din).

## Nettpanelet

Nettpanelet kjører inne i selve sb-admin. Det er ingenting annet å installere.

**Logge inn:** skriv `/panel` i spillet. Du får en engangslenke i chatten (og på utklippstavlen). Åpne den i nettleseren, så er du inne, uten passord å holde styr på. Aller første gang, før noen har en rolle, skriver du `sbadmin web` i serverkonsollen i stedet. Det gir en kode med full tilgang.

**Åpne det opp:** det lytter på port **40125**. Åpne den porten på maskinen din (TCP), eller sett den bak en reverse proxy og sett `web.publicUrl` så lenkene peker til riktig adresse.

| Side | Hva som er der |
| --- | --- |
| **Dashboard** | Spillere pålogget, en spillergraf for siste 24 timer, toppen, minne, CPU, åpne rapporter, utestengelser som gjelder og de siste stabshandlingene. |
| **Players** | Alle som er pålogget. Klikk på en for det samme kortet som i spillet. Søket finner også avloggede kontoer, så du kan utestenge eller skrive et notat om noen som ikke er på. |
| **Reports** | Det samme som i spillet, med et direktemerke i sidefeltet. |
| **History** | Hver utestengelse, advarsel, kick, hvert notat og hver karakterendring. |
| **Live console** | Serverloggen mens den skjer, og et felt for å kjøre konsollkommandoer (krever `admin.console`). |
| **Staff activity** | Hvem gjorde hva, fra spillet, panelet eller konsollen. |
| **Staff roles** | Hvem som har hvilken rolle. Del ut roller eller ta dem bort (krever `admin.roles`). |
| **Server** | Kunngjør, start på nytt om noen minutter, kick alle, tid og vær i spillet. |

Nettleseren får endringene i oversikten, rapporttelleren og sanntidskonsollen direkte. Tallene i oversikten kommer hvert 10. sekund. Det trengs ingen stadige forespørsler.

**Sanntidskonsollen** filtrerer etter nivå og tekst, fullfører kommandoer med **Tab** og beholder historikken når du laster siden på nytt. Ruller du opp, ser du en knapp for nye linjer i stedet for å bli sendt ned igjen. I hele panelet går `/` til søkefeltet, og **Alt+1** til **Alt+8** bytter side.

En økt varer i `web.sessionHours` timer (12). Panelet sjekker `admin.panel` hvert 15. sekund. Fjerner du rollen, avsluttes tilgangen ved neste kontroll, og datastrømmene stenges straks, akkurat som ved utlogging. Antall innloggingsforsøk er begrenset per IP-adresse. Bare de som har `admin.ban`, ser IP-adresser og maskinvare-ID-er.

### Slik beskytter panelet seg

- Panelet sjekker `Origin` og `Sec-Fetch-Site` og avviser forespørsler fra andre nettsteder, slik at de ikke kan bruke økten til noen i staben.
- Send endringer som JSON (ellers `415`). Innhold over 64 KB gir `413`. Hver økt tillater 120 endringer i minuttet, deretter får du `429` med `Retry-After`.
- Hvert svar har strengere sikkerhetshoder. Når `web.publicUrl` starter med `https://`, merkes informasjonskapselen for økten med `Secure`, og panelet sender HSTS.
- Panelet stoler bare på `X-Forwarded-For` når `web.publicUrl` er satt og forespørselen kommer fra samme maskin (den omvendte proxyen din). Ellers bruker det adressen det ser direkte.
- Filene til panelet mellomlagres med ETag og sendes komprimert med Brotli eller gzip, så panelet åpnes raskt selv med treg forbindelse.

::: details For deg som bruker panelets API
Datastrømmen sender `hello` ved tilkobling, `logs` (flere linjer fra konsollen i stedet for én med `log`), `stats` (tall fra oversikten hvert 10. sekund) og `counts` (åpne rapporter). `GET /api/counts` gir de samme tallene, og `GET /api/dashboard?points=N` legger til de siste `N` punktene i spillergrafen. I spillet inneholder tilbakekallene `sb-admin:open` og `sb-admin:refresh` nå `latestReports`.
:::

## Redigere en karakter

Åpne kortet til noen, så handler midten av det om karakteren deres. Det virker på alle med en karakter i spill, fra F7-menyen eller nettpanelet.

| Gruppe | Knapper | Tillatelse |
| --- | --- | --- |
| **Karakter** | Navn og detaljer (fornavn og etternavn, heks eller trollmann, fødselsdato, nasjonalitet). Karaktervalg lagrer dem og sender dem tilbake til karakterlista si. | `admin.character` |
| **Galtvort** | Årstrinn (1 til 7), Hus (eller ufordelt), Uteksaminer / Tilbake til Galtvort, Eksamener (sett eller fjern hvilken som helst O.W.L. eller N.E.W.T.), Huspoeng, Skolerolle (prefekt, hovedelev, rumpeldunkkaptein eller en du skriver selv) | `admin.school` |
| **Magi** | Formler (lær bort en, eller ta den bort), Nivå (sett et nivå, eller gi eller ta XP) | `admin.spells`, `admin.level` |
| **Arbeid** | Jobb (hvilken som helst jobb i `jobs.json`, hvilken som helst grad), Fjern jobb, På/av vakt, Gruppe (vises når du har satt opp gjenger) | `admin.jobs` |
| **Penger og gjenstander** | Penger (gi, ta eller sett en konto til et beløp), Gjenstand (gi eller ta) | `admin.money`, `admin.items` |

Dette er stabsoverstyringer, så reglene til skolen og jobbene står ikke i veien. Du kan sette en andreårselev i sjette klasse, skrive inn en N.E.W.T. for noen som aldri tok den, sende en uteksaminert tilbake til skolen eller gjøre en førsteårselev til auror. Noen ting gjelder fortsatt: graden i en jobb må finnes, navn følger de samme reglene som i karakterskaperen, og huspoeng går bare til sorterte elever (de teller mot Huspokalen).

Hva hver endring gjør under panseret:

- **Årstrinn** flytter timene deres til fagene for det nye året og starter tellingen av timer mot neste år på nytt. For en uteksaminert endrer det bare det siste året i historikken deres.
- **Uteksaminer** avslutter timene og skolerollene deres, akkurat som å gå ut gjennom sb-school. **Tilbake til Galtvort** gjør dem til elev igjen på årstrinnet i historikken deres. Jobben og pengene blir som de er.
- **Hus** går gjennom Sorteringen, så alt som lytter på `player:sorted` får høre om det. Poeng de har tjent blir igjen hos det gamle huset.
- **Fjern jobb** setter dem tilbake på standardjobben (`jobs.default` i core.json, `unemployed` rett ut av boksen).
- **Å sette et nivå** hopper over belønningene for nytt nivå. Å gi XP spiller av nytt nivå som vanlig.

Spilleren får en liten beskjed på skjermen for de fleste endringene ("En i staben flyttet deg til fjerde klasse"), på sitt eget språk. Formler, huspoeng og XP sier allerede fra selv.

Hver endring skrives ned to ganger. Den dukker opp direkte i **Log**-fanen, og den lagres i spillerens historikk som en **edit** med en `E-`-ID, som sier hva det var før og etter (`year 2 → 6`, `Unemployed → Auror · Head Auror`). Det betyr at den fortsatt er der etter en omstart, at den står på kortet deres ved siden av advarsler og utestengelser, og at History-fanen kan filtrere på bare endringer.

## Utestengelser

```
/ban 4 3d Duping Galleons through the satchel
/ban SB-7KQ2MX perm Hacking
/unban B-7KQ2MX Appeal accepted
```

Tidene er `30m`, `6h`, `3d`, `2w`, `1mo` eller `perm`. Du kan utestenge noen som er avlogget med Spell-Box-ID-en deres, fra chatten eller fra søket i nettpanelet.

Hver utestengelse, advarsel, kick, hvert notat og hver karakterendring får en kort ID: `B-` for utestengelser, `W-` advarsler, `K-` kick, `N-` notater, `E-` endringer. Spillerne oppgir den når de klager, og `/unban` tar den.

Utestengelser henger på Spell-Box-kontoen. Med `bans.matchHardware` slått på (standard) henger de også på maskinvare-ID-en til PC-en, så en ny konto kommer ikke rundt dem. Dukker en utestengt spiller opp på en ny konto, legges den kontoen til i utestengelsen. `bans.matchIp` gjør det samme med IP-adresser. Den er av som standard, fordi folk deler hus, universitetsnett og mobiloperatører.

Servereieren kan ikke kickes, utestenges eller fryses av noen andre.

## Rapporter

Hvilken som helst spiller kan skrive:

```
/report someone is flying a broom through the library
/report 4 keeps casting Depulso at people in Hogsmeade
```

Et tall først angir hvilken spiller det gjelder. Påloggede medarbeidere får rapporten straks i begge panelene. Er ingen pålogget, lagres den under Rapporter og i **Ventende rapporter** på Hjem. Spilleren får beskjed når noen tar saken. En lukket rapport kan ikke lukkes på nytt, så to medarbeidere får ikke lukket samme sak to ganger. En ventetid (`reports.cooldownSeconds`) hindrer spam.

## Omstarter

`/restartin 15` (eller Server-fanen) teller ned og advarer alle på skjermen ved minuttene i `restarts.warnAt`. Ved null lagres alle, og med `restarts.exit` slått på stopper serverprosessen, så verten eller prosessbehandleren din starter den igjen. `/restartin cancel` avlyser.

For daglige omstarter, legg tider i `restarts.times`, som `["06:00", "18:00"]` (etter serverens klokke).

## Roller

Roller ligger i `core.json` i sb-core ([Tillatelser](/core/permissions)). Rett ut av boksen:

- `owner` og `admin` kan gjøre alt her.
- `moderator` dekker hverdagen: menyen, spillere, kick, advarsler, notater, historikk, rapporter, meldinger, tilskuermodus, frysing, teleport, helbredelse, noclip og ID-er. Ingen utestengelser, penger, gjenstander, karakterendringer eller serverkontroll.

Alle tillatelsene sb-admin bruker står på [tillatelsessiden](/reference/permissions).

## Kommandoer

`<id>` er spillerens øktnummer (de ser det med `/id`). De fleste kommandoene tar også en Spell-Box-ID. Beløp skrives som `5g 3s`.

| Kommando | Tillatelse |
| --- | --- |
| `/admin` | `admin.panel` |
| `/panel` | `admin.web` |
| `/kick <id> <reason>` | `admin.kick` |
| `/warn <id> <reason>` | `admin.warn` |
| `/ban <id> <time> <reason>` | `admin.ban` |
| `/unban <ban id> [reason]` | `admin.ban` |
| `/note <id> <text>` | `admin.notes` |
| `/dm <id> <message>` | `admin.dm` |
| `/announce <message>` | `admin.announce` |
| `/goto <id>`, `/bring <id>`, `/sendback <id>` | `admin.teleport` |
| `/tp <x> <y> <z>`, `/tpm` (kartmarkøren din) | `admin.teleport` |
| `/spectate [id]` | `admin.spectate` |
| `/freeze <id>` | `admin.freeze` |
| `/heal [id]` | `admin.heal` |
| `/invisible`, `/god` | `admin.ghost` |
| `/ids` | `admin.ids` |
| `/settime <hour> [minute]`, `/setweather <name>` | `admin.world` |
| `/restartin <minutes> [reason]`, `/restartin cancel` | `admin.server` |
| `/givemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/takemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/setmoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/giveitem <id> <item> [count]` | `admin.items` |
| `/takeitem <id> <item> [count]` | `admin.items` |
| `/setyear <id> <1-7>` | `admin.school` |
| `/sethouse <id> <house or none>` | `admin.school` |
| `/setstage <id> student\|graduate` | `admin.school` |
| `/setexam <id> owl\|newt <subject> <O\|E\|A\|P\|D\|T\|none>` | `admin.school` |
| `/removejob <id>` | `admin.jobs` |
| `/setname <id> <first name> <last name>` | `admin.character` |
| `/charselect <id>` | `admin.character` |
| `/getloc [note]` | `admin.getloc` |
| `/noclip` | `admin.noclip` |
| `/report [id] <what happened>` | alle |

Penger staben gir, tar eller setter havner i pengeloggen merket som admin-tildeling, -fjerning eller -setting, så det er lett å skille fra det spillerne har tjent.

For å sette en jobb, en gruppe eller et nivå fra chatten finnes `/setjob`, `/setgang` (sb-jobs) og `/setlevel`, `/givexp` (sb-leveling) fortsatt. `/setjob` fra chatten sjekker kravene til jobben, det gjør ikke spillerkortet.

Styrer sb-school skoledagen, tar klokka dens tilbake tiden ved neste tikk etter en `/settime`.

### `/getloc`

Skriver ut hvor du står og hvilken vei du ser, slik Spell-Box-configer vil ha et sted:

```json
"position": { "x": 1200, "y": -340, "z": 85 }, "yaw": 90
```

Det havner på utklippstavlen med en gang, og i serverkonsollen også, med notatet ditt hvis du skrev et. Så du kan gå rundt og merke steder (`/getloc owlery door`, `/getloc three broomsticks bar`) og kopiere dem ut av loggen senere.

## Serverkonsoll

```
sbadmin players
sbadmin kick <who> <reason>
sbadmin warn <who> <reason>
sbadmin ban <who> <time> <reason>
sbadmin unban <ban id>
sbadmin bans
sbadmin announce <text>
sbadmin restart <minutes>|cancel
sbadmin web
sbadmin role add <who> <role>
sbadmin role remove <who> <role>
```

`<who>` er en Spell-Box-ID, et kontonavn eller et øktnummer.

## Config

`config/admin.json` skrives første gang serveren starter. Alle innstillingene står på [config-siden](/reference/config#sb-admin).

## For dine egne ressurser

En antijuks, en Discord-bot eller hva som helst annet kan utestenge, advare og lese historikk gjennom [admin-API-et](/api/admin). Hver stabshandling sender også [`admin:action`](/reference/events#admin), og hver rapport sender `admin:report`.

## Hvor de andre stabskommandoene bor

Stabskommandoer ligger hos modulen de hører til, så du får bare dem for det du kjører:

| For | Se i |
| --- | --- |
| Kontoer: låse opp, nullstille, koble fra | [sb-core](/modules/sb-core#commands) |
| Skole: timer, poeng, eksamener, sortering | [sb-school](/modules/sb-school#commands) |
| Formler: lære bort og glemme | [sb-spells](/modules/sb-spells#commands) |
| Jobber og gjenger: `/setjob`, `/setgang` | [sb-jobs](/modules/sb-jobs#commands) |
| Karakterskjermen: `/creatorspot` | [sb-characters](/modules/sb-characters#commands) |

Eller se alle sammen på én side: [Kommandoer](/reference/commands).

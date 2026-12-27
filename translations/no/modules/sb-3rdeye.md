---
source: 8c5af1fc6c
---

# sb-3rdeye

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Klient</span></div>

Hold inne **venstre Alt**, så åpner et lite øye seg midt på skjermen. Se på noe, og hvis det er noe du kan gjøre med det, våkner øyet (gyllen iris, en ring av runer som snurrer sakte) og valgene glir ut ved siden av. **Klikk** for å åpne menyen, og klikk så på et valg, eller trykk tallet.

Det virker på andre spillere, NPC-er, skapninger, rekvisitter, kartets egne plasserte objekter (benker, kister, dører) og helt vanlige steder i verden. Det er andre ressurser som legger til valgene. sb-3rdeye tar seg av øyet, strålen, menyen, avstandssjekkene og sikkerheten.

<figure>
  <img src="/img/eye-on-player.jpg" alt="Det tredje øyet hviler på en annen spiller, med valgene ved siden av" loading="lazy">
  <figcaption>Alt holdt inne mot en annen elev. Øyet blir gyllent når det er noe å gjøre.</figcaption>
</figure>

## Hva du kan gjøre med andre spillere

Rett ut av boksen gjør det allerede en god del, så serveren har noe fra første dag. Se på noen innen et par meter:

| Valg | Hvem ser det | Hva skjer |
| --- | --- | --- |
| **Presenter deg** | Alle | De får vite navnet ditt. God skikk, og slik navn sprer seg i RP. |
| **Vis papirene dine** | Alle | Et kort dukker opp på skjermen deres: navnet ditt, hvor du er fra, huset og årstrinnet ditt (elever) eller jobben din (uteksaminerte), og nivået ditt når sb-leveling kjører. |
| **Gi mynter** | Alle med mynter i pungen | Skriv et beløp (`2g 5s`), så går det fra pung til pung. Høyst 100 galleoner om gangen som standard, og går de sin vei mens du teller opp, blir myntene hos deg. |
| **Gi noe** | Alle med noe i vesken | Velg en gjenstand og si hvor mange. Det går gjennom vesken sin egen gi-funksjon, så bærevekten teller og ingenting kan dupliseres. Trenger sb-inventory. |
| **Tilby dem en jobb** | Sjefer | De får jobbtilbudet og kan si ja eller nei. Trenger sb-jobs. |
| **Styr ansatt** | Sjefer, når de ser på sine egne ansatte | Forfremme, degradere eller si dem opp. Trenger sb-jobs. |
| **Gi / trekk huspoeng** | Prefekter (opptil 5) og stab med `school.points` (opptil 50) | Velg hvor mange, si hvorfor, ferdig. Havner i protokollen for Huspokalen. Trenger sb-school. |
| **Hvem er dette? (stab)** | Stab med `admin.lookup` | Øktnummer, Spell-Box-ID, borger-ID, årstrinn eller jobb, pung. Virker på lengre avstand. |

Presentasjoner og visning av papirer har kort ventetid per spillerpar, så ingen kan fylle skjermen til andre med meldinger. Valget står i grått med «Vent litt» under. Du kan slå av hvert valg i oppsettet eller alle på én gang hvis du vil bruke dine egne.

<figure>
  <img src="/img/eye-menu.jpg" alt="Menyen til det tredje øyet er åpen, med nummererte valg" loading="lazy">
  <figcaption>Klikk, så åpner menyen seg. Velg med musen eller 1 til 9.</figcaption>
</figure>

## Kontroller

| Handling | Standard |
| --- | --- |
| Åpne øyet | Hold inne **venstre Alt**. Spillerne kan flytte den under spillets Kontroller, under navnet på serveren din. |
| Åpne menyen | **Venstreklikk** |
| Velg | Klikk, trykk **1 til 9** eller bruk **↑/↓** (også W/S, Tab og Shift+Tab) og deretter **Enter**. **Home** og **End** går til første eller siste valg. Piltastene går rundt i listen og hopper over grå valg. |
| Lukke | Slipp Alt, **Esc**, **høyreklikk**, eller klikk et annet sted |

Ser du på noe som har valg, men er for langt unna, åpner øyet seg halvveis og viser **Kom nærmere** med omtrentlig avstand i meter. Under øyet står det hva du ser på. Går du bort fra noen mens menyen er åpen, blir valg utenfor rekkevidde grå til du kommer tilbake.

Enkelte valg står i grått med årsaken under («Vent litt», «Ikke nok penger»). Du kan først velge dem når årsaken er borte.

Mens øyet er åpent er det bare kasting som holdes tilbake, så klikket ikke også sender av gårde en formel. Du kan fortsatt gå og se deg rundt. Øyet holder seg lukket mens vesken, en meny eller chatten har tastaturet, og før en karakter er i spill.

## Config

`config/3rdeye.json`. Alle feltene står i [config-oppslaget](/reference/config#_3rdeye-json).

| Innstilling | Standard | Hva den gjør |
| --- | --- | --- |
| `key` | `"lalt"` | Standardtasten for øyet. |
| `mode` | `"hold"` | `"hold"` eller `"toggle"`. |
| `selectKey` | `"mouse1"` | Åpner menyen. |
| `rayLength` | `1500` | Hvor langt øyet ser, i cm. |
| `defaultDistance` | `300` | Hvor nær du må være for et valg som ikke sier noe selv, i cm. |
| `traceIntervalMs` | `50` | Tid i ms mellom øyets kontroller når kameraet beveger seg. |
| `idleTraceMs` | `250` | Tid i ms mellom kontrollene når kameraet står stille. |
| `freezeMovement` | `false` | Hindrer spilleren i å gå mens øyet er åpent. |
| `interactions` | | De innebygde spillervalgene: hvert av eller på, rekkevidde, myntgrense, poenggrenser, nedkjøling. |

## Kommandoer

| Kommando | Hvem | Gjør |
| --- | --- | --- |
| `/3rdeye list` | `admin.3rdeye` | Alt som er registrert: ID, type, ressurs, valg. |
| `/3rdeye debug` | `admin.3rdeye` | Logger hva folk ser på og velger til serverkonsollen. Viser også nøklene til kartets egne objekter. |

De samme to virker i serverkonsollen som `3rdeye list` og `3rdeye debug`.

## Hvis øyet ikke dukker opp

- Serverkonsollen skal si `[sb-3rdeye] ready`.
- Sjekk at ingenting annet på spillerens PC bruker venstre Alt. Eller sett `key` til noe annet (`"g"`, `"mouse4"`), eller `mode` til `"toggle"`.
- Øyet holder seg lukket mens chatten, vesken eller en Spell-Box-meny har tastaturet.
- Øyet spør bare serveren om måltyper med registrerte valg (spillere, NPC-er, nivåobjekter, soner osv.). Det er normalt at ingenting sendes når du ser over et tomt gulv uten registrerte valg.
- Ingenting på noen? Slå på `/3rdeye debug`, se på dem og følg med i konsollen. `0 option(s)` betyr at ingenting passet: for langt unna, eller hver `canInteract` sa nei.

## For utviklere

Med [API-et for det tredje øyet](/api/thirdeye) kan du gi spillere, NPC-er, fabeldyr, rekvisitter, kartobjekter og soner egne valg. Et valg kan kjøre på serveren, utløse en hendelse eller be spillerens klient åpne skjermbildet ditt. Send med `{ resource: 'your-resource' }` for å fjerne valgene automatisk når ressursen stopper. Du kan også [vise et valg i grått med en begrunnelse](/api/thirdeye#greyed-out-options) i stedet for å skjule det.

Hendelse: `3rdeye:selected`.

---
source: dbdda2ab43
---

# sb-auror

Lov og orden i byen din. Aurorer og Magisk lovhåndhevingspatrulje kan binde folk med Incarcerous, føre dem i armen, ransake dem, ta tryllestaven deres, og så bestemme hva som skjer på **Aurorkontoret**: en advarsel, en bot, en arrestcelle eller en tur i Azkaban. Alt havner på et rulleblad som blir liggende i databasen, og etterlysningsplakater dukker opp på sb-billboards-tavlene dine av seg selv.

Den trenger [sb-core](/modules/sb-core). Den blir mye bedre med [sb-3rdeye](/modules/sb-3rdeye) (alt det praktiske ligger der), [sb-inventory](/modules/sb-inventory) (ransaking og beslag), [sb-gringotts](/modules/sb-gringotts) (bøter som tar av hvelvet) og [sb-billboards](/modules/sb-billboards) (etterlysningsplakater).

## Hvem kan gjøre hva

Som standard er to jobber fra `jobs.json` lovhåndhevelse. Hver fullmakt låses opp på en bestemt grad, og du kan flytte hvilken som helst av dem i `config/auror.json`:

| Fullmakt | Aurorkontoret | Magisk lovhåndhevingspatrulje |
| --- | --- | --- |
| Binde, føre, ransake, arrestceller, bøter, rulleblad | Aurorlærling (0) | Patruljetrollmann (0) |
| Ta en tryllestav | Aurorlærling (0) | Senior patruljetrollmann (1) |
| Sende til Azkaban | Auror (1) | aldri |
| Utstede arrestordrer | Seniorauror (2) | Patruljekaptein (2) |
| Benåde en sak | Leder for Aurorkontoret (3) | aldri |

Betjentene må være på vakt (`/duty`) med mindre du slår av `dutyRequired`. Den med høyest grad i hver styrke er sjef og kan ansette, si opp og forfremme fra den vanlige [sjefssiden](/modules/sb-jobs#running-a-workplace) (`/boss`) eller **Personell** på Aurorkontoret.

## På gata

Hold det tredje øyet på noen innen rekkevidde:

- **Incarcerous (bind)**: en kort kasting, så kommer tauene. De kan ikke gå, kaste formler eller røre vesken sin. Logger de av mens de er bundet, kommer de tilbake bundet der de var.
- **Relashio (løs)**: tauene faller av.
- **Før dem i armen**: de går bak deg til du slipper.
- **Ransak dem**: du ser pungen og vesken deres. Smuglergods (en forbannet gjenstand som standard) kan beslaglegges som bevis. Senior betjenter kan beslaglegge hva som helst.
- **Beslaglegg tryllestaven / Gi tryllestaven tilbake**: ingen tryllestav, ingen formler.
- **Opprett en sak / Sjekk rullebladet**: hopper rett inn på kontoret med dem valgt.

Den som er bundet kan trykke **Mellomrom** for å vri seg. Det tar noen sekunder og virker én gang av fem, med en pause imellom. Ingen kan vri seg løs mens de blir ført. Betjenter på vakt i nærheten (innen 50 m) får beskjed når noen kommer seg løs. Liker du ikke det? Sett `restrain.struggle` til `false`.

Det finnes kommandoer også, for når øyet ikke er for hånden: `/incarcerous <id>`, `/relashio <id>`, `/escort <id>`, `/search <id>`, og `/backup`, som sender en patronus til alle betjenter på vakt og setter en markør på kartet deres.

## Aurorkontoret

**F5** (eller `/auror`) åpner kontoret for betjenter. Du kan endre tasten under kontrollene i spillet. **1** til **5** bytter side, **/** går til søkefeltet, **Enter** bekrefter et dialogvindu og **Esc** lukker det.

- **Saksmappe**. Velg en mistenkt i byen eller oppgi innbygger-ID eller saksnummer for en som er borte. Kryss av for anklagene, legg til notater og velg advarsel, bot, arrestcelle eller Azkaban. Boten og begge soningstidene summeres etter hvert. Saken registreres først når du har sjekket **straffeutmålingen**. Selv for fraværende trekkes boten først fra pengepungen og så fra hvelvet, om nødvendig fra begge. Restgjelden føres på saken. Du kan advare eller bøtelegge en som er borte. I stedet for fengsling tilbyr kontoret **Utsted en etterlysning i stedet**.
- **Etterlyst**: åpne arrestordrer som pergamentplakater. Utsted en ny med en grunn og eventuelt en dusør, eller trekk tilbake en. Oppretter du en sak mot noen, regnes arrestordrene deres som gjennomført.
- **Rulleblad**. Søk etter alle, også fraværende, på navn, innbygger-ID, saksnummer eller etterlysningsnummer. Rullebladet viser alle saker og etterlysninger med samlede bøter, utestående beløp og antall dommer til Azkaban. Kontorledelsen kan benåde her. Saken blir stående merket som benådet, og den som fortsatt sitter inne, slipper ut.
- **Varetekt**: alle i en celle eller i Azkaban, hvor lenge de har igjen, og en knapp for å slippe dem ut tidlig.
- **Personell** (bare styrkens leder). Se hvem fra styrken som er i byen, med grad og vaktstatus. Endre graden til underordnede, si dem opp eller tilby noen i byen en stilling på laveste trinn. De svarer på egen skjerm, og vanlige jobbkrav gjelder. Dette krever at [sb-jobs](/modules/sb-jobs) kjører.

## Celler og Azkaban

Soningstiden går bare i byen, så det hjelper ikke å logge av. Den som går for langt, blir hentet tilbake og får beskjed. Når tiden er ute, slipper fangen ut på løslatelsesstedet. Den som løslates tidlig mens de er borte (benådning, **Varetekt**, `/release`), kommer dit med tryllestaven tilbake neste gang de logger på.

Staben setter opp stedene i spillet. Stå der du vil ha det og skriv:

```
/aurorplace azkaban                 where Azkaban prisoners are kept
/aurorplace release                 where people are let out
/aurorplace cell <name> [label]     a holding cell (add as many as you like)
/aurorplace remove <name>
/aurorplace list
```

Til Azkaban og et løslatelsessted finnes, sender ikke kontoret noen dit, og sier fra om det. En arrestcelle går til den som er mest ledig.

Stab med `admin.auror` får også `/release <id>` (ut av varetekt, tauene av, tryllestaven tilbake) og `/clearrecord <id or citizen id>` (benåder hver sak på rullebladet deres og lukker arrestordrene).

## Etterlysningsplakater

Kjører sb-billboards, viser hver tavle med `wanted` i navnet de åpne arrestordrene som plakater, og et "ingen er etterlyst"-oppslag når det ikke er noen. Endre ordet med `billboards.match`.

## Config

`config/auror.json` skrives første gang serveren starter. Det du mest sannsynlig kommer til å endre står under, og alle feltene står i [config-oppslaget](/reference/config#auror-json).

| Innstilling | Standard | Hva den gjør |
| --- | --- | --- |
| `key` | `"f5"` | Åpner kontoret. F9 og F12 kan ikke brukes. |
| `dutyRequired` | `true` | Virker bare mens man er på vakt. |
| `forces` | auror, mlep | Hvilke jobber som er lovhåndhevelse, og graden hver fullmakt låses opp på. |
| `reach` | `250` | Hvor nær du må være for det praktiske, i cm. |
| `restrain.castMs` | `1500` | Hvor lang tid Incarcerous tar. |
| `restrain.struggle` / `breakChance` / `struggleCooldown` | `true` / `0.2` / `30` | Å vri seg løs. |
| `restrain.keepOnLogout` | `true` | Å logge av løser deg ikke. |
| `search.contraband` | `["dark_artefact"]` | Gjenstander alle betjenter kan beslaglegge. |
| `search.seizeAnythingFrom` | `2` | Graden som kan beslaglegge hva som helst. `-1` for ingen. |
| `cells.maxMinutes` / `defaultMinutes` | `15` / `5` | Grenser for arrestceller. |
| `azkaban.maxMinutes` | `60` | Lengste dom i Azkaban. |
| `fines.max` | `"1000g"` | Største bot i én sak. |
| `fines.mode` | `"vanish"` | `"vanish"` tar bøtene ut av spillet, `"treasury"` holder dem i en statskasse i Departementet som kontoret kan se. |
| `fines.fromVault` | `true` | Ta resten fra Flirgots når pungen er tom. |
| `charges` | 12 siktelser | Hver siktelse med bot og minutter i Azkaban. Legg til dine egne. |
| `warrants.maxReward` | `"500g"` | Største dusør på en arrestordre. |
| `billboards.enabled` / `match` | `true` / `"wanted"` | Plakater på sb-billboards-tavler. |
| `backup.seconds` | `180` | Hvor lenge en forsterkningsmarkør blir stående på kartet. |

## For utviklere

Andre ressurser kommer til alt dette gjennom [`getAuror()`](/api/auror): sjekk om noen er bundet, opprett en sak, utsted en arrestordre, les et rulleblad. [Hendelsene](/reference/events#auror) sier fra når noen blir bundet, siktet, sperret inne eller sluppet ut.

Kontoret bruker tilbakekall til serveren. Versjon 0.2.35 legger til `sb-auror:search`, `sb-auror:promote`, `sb-auror:dismiss` og `sb-auror:recruit` og returnerer også `online` og `totals` med rullebladet. To migreringer kjøres automatisk. `006_lookups` lager indekser for søk i rulleblad og etterlysningsliste, og `007_pending` husker hvem som ble løslatt i sitt fravær.

Hver handling en betjent gjør havner også i aktivitetsloggen til [sb-admin](/modules/sb-admin), gjennom [`getAdmin().log()`](/api/admin#log).

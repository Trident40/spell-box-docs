---
source: 2ce8184ddc
---

# sb-school

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Klient</span></div>

Galtvort. Hver nye karakter kommer som førsteårselev og blir sortert. Derfra er det en levende skoledag: klokker, timer i ekte klasserom, lunsj i Storsalen, portforbud i oppholdsrommet. Underveis plukker elevene opp formler, huspoeng, O.W.L. og N.E.W.T., og blir så uteksaminert til voksenlivet.

Skolen er første kapittel, ikke hele boka. Rett ut av boksen kommer en elev gjennom alle sju årene på omtrent 8 til 10 timer spilling, som er en dag eller to for de fleste. Hele tempoet ligger i configen.

Eksamensresultatene følger karakteren som [Galtvort-historikken](#hogwarts-records) deres, så [jobber](/core/jobs-and-gangs#requirements) kan kreve dem og arbeidsgivere kan slå dem opp. Aurorkontoret vil ha skikkelige N.E.W.T.

::: tip Ingen skole på serveren din?
Dropp denne ressursen og sett `characters.startingStage` til `"graduate"` i `core.json` i `sb-core`. Alle starter som voksne.
:::

## Spørsmålene fra Valghatten

Som standard bestemmer Hatten selv (`"sorting": "random"`). Velg `"sorting": "quiz"` i `school.json` for å la Hatten stille noen spørsmål mens spilleren lager karakteren sin. Så roper Hatten ut navnet på huset som svarene peker mot. Først da får spilleren se huset sitt.

Spørsmålene ligger i `config/sorting.json`. Ved første oppstart får du åtte spørsmål i filen så du har noe å begynne med. Slik ser et spørsmål ut.

```json
{
  "id": "table",
  "question": "Four things sit on a table. Which do you reach for?",
  "answers": [
    { "text": "A sword with a nicked blade", "houses": { "Gryffindor": 1 } },
    { "text": "A warm loaf, enough to share", "houses": { "Hufflepuff": 1 } },
    { "text": "A book with no title", "houses": { "Ravenclaw": 1 } },
    { "text": "A silver ring that fits perfectly", "houses": { "Slytherin": 1 } }
  ]
}
```

- `id` er et kort navn du velger selv. Bruk små bokstaver, tall og `_`. Navnet må være unikt.
- `answers` inneholder 2 til 6 svar. `houses` angir hvor mange poeng svaret gir hvert hus. Ett svar kan gi poeng til to hus, for eksempel `{ "Gryffindor": 2, "Slytherin": 1 }`.
- Huset med flest poeng til slutt vinner. Ligger to hus likt på topp, velger Hatten mellom dem.

`sortingQuiz.questions` i `school.json` angir hvor mange spørsmål hver ny karakter får (6 som standard). Spørsmålene trekkes tilfeldig fra filen, så to spillere får sjelden samme sett. Du kan skrive så mange spørsmål du vil.

Her er noen ting det er greit å vite.

- Serveren regner ut poengene. Siden får bare spørsmålene og svarene, aldri opplysninger om hvilke hus svarene gir poeng til. Karakteren får huset Hatten ropte ut.
- Hvis ingen av svarene i filen gir poeng til et av husene, nekter sb-school å starte og sier hvilket hus det gjelder. Da slipper du at et hus blir stående uten elever uten at du merker det.
- Spørsmålene som følger med, finnes på alle tolv språk. Skriver du om et spørsmål, vises det slik du skrev det.
- Karakterer som starter som uteksaminerte med `allowMatureStudents`, svarer også på spørsmålene. Slik husker Hatten hvilket hus de gikk i.
- Lager du en karakter uten å bruke skjermen for å opprette karakterer (med `/newchar` i chatten), hopper du over spørsmålene og Hatten bestemmer selv.

## Skoledagen

En skoledag er en syklus av blokker som gjentas døgnet rundt, så uansett når noen logger på, er det en time like rundt hjørnet. Standarddagen er 4 timer lang:

| Blokk | Faktisk tid | Spillklokke | Storsalen |
| --- | --- | --- | --- |
| 5 timer, 15 min hver | 75 min | 08:00 til 12:00 | frokost |
| Lunsj | 30 min | 12:00 til 13:00 | lunsj |
| 5 timer, 15 min hver | 75 min | 13:00 til 17:00 | tallerkenene står fremme |
| Fritid | 30 min | 17:00 til 21:00 | middag |
| Portforbud | 30 min | 21:00 til 08:00 | ryddet |

Spillets egen klokke følger med. ArcaneMP lar serveren styre sola, så morgentimene er i dagslys og portforbudet er virkelig om natten, for alle. Bordene i Storsalen er dekket etter det. Siden dagen er 4 timer, går den opp med den vanlige klokka: en ny dag starter ved midnatt, klokka 4, klokka 8 og så videre (flytt det med `day.startsAt`).

::: warning Spillklokka gjelder hele serveren
Voksne ute i Galtvang ser den samme sola som elevene. Vil du heller styre din egen dag og natt, sett `day.syncGameClock` til `false`.
:::

Under pungen på HUD-en ser elevene hva som skjer med nedtelling. Først vises timen og rommet («starter om», så «igjen»), deretter Lunsj, Fritid eller Portforbud. Kortet viser «Gå til formelklasserommet» og deretter «På plassen din» med emnet for timen. I fritimer og på fritiden viser det neste time etter slottsklokka («Neste: Eliksirer kl. 14:00»). Alle ser slottsklokka ved siden av stedet de er. Begge deler kommer fra `sb-school` via [`player.ui.track`](/api/player#player-ui-track) og klokka til sb-ui.

### Grupper

Hundrevis av elever får ikke plass i ett klasserom for Formler, så hvert år deles inn i **grupper** etter de klassiske husparene: Griffing med Smygard, Håsblås med Ravnklo. Det blir 14 grupper over de sju årene. Endre parene i `day.pairings`; et hus som ikke er med i noe par får en gruppe for seg selv.

For hver timeplass roterer timeplanen hvert år gjennom fagene sine. Et klasserom tar ett år om gangen, og som standard deler begge halvdelene av et år rommet (`day.sectionsPerRoom: 2`), akkurat som i bøkene. Har et år ingenting ledig, får den gruppen en fritime: et godt tidspunkt for biblioteket.

`/timetable` viser gruppa di, tiden i spillet og de neste timene. Tegnet » markerer gjeldende tidsrom.

### Timene går av seg selv

Når klokka ringer, får hver elev med en time beskjed om hvor den er og blir vist veien. De første 3 minuttene er til å gå (`day.walkMinutes`). Så starter timen, professorens replikker dukker opp underveis (`theory` i `subjects.json`), og på slutten får alle som ble værende huspoengene sine og leksjonen.

Ingen trenger å være pålogget for å undervise. Når en professor *er* pålogget, kan de ta over hvilken som helst time (se [Professorer](#professors)).

Slå av timer som går av seg selv med `day.autoLessons: false` hvis du bare vil ha timer når staben holder dem. Slå av hele skoledagen med `day.enabled: false`, så er du tilbake til timer holdt av staben pluss de faste `timetable`-ekstratimene.

### Å være i rommet

Hvert fag har et **sted**: et klasserom, Drivhus tre, rumpeldunkbanen for Flyging, toppen av Astronomitårnet. En elev som står inne på det stedet når timen deres pågår, blir automatisk registrert som til stede. Ingenting å skrive.

- **For sent:** kommer du mer enn 2 minutter ut i timen (`classes.lateAfterMinutes`), blir du registrert som for sen. Ingen oppmøtepoeng som standard (`classes.latePoints`).
- **Gå tidlig:** en elev må være i rommet mesteparten av timen (`classes.minPresence`, 60 %), ellers teller det ikke.
- **Fulle timer:** en time tar 40 elever (`classes.seats`). Alle etter det sendes til biblioteket for å ta det igjen.

`/attend` virker fortsatt. Du må være i rommet for å bruke den (`classes.attendInRoom`).

### Lunsj og portforbud

Ved lunsj blir elevene vist til Storsalen. Ved portforbud sendes de tilbake til sitt eget oppholdsrom. Fem minutter inn (`curfew.graceMinutes`) er alle som fortsatt vandrer i korridorene **ute av sengen**. Prefekter og stab kan se hvem med `/outofbed`, og det er opp til dem hva som skjer videre. Sett `curfew.autoPoints` hvis du heller vil at slottet trekker poeng av seg selv.

Astronomi er unntaket. Timen begynner ved portforbudet om natta, ett årstrinn hver natt på omgang. Etterpå får elevene fristen og veien tilbake til oppholdsrommet før de regnes som ute av senga.

## Finne veien til timen

Ved hver ringing får en elev spillets egen **gullsti** til neste klasserom, på kartet og minikartet, med en markør og avstand på kompasset. Den forsvinner når de er fremme.

- `/nextclass` sier hva som er neste og setter opp stien.
- `/nextclass library`, `/nextclass great_hall` eller `/nextclass common` viser veien til de stedene.
- `/nextclass off` slår av de automatiske stiene for den eleven; `/nextclass on` henter dem tilbake.
- `/pointme` kaster Pek meg-formelen: tryllestaven sier hvilken vei du skal snu, hvor langt det er, og hvor mange etasjer opp eller ned.

Nekter spillet noen gang å tegne en sti, får eleven Pek meg-retningene i stedet.

## Sette opp klasserommene

Stort sett trenger du ikke det. Hvert klasserom og alle fire oppholdsrom kommer allerede plassert i `config/places.json`, ut fra spillets egne romdata: et punkt i hvert rom som stien leder til, og rommets faktiske form, så "i timen" og "i sengen" betyr innenfor veggene, ikke nær en prikk på kartet.

To steder er ikke med i de dataene: **Storsalen** og **Biblioteket**. Stå midt i hvert av dem i spillet og skriv

```
/place set great_hall
/place set library 25
```

Det lagrer posisjonen din til `config/places.json` med en gang. Tallet er en radius i meter. Har spillet sitt eget navn på stedet du står, lagres det også, og alle spillet setter i det rommet regnes som inne, uansett radius.

| Steds-ID | Hvor | Kommer plassert |
| --- | --- | --- |
| en fag-ID (`charms`, `defence`, `transfiguration`, `potions`, `herbology`, `history_of_magic`, `flying`, `astronomy`, `care_of_magical_creatures`, `arithmancy`, `divination`) | klasserommet for det faget | ja |
| `great_hall` | lunsj | nei, bruk `/place set` |
| `library` | `/study`, og øving | nei, bruk `/place set` |
| `common_gryffindor`, `common_hufflepuff`, `common_ravenclaw`, `common_slytherin` | portforbud | ja |

### Flytte en time et annet sted

- `/place set <id> [radius]` setter den der du står.
- `/place use <id> <game room>` peker den til et av spillets andre rom, som `/place use arithmancy HOG_Class_MuggleStudies`.
- `/place rooms [filter]` lister spillets rom: hvert klasserom (Alkymi, Gomphistorie, Musikk, Kunstforståelse og Gjensitting inkludert), døråpningene deres, hvor hver professor står, og oppholdsrommene. `/place rooms class` snevrer det inn.
- `/place clear <id>` setter den tilbake til spillets eget rom (eller fjerner Storsalen og Biblioteket).
- `/place list` viser hvert sted og hva det bruker.
- `/place here` sier hvilke steder du står i.

Du trenger tillatelsen `school.places`. Admins og rektorer har den gjennom `school.*`.

Kjører du allerede en server med en `places.json` fra en eldre versjon? sb-school fyller inn spillets rom for hvert sted ingen hadde satt, og lar dem du har satt være i fred. Ingenting å slette.

### Bruke /getloc i stedet

Liker du heller å redigere filen? `/getloc` (fra [`sb-admin`](/modules/sb-admin)) kopierer posisjonen din til utklippstavlen i nøyaktig det formatet `places.json` bruker. Lim den inn i oppføringen for stedet, og ta ut `volume` hvis den har en (et sted med `volume` teller alle inne i den boksen, ikke rundt posisjonen):

```json
"charms": {
  "label": "the Charms Classroom",
  "position": { "x": 123456, "y": -98765, "z": -4321 }, "yaw": 90,
  "radius": 12,
  "region": ""
}
```

Start `sb-school` på nytt for å lese inn filen.

## Lære formler

Hver formel hører til faget den undervises i, på det året den vanligvis læres. Lumos og Wingardium Leviosa er Formler i første klasse, Expelliarmus er Forsvar i andre, Evanesco er Transfigurasjon i femte. Spell-Box nekter å starte hvis én formel undervises i to fag.

Å lære en tar to steg:

1. **Teori.** Sitt gjennom leksjonen i timen. På slutten har du teorien.
2. **Øving.** Spillets egen leksjon der du tegner tryllestavbevegelsen dukker opp. Tegn den riktig, så kan du formelen. Bommer du, prøv igjen senere med `/practice`, i det klasserommet eller på biblioteket.

Leksjoner uten formel (det meste av Eliksirer og Urtologi, for eksempel) bestås med teorien alene. For formler spillet ikke har noen tryllestavleksjon for, er øvingen en kort "øver"-linje i stedet.

Gikk du glipp av en time? `/study <subject>` på biblioteket leser deg opp på neste leksjon i det faget. Det tar 3 minutter, gir ingen huspoeng og har en nedkjøling (`learning.studyMinutes`, `learning.studyCooldownMinutes`). Etter det øver du som vanlig.

En time som går av seg selv lærer alltid hver elev deres *egen* neste leksjon, også fra tidligere år. Ingen blir hengende etter.

Slå av øving med `learning.practice: false`, så lærer teorien alene bort formelen.

## Gå opp gjennom årene

Med `progression.mode: "auto"` (standard) rykker du opp etter 4 timer på årstrinnet (`progression.classesPerYear`). Etter hver time og med `/school` ser du framgangen («2 av 4 timer fullført i 3. klasse.»). Så skjer følgende.

- På slutten av **femte år** tar de **O.W.L.**, og på slutten av **sjuende år** **N.E.W.T.**, i hvert fag de har. Karakteren kommer fra hvor mye av faget de mestrer: 90 % av leksjonene er O, 70 % E, 50 % A, og så videre ned til T. En karakter en professor allerede har gitt med `/exam` blir stående. Resultatene kommer med ugle. (`progression.autoExams`)
- Etter sjuende år blir de **uteksaminert** automatisk, så lenge de oppfyller `graduation`-reglene (`progression.autoGraduate`).
- Fra femte år kan en elev som har fått nok skrive `/leaveschool` og gå rett til voksenlivet, uten N.E.W.T. (`progression.leaveFromYear`, `0` for å slå det av).

Sett `progression.mode` til `"staff"`, så er det bare `/advanceyear` som flytter elevene videre, på gamlemåten.

## Professorer

En professor er alle med rollen `professor` (fra serverkonsollen: `sbadmin role add <SB-id> professor`). Det gir `/class`, `/points`, `/passlesson` og `/exam`.

En professor kan holde en time når de vil:

1. `/class start charms lumos` åpner Formler, med Lumos-leksjonen. Pågår timeplanens selvgående Formler-time akkurat nå, tar professoren den over, og elevene som allerede sitter blir sittende. Hver elev som har Formler får beskjed og blir vist veien.
2. Elevene i klasserommet blir satt etter hvert som de kommer, eller skriver `/attend`.
3. `/class end charms pass` avslutter timen. Alle som ble værende får oppmøtepoeng. Med `pass` har de fått teorien, så formelleksjoner går videre til øving og resten er bestått. Dropp `pass` for en time der ingen helt fikk det til.

`/class list` viser hva som pågår, også timer som går av seg selv. Logger professoren av midt i timen, lukkes timen bare.

I Forsvar-timer som lærer bort en formel, stiger duellbordet opp av gulvet i klasserommet (`day.duelingTable`).

## Galtvort-historikk

Hver karakter bærer Galtvort-historikken sin hele livet: hus, hvor langt de kom, O.W.L., N.E.W.T., formler de mestrer og timer de har vært på. Den lagres i databasen, så den kan slås opp når de er avlogget også.

- `/transcript <id>` henter historikken til noen. Den virker for stab, sjefen for en hvilken som helst jobb, og alle på vakt i en jobb som står i `transcripts.readers` (Aurorkontoret, Magisk lovhåndhevingspatrulje og Departementet som standard). Historikken vises på et kort og i chatten, og karakteren får beskjed om at noen spurte (`transcripts.notify`).
- `/showrecord <id>` gir din egen historikk til noen, til et jobbintervju.

`<id>` er et øktnummer, en Spell-Box-ID eller en borger-ID (for noen som er avlogget).

## Timeglassene

De fire store timeglassene i inngangshallen viser alle de samme huspoengene fra serveren. Mange tildelinger samtidig (førti elever slutter timen sammen) beveger timeglassene én gang og gir én skriving til databasen per hus. Som standard teller bare Spell-Box-poeng. Sett `hourglasses.gameAwards` til `"count"` for også å telle spillets egne poeng, for eksempel fra enspilleroppdrag.

Når et semester ender med en klar vinner, henges bannerne deres opp i Storsalen.

## Huspokalen

Poeng legges sammen gjennom et semester. Når semesteret er over, skriver noen med `school.housecup` (rektor eller en admin) `/housecup end`. Vinneren kunngjøres for alle som er pålogget, resultatet lagres, timeglassene tømmes og alle husene starter på null igjen.

`/housecup` viser stillingen dette semesteret og de siste vinnerne.

## Prefekter

Gi en elev skolerollen `prefect`:

```
/schoolrole <id> add prefect
```

Prefekter kan gi eller trekke noen få poeng med `/prefect` (aldri til seg selv, godt forsøk), dele ut gjensitting og sjekke `/outofbed` ved portforbud. Bare staben kan slippe noen fra gjensitting.

## Fag og leksjoner

`config/subjects.json` har fagene: hvilke år som har dem, om de er obligatoriske (alle er påmeldt), om de bare holdes om natten, og leksjonene i hvert.

```json
"charms": {
  "label": "Charms",
  "years": [1, 2, 3, 4, 5, 6, 7],
  "core": true,
  "lessons": [
    {
      "id": "lumos", "label": "Wand-Lighting Charm", "year": 1, "grantsSpell": "Lumos",
      "theory": ["Wands up, everyone. A clear, steady voice: Lumos.", "And to put it out again, Nox. Lovely."]
    }
  ]
}
```

- `grantsSpell` er formelen leksjonen lærer bort, gjennom [`sb-spells`](/modules/sb-spells), etter spillets eget navn på den.
- `theory` er det professoren sier i en time som går av seg selv, én linje om gangen (opptil tre).
- `"night": true` på et fag betyr at det bare undervises under portforbud (Astronomi).

Rett ut av boksen får du Formler, Forsvar mot svartekunster, Transfigurasjon, Eliksirer, Urtologi, Magihistorie, Flyging, Astronomi, og valgfagene Stell av magiske skapninger, Aritmanti og Spådomskunst. Valgfagene åpner i tredje klasse, og elevene velger dem med `/enroll`. Legg til et fag og gi det et sted i `places.json` (eller bruk `/place set` eller `/place use` på det).

Fag-ID-ene er de samme jobbene bruker i kravene sine, så `"newts": { "defence": "E" }` betyr faget `defence`.

## Config

`config/school.json`:

| Innstilling | Standard | Hva den gjør |
| --- | --- | --- |
| `sorting` | `"random"` | Med `random` bestemmer Hatten når karakteren lages. Med `quiz` stiller Hatten [spørsmålene sine](#the-sorting-hat-s-questions) mens spilleren lager karakteren, og velger hus ut fra svarene. Med `choice` velger spillerne selv på samme skjerm. Med `staff` fordeler en professor elevene med `/sortplayer`. |
| `sortingQuiz.questions` | `6` | Med `quiz` angir dette hvor mange spørsmål som trekkes tilfeldig fra `sorting.json` for hver ny karakter. Med `0` får alle samtlige spørsmål. |
| `sortingQuiz.shuffle` | `true` | Med `quiz` stokkes både spørsmål og svar på nytt hver gang. |
| `allowMatureStudents` | `false` | Lar nye karakterer hoppe over skolen og starte som uteksaminerte. |
| `studentAllowance` | `"5s"` | Lommepenger for elever... |
| `allowanceMinutes` | `15` | ...betalt så ofte. |
| `graduation.minYear` | `7` | Året de må nå for å bli uteksaminert. |
| `graduation.minNewtPasses` | `0` | Beståtte N.E.W.T. som trengs for å bli uteksaminert. |
| `progression.mode` | `"auto"` | `auto`: elevene går opp av seg selv. `staff`: bare `/advanceyear`. |
| `progression.classesPerYear` | `4` | Timer en elev må være på før de går opp et år. |
| `progression.autoExams` | `true` | Setter karakter på O.W.L. og N.E.W.T. ut fra leksjonene de mestrer. |
| `progression.autoGraduate` | `true` | Uteksaminerer automatisk etter sjuende år. |
| `progression.leaveFromYear` | `5` | Året `/leaveschool` virker fra. `0` slår det av. |
| `maxPointsPerAward` | `50` | Flest poeng én `/points` kan gi eller ta. |
| `day.enabled` | `true` | Skoledagssyklusen. Av: timer bare når staben holder dem. |
| `day.classMinutes` | `15` | Én timeplass, fra ringing til ringing. |
| `day.walkMinutes` | `3` | Gåtid etter ringingen, før timen starter. |
| `day.blocks` | se over | Dagens blokker, i rekkefølge. `{ "type": "classes", "count": 5, "from": "08:00", "meal": "breakfast" }` eller `{ "type": "lunch" \| "free" \| "curfew", "minutes": 30, "from": "12:00" }`. `from` er tiden i spillet når blokken starter. |
| `day.startsAt` | `"00:00"` | Klokkeslettet utenfor spillet når en syklus starter. |
| `day.syncGameClock` | `true` | Styrer spillklokka og bordene i Storsalen ut fra skoledagen. |
| `day.pairings` | G+S, H+R | Hus som deler timer. |
| `day.sectionsPerRoom` | `2` | Grupper (fra samme år) ett klasserom tar på en gang. |
| `day.autoLessons` | `true` | Timene går av seg selv når ingen professor tar dem. |
| `day.duelingTable` | `true` | Hever duellbordet i formeltimer i Forsvar. |
| `timetable` | `[]` | Ekstratimer på faste tider, etter serverens lokale tid. |
| `classes.attendancePoints` | `5` | Huspoeng til hver elev som blir til slutten. |
| `classes.latePoints` | `0` | Poeng for å komme for sent i stedet. Negativt tar poeng. |
| `classes.lateAfterMinutes` | `2` | Minutter ut i timen før man regnes som for sen. |
| `classes.minPresence` | `0.6` | Andelen av timen en elev må være i rommet. |
| `classes.seats` | `40` | Elever per time. `0` er ingen grense. |
| `classes.attendInRoom` | `true` | `/attend` virker bare i klasserommet (når det er satt). |
| `classes.reminderMinutes` | `5` | Forvarsel før en fast `timetable`-time. `0` slår det av. |
| `learning.practice` | `true` | Formler trenger øving etter teorien. |
| `learning.practiceCooldownSeconds` | `60` | Tid mellom øvingsforsøk. |
| `learning.studyMinutes` | `3` | Hvor lang tid `/study` tar. |
| `learning.studyCooldownMinutes` | `20` | Tid mellom to `/study`-økter. |
| `guidance.auto` | `true` | Elevene får gullstien ved hver ringing, lunsj og portforbud. |
| `curfew.graceMinutes` | `5` | Minutter inn i portforbudet før noen er ute av sengen. |
| `curfew.autoPoints` | `0` | Poeng slottet trekker for å være ute av sengen, én gang per natt. `0` overlater det til prefektene. |
| `hourglasses.enabled` | `true` | Timeglassene i Mottakshallen følger serverens poeng. |
| `hourglasses.gameAwards` | `"refuse"` | `refuse` eller `count` spillets egne poengtildelinger. |
| `transcripts.readers` | `["auror", "mlep", "ministry"]` | Jobber som kan bruke `/transcript` på hvem som helst mens de er på vakt. Sjefer i alle jobber kan også. |
| `transcripts.notify` | `true` | Gir karakteren beskjed når historikken deres hentes. |
| `prefects.roles` | `["prefect", "head_student"]` | Skoleroller som regnes som prefekter. |
| `prefects.maxPoints` | `5` | Flest poeng en prefekt kan gi eller ta på en gang. |

En fast ekstratime i timeplanen ser slik ut. Legg til `years` for en time bare noen år har:

```json
{ "day": "saturday", "time": "18:00", "subject": "flying", "room": "the Quidditch pitch", "years": [1] }
```

`config/places.json` har [stedene](#setting-up-the-classrooms): `label`, `position` (eller `null`), `yaw`, `radius` i meter, `region`, spillets eget romnavn, og `volume`, formen på rommet (klasserom og oppholdsrom kommer med begge).

## Kommandoer

| Kommando | Hvem |
| --- | --- |
| `/school` | Elever: historikken din, hva som er klart til å øves, og timer du har vært på. |
| `/timetable` | Tiden på Galtvort, gruppen din og de neste timene dine. |
| `/nextclass [off\|on\|<place>]` | Elever: gullstien til neste time (eller et sted). |
| `/pointme` | Elever: hvilken vei det er til neste time. |
| `/attend [subject]` | Elever: ta plass i en time som pågår. |
| `/practice [spell]` | Elever: øv på en formel du har hatt teorien til. |
| `/study <subject>` | Elever: ta igjen en leksjon på biblioteket. |
| `/leaveschool confirm` | Elever, fra femte år: forlat Galtvort tidlig. |
| `/subjects`, `/enroll <subject>` | Elever: se og meld deg på fag. |
| `/sort <house>` | Elever, bare med `"sorting": "choice"`. |
| `/showrecord <id>` | Alle: gi noen Galtvort-historikken din. |
| `/transcript <id>` | Stab, jobbsjefer og `transcripts.readers` på vakt. |
| `/outofbed` | Prefekter og `school.teach`: hvem som er ute etter portforbud. |
| `/housepoints` | Alle: stillingen. |
| `/housecup` | Alle: stillingen dette semesteret og tidligere vinnere. |
| `/prefect <id> <+/-n> <reason>` | Prefekter. |
| `/detention <id> <reason>` | Prefekter og `school.teach`. |
| `/detention clear <id>` | `school.teach` |
| `/class start <subject> [lesson]`, `/class end <subject> [pass]`, `/class list` | `school.teach` |
| `/points <id> <+/-n> <reason>` | `school.points` |
| `/passlesson <id> <subject> <lesson>` | `school.teach` |
| `/exam <id> owl\|newt <subject> <grade>` | `school.exam` |
| `/advanceyear <id>`, `/graduate <id>` | `school.teach` |
| `/sortplayer <id> <house>` | `school.teach` |
| `/schoolrole <id> add\|remove <role>` | `school.teach` |
| `/place set <id> [radius]`, `/place clear <id>`, `/place list`, `/place here` | `school.places` |
| `/housecup end` | `school.housecup` |

`<id>` er et øktnummer (fra `/id`) eller en Spell-Box-ID.

## For utviklere

```ts
import { getSchool } from '@spellbox/sdk';

const school = getSchool();
school?.awardPoints(player, 10, 'won the duelling club');
school?.guide(player, 'next');            // the gold route to their next class
const record = await school?.transcript(citizenId);
```

Den sender `player:sorted`, `player:lessonPassed`, `player:examRecorded`, `player:yearAdvanced`, `player:graduated`, `school:classStarted`, `school:classEnded` og `school:houseCupWon` på den felles bussen.

Skoledagen, neste timer, stier, steder og historikk ligger også i API-et, så du kan bygge en skikkelig timeplanskjerm, et arkivkontor i Departementet eller et troférom oppå. Alt står på [skole-API-siden](/api/school).

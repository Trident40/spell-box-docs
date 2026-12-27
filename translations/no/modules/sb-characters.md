---
source: 5fa2de6493
---

# sb-characters

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Klient</span></div>

Karaktervalg og karakterskaping. Når du kobler til eller skriver `/logout`, vises karakterkortene i fullskjerm med den sist spilte karakteren valgt. Velg med piltaster, tall, Home/End eller mus. For å slette trykker du på ✕ eller `Delete` og gjentar innen fire sekunder. Du lager en karakter i fire trinn. Etter identitet, utseende og fordeling kommer brevet fra Galtvort eller fra Departementet hvis serveren din lar voksne elever hoppe over skolen.

<figure>
  <img src="/img/character-select.jpg" alt="Karaktervalg" loading="lazy">
  <figcaption>Karaktervalg.</figcaption>
</figure>

## Speilet

Under **Utseendet ditt** blir midten av skjermen et ståspeil. Kameraet viser hver endring direkte på karakteren din. Dra eller hold `Q` / `E` for å snu karakteren, rull fra helfigur til nærbilde av ansiktet eller trykk på *Overrask meg*. Med *Angre* (eller `Ctrl+Z`) går du opptil 40 trinn tilbake. *Begynn på nytt* gjenoppretter det opprinnelige utseendet.

<figure>
  <img src="/img/looking-glass.jpg" alt="Speilet, der en frisyre blir valgt" loading="lazy">
  <figcaption>Velger hår i speilet.</figcaption>
</figure>

Det du kan endre kommer fra spillets egen karakterskaper, så nye valg dukker opp av seg selv når ArcaneMP legger dem til:

- **Kropp**: kroppen og forhåndsoppsettet du starter med
- **Ansikt**, **Hudfarge**, **Øyne**, **Bryn**, **Merker**
- **Hår**: frisyre pluss farge, fra spillets forhåndsvalg eller hvilken som helst farge du liker
- **Skjegg** og **Briller**
- **Stemme**: stemme én eller to og tonehøyden, med en replikk som prøve
- **Siste finpuss**: alt annet spillet tilbyr

Det ferdige utseendet sendes med den nye karakteren og lagres av `sb-core`. Se [utseende](/core/characters#looks) for hvordan det lagres og hvordan du endrer det senere.

## Sorteringen og brevet

<figure>
  <img src="/img/sorting.jpg" alt="Sorteringssteget" loading="lazy">
  <figcaption>Sorteringen.</figcaption>
</figure>

Avhengig av `sorting` i [`school.json`](/reference/config#school-json) viser **Fordelingen** valget til Valghatten, spørsmålene fra Hatten, fire hus å velge mellom eller en beskjed om at en professor fordeler deg personlig. Så kommer brevet. *Godta og begynn* tar deg rett til valget av oppvåkningssted uten et nytt klikk på det nye kortet.

Med `"sorting": "quiz"` stiller Hatten ett spørsmål om gangen. Klikk på et svar eller trykk på tallet som står ved det. *Tilbake* tar deg til forrige spørsmål. Etter det siste spørsmålet tenker Hatten seg om og roper ut navnet på huset. Vil du prøve igjen før brevet kommer, velger du *Ta på Hatten en gang til*.

<figure>
  <img src="/img/sorting-quiz.jpg" alt="Et av spørsmålene fra Valghatten" loading="lazy">
  <figcaption>Hatten har noen spørsmål.</figcaption>
</figure>

<figure>
  <img src="/img/sorting-verdict.jpg" alt="Valghatten roper ut navnet på et hus" loading="lazy">
  <figcaption>Da får det bli…</figcaption>
</figure>

I [`sorting.json`](/modules/sb-school#the-sorting-hat-s-questions) bestemmer du hvilke spørsmål Hatten stiller, og hvilke hus hvert svar gir poeng til.

<figure>
  <img src="/img/letter.jpg" alt="Brevet fra Galtvort" loading="lazy">
  <figcaption>Vi har gleden av å meddele deg...</figcaption>
</figure>

## Scenen

Mens noen velger eller lager en karakter, blir de tatt med til et fint sted å stå: som standard den første Floo-flammen ute i Galtvortdalen som spillet kjenner til (Falbarton Castle, deretter noen andre), i den gylne timen. Når de har valgt en karakter, går de dit de valgte å [våkne](#waking-up).

Vil du ha ditt eget sted? Gå dit med en hvilken som helst karakter og skriv `/creatorspot` (det krever tillatelsen `admin.creator`, som admins har). Den lagrer det nøyaktige stedet og retningen du ser i til `config/creator.json`.

## Å våkne

Etter å ha valgt en karakter velger spillerne hvor de våkner.

<figure>
  <img src="/img/wake-up.jpg" alt="Velger hvor man skal våkne" loading="lazy">
  <figcaption>Hvor vil du våkne?</figcaption>
</figure>

- **Der du slapp.** Spell-Box husker hvor hver karakter var i den åpne verdenen. Den noterer stedet med noen sekunders mellomrom og skriver det ned hvert minutt og når de logger av. Fangehull og andre kart blir ikke husket, så den som logger av inne i et våkner der de sist var utenfor.
- **Oppholdsrommet ditt**, for elever som er blitt sortert.
- **Et hvilket som helst sted du setter opp**: en Floo-flamme etter navnet, eller et nøyaktig sted. Rett ut av boksen er det Galtvang for alle og Storsalen for elever.

Hver karakter har forrige oppvåkningssted forhåndsvalgt. Tall velger straks, mens Backspace eller Esc tar deg tilbake til karakterene. Ved bare ett valg hopper du over skjermen. Fanger i en celle eller i Azkaban via [sb-auror](/modules/sb-auror) går rett tilbake til cellen. Et Floo-sted vises bare når spillet finner Floo-flammen på kartet.

Spillet setter spilleren på gulvet rett under det valgte punktet og holder spilleren der til rommet er ferdig lastet. Dermed fungerer også steder høyt oppe i slottet, som en sovesal, et tårn eller et oppholdsrom. Den som logget av på en sopelime, faller ned på bakken uten å ta skade.

Fra chatten vekker `/play <slot>` dem der de slapp, og `/play <slot> <where>` velger et annet sted etter ID-en: `last`, `common_room`, eller et av dine egne som ikke er en Floo.

### Sette opp steder

Gå til stedet og skriv `/spawnspot add <id> <name>`, for eksempel `/spawnspot add leaky_cauldron The Leaky Cauldron`. Den lagrer stedet og retningen du ser i til `config/spawns.json`. `/spawnspot list` viser dem, og `/spawnspot remove <id>` fjerner et. Det krever tillatelsen `admin.spawns`, som admins har.

Et sted kan holdes av for elever eller uteksaminerte, for bestemte jobber (et sted ved Aurorkontoret for `auror`), eller for kontoer med en bestemt tillatelse. Alt står i [`spawns.json`](/reference/config#spawns-json).

Siste plassering lagres i en egen tabell, `sb_character_spawns`, én rad per karakter.

## Stille inn kameraet

Speilet står midt på skjermen, og kameraet rammer inn karakteren der. Står det en vegg bak kameraet, flytter det seg nærmere og gjør linsen bredere av seg selv.

Ser karakteren din litt feil ut, åpne skaperen i spillet og trykk `F7`. Dra i glidebryterne til de står pent i speilet, både for *Helfigur* og *Nærbilde*, trykk så *Kopier til creator.json* og lim inn resultatet i `config/creator.json`. Den leses når ressursen starter.

| Felt | Betyr |
| --- | --- |
| `dist` | Hvor langt foran karakteren kameraet står, i cm. |
| `height` | Hvor høyt kameraet står, i cm over spillerens origo. |
| `pitch` | Vinkel, i grader. Negativ ser nedover. |
| `fov` | Horisontalt synsfelt, i grader. Lavere betyr mer innzoomet. |
| `shift` | Flytter karakteren til venstre (negativ) eller høyre på skjermen, i cm. |

Hele filen står i [config-oppslaget](/reference/config#creator-json).

## Kommandoer

Alle disse unntatt `/logout` og `/spawnspot` virker før du har valgt en karakter.

| Kommando | Gjør |
| --- | --- |
| `/characters` | Lister karakterene dine (og åpner skjermen). |
| `/newchar <first> <last> [male\|female] [mature] [house]` | Lager en karakter fra chatten. |
| `/play <slot> [where]` | Spiller en karakter, eventuelt med oppvåkning et annet sted (`last`, `common_room` eller ID-en til et sted). |
| `/deletechar <slot> confirm` | Sletter en, for godt. |
| `/logout` | Tilbake til karaktervalget. |
| `/creatorspot` | Stab: bruker stedet du står som scene for karakterskjermen. |
| `/spawnspot add <id> <name>`, `remove <id>`, `list` | Stab: setter opp stedene spillerne kan våkne på. |
| `/sbcheck` | Sier i chatten hvilken skjerm (om noen) som har musen og tastaturet ditt. |

## Bytte den ut

`sb-core` og `sb-school` styrer plasser, navnesjekk, hus og lagring. Denne ressursen viser bare skjermene og sender valgene videre. Du kan lett skrive den om for å endre utseendet.

Beholder du klientskriptet og bytter bare siden, har speilet tre meldinger til. Siden sender `creatorUndo` og `creatorReset`. Klienten svarer med `creatorHistory` (`{ undo, changed }` viser hvor mange trinn du kan angre og om utseendet er endret), slik at du kan aktivere knappene.

Karakterlisten mellomlagres i 30 sekunder på skjermen og forkastes straks noe endres. Oppvåkningsstedene hentes én gang, så karaktervalget slipper å lese samme rader tre ganger. Se [Bytt ut en innebygd modul](/build/replacing-a-module).

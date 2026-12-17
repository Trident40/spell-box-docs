---
source: 6717b21bf6
---

# sb-characters

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Klient</span></div>

Karaktervalg og karakterskaping. Når noen kobler til (eller skriver `/logout`), får de en side i fullskjerm med karakterene sine som kort. De kan velge en, slette en (den spør to ganger), eller lage en ny i fire steg: hvem de er, utseendet, Sorteringen og brevet fra Galtvort. Eller et brev fra Departementet, hvis serveren din lar voksne elever hoppe over skolen.

<figure>
  <img src="/img/character-select.jpg" alt="Karaktervalg" loading="lazy">
  <figcaption>Karaktervalg.</figcaption>
</figure>

## Speilet

Utseende-steget gjør midten av skjermen om til et stort stående speil og retter spillkameraet mot spillerens egen karakter, så hvert valg vises på dem med en gang. Dra (eller hold inne `Q` / `E`) for å snu dem rundt, rull for å gå fra helfigur til nærbilde av ansiktet, eller trykk *Overrask meg*.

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

Hva Sorteringssteget viser avhenger av `sorting` i [`school.json`](/reference/config#school-json): Hattens avgjørelse, et valg mellom fire hus, eller en beskjed om at en professor kommer til å sortere dem personlig. Så kommer brevet, og de er inne.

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

Er det bare ett valg, hoppes skjermen over. Den som sitter i en celle eller i Azkaban via [sb-auror](/modules/sb-auror) hopper også over den, for de går tilbake til cellen sin. Et Floo-sted vises bare når spillerens spill finner den Floo-flammen på kartet sitt.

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

Reglene (plasser, navnesjekker, huset, lagring) ligger i `sb-core` og `sb-school`. Denne ressursen viser bare skjermene og sender valgene videre, så den er fin å skrive om hvis du vil ha et annet utseende. Det er en oppskrift i [Bytte ut en innebygd modul](/build/replacing-a-module).

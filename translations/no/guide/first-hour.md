---
source: 2a79e5fe18
---

# Den første timen på serveren din

Du er installert, og du er eier. Her er det jeg ville gjort nå, omtrent i denne rekkefølgen.

## Bestem hvordan Sorteringen virker

Åpne `sb-school/config/school.json`. Innstillingen `sorting` er den store:

| Verdi | Hva som skjer |
| --- | --- |
| `"random"` | Hatten bestemmer når karakteren lages. Dette er standard. |
| `"quiz"` | Valghatten stiller noen spørsmål når spillerne lager karakteren sin, og fordeler dem etter svarene. Ingen vet hvilket hus de får før Hatten roper det ut. |
| `"choice"` | Spillerne velger hus selv i skaperen. |
| `"staff"` | Nye elever kommer usortert, og en professor sorterer dem personlig med `/sortplayer`. Nydelig for en skikkelig seremoni. |

Med `"quiz"` kan du skrive om spørsmålene i `sb-school/config/sorting.json`. Se [spørsmålene fra Valghatten](/modules/sb-school#the-sorting-hat-s-questions).

Mens du er der: `allowMatureStudents` lar nye karakterer hoppe over skolen og starte som uteksaminerte. Det er av som standard.

Driver du en server helt uten skole? Dropp `sb-school` og sett `characters.startingStage` til `"graduate"` i `sb-core/config/core.json`. Alle starter som voksne.

## Gi staben rollene sine

Roller ligger i `core.json`. Fra start får du disse:

| Rolle | Kan |
| --- | --- |
| `owner` | Alt. |
| `admin` | Alle `admin.*`- og `school.*`-kommandoer. |
| `headmaster` | Alt som har med skolen å gjøre, også å avslutte Huspokalen. |
| `professor` | Holde timer, gi og ta poeng, registrere eksamener. |
| `prefect` | Gi og ta poeng. |
| `moderator` | Hverdagsstab: stabsmenyen, kick, advarsler, notater, rapporter, tilskuermodus, frysing, teleport, helbredelse og noclip. Ingen utestengelser, penger eller gjenstander. |

Del dem ut fra serverkonsollen. `<who>` kan være en Spell-Box-ID, et kontonavn eller øktnummeret til noen som er pålogget:

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

Du kan endre hva hver rolle får lov til, eller finne på dine egne roller. Alt det står på [tillatelsessiden](/core/permissions).

## Velg et sted for karakterskjermen

Mens noen velger eller lager en karakter, står de et vakkert sted (som standard ute i Galtvortdalen i den gylne timen). For å bruke ditt eget sted, gå dit i spillet, se den veien du vil at de skal se, og skriv:

```
/creatorspot
```

Ferdig. Det lagres i `sb-characters/config/creator.json`.

## Merk av Storsalen og Biblioteket

Galtvort går av seg selv: en skoledag med klokker, timer, lunsj og portforbud gjentas hver 4. time, og elevene blir vist veien til hver time med spillets gullsti. Hvert klasserom og oppholdsrom vet allerede hvor det er, takket være spillets egne romdata, så her er det veldig lite å gjøre.

To rom er ikke med i de dataene: Storsalen (lunsj) og Biblioteket (`/study`). Gå til hvert av dem (noclip hjelper), stå i midten og skriv:

```
/place set great_hall 30
/place set library 25
```

Tallet er radius i meter. `/place list` viser hva som fortsatt mangler, og serverkonsollen lister dem også ved oppstart. Vil du ha en time i et annet rom? `/place use` og hele listen står på [sb-school-siden](/modules/sb-school#setting-up-the-classrooms).

Til Storsalen og Biblioteket er satt, skjer lunsj og lesing likevel. Elevene blir bare ikke ledet dit.

## Ta en titt på økonomien

Noen tall det er verdt å kjenne før spillerne begynner å tjene penger:

| Innstilling | Hvor | Standard |
| --- | --- | --- |
| Startpenger | `core.json` → `characters.startingMoney` | 20 galleoner i pungen |
| Lommepenger for elever | `school.json` → `studentAllowance` | 5 sigder hvert 15. minutt |
| Lønn | `sb-core/config/jobs.json`, per grad | 10 til 100 galleoner per utbetaling |
| Hvor ofte lønn betales | `sb-jobs/config/jobs.json` → `paycheckMinutes` | 15 |
| Overføringsgebyr i Flirgots | `gringotts.json` → `transferFee` | 1 % |

Overalt der configen vil ha penger, kan du skrive et vanlig tall (det er galleoner) eller skrive det ut: `"25g"`, `"5s"`, `"2g 8s 14k"`.

## Bestem deg om formellåser

Som standard kan en karakter bare bruke det den faktisk har lært, på samme måte som formler låses opp i enspillerspillet. Vil du heller at alle kan bruke alt fra første dag, sett `lockSpells` til `false` i `sb-spells/config/spells.json`. Eller møt hverandre på midten og gi hver ny karakter noen med `starterSpells`.

## Prøv det som spiller

Ærlig talt er det beste du kan gjøre nå å spille gjennom det én gang:

1. Lag en karakter og gå gjennom Sorteringen.
2. `/timetable` for å se gruppen din og hva som kommer, så `/nextclass` og følg gullstien.
3. Gå inn, så sitter du. Bli for leksjonen, og tegn tryllestavbevegelsen når øvingen dukker opp.
4. Gi deg selv professorrollen og ta over en time med `/class start charms lumos`, så `/class end charms pass`.
5. `/graduate <id>` deg selv, og prøv så `/jobs`, `/gringotts` og vesken på **I**.

Alle kommandoer står på [kommandosiden](/reference/commands).

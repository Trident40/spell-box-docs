---
source: b01ca2cf27
---

# sb-leveling

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Klient</span></div>

Hver karakter har et nivå, fra 1 til 100, og den eneste veien opp er å faktisk spille. Ikke sitte der. Spille.

Én gang i minuttet sjekker Spell-Box om du virkelig var til stede, og var du det, gir det minuttet XP. Med standardconfigen er det omtrent 4 timer spilling til nivå 10, litt over et døgn til 25, rundt 120 timer til 50 og 500 timer til toppen. De første nivåene kommer fort, så nye spillere merker det med en gang. De siste er for dem som nærmest bor på serveren din.

## Nytt nivå

Et nytt nivå får et skikkelig øyeblikk. Et gyllent segl tegner seg over skjermen, tallet lander med en sprut av gnister og en liten glassklokkeklang, kameraet gløder gyllent et sekund, og alle som står i nærheten ser et utbrudd av magi rundt deg. En ny tittel får sitt eget stempel, og eventuelle belønninger listes under.

<figure>
  <img src="/img/level-up.jpg" alt="Skjermen for nytt nivå" loading="lazy">
  <figcaption>Nivå 24. Gnistene tar opp farger fra huset ditt.</figcaption>
</figure>

Hvert tiende nivå er en milepæl og blir større: en ekstra ring, mer lys, husfarger i gløden og en dypere, fyldigere klang. Nye nivåer skjer uansett hvor du er og tar aldri musen eller tastaturet, så ingen blir sittende fast i en meny midt i en duell.

<figure>
  <img src="/img/level-up-milestone.jpg" alt="En milepæl med ny tittel" loading="lazy">
  <figcaption>Nivå 30, en milepæl og en ny tittel.</figcaption>
</figure>

Langs nederste kant av skjermen er det en tynn, gyllen XP-linje med nivået ditt til venstre. Den flytter seg av veien når vesken eller en annen Spell-Box-skjerm er åpen, og blir grå med en **Borte**-merknad når tiden din ikke telles.

## /level

`/level` åpner siden din: nivået og tittelen din, neste tittel og når den kommer, hvor lenge det er til neste nivå, total XP, spilletid, hva du har tjent dette besøket, tittelstigen og et Æresgalleri med de ti beste på serveren.

Siden oppdateres mens den er åpen. Bytt fane med `1` `2` `3` eller piltastene og lukk med `Esc`. Æresgalleriet viser alles titler, kroner de tre beste og viser plassen din under lista hvis du ikke er blant de ti beste. Lista over nylig XP viser når du fikk poengene («for 2 min siden»). Etter fravær får du meldingen «Velkommen tilbake». Flere XP-varsler på kort tid slås sammen.

<figure>
  <img src="/img/level-page.jpg" alt="/level-siden" loading="lazy">
  <figcaption>/level-siden.</figcaption>
</figure>

<figure>
  <img src="/img/level-titles.jpg" alt="Tittelstigen" loading="lazy">
  <figcaption>Titlene, fra Kylling til Legendarisk.</figcaption>
</figure>

## Hvorfor AFK-farming ikke virker

Hvert minutt bedømmes ut fra to typer signaler:

- **Ekte handlinger.** Stemmeprat, chatmeldinger, kommandoer, trylling, bruk av gjenstander, åpning av dører og kister, sanking av bytte, gester, brygging, stell av urter, brevlesing, timer, kamp og skriving eller klikking i alle Spell-Box-vinduer (veske, butikk, meny). En automatisk musebeveger kan ikke etterligne dette.
- **Lette signaler.** Gå rundt (serveren sjekker posisjonen din selv) og se deg rundt (kameraet som snur seg).

Et minutt med et ekte signal teller alltid. Et minutt med bare lette signaler teller så lenge du har gjort noe ekte de siste 15 minuttene (`afk.proofMinutes`). Den som flyr rundt og utforsker, fortsetter å tjene. Autogåing inn i en vegg, løping i ring, en tast holdt nede med et lodd eller en musevrikker slutter å gi noe etter noen minutter.

Tre stille minutter (`afk.awayAfterMinutes`), så blir du merket som **borte**. Gjør noe ekte, så er du tilbake med en gang.

Stemmeprat har ett unntak. En åpen mikrofon ved en TV eller musikk sender lyd uten pause. Etter `afk.proofMinutes` sammenhengende minutter uten annen aktivitet slutter stemmen å telle til du gjør noe annet. Vanlige samtaler med pauser påvirkes ikke.

::: details Hva stopper noen fra å forfalske det fra klienten?
Klienten sender én liten rapport i minuttet (hvor lenge kameraet snudde seg, hvor lenge du beveget deg, voice, handlinger). Bevegelse teller bare hvis serveren også så deg bevege deg, hvert tall begrenses, rapportene har rate limiting og bare den nyeste brukes. Kommandoer, bruk av gjenstander, timer og spillets egne hendelser (dører, plyndring, kasting, kamper) ser serveren direkte, så de kan ikke diktes opp.
:::

## Spillets eget nivå

Spillet har sitt eget nivå og sin egen XP-linje, som vises i pausemenyen og bestemmer hvor mye helse du har. Med `native.mirror` slått på (standard) setter Spell-Box nivået ditt der også, fordelt over spillets kortere stige. En karakter på nivå 100 står på spillets høyeste nivå, og helsen vokser mens du klatrer. Spillets eget banner for nytt nivå holdes stille, så det er vårt du ser.

## Belønninger

Gi noe på bestemte nivåer fra configen:

```json
"rewards": {
  "10": { "purse": "5g", "message": "The Ministry has heard of you." },
  "25": { "items": { "chocolate_frog": 3 } },
  "50": { "gringotts": "100g" }
}
```

Hver belønning gis én gang, når nivået nås, og listes på skjermen for nytt nivå. Elever får `gringotts`-belønninger i pungen, siden de ikke har hvelv ennå. Andre ressurser kan legge til sine egne med [`onLevelUp`](/api/leveling#onlevelup).

## Jobber som krever et nivå

Enhver jobb eller gjeng kan kreve et nivå med `requires.level`. Se [jobber og gjenger](/core/jobs-and-gangs#requirements).

```json
"curse_breaker": {
  "label": "Curse-Breaker",
  "open": true,
  "requires": { "stage": "graduate", "level": 20 },
  "grades": { "0": { "label": "Trainee", "pay": "30g" } }
}
```

## Config

`config/leveling.json`. Alle feltene står i [config-oppslaget](/reference/config#leveling-json).

| Innstilling | Standard | Hva den gjør |
| --- | --- | --- |
| `maxLevel` | `100` | Det høyeste nivået. |
| `hoursToMax` | `500` | Timer med aktiv spilling fra nivå 1 til toppen. |
| `curve` | `2` | Hvor bratt klatringen er. `1` gjør at hvert nivå tar like lang tid. Høyere gjør de tidlige nivåene raskere og de sene lengre. |
| `xpPerMinute` | `10` | XP for hvert aktive minutt. |
| `titles` | Kylling ... Legendarisk | Titler etter nivået de starter på. |
| `afk` | | Hva som regnes som å være ved tastaturet. |
| `native.mirror` | `true` | Viser nivået på spillets egen nivålinje. |
| `celebration` | | Utbruddet, lyden, klangen, gløden og kunngjøringene til hele serveren. |
| `bar` | `true` | Den tynne XP-linja langs bunnen. |
| `rewards` | `{}` | Belønninger etter nivå. |

## Kommandoer

| Kommando | Hvem | Gjør |
| --- | --- | --- |
| `/level` | Alle | Nivåsiden din. |
| `/leveltop` | Alle | De ti beste i chatten. |
| `/givexp <id> <amount> [reason]` | `admin.leveling` | Gir XP. Et negativt beløp tar det bort. |
| `/setlevel <id> <level>` | `admin.leveling` | Setter noen på starten av et nivå. |
| `/levelfx [list \| <number> \| <path>]` | `admin.leveling` | Spiller av nytt nivå på deg selv, med hvilken som helst effekt fra spillets katalog. |

::: tip Velge utbruddet
`celebration.effect` er `"auto"` rett ut av boksen, som velger en magisk effekt fra spillets egen katalog. Skriv `/levelfx list` for å se de andre, `/levelfx 4` for å prøve en på deg selv, og legg stien du liker inn i configen.
:::

## For utviklere

[Nivå-API-et](/api/leveling) gir XP, endrer XP på vei inn, kobler seg på nye nivåer og leser nivået til hvem som helst, pålogget eller ikke. Hendelser: `player:xpGained`, `player:levelChanged` og `player:awayChanged`.

Nivået lagres på karakteren i metadata (`leveling`: `{ level, xp, minutes }`), og tabellen `sb_leveling` holder en kopi for oppslag og Æresgalleriet.

For å holde den minuttvise kontrollen lett får figuren tids-XP hvert femte minutt. Nivåendringer, XP fra `addXp` og endringer fra staben gjelder straks, så `level` i metadataene alltid er oppdatert for jobbkrav. Raden på resultatlista lagres når du drar. Ved neste innlasting brukes kopien som har kommet lengst, så du mister ingenting mellom lagringene. Æresgalleriet mellomlagres i 30 sekunder. Les alltid XP via `getLeveling().get(player)`, aldri direkte fra metadataene.

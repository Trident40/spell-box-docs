---
source: 602e1ce5ce
---

# sb-billboards

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Klient</span></div>

Sett opp dine egne skilt, plakater, oppslag og direktetavler hvor som helst i verden. Bare for stab.

Å plassere en føles som å bygge i et overlevelsesspill: åpne panelet, velg hva som skal stå på tavla, trykk **Place in the world**, og et glødende gyllent omriss følger siktet ditt. Den legger seg flatt på vegger, står oppreist på gulv og henger fra tak. Snu den med musehjulet, endre størrelsen, flytt den litt opp eller ned, klikk, så er den oppe for alle. Mens du sikter ser du også selve modellen med bildet allerede på (den ser bare du).

Under panseret er hver tavle en modell serveren lager for alle, og spillet til hver spiller maler bildet på den med `Billboards`-API-et i ArcaneMP (1.18.2+). Materialet beholder spillets egen belysning, så det ser ut som det hører hjemme der.

<figure>
  <img src="/img/billboard-placing.jpg" alt="Plassere en tavle: kontrollstripen" loading="lazy">
  <figcaption>Plassere en tavle. Stripen sier hva den sitter fast på og hvor stor den er.</figcaption>
</figure>

## Hva en tavle kan vise

| Type | Hva det er | Formater |
| --- | --- | --- |
| **Design** | En av de innebygde tavlene, fylt ut fra panelet: Oppslag, Etterlysningsplakat, Butikkskilt, forsiden av Profettidende, stillingen i Huspokalen (direkte). De er animerte (levende lys på pergament, bladgull som fanger lyset, bilder som beveger seg, sand som renner ned i husglassene). Fjern haken ved *Animated* for en stillestående. | - |
| **Bildelenke** | Ditt eget bilde fra nettet, via lenke. Lenker til Imgur-sider virker også (for et album, åpne bildet og kopier lenken til det). | PNG, JPEG, **GIF (animert)**, WebP, SVG, AVIF, BMP. Imgur `.gifv` og korte `mp4`/`webm`-klipp spilles av uten lyd i loop. |
| **Serverbilde** | En fil i `sb-billboards/images/` på serveren din. Start ressursen på nytt etter at du har lagt til en. | PNG, JPEG, BMP (det er det spillet laster som en vanlig tekstur, så ingen animerte GIF-er her: bruk en bildelenke for dem) |
| **Nettside** | Hvilken som helst `https://`-side, tegnet direkte. Ingen kan klikke på den. | Det siden gjør |

<figure>
  <img src="/img/billboard-designs.jpg" alt="De fem innebygde tavledesignene" loading="lazy">
  <figcaption>De innebygde designene: Oppslag, Etterlysningsplakat, Profettidende, Butikkskilt og Huspokalen direkte.</figcaption>
</figure>

Formen på bildet betyr noe: et 2:1-bilde på et 2:1-skilt ser riktig ut, et kvadratisk blir beskåret (eller får svarte striper hvis du velger *Whole picture*).

## Tavlemodeller (les dette først)

En tavle trenger en modell fra spillet som kan bære et bilde: et skilt, et maleri, en plakat. Spell-Box har ingen modellstier med på kjøpet, for jeg vil heller at du velger noen som faktisk finnes i din versjon enn at du stoler på en gjetning. Det tar ti sekunder:

1. `/billboard` → **Models** → **Pick from the world**.
2. Sikt på et skilt eller et maleri som er en del av verden (en blå boks viser hva du har truffet) og klikk.
3. Gi den et navn og trykk **Save model**.

Spell-Box leser modellen og størrelsen fra spillet og gjetter hvilken vei den vender. Kommer en plassert tavle ut bak frem, trykk **Flip** på modellen; vises ikke bildet, prøv de andre teksturnavnene (`Diffuse Map` på skilt, `Diffuse` på malerier) eller plass 1. Retter du en modell, flyttes alle tavlene som bruker den, så du slipper å gjøre dem på nytt.

<figure>
  <img src="/img/billboard-model.jpg" alt="Redigere en tavlemodell" loading="lazy">
  <figcaption>En modell valgt fra verden. Flip retter en som kommer ut bak frem.</figcaption>
</figure>

Du kan også legge modeller i `config/billboards.json` hvis du vil ha dem i versjonskontroll.

## Kontroller mens du plasserer

| Tast | Gjør |
| --- | --- |
| Venstre musetast / Enter | Setter den opp |
| Shift + venstre musetast | Setter den opp og plasserer en til av samme slag |
| Musehjul, Q / E | Snur (hold Shift for 1°) |
| Z / X | Mindre / større |
| R / F | Hev / senk (Shift for 1 cm) |
| G | Fest til flater av/på (av holder den i lufta foran deg) |
| T | Nullstiller vinkel og høyde |
| Hold inne Alt | Gå rundt uten å forlate verktøyet |
| Høyre musetast / Backspace | Avbryt |

Karakteren din beveger seg ikke og kaster ikke formler mens du plasserer (kameraet gjør det fortsatt), så klikk sender ikke formler i veggen.

Omrisset er gyllent på et godt sted, rødt uten feste og fiolett når du selv har slått av automatisk feste. Når du flytter en tavle, peker en svak strek tilbake til der den henger nå.

## Panelet

`/billboard` åpner panelet. **Boards** viser alle tavlene med de nærmeste først og valgene Edit, Move, Copy og Take down. Søkefeltet (`/`) søker i navn, innhold, modell, ID og kart. I **New board** fyller du ut opplysningene og ser resultatet direkte før oppheng. **Models** viser tilgjengelige 3D-modeller.

<figure>
  <img src="/img/billboard-panel.jpg" alt="Tavlepanelet" loading="lazy">
  <figcaption>/billboard: alle tavlene, nærmeste først.</figcaption>
</figure>

<figure>
  <img src="/img/billboard-edit.jpg" alt="Redigere en tavle med forhåndsvisning direkte" loading="lazy">
  <figcaption>Redigere en tavle, med forhåndsvisning direkte til høyre.</figcaption>
</figure>

### Endre tavler som allerede henger oppe

- **Edit** (eller se på en tavle og skriv `/billboard`) endrer innhold, navn og størrelse. Med **Adjust where it hangs** kan du vri den 15° i begge retninger, snu den eller flytte den 10 cm opp eller ned uten å ta den ned.
- **Move** plukker opp tavlen med plasseringsverktøyet. **Copy** setter opp en lik tavle.
- **Undo** (øverst eller Ctrl+Z i panelet) angrer dine siste endringer trinnvis, enten du har hengt opp, redigert, flyttet eller tatt ned en tavle. Tavler du gjenoppretter, beholder ID-en. Hvert stabsmedlem har en egen historikk på `undoSteps` trinn som slettes ved utlogging eller omstart av serveren.
- Skjemaet sjekker mens du skriver og beholder utkastet når panelet tegnes på nytt eller du bytter fane.
- Når du limer inn en bildelenke, laster panelet bildet, viser om det virker og hvor stort det er, og velger riktig format. Det advarer mot midlertidige lenker (Discord) og indirekte lenker (Google-søk, Pinterest, Drive).

## Kommandoer

| Kommando | Hvem | Hva |
| --- | --- | --- |
| `/billboard` (også `/billboards`, `/bb`) | `admin.billboards` | Åpner panelet. Ser du på en tavle først, åpnes den tavla med en gang. |
| `sbbillboards list` | serverkonsollen | Alle tavlene med ID |
| `sbbillboards remove <id>` | serverkonsollen | Tar ned en |

`admin`-rollen har allerede `admin.*`, så admins har den.

## Slik når tavlene spillerne

Ved innlogging mottar spillet hele tavlelisten én gang, deretter bare endrede tavler. Det tegner de nærmeste først i små grupper så travle gater ikke hakker. Serverbilder vises ut til `drawDistance` og direktetavler til `webRange`. Spillet viser høyst `clientBudget` tavler og kjører høyst `maxLivePages` direktesider samtidig. Synlige tavler får litt ekstra rekkevidde så de ikke blinker ved grensen.

Flytting og endring av størrelse forskyver modellen og beholder bildet. Bare rotasjon eller kartbytte oppretter modellen på nytt.

## Config

`config/billboards.json` (skrevet med standardverdiene ved første oppstart):

| Innstilling | Standard | Hva den gjør |
| --- | --- | --- |
| `maxBoards` | `200` | Flest tavler på serveren. Spillet til hver spiller tegner høyst 256 egne teksturer, på tvers av alle ressurser. |
| `allowImageLinks` | `true` | Staben kan bruke bilder via lenke. |
| `allowUrls` | `true` | Staben kan sette eksterne nettsider på tavler. |
| `streamRange` | `30000` | Spillere så nær (cm) får modellen til en tavle. |
| `drawDistance` | `20000` | Spillere slutter å tegne en tavle lenger unna enn dette (cm). `0` slutter aldri. |
| `webRange` | `3000` | Direktetavler (design, bildelenker, nettsider) kjører bare for spillere så nær (cm). Hver direktetavle er en liten nettleser i bakgrunnen, så hold den beskjeden. Serverbilder bryr seg ikke om denne. |
| `collision` | `true` | Spillere støter borti tavler. |
| `ghostMesh` | `true` | Viser den som plasserer selve modellen mens de sikter, ikke bare omrisset. |
| `houseCupSeconds` | `60` | Hvor ofte Huspokal-tavler sjekker stillingen. `0` slår det av. |
| `clientBudget` | `200` | Maksimalt antall synlige tavler per spiller, de nærmeste først. Sett av plass til andre ressurser ettersom de deler en grense på 256 egne teksturer per spiller. |
| `maxLivePages` | `24` | Maksimalt antall samtidige direktetavler (design, bildelenker, nettsider) per spiller, de nærmeste først. |
| `undoSteps` | `20` | Hvor mange egne endringer hvert stabsmedlem kan angre. `0` slår av angring. |
| `models` | `{}` | Tavlemodeller etter navn: `{ "mesh", "slot", "parameter", "size": { "width", "height", "depth" }, "pivotUp", "faceYaw", "material"? }` |

Tavler og modeller valgt i spillet ligger i databasen (`sb_billboards`, `sb_billboard_models`). Hele config-oppslaget står på [config-siden](/reference/config#billboards-json).

## For utviklere

Andre ressurser kan også sette opp tavler, endre dem og ta dem ned. Se [Billboards-API-et](/api/billboards).

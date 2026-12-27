---
source: 124a6b6adf
---

# sb-ui

<div class="api-meta"><span class="tag client">Klient</span><span class="tag">Server</span></div>

Alt du ser mens du spiller: HUD-en, varslene, sidemenyen, tekstfeltet og fremdriftslinja. Én nettvisning i Spell-Box sin midnatt-og-gull-stil. `sb-core` forteller den hva den skal vise, og den sender svarene tilbake. Serveren sender hver spiller sine HUD-innstillinger og filtrerer lista over personer som snakker i nærheten.

<figure>
  <img src="/img/hud.jpg" alt="Spell-Box-HUD-en på en elev: sted, klokke, navnekort, pung, timen som pågår, helse og pust" loading="lazy">
  <figcaption>En tredjeårselev på vei til Formler.</figcaption>
</figure>

## HUD-en

**Øverst til høyre**

- **Sted og tid.** Minikartet viser Galtvort slott og etasjen du er i, Galtvang eller Høylandet. Når [`sb-school`](/modules/sb-school#the-school-day) styrer tiden, vises slottsklokka ved siden av. Sol og måne bytter plass ved daggry og skumring.
- **Navnekortet.** Først ser du navn og øktnummer (det du skriver i kommandoer). Under står én diskret linje med hus og årstrinn for elever («Ravnklo · År 3») eller jobb og merket **På vakt** for voksne. Vil du ha tilbake husvåpenet? Med [`house.style`](#the-house-line) får du et lite husvåpen ved siden av linja.
- **Pungen.** Galleoner, sigder og knuter. Når penger kommer inn, teller myntene opp og forskjellen flyter bort som «+ 3S». Når du betaler, teller de ned og forskjellen vises i rødt. Voksne ser hvelvet sitt i Flirgots under.
- **Sporing.** Andre ressurser viser linjer med nedtelling. `sb-school` viser timen, lunsj, fritid og portforbud. Linjene glir inn og ut. Se [nedenfor](#putting-things-on-the-tracker) for å legge til dine egne.

**Nederst i midten**, unna spillets minikart

- **Formlene dine.** De fire valgte formlene står på en liten rad over helsemåleren, med formelsettet (I til IV) ved siden av. Når en formel må lades opp igjen, blir den dusere og en tynn strek under den fylles gradvis. Raden erstatter spillets egen rombe med formler, som er [skjult som standard](#the-game-s-own-hud).
- **Helse**, rett fra spillet. Et treff etterlater et blekt spor som renner ut etter et øyeblikk, helbredelse gløder, og på en fjerdedel eller mindre slår hjertet og kantene av skjermen pulserer rødt.
- **Pust** (utholdenhet). Spell-Box sin egen: å spurte, hoppe og unnvike bruker den, og den kommer tilbake når du stopper. Tømmer du den, blir du **andpusten** og kan ikke spurte før omtrent en tredjedel er tilbake. Den gjemmer seg bort når den er full.
- **Sopelime og ridedyr.** Boostmåleren til sopelimen mens du flyr, og helsen til hippogriffen eller testralen din mens du rir.
- Et lite Spell-Box-merke under målerne, eller navnet på serveren din.

<figure>
  <img src="/img/hud-adult.jpg" alt="HUD-en på en auror på vakt, som flyr på sopelime" loading="lazy">
  <figcaption>En auror på patrulje, på sopelime.</figcaption>
</figure>

Når du faller om, blir skjermen mørkere og viser **Alvorlig skadet** til du er på beina igjen. Kortet tones ned, og bare helsen er synlig. Målerne for pust, sopelime og ridedyr skjules. HUD-en forsvinner i pausemenyen, ved figurvalg og når andre skjermer som vesken eller en butikk bruker `createManagedView`. Sidemenyen skyver navnekortet unna, og et tekstfelt demper HUD-en. Størrelsen følger skjermhøyden og på smale skjermer også bredden.

Til fots med full helse og pust og uten endringer i pungen eller sporingen tones målerne og navnekortet ned etter `fadeWhenIdle` sekunder. De kommer tilbake straks noe endrer seg.

Fremdriftslinja ligger over målerne og flytter seg opp med dem når du rir. Like meldinger som kommer mens varselet vises, telles på samme varsel (×3).

<figure>
  <img src="/img/hud-low.jpg" alt="Lite helse, andpusten, på en testral" loading="lazy">
  <figcaption>Lite helse og tom for pust, på en testral.</figcaption>
</figure>

## Talechat

Når du snakker, vises en gyllen lydbølge under navnekortet til karakteren din. Hvis spillet oppgir rekkevidden til stemmen din, ser du også Hvisking, Vanlig stemme eller Roping. Lista under viser opptil fire personer som snakker i nærheten, med den nærmeste først. Du ser bare karakterer som er i samme område og virtuelle verden som deg. De må være innenfor rekkevidde, og du må kunne høre dem. De du har dempet, vises ikke på lista.

Begge innstillingene er på som standard, selv med en eldre `config/hud.json`. Sett `voice.nearby` til `false` for å skjule navnene eller `voice.show` til `false` for å skjule hele indikatoren. Innstillingene påvirker bare HUD-en.

## Config

`config/hud.json`, skrevet med standardverdiene ved første oppstart. Alle innstillingene står i [config-oppslaget](/reference/config#hud-json).

```json
{
  "health": { "show": true, "numbers": true, "lowAt": 25 },
  "stamina": { "enabled": true, "max": 100, "sprintPerSecond": 12, "jumpCost": 6, "dodgeCost": 10, "regenPerSecond": 18, "regenDelay": 1.2, "windedBelow": 30 },
  "mounts": true,
  "location": true,
  "clock": true,
  "tracker": true,
  "session": true,
  "brand": { "show": true, "text": "" },
  "scale": 1,
  "vitals": "bottom-centre",
  "crests": "crests/{house}.webp",
  "house": { "style": "text" },
  "spells": "auto",
  "voice": { "show": true, "nearby": true },
  "hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false },
  "fadeWhenIdle": 12
}
```

Noen som er verdt å kjenne:

- `brand.text` er der navnet på serveren din hører hjemme.
- `stamina.enabled: false` fjerner pustemåleren og gir spurtingen tilbake til spillet.
- `vitals: "bottom-left"` flytter målerne til hjørnet, hvis spillerne dine slår av minikartet.
- `house.style` bestemmer hvordan huset til en elev vises. Velg `"text"`, `"crest"` eller `"off"`. Se [huslinja](#the-house-line).
- `crests` angir hvor husvåpnene hentes fra ved `house.style: "crest"`. Stien må inneholde `{house}`. Som standard brukes de fire husvåpnene i `dist/ui/crests/` i sb-ui. De samme bildene brukes når du velger eller lager en karakter. Erstatt filene med dine egne, eller oppgi en nettadresse. Hvis et bilde ikke lastes inn, vises et tegnet skjold.
- `hideGameHud` skjuler spillets egen helsemåler og formelrombe fordi våre erstatter dem. Se [spillets egen HUD](#the-game-s-own-hud).
- `spells` styrer raden med valgte formler. Med `"auto"` vises den når spillets egen formelvisning er skjult. Med `true` vises den alltid, og med `false` skjules den alltid.
- `fadeWhenIdle` angir hvor mange rolige sekunder det går før målerne og kortet dempes (0 til 600). Med `0` vises de alltid med full styrke.

### Huslinja

Testerne syntes det store husvåpenet på navnekortet tok litt for mye plass. Nå står huset på én linje under navnet.

| `house.style` | Dette ser eleven |
| --- | --- |
| `"text"` (standard) | `Ravenclaw · Year 3` og et smalt bånd i husets farge langs kanten av kortet. |
| `"crest"` | Samme linje med et lite husvåpen ved siden av. |
| `"off"` | Bare `Year 3`, uten opplysninger om huset. |

Før fordelingen står det `Year 1 · awaiting the Sorting`. Voksne er ferdige på skolen. Uansett stil viser linja jobben deres (eller «Mellom jobber») og aldri huset.

<figure>
  <img src="/img/hud-house.png" alt="Navnekortet med huset som tekstlinje og med et lite husvåpen ved siden av" loading="lazy">
  <figcaption>«text» til venstre, «crest» til høyre.</figcaption>
</figure>

### Spillets egen HUD

Målerne og formelraden vår erstatter spillets helsemåler og formelrombe. Derfor er disse to skjult som standard.

```json
"hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false }
```

- `health` og `spells` er uavhengige brytere. Slår du av `spells`, kommer spillets formelrombe tilbake. Med `"spells": "auto"` forsvinner da raden vår, så du slipper dobbelt visning.
- `groups` skjuler andre grupper du oppgir med nøyaktig samme navn som i spillet.
- `useGameSettings` er en reserveløsning som er slått av som standard. Du kan lese mer om den nedenfor.

Spillet tegner HUD-en i navngitte grupper og bestemmer selv hvilke grupper som finnes. sb-ui ber spillet om lista og skjuler gruppene med navn som tilsvarer helsemåleren og formelromben. Grupper med navn som tyder på en fiendes helsemåler, formelleksjonen, verktøyhjulet eller minikartet får stå. sb-ui skjuler gruppene midlertidig uten å endre spillerens HUD-innstillinger. Når spilleren kobler fra, opphever spillet skjulingen.

Når en karakter lastes inn, viser klientkonsollen hva den fant og skjulte.

```
[sb-ui] the game's HUD groups: Minimap, PlayerHealth, SpellLoadout, ... Hidden: PlayerHealth, SpellLoadout.
```

Hvis ingen navn i lista lignet på helsemåleren eller formlene, står det på samme linje. Velg de riktige navnene fra lista og legg dem inn i `groups`. Hvis spillet faktisk mangler grupper for disse elementene, kan `"useGameSettings": true` slå dem av via spillerens egne HUD-innstillinger og gjenopprette innstillingene når karakteren forlater spillet. Dette er slått av som standard fordi spillet kan lagre innstillingene mens de er endret.

::: tip Oppdatering fra 0.2.36 eller eldre
I `hud.json` står det `"hideGameHud": []`. Den tomme lista var den gamle standardverdien og følger nå den nye standarden. Spillets helsemåler og formler skjules. Har du selv lagt inn gruppenavn, skjules fortsatt bare disse gruppene. Vil du beholde spillets HUD uendret, setter du `"hideGameHud": { "health": false, "spells": false }`.
:::

### Lav belastning

HUD-en leser spillet ti ganger i sekundet når du spurter, henter deg inn, rir eller nettopp er truffet. Ellers fem ganger i sekundet og enda sjeldnere på pause. Pusten følger faktisk tid mellom avlesningene, uavhengig av bildefrekvensen.

Siden får bare endringer og oppdaterer det som allerede er tegnet. Animasjonene flytter og toner elementer uten å gjøre bakgrunnen bak kortet uskarp. Bygges siden opp igjen, får den straks tilbake målere, innstillinger og sporing.

## Slik bruker du den

Som regel kaller du ikke `sb-ui` i det hele tatt. Du kaller spilleren fra serveren, og `sb-ui` er det som tegner det:

```ts
player.notify('The owl post has arrived.', 'info');

const pick = await player.ui.menu('Honeydukes', [
  { label: 'Sugar Quill', description: '3 Sickles', value: 'sugar_quill' },
  { label: 'Chocolate Frog', description: '5 Sickles', value: 'chocolate_frog' },
], 'Sweets for every occasion');

const name = await player.ui.input('Name your owl', 'Name', 'Hedwig');
const done = await player.ui.progress('Wrapping it up...', 3000);
```

Fra klientkode bruker du eksporten direkte:

```ts
import { getSpellBoxUi } from '@spellbox/sdk';

getSpellBoxUi()?.notify('Sweets!', 'success');
```

Alt i eksporten står på [UI-API-siden](/api/ui).

### Sette ting på følgelista

```ts
player.ui.track('honeydukes:shift', {
  title: 'Shift at Honeydukes',
  detail: 'Restock the shelves',
  icon: 'briefcase',
  endsInMs: 20 * 60_000,
});

player.ui.track('honeydukes:shift', null); // take it off
```

Samme nøkkel, samme linje: sender du den igjen, erstattes den. Med `startsInMs` teller den ned til starten, så til slutten, og den forsvinner et øyeblikk etter at den er over. Ikonet kan være hvilken som helst av Spell-Box sine [glyfer](/build/glyphs) etter navn (`bell`, `book`, `goblet`, `hourglass`, `case`, `potion`...); et navn den ikke kjenner viser stjernen. Opptil fire linjer vises på en gang.

## Delene

| Del | Hva den er til |
| --- | --- |
| HUD | Hvem du er, pungen, helse, pust, hvor du er, klokka og hva som pågår. Oppdaterer seg selv. |
| Varsler | Fire typer, `info`, `success`, `warning` (eller `warn`) og `error`. Gjentakelser mens varselet vises, telles med ×2, ×3. |
| Meny | Liste med tittel. Velg med mus, piltaster, Home/End og Enter eller lukk listen. |
| Tekstfelt | Én tekstlinje med en etikett. |
| Fremdriftslinje | En tidsstyrt linje spilleren kan avbryte. |

## Gjør den til din egen

Du kan gi den en ny stil, eller kaste den og skrive din egen. Bytter du den ut, behold `ui`-eksporten (`notify`, `menu`, `input`, `progress`, `cancelProgress`, `track`) så alt annet fortsetter å virke, og lytt på disse pushene fra klienten til `sb-core`:

| Push | Hva du gjør |
| --- | --- |
| `notify` | Vis en melding: `{ message, kind }`. |
| `ui` | Serveren venter på en meny, et tekstfelt eller en fremdriftslinje. Svar med `getSpellBoxClient().respond(id, value)`. |
| `characters` | Karaktervalget er åpent, så skjul HUD-en din. |
| `hud:track` | En linje på følgelista: `{ key, title, detail?, icon?, startsInMs?, endsInMs? }`, eller `{ key, off: true }`. |
| `hud:clock` | Tiden i spillet: `{ minute, perSecond }`, minutter etter midnatt og spillminutter per sekund i virkeligheten. |
| `sb-ui:hud` | sb-ui sin egen config og spillerens øktnummer. |

Spillerens data kommer gjennom `getSpellBoxClient().onPlayerData(...)`.

```ts
const client = getSpellBoxClient();

client.on('notify', ({ message, kind }) => showToast(message, kind));
client.on('ui', async (request) => {
  // request is { id, kind: 'menu' | 'input' | 'progress', ...whatever that kind needs }
  const answer = await drawIt(request);
  client.respond(request.id, answer);
});
client.onPlayerData((data) => drawHud(data));
```

Lag visningen din med [`createManagedView`](/build/client-and-ui) så input håndteres ordentlig.

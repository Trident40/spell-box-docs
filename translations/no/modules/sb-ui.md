---
source: 10e220210e
---

# sb-ui

<div class="api-meta"><span class="tag client">Klient</span><span class="tag">Server</span></div>

Alt du ser mens du spiller: HUD-en, varslene, sidemenyen, tekstfeltet og fremdriftslinja. Én nettvisning i Spell-Box sin midnatt-og-gull-stil. `sb-core` forteller den hva den skal vise, og den sender svarene tilbake. Serverdelen gjør ikke annet enn å lese `config/hud.json` og gi den videre til HUD-en hos hver spiller.

<figure>
  <img src="/img/hud.jpg" alt="Spell-Box-HUD-en på en elev: sted, klokke, navnekort, pung, timen som pågår, helse og pust" loading="lazy">
  <figcaption>En tredjeårselev på vei til Formler.</figcaption>
</figure>

## HUD-en

**Øverst til høyre**

- **Sted og tid.** Minikartet viser Galtvort slott og etasjen du er i, Galtvang eller Høylandet. Når [`sb-school`](/modules/sb-school#the-school-day) styrer tiden, vises slottsklokka ved siden av. Sol og måne bytter plass ved daggry og skumring.
- **Navnekortet.** Husvåpenet (Spell-Box sin egen våpenkunst, som kan byttes ut med [`crests`](#config)), navnet, øktnummeret (det folk skriver i kommandoer), og så hus og årstrinn, eller for voksne jobben og et **På vakt**-merke.
- **Pungen.** Galleoner, sigder og knuter. Når penger kommer inn, teller myntene opp og forskjellen flyter bort som «+ 3S». Når du betaler, teller de ned og forskjellen vises i rødt. Voksne ser hvelvet sitt i Flirgots under.
- **Sporing.** Andre ressurser viser linjer med nedtelling. `sb-school` viser timen, lunsj, fritid og portforbud. Linjene glir inn og ut. Se [nedenfor](#putting-things-on-the-tracker) for å legge til dine egne.

**Nederst i midten**, unna spillets minikart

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
  "hideGameHud": [],
  "fadeWhenIdle": 12
}
```

Noen som er verdt å kjenne:

- `brand.text` er der navnet på serveren din hører hjemme.
- `stamina.enabled: false` fjerner pustemåleren og gir spurtingen tilbake til spillet.
- `vitals: "bottom-left"` flytter målerne til hjørnet, hvis spillerne dine slår av minikartet.
- `crests` er hvor husvåpnene hentes fra, med `{house}` i seg. Standard er de fire våpnene som følger med i `dist/ui/crests/` i sb-ui (karaktervalget og karakterskaperen bruker den samme kunsten). Legg dine egne filer over dem, eller pek den til en adresse. Lastes ikke et bilde, vises et tegnet skjold.
- `hideGameHud` skjuler deler av spillets egen HUD mens du spiller. Når en karakter lastes, lister klientkonsollen navnene spillet kjenner til.
- `fadeWhenIdle` angir hvor mange rolige sekunder det går før målerne og kortet dempes (0 til 600). Med `0` vises de alltid med full styrke.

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

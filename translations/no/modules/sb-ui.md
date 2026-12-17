---
source: 0003582e1d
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

- **Hvor og når.** Galtvort slott (og hvilken etasje), Galtvang eller Høylandet, lest av spillets minikart. Ved siden av står slottsklokken, når [`sb-school`](/modules/sb-school#the-school-day) styrer tiden i spillet, med en sol om dagen og en måne om natten.
- **Navnekortet.** Husvåpenet (Spell-Box sin egen våpenkunst, som kan byttes ut med [`crests`](#config)), navnet, øktnummeret (det folk skriver i kommandoer), og så hus og årstrinn, eller for voksne jobben og et **På vakt**-merke.
- **Pungen.** Galleoner, sigder og knuter. Penger som kommer inn glimter og svever bort som "+ 3S"; penger som går ut gjør det samme i rødt. Voksne får hvelvet sitt i Flirgots under.
- **Følgelista.** Linjer andre ressurser holder på skjermen med en nedtelling. `sb-school` setter timen som pågår der, og så lunsj, fritid og portforbud. Din ressurs kan også gjøre det, se [lenger ned](#putting-things-on-the-tracker).

**Nederst i midten**, unna spillets minikart

- **Helse**, rett fra spillet. Et treff etterlater et blekt spor som renner ut etter et øyeblikk, helbredelse gløder, og på en fjerdedel eller mindre slår hjertet og kantene av skjermen pulserer rødt.
- **Pust** (utholdenhet). Spell-Box sin egen: å spurte, hoppe og unnvike bruker den, og den kommer tilbake når du stopper. Tømmer du den, blir du **andpusten** og kan ikke spurte før omtrent en tredjedel er tilbake. Den gjemmer seg bort når den er full.
- **Sopelime og ridedyr.** Boostmåleren til sopelimen mens du flyr, og helsen til hippogriffen eller testralen din mens du rir.
- Et lite Spell-Box-merke under målerne, eller navnet på serveren din.

<figure>
  <img src="/img/hud-adult.jpg" alt="HUD-en på en auror på vakt, som flyr på sopelime" loading="lazy">
  <figcaption>En auror på patrulje, på sopelime.</figcaption>
</figure>

Når du går i bakken, blir skjermen mørkere og viser **Alvorlig skadet** til du er oppe igjen. Hele HUD-en tones ut mens spillets pausemeny er åpen, mens karakterskjermen vises, og mens en annen ressurs sin skjerm er oppe (vesken, en butikk: alt som tar skjermen med `createManagedView`), og den skalerer med skjermhøyden.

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
  "hideGameHud": []
}
```

Noen som er verdt å kjenne:

- `brand.text` er der navnet på serveren din hører hjemme.
- `stamina.enabled: false` fjerner pustemåleren og gir spurtingen tilbake til spillet.
- `vitals: "bottom-left"` flytter målerne til hjørnet, hvis spillerne dine slår av minikartet.
- `crests` er hvor husvåpnene hentes fra, med `{house}` i seg. Standard er de fire våpnene som følger med i `dist/ui/crests/` i sb-ui (karaktervalget og karakterskaperen bruker den samme kunsten). Legg dine egne filer over dem, eller pek den til en adresse. Lastes ikke et bilde, vises et tegnet skjold.
- `hideGameHud` skjuler deler av spillets egen HUD mens du spiller. Når en karakter lastes, lister klientkonsollen navnene spillet kjenner til.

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
| Varsler | Små meldinger i tre varianter: `info`, `success` og `error`. |
| Meny | En liste med tittel. Spilleren velger én eller lukker den. |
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

---
source: 74ae856ccf
---

# Het foutvak

Als een script stukgaat, hoort niemand te hoeven raden. Spell-Box laat de fout meteen aan de speler zien, in een rood vak linksboven, en geeft hem een manier om met één klik het hele verhaal te kopiëren en naar jou te sturen.

<img src="/img/error-boxes.jpg" alt="Rode foutvakken in de linkerbovenhoek" loading="lazy">

Elk vak zegt welke resource stukging, waar (een clientscript, een serverscript of een UI-pagina), wat de fout is, en een korte referentie zoals `C-7K2M9Q`. Je serverconsole print dezelfde fout onder dezelfde referentie, dus een speler kan "C-7K2M9Q" plakken en jij kunt hem terugvinden.

## Een fout kopiëren

De vakken pakken nooit de muis, dus ze kunnen niet in de weg zitten tijdens het spelen. Om er een aan te klikken, drukt de speler op **F10** (of typt `/errors`) en dan opent het foutenlogboek:

<img src="/img/error-log.jpg" alt="Het foutenlogboek, met één gekopieerde fout en één waarvan de stack zichtbaar is" loading="lazy">

Klikken op een fout kopieert een rapport zoals dit naar zijn klembord:

````
```
Spell-Box error report (C-7K2M9Q)
Where:   sb-inventory, client script (satchel)
Error:   TypeError: Cannot read properties of undefined (reading 'slot')
Seen:    4 times, first 2026-12-17 00:58:12, last 2026-12-17 00:59:40
Player:  session 4, SB-7KQ2MX, character CIT10293
Version: Spell-Box 0.2.28, ArcaneMP 1.18.2
Stack:
  at useItem (sb-inventory/dist/client.js:212:18)
  at Object.use (sb-inventory/dist/client.js:240:5)
```
````

Het codeblok kun je zo in Discord plakken. **Alles kopiëren** kopieert alle fouten in het logboek, **Details** toont de stack en **Esc** of nogmaals F10 sluit het logboek.

Met **↑** en **↓** wissel je tussen fouten, met **Home** en **End** ga je naar de eerste en laatste. **Enter** kopieert de huidige fout en **→** en **←** tonen of verbergen details. Spelers kunnen de toets wijzigen bij Besturing onder je servernaam. Het pauzemenu blijft dicht zolang het logboek open is, dus Esc sluit alleen het logboek.

## Wat er wordt opgevangen

Alles in elke `sb-*`-resource, zonder dat jij iets hoeft te doen:

| Waar | Wat |
| --- | --- |
| Clientscripts | Alles wat met `console.error` gelogd wordt, `Events.on`-handlers die een fout gooien of rejecten, timers die een fout gooien. |
| UI-pagina's | Scriptfouten en onafgehandelde promise-rejections in elke pagina die op `@spellbox/ui-kit` gebouwd is. |
| Serverscripts | Commando's, callbacks, `sb.on`-listeners, `sb.every`-timers, alles wat met `sb.logger(...).error` gelogd wordt, en fouten die door niets werden opgevangen. |

Een serverfout die bij een speler hoort (zijn commando ging stuk, zijn callback faalde) gaat naar die speler. Een die bij niemand hoort, zoals een timer, gaat naar teamleden die online zijn.

Je eigen resources kunnen met één regel meedoen. Zie [je eigen fouten opvangen](#your-own-resources) hieronder.

## De ruis beperken

- Dezelfde fout nog een keer is hetzelfde vak, met een teller erop (`×20`), geen twintig vakken.
- Vakken vervagen na `fadeSeconds` (standaard 12). Een dun lijntje onderaan laat zien hoeveel tijd er nog over is.
- Er staan maximaal `maxOnScreen` vakken (3) tegelijk, de nieuwste bovenaan. Oudere staan nog in het logboek.
- De console print een fout hooguit één keer per minuut en zegt daarna hoe vaak hij nog voorkwam.
- Een client kan maar een beperkt aantal fouten per seconde sturen, en nooit dezelfde vaker dan twee keer per minuut.

## Wat spelers nooit zien

Fouten kunnen dingen bevatten die niemand buiten je server mag lezen, dus er zijn twee lagen.

**Serverfouten worden voor spelers samengevat.** Standaard ziet een speler die niet in het team zit "Er ging iets mis op de server" met de referentie en het commando dat stukging, nooit de fouttekst of de stack. Het team, en jij, zien het echte verhaal.

**Alles wat een speler ziet wordt opgeschoond.** Mappaden op de server worden ingekort tot de resource (`sb-core/dist/server.js:120`), en wachtwoorden, tokens, connection strings (`mysql://user:pass@...`), opgeslagen hashes en IP-adressen worden weggepoetst. Dat geldt ook voor het team.

De volledige, niet-opgeschoonde fout staat alleen in je serverconsole.

## Instellingen

Onder `errors` in `sb-core/config/core.json`:

```json
"errors": {
  "enabled": true,
  "show": "everyone",
  "serverDetail": "staff",
  "serverErrorsToStaff": true,
  "logClientErrors": true,
  "fadeSeconds": 12,
  "maxOnScreen": 3
}
```

| Instelling | Standaard | Wat het doet |
| --- | --- | --- |
| `enabled` | `true` | Het hele ding aan of uit. |
| `show` | `"everyone"` | Wie de vakken en het logboek ziet: `everyone`, `staff` (spelers met `admin.errors`) of `off`. Je console krijgt nog steeds elke fout. |
| `serverDetail` | `"staff"` | Wie de echte tekst van serverfouten ziet. `everyone` laat hem, opgeschoond, ook aan spelers zien. |
| `serverErrorsToStaff` | `true` | Serverfouten die niet bij één speler horen, gaan naar teamleden die online zijn. |
| `logClientErrors` | `true` | Print client- en paginafouten van spelers in je console, met wie ze had. |
| `fadeSeconds` | `12` | Hoe lang een vak blijft staan, tot 600. `0` houdt het vast tot het logboek geopend wordt. |
| `maxOnScreen` | `3` | Vakken tegelijk op het scherm, 1 tot 8. |

"Team" betekent het recht `admin.errors`. Eigenaren en de standaardrol `admin` hebben het.

## Commando's

| Commando | Wie | Doet |
| --- | --- | --- |
| `/errors` | Iedereen | Opent je foutenlogboek. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | Maakt een onschuldige testfout zodat je kunt zien dat alles werkt. Zonder argument doet hij alle drie. |
| `sberrors` | Serverconsole | De laatste 15 fouten met hun referenties. |
| `sberrors <ref>` | Serverconsole | Eén fout volledig, inclusief stack. |

## Je eigen resources

**Clientscripts:** één regel helemaal bovenaan.

```ts
import { catchErrors } from '@spellbox/sdk';
catchErrors('honeydukes');
```

Je fouten verschijnen nu met het label `honeydukes`. Het verandert niets aan hoe je code draait: fouten worden nog precies zo doorgegooid als eerst. Het geeft een functie terug voor fouten die je opvangt en toch wilt tonen:

```ts
const report = catchErrors('honeydukes');
report({ message: 'The shop had no stock list', context: 'shop' });
```

**Pagina's:** als je pagina `@spellbox/ui-kit` gebruikt en je hem opent met [`createManagedView`](/api/views-and-focus), worden zijn fouten al opgevangen.

**Serverscripts:** fouten in je commando's, callbacks en `sb.on`-listeners worden voor je gemeld, en ook alles wat je logt met `sb.logger('honeydukes').error('restock failed', err)`. Voor al het andere:

```ts
sb.errors.report(err, { source: player.source, context: 'restock' });
```

Met `source` ziet die speler het. Zonder ziet het team het. Het geeft de referentie terug.

Gebruik je de API van Spell-Box niet in dat bestand? `reportServerError('honeydukes', err)` uit de SDK doet hetzelfde, en doet niets als `sb-core` niet draait.

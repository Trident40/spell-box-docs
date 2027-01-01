---
source: 07bf43cde6
---

# sb-sorting

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

De Sorteerhoed kiest een afdeling door loting, met vragen of op verzoek. Je kunt schoolspullen verplicht stellen.

[sb-school](/modules/sb-school) bewaart de afdeling. Zonder deze optionele module komen leerlingen zonder afdeling aan en kan het team zelf een ceremonie houden.

Vereist `sb-core`, `sb-ui` en `sb-school`. Zet `sb-sorting` na `sb-school`.

## De indeling

- `"random"` — Standaard door loting.
- `"quiz"` — De antwoorden bepalen de afdeling. De hoed onthult die pas aan het einde.
- `"choice"` — De leerling kiest.
- `"off"` — Schakel de indeling uit zonder de map te verwijderen.

- `"creation"` — Standaard bij het [maken van een personage](/modules/sb-characters).
- `"arrival"` — Na een melding bij aankomst met `/sort`.

Bij `/newchar` kiest de hoed zonder vragen. Ook afgestudeerden via `allowMatureStudents` krijgen hun oude afdeling. Elke indeling gaat via `sb-school` en activeert `player:sorted`.

## Indeling in het spel

Iedereen zonder afdeling kan `/sort` gebruiken. De server beslist. Bij vrije keuze werkt ook `/sort ravenclaw`.

### Het sorteerscherm

Een vinkje betekent dat je genoeg hebt. Koop de rest en kom terug met `/sort`. Zet de hoed op of kies een vaandel, lees de eigenschappen en bevestig. Klik of druk op **1–6**. Vóór het laatste antwoord kun je terug. Gebruik **Tab** en **Enter**. **Esc** sluit zonder de uitslag te wijzigen.

<figure>
  <img src="/img/sitting-supplies.webp" alt="Schoolspullen" loading="lazy">
  <figcaption>Schoolspullen</figcaption>
</figure>

<figure>
  <img src="/img/sitting-choice.webp" alt="Kies je afdeling" loading="lazy">
  <figcaption>Kies je afdeling</figcaption>
</figure>

<figure>
  <img src="/img/sitting-question.webp" alt="Beantwoord de vragen van de hoed om je afdeling te ontdekken." loading="lazy">
  <figcaption>Beantwoord de vragen van de hoed om je afdeling te ontdekken.</figcaption>
</figure>

## Vragen van de hoed

Bij de eerste start komen acht vragen in `config/questions.json`.

```json
{
  "id": "table",
  "question": "Er liggen vier dingen op een tafel. Welke pak je?",
  "answers": [
    { "text": "Een zwaard met een kerf in de kling", "houses": { "Gryffindor": 1 } },
    { "text": "Een warm brood, genoeg om te delen", "houses": { "Hufflepuff": 1 } },
    { "text": "Een boek zonder titel", "houses": { "Ravenclaw": 1 } },
    { "text": "Een zilveren ring die precies past", "houses": { "Slytherin": 1 } }
  ]
}
```

Elke `id` is uniek (kleine letters, cijfers en onderstrepingstekens). Geef 2 tot 6 antwoorden. Eén antwoord kan meerdere afdelingen punten geven, zoals `{"Gryffindor":2,"Slytherin":1}`. De hoogste score wint, bij gelijke stand beslist het lot.

Alleen de server kent de punten. Kan een afdeling niet scoren, dan stopt het opstarten met de naam ervan. Voeg zoveel vragen toe als je wilt. De standaardvragen bestaan in twaalf talen. Eigen tekst blijft ongewijzigd.

## Eerst schoolspullen

Zet `supplies.required` aan om aankopen te verplichten.

```json
"supplies": {
  "required": true,
  "items": [
    { "item": "quill", "count": 1 },
    { "item": "parchment", "count": 3 },
    { "item": "ink_bottle", "count": 1 }
  ]
}
```

Het log meldt dat `arrival` geldt omdat er bij het aanmaken geen tas is. Bij elke aankomst zonder afdeling zie je wat ontbreekt. De hoed neemt niets weg.

Gebruik [bekende voorwerpen](/reference/config#items-json). Het log meldt onbekende namen. Veer, perkament en inkt staan bij de schrijfwaren van [sb-shops](/modules/sb-shops). [Plaats](/guide/setting-up-locations) de winkel bij een startpunt omdat er nog geen leerlingenkamer is.

## Instellingen

`config/sorting.json` · `config/questions.json`

- `mode = "random"` — Loting, vragen, keuze of uit.
- `when = "creation"` — Aanmaken of aankomst.
- `quiz.questions = 6` — Willekeurige vragen per keer, 0 voor alle.
- `quiz.shuffle = true` — Schud vragen en antwoorden.
- `supplies.required = false` — Verplicht de lijst bij aankomst.
- `supplies.items` (`quill`, `parchment`, `ink_bottle`) — Eén veer, perkament en inktpot. Genegeerd als de lijst uitstaat.

## Opdrachten

- `/sort` — Opent de hoed zonder afdeling. Bij keuze ook `/sort <house>`.
- `/supplies` — Lijst en bezit voor iedereen.
- `/sortplayer <id> <house>` — Het team kan een afdeling toewijzen of wijzigen.

## Bijwerken vanaf 0.2.38 of ouder

Kopieer `sb-sorting` naar `resources` en vermeld het na `sb-school`. De eerste start neemt `sorting` en `sortingQuiz` uit `sb-school/config/school.json` en vragen uit `sb-school/config/sorting.json` over. De waarde `staff` wordt `off`. Controleer het log.

Daarna gelden alleen de twee nieuwe bestanden. Verwijder gerust oude vragen en opties. Zonder module komen leerlingen zonder afdeling aan. Verwijder oude opties om deze waarschuwing te stoppen.

```
[sb-school] school.json still has "sorting": "random", but the Sorting Hat is its own resource now: sb-sorting. It isn't running, so new students arrive unsorted and staff sort them with /sortplayer <id> <house>. ...
```

## Je eigen ceremonie

Laat de module weg of kies `off`. Elk geladen personage zonder afdeling geeft `player:needsSorting`. Met `getSchool().sort(player, house)` stel je ook de afdeling in het spel in en volgt `player:sorted`.

```ts
import { getSchool, waitForSpellBox } from '@spellbox/sdk';

waitForSpellBox().then((sb) => {
  sb.on('player:needsSorting', (player) => {
    player.notify('Eerstejaars, kom om acht uur naar de Grote Zaal voor de indeling.', 'info');
  });

  sb.commands.register('sorthat', { help: '/sorthat <id> <house>', permission: 'school.teach' }, (_staff, args, source) => {
    const student = sb.getPlayer(Number(args[0]));
    const house = ['Gryffindor', 'Hufflepuff', 'Ravenclaw', 'Slytherin'].find((h) => h.toLowerCase() === args[1]?.toLowerCase());
    if (!student || !house) return sb.sendChat(source, '/sorthat <id> <house>');
    const result = getSchool()?.sort(student, house as 'Gryffindor');
    if (result && !result.ok) sb.sendChat(source, result.reason);
  });
});
```

De editor kondigt een professor aan. Gebruik `sb.characters.setOption('sorting', 'arrival')` om de hoed aan te kondigen.

## Voor ontwikkelaars

`getSorting()` geeft de interface of `undefined` als de module ontbreekt.

```ts
import { getSorting } from '@spellbox/sdk';

const sorting = getSorting();
sorting?.mode();                // 'random' | 'quiz' | 'choice' | 'off'
sorting?.when();                // 'creation' | 'arrival'
sorting?.supplies(player);      // [{ item, label, need, have }] | []
sorting?.hasSupplies(player);   // boolean
sorting?.open(player);          // /sort → Result
```

Gebruik `hasSupplies` in een winkel en `open` bij een kruk via [sb-3rdeye](/modules/sb-3rdeye). Geen eigen gebeurtenissen. Luister naar [player:sorted](/reference/events#school).

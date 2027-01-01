---
source: 07bf43cde6
---

# sb-sorting

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Klient</span></div>

Valghatten velger hus ved loddtrekning, spørsmål eller elevens eget valg. Du kan kreve skolesaker.

[sb-school](/modules/sb-school) lagrer huset. Uten denne valgfrie modulen kommer elevene uten hus, og staben kan holde sin egen seremoni.

Krever `sb-core`, `sb-ui` og `sb-school`. Før opp `sb-sorting` etter `sb-school`.

## Fordelingen

- `"random"` — Tilfeldig som standard.
- `"quiz"` — Svarene avgjør huset. Det avsløres til slutt.
- `"choice"` — Eleven velger.
- `"off"` — Slå av fordelingen uten å fjerne mappen.

- `"creation"` — Når du [lager figuren](/modules/sb-characters), som standard.
- `"arrival"` — Ved ankomst med melding og `/sort`.

Med `/newchar` velger hatten uten spørsmål. Den husker også huset til tidligere elever med `allowMatureStudents`. Alle tildelinger går gjennom `sb-school` og utløser `player:sorted`.

## Fordeling i spillet

Alle uten hus kan bruke `/sort`. Serveren avgjør. Ved fritt valg virker også `/sort ravenclaw`.

### Hos Valghatten

Haken betyr at du har nok. Kjøp resten og kom tilbake med `/sort`. Ta på hatten eller velg en fane, les egenskapene og bekreft. Klikk eller bruk **1–6**. Du kan gå tilbake før siste svar. Bruk **Tab** og **Enter**. **Esc** lukker uten å endre utfallet.

<figure>
  <img src="/img/sitting-supplies.webp" alt="Skolesaker" loading="lazy">
  <figcaption>Skolesaker</figcaption>
</figure>

<figure>
  <img src="/img/sitting-choice.webp" alt="Velg hus" loading="lazy">
  <figcaption>Velg hus</figcaption>
</figure>

<figure>
  <img src="/img/sitting-question.webp" alt="Svar på spørsmålene fra hatten for å finne ut hvilket hus du tilhører." loading="lazy">
  <figcaption>Svar på spørsmålene fra hatten for å finne ut hvilket hus du tilhører.</figcaption>
</figure>

## Hattens spørsmål

Første oppstart lager åtte spørsmål i `config/questions.json`.

```json
{
  "id": "table",
  "question": "Fire ting ligger på et bord. Hvilken tar du?",
  "answers": [
    { "text": "Et sverd med hakk i bladet", "houses": { "Gryffindor": 1 } },
    { "text": "Et varmt brød, nok til å dele", "houses": { "Hufflepuff": 1 } },
    { "text": "En bok uten tittel", "houses": { "Ravenclaw": 1 } },
    { "text": "En sølvring som passer perfekt", "houses": { "Slytherin": 1 } }
  ]
}
```

Hver `id` er unik (små bokstaver, tall og understrek). Gi 2–6 svar. Ett svar kan gi flere hus poeng, som `{"Gryffindor":2,"Slytherin":1}`. Flest poeng vinner. Ved likhet trekkes det lodd.

Bare serveren kjenner poengene. Kan et hus ikke få poeng, stopper oppstarten og viser hvilket. Legg til så mange spørsmål du vil. De opprinnelige finnes på tolv språk. Egne tekster vises uendret.

## Skolesaker først

Slå på `supplies.required` for å kreve innkjøp.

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

Loggen viser at `arrival` gjelder fordi du mangler veske når du lager figuren. Ved hver ankomst uten hus ser du hva du mangler. Hatten tar ingenting.

Bruk [kjente gjenstander](/reference/config#items-json). Loggen varsler om ukjente navn. Fjærpenn, pergament og blekk finnes blant skrivesakene i [sb-shops](/modules/sb-shops). [Plasser](/guide/setting-up-locations) butikken nær et startpunkt siden elevene ennå ikke har fellesrom.

## Innstillinger

`config/sorting.json` · `config/questions.json`

- `mode = "random"` — Loddtrekning, spørsmål, valg eller av.
- `when = "creation"` — Opprettelse eller ankomst.
- `quiz.questions = 6` — Tilfeldige spørsmål per runde, 0 for alle.
- `quiz.shuffle = true` — Bland spørsmål og svar.
- `supplies.required = false` — Krev listen ved ankomst.
- `supplies.items` (`quill`, `parchment`, `ink_bottle`) — Én fjærpenn, ett pergament og ett blekkhus. Ignoreres uten krav.

## Kommandoer

- `/sort` — Åpner hatten for dem uten hus. Ved valg også `/sort <house>`.
- `/supplies` — Liste og beholdning for alle.
- `/sortplayer <id> <house>` — Staben kan tildele og endre hus.

## Oppdatering fra 0.2.38 eller eldre

Kopier `sb-sorting` til `resources` og før den opp etter `sb-school`. Første oppstart henter `sorting` og `sortingQuiz` fra `sb-school/config/school.json` og spørsmål fra `sb-school/config/sorting.json`. Verdien `staff` blir `off`. Sjekk loggen.

Deretter gjelder bare de to nye filene. Gamle spørsmål og innstillinger kan slettes. Uten modulen kommer elevene uten hus. Fjern gamle innstillinger for å unngå advarselen.

```
[sb-school] school.json still has "sorting": "random", but the Sorting Hat is its own resource now: sb-sorting. It isn't running, so new students arrive unsorted and staff sort them with /sortplayer <id> <house>. ...
```

## Din egen seremoni

Utelat modulen eller velg `off`. Hver innlasting uten hus utløser `player:needsSorting`. Med `getSchool().sort(player, house)` settes også huset i spillet og `player:sorted` utløses.

```ts
import { getSchool, waitForSpellBox } from '@spellbox/sdk';

waitForSpellBox().then((sb) => {
  sb.on('player:needsSorting', (player) => {
    player.notify('Førsteårselever, møt i Storsalen klokken åtte for fordelingen.', 'info');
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

Figurskjermen varsler om en professor. Med `sb.characters.setOption('sorting', 'arrival')` varsler den om hatten.

## For utviklere

`getSorting()` gir grensesnittet eller `undefined` uten modulen.

```ts
import { getSorting } from '@spellbox/sdk';

const sorting = getSorting();
sorting?.mode();                // 'random' | 'quiz' | 'choice' | 'off'
sorting?.when();                // 'creation' | 'arrival'
sorting?.supplies(player);      // [{ item, label, need, have }] | []
sorting?.hasSupplies(player);   // boolean
sorting?.open(player);          // /sort → Result
```

Bruk `hasSupplies` i butikken og `open` på en krakk via [sb-3rdeye](/modules/sb-3rdeye). Ingen egne hendelser. Lytt til [player:sorted](/reference/events#school).

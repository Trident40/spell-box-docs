---
source: 07bf43cde6
---

# sb-sorting

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Der Sprechende Hut wählt das Haus per Zufall, mit Fragen oder nach Wunsch. Eine Einkaufsliste ist optional.

[sb-school](/modules/sb-school) verwaltet die Häuser. Ohne dieses Zusatzmodul kommen neue Schüler ohne Haus an. Das Team oder eine eigene Zeremonie übernimmt die Einteilung.

Du brauchst `sb-core`, `sb-ui` und `sb-school`. Trag `sb-sorting` nach `sb-school` ein.

## Die Einteilung

- `"random"` — Der Hut entscheidet per Zufall (Standard).
- `"quiz"` — Die Antworten bestimmen das Haus. Erst am Ende erfährst du es.
- `"choice"` — Du wählst selbst.
- `"off"` — Keine automatische Einteilung. Der Ordner kann bleiben.

- `"creation"` — Bei der [Charaktererstellung](/modules/sb-characters) (Standard).
- `"arrival"` — Nach der Ankunft mit `/sort`. Der Hut meldet sich.

Bei `/newchar` überspringt der Hut die Fragen und entscheidet selbst. Auch Absolventen mit `allowMatureStudents` erhalten ihr früheres Haus. Jede Einteilung läuft über `sb-school` und löst `player:sorted` aus.

## Einteilung im Spiel

Wer noch kein Haus hat, kann jederzeit `/sort` eingeben. Der Server entscheidet. Bei freier Wahl geht auch `/sort ravenclaw`.

### Unter dem Hut

Häkchen zeigen vollständige Posten. Kauf den Rest und komm mit `/sort` wieder. Setz den Hut auf oder wähle ein Banner, lies die Eigenschaften und bestätige. Beantworte jede Frage per Klick oder **1–6**. Vor der letzten Antwort kannst du zurückgehen. **Tab**, **Enter** und **Esc** bedienen und schließen die Ansicht. Das Ergebnis bleibt.

<figure>
  <img src="/img/sitting-supplies.webp" alt="Schulsachen" loading="lazy">
  <figcaption>Schulsachen</figcaption>
</figure>

<figure>
  <img src="/img/sitting-choice.webp" alt="Wähle dein Haus" loading="lazy">
  <figcaption>Wähle dein Haus</figcaption>
</figure>

<figure>
  <img src="/img/sitting-question.webp" alt="Beantworte die Fragen des Huts und erfahre, in welches Haus du kommst." loading="lazy">
  <figcaption>Beantworte die Fragen des Huts und erfahre, in welches Haus du kommst.</figcaption>
</figure>

## Die Fragen des Huts

Beim ersten Start entstehen acht Fragen in `config/questions.json`.

```json
{
  "id": "table",
  "question": "Auf einem Tisch liegen vier Dinge. Wonach greifst du?",
  "answers": [
    { "text": "Ein Schwert mit schartiger Klinge", "houses": { "Gryffindor": 1 } },
    { "text": "Ein warmes Brot, genug zum Teilen", "houses": { "Hufflepuff": 1 } },
    { "text": "Ein Buch ohne Titel", "houses": { "Ravenclaw": 1 } },
    { "text": "Ein silberner Ring, der perfekt passt", "houses": { "Slytherin": 1 } }
  ]
}
```

Jede `id` ist eindeutig (Kleinbuchstaben, Ziffern, Unterstrich). Gib 2–6 Antworten an. Eine kann mehrere Häuser werten, etwa `{"Gryffindor":2,"Slytherin":1}`. Die höchste Punktzahl gewinnt, bei Gleichstand entscheidet das Los.

Nur der Server kennt die Punkte. Fehlt ein Haus ganz, nennt der Startfehler das Haus. Ergänze beliebig viele Fragen. Die Vorgaben gibt es in zwölf Sprachen, eigene Texte erscheinen unverändert.

## Erst die Schulsachen

Aktiviere `supplies.required` für den Einkauf vor der Einteilung.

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

Dann gilt immer `arrival`, wie das Startprotokoll meldet. Im Editor gibt es keinen Ranzen. Bei jeder Ankunft siehst du, was fehlt. Der Hut prüft den Inhalt, ohne etwas zu entnehmen.

Verwende gültige [Gegenstände](/reference/config#items-json). Unbekannte Namen erzeugen eine Warnung. Feder, Pergament und Tinte gibt es bei [sb-shops](/modules/sb-shops) im Schreibwarenkatalog. [Platziere](/guide/setting-up-locations) den Laden nahe einem Startpunkt, da noch kein Gemeinschaftsraum verfügbar ist.

## Einstellungen

`config/sorting.json` · `config/questions.json`

- `mode = "random"` — Zufall, Fragen, Wahl oder aus.
- `when = "creation"` — Erstellung oder Ankunft.
- `quiz.questions = 6` — Zufällige Fragen pro Runde, 0 für alle.
- `quiz.shuffle = true` — Fragen und Antworten mischen.
- `supplies.required = false` — Erzwingt die Einkaufsliste und Ankunft.
- `supplies.items` (`quill`, `parchment`, `ink_bottle`) — Je eine Feder, ein Pergament und ein Tintenfass. Nur bei Pflicht aktiv.

## Befehle

- `/sort` — Öffnet den Hut für Schüler ohne Haus. Bei Wahl auch `/sort <house>`.
- `/supplies` — Liste und Bestand für alle.
- `/sortplayer <id> <house>` — Teammitglieder können ein Haus zuweisen oder ändern.

## Update von 0.2.38 oder älter

Kopiere `sb-sorting` nach `resources` und starte es nach `sb-school`. Beim ersten Start übernimmt es `sorting` und `sortingQuiz` aus `sb-school/config/school.json` und die Fragen aus `sb-school/config/sorting.json`. Aus `staff` wird `off`. Prüfe das Protokoll.

Danach gelten nur die neuen Dateien. Alte Einträge und Fragen kannst du löschen. Ohne Modul bleiben neue Schüler ohne Haus. Entferne die alten Einträge, um diese Startmeldung zu vermeiden.

```
[sb-school] school.json still has "sorting": "random", but the Sorting Hat is its own resource now: sb-sorting. It isn't running, so new students arrive unsorted and staff sort them with /sortplayer <id> <house>. ...
```

## Deine eigene Zeremonie

Lass das Modul weg oder wähle `off`. Bei jedem Laden ohne Haus kommt `player:needsSorting`. `getSchool().sort(player, house)` setzt auch das Haus im Spiel und meldet `player:sorted`.

```ts
import { getSchool, waitForSpellBox } from '@spellbox/sdk';

waitForSpellBox().then((sb) => {
  sb.on('player:needsSorting', (player) => {
    player.notify('Erstklässler, kommt um acht zur Einteilung in die Große Halle.', 'info');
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

Der Editor verweist auf einen Professor. Mit `sb.characters.setOption('sorting', 'arrival')` kündigt er stattdessen den Hut an.

## Für Entwickler

`getSorting()` liefert die Schnittstelle oder `undefined`, wenn das Modul fehlt.

```ts
import { getSorting } from '@spellbox/sdk';

const sorting = getSorting();
sorting?.mode();                // 'random' | 'quiz' | 'choice' | 'off'
sorting?.when();                // 'creation' | 'arrival'
sorting?.supplies(player);      // [{ item, label, need, have }] | []
sorting?.hasSupplies(player);   // boolean
sorting?.open(player);          // /sort → Result
```

Nutze `hasSupplies` im Laden und `open` etwa am Hocker über [sb-3rdeye](/modules/sb-3rdeye). Keine eigenen Ereignisse. Höre auf [player:sorted](/reference/events#school).

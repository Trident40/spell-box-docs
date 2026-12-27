---
source: 5fa2de6493
---

# sb-characters

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Charakterauswahl und -erstellung. Beim Beitritt oder nach `/logout` erscheinen die Charaktere als Karten im Vollbild. Der zuletzt gespielte ist vorausgewählt. Wähl mit Pfeilen, Ziffern, Pos1/Ende oder Maus. Zum Löschen drück ✕ oder `Delete` und bestätige innerhalb von vier Sekunden noch einmal. Neue Charaktere entstehen in vier Schritten. Auf die Personalien folgen das Aussehen, die Einteilung und der Brief aus Hogwarts. Dürfen ältere Schüler die Schule überspringen, kommt ihr Brief vom Ministerium.

<figure>
  <img src="/img/character-select.jpg" alt="Charakterauswahl" loading="lazy">
  <figcaption>Charakterauswahl.</figcaption>
</figure>

## Der Spiegel

Bei **Dein Aussehen** wird die Bildschirmmitte zum Standspiegel. Die Kamera zeigt jede Änderung direkt am Charakter. Dreh ihn durch Ziehen oder mit gedrücktem `Q` / `E`, zoome durch Scrollen von der Ganzansicht zum Gesicht oder wähl *Überrasch mich*. Mit *Rückgängig* (oder `Ctrl+Z`, bis zu 40 Schritte) nimmst du Änderungen zurück. *Von vorn beginnen* stellt das ursprüngliche Aussehen wieder her.

<figure>
  <img src="/img/looking-glass.jpg" alt="Der Spiegel, beim Aussuchen einer Frisur" loading="lazy">
  <figcaption>Haare aussuchen im Spiegel.</figcaption>
</figure>

Was du ändern kannst, kommt aus dem Charakter-Editor des Spiels selbst, neue Optionen tauchen also von allein auf, wenn ArcaneMP sie hinzufügt:

- **Statur**: Körper und die Startvorlage
- **Gesicht**, **Teint**, **Augen**, **Brauen**, **Male**
- **Haare**: Frisur plus Farbe, aus den Vorlagen des Spiels oder in jeder Farbe, die du willst
- **Bart** und **Brille**
- **Stimme**: Stimme eins oder zwei und die Tonhöhe, mit einer Hörprobe
- **Letzter Schliff**: alles andere, was das Spiel anbietet

Das fertige Aussehen wird mit dem neuen Charakter geschickt und von `sb-core` gespeichert. Unter [Aussehen](/core/characters#looks) steht, wie es gespeichert wird und wie man es später ändert.

## Die Einteilung und der Brief

<figure>
  <img src="/img/sorting.jpg" alt="Der Schritt der Einteilung" loading="lazy">
  <figcaption>Die Einteilung.</figcaption>
</figure>

Je nach `sorting` in [`school.json`](/reference/config#school-json) zeigt **Die Einteilung** die Entscheidung des Sprechenden Huts, seine Fragen, vier Häuser zur Auswahl oder einen Hinweis auf die persönliche Einteilung durch einen Professor. Danach kommt der Brief. *Annehmen & beginnen* führt direkt zur Wahl des Aufwachorts, ohne erneuten Klick auf die neue Karte.

Mit `"sorting": "quiz"` stellt der Hut seine Fragen nacheinander. Klick auf eine Antwort oder drück die entsprechende Zifferntaste. Mit *Zurück* kommst du zur vorigen Frage. Nach der letzten Antwort überlegt der Hut kurz und ruft dein Haus aus. Vor dem Brief kannst du mit *Den Hut noch einmal aufsetzen* einen neuen Versuch starten.

<figure>
  <img src="/img/sorting-quiz.jpg" alt="Eine Frage des Sprechenden Huts" loading="lazy">
  <figcaption>Der Hut hat ein paar Fragen.</figcaption>
</figure>

<figure>
  <img src="/img/sorting-verdict.jpg" alt="Der Sprechende Hut ruft ein Haus aus" loading="lazy">
  <figcaption>Dann lieber…</figcaption>
</figure>

In [`sorting.json`](/modules/sb-school#the-sorting-hat-s-questions) legst du die Fragen fest und bestimmst, für welches Haus jede Antwort spricht.

<figure>
  <img src="/img/letter.jpg" alt="Der Hogwarts-Brief" loading="lazy">
  <figcaption>Wir freuen uns, dir mitteilen zu können...</figcaption>
</figure>

## Die Kulisse

Während jemand einen Charakter wählt oder erstellt, wird er an einen schönen Ort gebracht: standardmäßig zum ersten Flohfeuer draußen im Hogwarts-Tal, das das Spiel kennt (Falbarton Castle, dann ein paar andere), zur goldenen Stunde. Sobald er einen Charakter gewählt hat, geht es dorthin, wo er [aufwachen](#waking-up) wollte.

Du willst deinen eigenen Ort? Lauf mit einem beliebigen Charakter dorthin und tipp `/creatorspot` (dafür braucht es die Berechtigung `admin.creator`, die Admins haben). Das speichert die genaue Stelle und deine Blickrichtung in `config/creator.json`.

## Aufwachen

Nach der Wahl eines Charakters entscheiden Spieler, wo sie aufwachen.

<figure>
  <img src="/img/wake-up.jpg" alt="Auswahl, wo man aufwacht" loading="lazy">
  <figcaption>Wo willst du aufwachen?</figcaption>
</figure>

- **Wo du aufgehört hast.** Spell-Box merkt sich, wo jeder Charakter in der offenen Welt war. Es notiert seine Stelle alle paar Sekunden und schreibt sie jede Minute und beim Verlassen fest. Dungeons und andere Karten werden nicht gemerkt, wer sich also in einem ausloggt, wacht dort auf, wo er zuletzt draußen war.
- **Dein Gemeinschaftsraum**, für Schüler, die schon eingeteilt sind.
- **Jeder Ort, den du einrichtest**: ein Flohfeuer über seinen Namen oder eine genaue Stelle. Ab Werk sind das Hogsmeade für alle und die Große Halle für Schüler.

Der letzte Aufwachort ist für jeden Charakter vorausgewählt. Zifferntasten wählen sofort, Rücktaste oder Esc führt zur Charakterauswahl zurück. Bei nur einem Ort entfällt der Bildschirm. Wer über [sb-auror](/modules/sb-auror) in einer Zelle oder in Askaban sitzt, kehrt direkt in die Zelle zurück. Flohflammen erscheinen nur, wenn das Spiel sie auf der Karte findet.

Die Spieler landen auf dem Boden direkt unter ihrem Aufwachort. Das Spiel hält sie dort, bis der Raum geladen ist. So klappt das Aufwachen auch hoch oben im Schloss, etwa in einem Schlafsaal, einem Turm oder einem Gemeinschaftsraum. Wer sich auf einem Besen abgemeldet hat, fällt zu Boden, ohne Schaden zu nehmen.

Im Chat lässt `/play <slot>` ihn dort aufwachen, wo er aufgehört hat, und `/play <slot> <where>` wählt einen anderen Ort über seine ID: `last`, `common_room` oder einen von deinen, der kein Flohfeuer ist.

### Orte einrichten

Lauf zur Stelle und tipp `/spawnspot add <id> <name>`, zum Beispiel `/spawnspot add leaky_cauldron The Leaky Cauldron`. Das speichert die Stelle und deine Blickrichtung in `config/spawns.json`. `/spawnspot list` zeigt sie an, und `/spawnspot remove <id>` entfernt einen. Dafür braucht es die Berechtigung `admin.spawns`, die Admins haben.

Ein Ort kann Schülern oder Absolventen vorbehalten sein, bestimmten Jobs (ein Ort in der Aurorenzentrale für `auror`) oder Konten mit einer Berechtigung. Alles dazu steht in [`spawns.json`](/reference/config#spawns-json).

Die letzten Orte liegen in einer eigenen Tabelle, `sb_character_spawns`, eine Zeile pro Charakter.

## Die Kamera ausrichten

Der Spiegel sitzt in der Mitte des Bildschirms, und die Kamera rahmt den Charakter dort ein. Ist hinter der Kamera eine Wand, rückt sie von selbst näher und macht das Objektiv weiter.

Sieht dein Charakter schief aus, öffne den Editor im Spiel und drück `F7`. Zieh die Regler, bis er schön im Spiegel steht, sowohl für *Ganzkörper* als auch für *Nahaufnahme*, klick dann auf *Für creator.json kopieren* und füg das Ergebnis in `config/creator.json` ein. Die Datei wird beim Start der Ressource gelesen.

| Feld | Bedeutet |
| --- | --- |
| `dist` | Wie weit vor dem Charakter die Kamera steht, in cm. |
| `height` | Wie hoch die Kamera sitzt, in cm über dem Ursprung des Spielers. |
| `pitch` | Neigung, in Grad. Negativ schaut nach unten. |
| `fov` | Horizontales Sichtfeld, in Grad. Weniger heißt stärker herangezoomt. |
| `shift` | Verschiebt den Charakter auf dem Bildschirm nach links (negativ) oder rechts, in cm. |

Die ganze Datei steht in der [Config-Referenz](/reference/config#creator-json).

## Befehle

Alle außer `/logout` und `/spawnspot` funktionieren, bevor du einen Charakter gewählt hast.

| Befehl | Macht |
| --- | --- |
| `/characters` | Listet deine Charaktere (und öffnet den Bildschirm). |
| `/newchar <first> <last> [male\|female] [mature] [house]` | Erstellt einen Charakter aus dem Chat. |
| `/play <slot> [where]` | Spielt einen Charakter, auf Wunsch mit Aufwachen an einem anderen Ort (`last`, `common_room` oder die ID eines Ortes). |
| `/deletechar <slot> confirm` | Löscht einen, endgültig. |
| `/logout` | Zurück zur Charakterauswahl. |
| `/creatorspot` | Team: macht die Stelle, an der du stehst, zur Kulisse des Charakterbildschirms. |
| `/spawnspot add <id> <name>`, `remove <id>`, `list` | Team: richtet die Orte ein, an denen Spieler aufwachen können. |
| `/sbcheck` | Sagt im Chat, welcher Bildschirm (falls einer) deine Maus und Tastatur hat. |

## Austauschen

Plätze, Namensprüfung, Haus und Speichern regeln `sb-core` und `sb-school`. Diese Ressource zeigt nur die Seiten und reicht die Auswahl weiter. Du kannst sie also leicht für ein anderes Erscheinungsbild umschreiben.

Behältst du das Clientskript und ersetzt nur die Seite, gibt es drei weitere Nachrichten für den Spiegel. Die Seite sendet `creatorUndo` und `creatorReset`. Der Client antwortet mit `creatorHistory` (`{ undo, changed }` gibt an, wie viele Schritte rückgängig gemacht werden können und ob sich das Aussehen geändert hat). So kannst du deine Schaltflächen aktivieren.

Die Charakterliste bleibt auf diesem Bildschirm 30 Sekunden im Cache und verfällt bei jeder Änderung sofort. Aufwachorte werden einmal abgefragt, sodass die Auswahl dieselben Zeilen nicht mehr dreimal liest. Siehe [Ein eingebautes Modul ersetzen](/build/replacing-a-module).

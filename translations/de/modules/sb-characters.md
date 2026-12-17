---
source: 6717b21bf6
---

# sb-characters

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Charakterauswahl und -erstellung. Wenn jemand beitritt (oder `/logout` tippt), bekommt er eine Vollbildseite mit seinen Charakteren als Karten. Er kann einen wählen, einen löschen (es wird zweimal nachgefragt) oder in vier Schritten einen neuen erstellen: wer er ist, sein Aussehen, die Einteilung und sein Hogwarts-Brief. Oder ein Brief vom Ministerium, wenn dein Server erwachsene Schüler die Schule überspringen lässt.

<figure>
  <img src="/img/character-select.jpg" alt="Charakterauswahl" loading="lazy">
  <figcaption>Charakterauswahl.</figcaption>
</figure>

## Der Spiegel

Beim Aussehen wird die Mitte des Bildschirms zu einem Standspiegel, und die Spielkamera zeigt auf den eigenen Charakter des Spielers, damit jede Auswahl live an ihm zu sehen ist. Zieh (oder halte `Q` / `E`), um ihn zu drehen, scroll, um von Ganzkörper bis zur Nahaufnahme des Gesichts zu wechseln, oder klick auf *Überrasch mich*.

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

Was der Schritt der Einteilung zeigt, hängt von `sorting` in der [`school.json`](/reference/config#school-json) ab: die Entscheidung des Sprechenden Huts, eine Auswahl aus vier Häusern oder einen Hinweis, dass ein Professor persönlich einteilen wird. Dann kommt der Brief, und man ist drin.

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

Gibt es nur eine Wahl, wird der Bildschirm übersprungen. Wer von [sb-auror](/modules/sb-auror) in einer Zelle oder in Askaban festgehalten wird, überspringt ihn auch, denn er geht zurück in seine Zelle. Ein Flohfeuer-Ort erscheint nur, wenn das Spiel des Spielers dieses Flohfeuer auf seiner Karte finden kann.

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

Die Regeln (Plätze, Namensprüfungen, das Haus, das Speichern) liegen alle in `sb-core` und `sb-school`. Diese Ressource zeigt nur die Bildschirme und reicht die Auswahl weiter, sie ist also ein guter Kandidat zum Neuschreiben, wenn du einen anderen Look willst. Eine Anleitung gibt es unter [Ein eingebautes Modul ersetzen](/build/replacing-a-module).

---
source: 602e1ce5ce
---

# sb-billboards

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Stell deine eigenen Schilder, Poster, Aushänge und Live-Tafeln überall in der Welt auf. Nur fürs Team.

Eine Tafel aufzustellen fühlt sich an wie Bauen in einem Survival-Spiel: Panel öffnen, aussuchen, was auf die Tafel kommt, auf **In der Welt platzieren** klicken, und ein leuchtender goldener Umriss folgt deinem Fadenkreuz. Er liegt flach an Wänden, steht aufrecht auf Böden und hängt von Decken. Dreh ihn mit dem Mausrad, ändere die Größe, schieb ihn ein Stück hoch oder runter, klick, und er hängt für alle. Beim Zielen siehst du außerdem das echte Mesh mit dem Bild schon darauf (das siehst nur du).

Unter der Haube ist jede Tafel ein Mesh, das der Server für alle spawnt, und das Spiel jedes Spielers malt das Bild mit der `Billboards`-API von ArcaneMP (1.18.2+) darauf. Das Material behält die Beleuchtung des Spiels, also sieht es aus, als gehöre es dorthin.

<figure>
  <img src="/img/billboard-placing.jpg" alt="Eine Tafel platzieren: die Steuerleiste" loading="lazy">
  <figcaption>Eine Tafel platzieren. Die Leiste zeigt, woran sie haftet und wie groß sie ist.</figcaption>
</figure>

## Was eine Tafel zeigen kann

| Art | Was es ist | Formate |
| --- | --- | --- |
| **Design** | Eine der eingebauten Tafeln, im Panel ausgefüllt: Aushang, Steckbrief, Ladenschild, Titelseite des Tagespropheten, Hauspokal-Stand (live). Sie sind animiert (Kerzenlicht auf Pergament, Blattgold, das das Licht einfängt, bewegte Fotos, Sand, der in die Stundengläser der Häuser rieselt). Nimm den Haken bei *Animiert* raus für eine stillstehende Version. | - |
| **Bild-Link** | Dein eigenes Bild aus dem Netz, per Link. Imgur-Seitenlinks funktionieren auch (bei einem Album öffne das Bild und kopiere seinen eigenen Link). | PNG, JPEG, **GIF (animiert)**, WebP, SVG, AVIF, BMP. Imgur-`.gifv` und kurze `mp4`/`webm`-Clips laufen stumm in Schleife. |
| **Serverbild** | Eine Datei in `sb-billboards/images/` auf deinem Server. Starte die Ressource neu, nachdem du eine hinzugefügt hast. | PNG, JPEG, BMP (das lädt das Spiel als einfache Textur, also keine animierten GIFs hier: nimm dafür einen Bild-Link) |
| **Webseite** | Jede `https://`-Seite, live gezeichnet. Niemand kann darauf klicken. | Was auch immer die Seite macht |

<figure>
  <img src="/img/billboard-designs.jpg" alt="Die fünf eingebauten Tafel-Designs" loading="lazy">
  <figcaption>Die eingebauten Designs: Aushang, Steckbrief, Tagesprophet, Ladenschild und der Live-Hauspokal.</figcaption>
</figure>

Das Seitenverhältnis zählt: Ein 2:1-Bild auf einem 2:1-Schild sieht richtig aus, ein quadratisches wird beschnitten (oder bekommt Balken, wenn du *Ganzes Bild* wählst).

## Tafelmodelle (lies das zuerst)

Eine Tafel braucht ein Mesh aus dem Spiel, das ein Bild tragen kann: ein Schild, ein Gemälde, ein Poster. Spell-Box liefert keine Mesh-Pfade mit, weil du lieber welche aussuchen sollst, die es in deinem Build wirklich gibt, als einer Vermutung zu trauen. Das dauert zehn Sekunden:

1. `/billboard` → **Modelle** → **Aus der Welt wählen**.
2. Ziel auf ein Schild oder Gemälde, das zur Welt gehört (eine blaue Box zeigt, was du erwischt hast), und klick.
3. Gib ihm einen Namen und klick auf **Modell speichern**.

Spell-Box liest das Mesh und seine Größe aus dem Spiel und schätzt, in welche Richtung es zeigt. Kommt eine platzierte Tafel verkehrt herum heraus, klick beim Modell auf **Umdrehen**; zeigt sich das Bild nicht, probier die anderen Texturnamen (`Diffuse Map` bei Schildern, `Diffuse` bei Gemälden) oder Slot 1. Korrigierst du ein Modell, bewegen sich alle Tafeln mit, die es nutzen, du musst sie also nie neu machen.

<figure>
  <img src="/img/billboard-model.jpg" alt="Ein Tafelmodell bearbeiten" loading="lazy">
  <figcaption>Ein aus der Welt gewähltes Modell. Umdrehen korrigiert eins, das verkehrt herum herauskommt.</figcaption>
</figure>

Du kannst Modelle auch in `config/billboards.json` eintragen, wenn du sie in der Versionskontrolle haben willst.

## Steuerung beim Platzieren

| Taste | Macht |
| --- | --- |
| Linke Maustaste / Enter | Aufstellen |
| Shift + linke Maustaste | Aufstellen und gleich noch eine gleiche platzieren |
| Mausrad, Q / E | Drehen (Shift halten für 1°) |
| Z / X | Kleiner / größer |
| R / F | Anheben / absenken (Shift für 1 cm) |
| G | An Oberflächen einrasten an/aus (aus hält sie vor dir in der Luft) |
| T | Drehung und Höhe zurücksetzen |
| Alt halten | Herumlaufen, ohne das Werkzeug zu verlassen |
| Rechte Maustaste / Rücktaste | Abbrechen |

Dein Charakter bewegt sich nicht und zaubert nicht, während du platzierst (die Kamera schon), damit Klicks keine Zauber auf die Wand feuern.

Die Umrandung ist an geeigneten Stellen golden, ohne Halt rot und bei bewusst ausgeschaltetem Einrasten violett. Beim Verschieben zeigt eine feine Linie zur bisherigen Position.

## Das Panel

`/billboard` öffnet das Panel. **Boards** listet alle Tafeln nach Nähe mit Edit, Move, Copy und Take down. Die Suche (`/`) erfasst Namen, Inhalt, Modell, ID und Karte. Unter **New board** füllst du die Angaben aus und siehst vor dem Aufhängen eine Live-Vorschau. **Models** listet die verfügbaren Meshes.

<figure>
  <img src="/img/billboard-panel.jpg" alt="Das Tafel-Panel" loading="lazy">
  <figcaption>/billboard: alle Tafeln, die nächsten zuerst.</figcaption>
</figure>

<figure>
  <img src="/img/billboard-edit.jpg" alt="Eine Tafel mit Live-Vorschau bearbeiten" loading="lazy">
  <figcaption>Eine Tafel bearbeiten, mit Live-Vorschau rechts.</figcaption>
</figure>

### Aufgehängte Tafeln ändern

- **Edit** (oder die Tafel ansehen und `/billboard` eingeben) ändert Inhalt, Namen und Größe. Mit **Adjust where it hangs** drehst du die Tafel vor Ort um 15° nach links oder rechts, wendest sie oder verschiebst sie um 10 cm nach oben oder unten, ohne sie abzunehmen.
- **Move** nimmt die Tafel mit dem Platzierungswerkzeug auf. **Copy** platziert ein Duplikat.
- **Undo** (oben oder Strg+Z im Panel) macht deine letzten Änderungen schrittweise rückgängig, vom Aufhängen über Bearbeiten und Verschieben bis zum Abnehmen. Zurückgeholte Tafeln behalten ihre ID. Jeder im Team hat einen eigenen Verlauf mit `undoSteps` Einträgen, der beim Verlassen oder Serverneustart gelöscht wird.
- Das Formular prüft Eingaben sofort. Auch beim Neuzeichnen oder Tabwechsel bleibt ein Entwurf erhalten.
- Beim Einfügen eines Bildlinks lädt das Panel das Bild, meldet Erfolg und Größe und wählt das passende Format. Es warnt bei kurzlebigen Links (Discord) und indirekten Verweisen (Google-Suche, Pinterest, Drive).

## Befehle

| Befehl | Wer | Was |
| --- | --- | --- |
| `/billboard` (auch `/billboards`, `/bb`) | `admin.billboards` | Öffnet das Panel. Schau vorher auf eine Tafel, und es öffnet sich direkt bei dieser Tafel. |
| `sbbillboards list` | Serverkonsole | Alle Tafeln mit ihrer ID |
| `sbbillboards remove <id>` | Serverkonsole | Nimmt eine ab |

Die Rolle `admin` hat schon `admin.*`, Admins haben es also.

## Wie Tafeln zu den Spielern kommen

Beim Beitritt erhält das Spiel einmal alle Tafeln, danach nur Änderungen. Es zeichnet die nächsten zuerst, in kleinen Gruppen, damit belebte Straßen nicht ruckeln. Serverbilder reichen bis `drawDistance`, Live-Tafeln bis `webRange`. Gleichzeitig gibt es höchstens `clientBudget` Tafeln und `maxLivePages` aktive Live-Seiten. Bereits sichtbare Tafeln bleiben etwas länger eingeblendet, damit am Rand nichts flackert.

Beim Verschieben oder Skalieren bewegt sich das vorhandene Mesh mit und behält das Bild. Nur eine Drehung oder ein Kartenwechsel erzeugt es neu.

## Config

`config/billboards.json` (wird beim ersten Start mit den Standardwerten geschrieben):

| Einstellung | Standard | Was sie macht |
| --- | --- | --- |
| `maxBoards` | `200` | Höchstzahl an Tafeln auf dem Server. Das Spiel jedes Spielers zeichnet höchstens 256 eigene Texturen, über alle Ressourcen hinweg. |
| `allowImageLinks` | `true` | Das Team darf Bilder per Link nutzen. |
| `allowUrls` | `true` | Das Team darf externe Webseiten auf Tafeln setzen. |
| `streamRange` | `30000` | Spieler, die so nah sind (cm), bekommen das Mesh einer Tafel. |
| `drawDistance` | `20000` | Ab dieser Entfernung (cm) hören Spieler auf, eine Tafel zu zeichnen. `0` hört nie auf. |
| `webRange` | `3000` | Live-Tafeln (Designs, Bild-Links, Webseiten) laufen nur für Spieler, die so nah sind (cm). Jede Live-Tafel ist ein kleiner Browser im Hintergrund, also halt das in Grenzen. Serverbilder ignorieren das. |
| `collision` | `true` | Spieler stoßen gegen Tafeln. |
| `ghostMesh` | `true` | Zeigt dem Platzierenden beim Zielen das echte Mesh, nicht nur den Umriss. |
| `houseCupSeconds` | `60` | Wie oft Hauspokal-Tafeln den Stand abfragen. `0` schaltet es ab. |
| `clientBudget` | `200` | Höchstzahl gleichzeitig gezeichneter Tafeln pro Spieler, die nächsten zuerst. Lass Spielraum für andere Ressourcen, denn zusammen dürfen sie pro Spieler 256 eigene Texturen nutzen. |
| `maxLivePages` | `24` | Höchstzahl gleichzeitiger Live-Tafeln (Designs, Bildlinks, Webseiten) pro Spieler, die nächsten zuerst. |
| `undoSteps` | `20` | Anzahl eigener Änderungen, die jedes Teammitglied rückgängig machen kann. `0` schaltet die Funktion ab. |
| `models` | `{}` | Tafelmodelle nach Namen: `{ "mesh", "slot", "parameter", "size": { "width", "height", "depth" }, "pivotUp", "faceYaw", "material"? }` |

Im Spiel gewählte Tafeln und Modelle liegen in der Datenbank (`sb_billboards`, `sb_billboard_models`). Die vollständige Config-Referenz steht auf [der Config-Seite](/reference/config#billboards-json).

## Für Entwickler

Auch andere Ressourcen können Tafeln aufhängen, ändern und abnehmen. Siehe [die Billboards-API](/api/billboards).

---
source: 8c5af1fc6c
---

# sb-3rdeye

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Halte die **linke Alt-Taste**, und in der Mitte deines Bildschirms öffnet sich ein kleines Auge. Schau etwas an, und wenn du damit etwas tun kannst, erwacht das Auge (goldene Iris, ein langsamer Runenring) und die Optionen gleiten daneben heraus. **Klick**, um das Menü zu öffnen, dann klick eine Option an oder drück ihre Nummer.

Es funktioniert bei anderen Spielern, NPCs, Tierwesen, Requisiten, den fest platzierten Objekten der Karte (Bänke, Truhen, Türen) und einfachen Stellen in der Welt. Andere Ressourcen fügen die Optionen hinzu. sb-3rdeye kümmert sich um das Auge, den Strahl, das Menü, die Entfernungsprüfungen und die Sicherheit.

<figure>
  <img src="/img/eye-on-player.jpg" alt="Das dritte Auge auf einem anderen Spieler, mit seinen Optionen daneben" loading="lazy">
  <figcaption>Alt gedrückt bei einem anderen Schüler. Das Auge wird golden, wenn es etwas zu tun gibt.</figcaption>
</figure>

## Was du mit anderen Spielern machen kannst

Ab Werk kann es schon einiges, damit ein Server vom ersten Tag an etwas hat. Schau jemanden an, der höchstens ein paar Meter entfernt ist:

| Option | Wer sie sieht | Was passiert |
| --- | --- | --- |
| **Stell dich vor** | Jeder | Er erfährt deinen Namen. Gute Manieren, und so sprechen sich Namen im RP herum. |
| **Zeig deine Papiere** | Jeder | Auf seinem Bildschirm erscheint eine Karte: dein Name, woher du kommst, dein Haus und Jahrgang (Schüler) oder dein Job (Absolventen), und dein Level, wenn sb-leveling läuft. |
| **Münzen geben** | Jeder mit Münzen im Geldbeutel | Gib einen Betrag ein (`2g 5s`), und er geht von Geldbeutel zu Geldbeutel. Standardmäßig höchstens 100 Galleonen auf einmal, und geht er weg, während du abzählst, bleibt das Geld bei dir. |
| **Etwas übergeben** | Jeder mit etwas im Ranzen | Wähl einen Gegenstand und wie viele. Das läuft über das Geben des Ranzens selbst, Tragegewicht zählt also, und nichts kann dupliziert werden. Braucht sb-inventory. |
| **Einen Job anbieten** | Chefs | Er bekommt das Jobangebot und kann ja oder nein sagen. Braucht sb-jobs. |
| **Mitarbeiter verwalten** | Chefs, beim Anschauen ihrer eigenen Leute | Befördern, zurückstufen oder entlassen. Braucht sb-jobs. |
| **Hauspunkte vergeben / abziehen** | Vertrauensschüler (bis zu 5) und Team mit `school.points` (bis zu 50) | Anzahl wählen, Grund nennen, fertig. Kommt in die Wertung des Hauspokals. Braucht sb-school. |
| **Wer ist das? (Team)** | Team mit `admin.lookup` | Sitzungsnummer, Spell-Box-ID, Citizen-ID, Jahrgang oder Job, Geldbeutel. Funktioniert auch aus größerer Entfernung. |

Für Vorstellungen und Papiere gilt pro Paar eine kurze Wartezeit, damit niemand den Bildschirm des anderen überflutet. Die Option bleibt ausgegraut mit dem Hinweis „Warte kurz“. Du kannst jede Option einzeln oder alle zusammen in der Konfiguration abschalten und eigene verwenden.

<figure>
  <img src="/img/eye-menu.jpg" alt="Das Menü des dritten Auges, offen mit nummerierten Optionen" loading="lazy">
  <figcaption>Klick, und das Menü öffnet sich. Wähl mit der Maus oder mit 1 bis 9.</figcaption>
</figure>

## Steuerung

| Aktion | Standard |
| --- | --- |
| Auge öffnen | **Linke Alt-Taste** halten. Spieler können sie in der Steuerung des Spiels umlegen, unter dem Namen deines Servers. |
| Menü öffnen | **Linksklick** |
| Auswählen | Klicke, drücke **1 bis 9** oder navigiere mit **↑/↓** (auch W/S, Tab und Umschalt+Tab) und bestätige mit **Enter**. **Pos1** und **Ende** springen zum ersten oder letzten Eintrag. Die Pfeile springen am Ende zurück und überspringen ausgegraute Einträge. |
| Schließen | Alt loslassen, **Esc**, **Rechtsklick** oder irgendwo anders hinklicken |

Hat ein entferntes Ziel Optionen, öffnet sich das Auge halb und zeigt **Komm näher** mit einer ungefähren Meterangabe. Darunter steht, was du ansiehst. Entfernst du dich bei offenem Menü von jemandem, werden unerreichbare Optionen grau, bis du zurückkommst.

Einige Optionen bleiben ausgegraut mit einer Begründung darunter („Warte kurz“, „Nicht genug Geld“). Erst wenn der Grund entfällt, kannst du sie auswählen.

Solange das Auge offen ist, wird nur das Zaubern blockiert, damit der Klick nicht nebenbei einen Zauber wirkt. Laufen und dich umsehen kannst du weiterhin. Das Auge bleibt zu, solange der Ranzen, ein Menü oder der Chat die Tastatur hat, und bevor ein Charakter im Spiel ist.

## Config

`config/3rdeye.json`. Jedes Feld steht in der [Config-Referenz](/reference/config#_3rdeye-json).

| Einstellung | Standard | Was sie macht |
| --- | --- | --- |
| `key` | `"lalt"` | Die Standardtaste fürs Auge. |
| `mode` | `"hold"` | `"hold"` oder `"toggle"`. |
| `selectKey` | `"mouse1"` | Öffnet das Menü. |
| `rayLength` | `1500` | Wie weit das Auge sieht, in cm. |
| `defaultDistance` | `300` | Wie nah du für eine Option sein musst, die selbst nichts angibt, in cm. |
| `traceIntervalMs` | `50` | Prüfintervall des Auges bei bewegter Kamera in ms. |
| `idleTraceMs` | `250` | Prüfintervall bei stillstehender Kamera in ms. |
| `freezeMovement` | `false` | Den Spieler am Laufen hindern, solange das Auge offen ist. |
| `interactions` | | Die eingebauten Spieleroptionen: jede an oder aus, Reichweite, Münzlimit, Punktelimits, Abklingzeit. |

## Befehle

| Befehl | Wer | Macht |
| --- | --- | --- |
| `/3rdeye list` | `admin.3rdeye` | Alles Registrierte: ID, Art, Ressource, Optionen. |
| `/3rdeye debug` | `admin.3rdeye` | Loggt in die Serverkonsole, was Leute anschauen und auswählen. Zeigt auch die Schlüssel der Kartenobjekte. |

Dieselben zwei funktionieren in der Serverkonsole als `3rdeye list` und `3rdeye debug`.

## Wenn das Auge nicht erscheint

- Die Serverkonsole sollte `[sb-3rdeye] ready` sagen.
- Prüf, ob nichts anderes auf dem PC des Spielers die linke Alt-Taste nutzt. Oder setz `key` auf etwas anderes (`"g"`, `"mouse4"`), oder `mode` auf `"toggle"`.
- Das Auge bleibt zu, solange der Chat, der Ranzen oder irgendein Spell-Box-Menü die Tastatur hat.
- Das Auge fragt den Server nur nach Arten von Zielen mit registrierten Optionen (Spieler, NPCs, Levelobjekte, Zonen usw.). Auf leerem Boden ohne Optionen sendet es erwartungsgemäß nichts.
- Nichts bei jemandem? Schalt `/3rdeye debug` ein, schau ihn an und beobachte die Konsole. `0 option(s)` heißt, nichts hat gepasst: zu weit weg, oder jedes `canInteract` hat nein gesagt.

## Für Entwickler

Mit der [API des dritten Auges](/api/thirdeye) gibst du Spielern, NPCs, Tierwesen, Requisiten, Kartenobjekten und Zonen eigene Optionen. Jede kann auf dem Server laufen, ein Ereignis auslösen oder deinen Bildschirm beim Spieler öffnen. Mit `{ resource: 'your-resource' }` verschwinden die Optionen beim Stoppen deiner Ressource automatisch. Du kannst eine Option auch [ausgegraut mit Begründung](/api/thirdeye#greyed-out-options) anzeigen, statt sie zu verstecken.

Event: `3rdeye:selected`.

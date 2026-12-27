---
source: b01ca2cf27
---

# sb-leveling

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Jeder Charakter hat eine Stufe von 1 bis 100, und der einzige Weg nach oben ist, wirklich zu spielen. Nicht herumstehen. Spielen.

Einmal pro Minute prüft Spell-Box, ob du in dieser Minute wirklich da warst, und wenn ja, bringt sie dir EP (Erfahrungspunkte). Mit der Standard-Config sind das etwa 4 Stunden Spielzeit bis Stufe 10, gut ein Tag bis 25, rund 120 Stunden bis 50 und 500 Stunden bis ganz oben. Die ersten Stufen kommen schnell, damit neue Spieler es sofort merken. Die letzten sind für die Leute, die praktisch auf deinem Server wohnen.

## Der Stufenaufstieg

Ein Stufenaufstieg bekommt einen richtigen Moment. Ein goldenes Siegel zeichnet sich über den Bildschirm, die Zahl landet mit einem Funkenregen und einem kleinen Glasglockenklang, die Kamera leuchtet eine Sekunde golden, und alle in deiner Nähe sehen, wie um dich herum Magie aufblitzt. Ein neuer Titel bekommt seinen eigenen Stempel, und Belohnungen werden darunter aufgelistet.

<figure>
  <img src="/img/level-up.jpg" alt="Der Bildschirm beim Stufenaufstieg" loading="lazy">
  <figcaption>Stufe 24. Die Funken nehmen deine Hausfarben an.</figcaption>
</figure>

Jede zehnte Stufe ist ein Meilenstein und fällt größer aus: ein zusätzlicher Ring, mehr Licht, Hausfarben im Leuchten und ein tieferer, vollerer Klang. Stufenaufstiege passieren, wo immer du gerade bist, und nehmen nie Maus oder Tastatur weg, damit niemand mitten im Duell in einem Menü festhängt.

<figure>
  <img src="/img/level-up-milestone.jpg" alt="Ein Meilenstein-Stufenaufstieg mit neuem Titel" loading="lazy">
  <figcaption>Stufe 30, ein Meilenstein und ein neuer Titel.</figcaption>
</figure>

Am unteren Bildschirmrand läuft ein dünner goldener EP-Balken mit deiner Stufe links. Er macht Platz, wenn der Ranzen oder ein anderer Spell-Box-Bildschirm offen ist, und wird grau mit dem Hinweis **Abwesend**, wenn deine Zeit nicht zählt.

## /level

`/level` öffnet deine Seite: deine Stufe und dein Titel, der nächste Titel und wann er kommt, wie lange es bis zur nächsten Stufe dauert, EP gesamt, Spielzeit, was du bei diesem Besuch verdient hast, die Titelleiter und eine Ruhmeshalle mit den zehn Besten auf dem Server.

Die offene Seite aktualisiert sich selbst. Mit `1` `2` `3` oder den Pfeiltasten wechselst du den Reiter, mit `Esc` schließt du sie. Die Ruhmeshalle zeigt alle Titel, krönt die ersten drei und nennt unter den ersten zehn deinen Platz, falls du dahinter liegst. Die neuesten EP tragen Zeitangaben („vor 2 Min.“). Nach einer Pause erscheint „Willkommen zurück“. Mehrere schnelle EP-Meldungen verschmelzen zu einer.

<figure>
  <img src="/img/level-page.jpg" alt="Die /level-Seite" loading="lazy">
  <figcaption>Die /level-Seite.</figcaption>
</figure>

<figure>
  <img src="/img/level-titles.jpg" alt="Die Titelleiter" loading="lazy">
  <figcaption>Die Titel, von Grünschnabel bis Legendär.</figcaption>
</figure>

## Warum AFK-Farmen nicht funktioniert

Jede Minute wird nach zwei Arten von Signalen beurteilt:

- **Echte Aktionen.** Sprechen im Sprachchat, Chatnachrichten, Befehle, Zaubern, Gegenstände benutzen, Türen oder Truhen öffnen, Beute sammeln, Emotes, Brauen, Kräuterpflege, Briefe lesen, Unterricht, Kämpfe und Tippen oder Klicken in jeder Spell-Box-Oberfläche (Ranzen, Laden, Menü). Eine automatische Mausbewegung täuscht das nicht vor.
- **Leichte.** Herumlaufen (der Server prüft deine Position selbst) und sich umschauen (die Kamera dreht sich).

Eine Minute mit einem echten Signal zählt immer. Eine Minute mit nur leichten Signalen zählt, solange du in den letzten 15 Minuten etwas Echtes getan hast (`afk.proofMinutes`). Wer herumfliegt und erkundet, verdient weiter. Automatisch gegen eine Wand laufen, im Kreis rennen, eine beschwerte Taste oder ein Jiggler bringen nach ein paar Minuten nichts mehr.

Drei stille Minuten (`afk.awayAfterMinutes`), und du giltst als **abwesend**. Tu irgendetwas Echtes, und du bist sofort wieder da.

Für Sprache gibt es eine Ausnahme. Ein offenes Mikrofon neben Fernseher oder Musik sendet jede Minute durchgehend. Passiert sonst nichts, zählt Sprache nach `afk.proofMinutes` Minuten am Stück erst wieder, sobald die Person etwas anderes tut. Normale Gespräche mit Pausen bleiben davon unberührt.

::: details Was hält jemanden davon ab, es von seinem Client aus vorzutäuschen?
Der Client schickt pro Minute einen kleinen Bericht (wie lange sich die Kamera gedreht hat, wie lange du dich bewegt hast, Voice, Aktionen). Bewegung zählt nur, wenn der Server dich auch hat laufen sehen, jede Zahl wird begrenzt, Berichte sind rate-limitiert und nur der neueste wird genommen. Befehle, Gegenstandsnutzung, Unterricht und die spieleigenen Events (Türen, Beute, Zauber, Kämpfe) sieht der Server direkt, die lassen sich also nicht erfinden.
:::

## Die Stufe des Spiels selbst

Das Spiel hat seine eigene Stufe und seinen eigenen EP-Balken, der im Pausenmenü auftaucht und bestimmt, wie viel Gesundheit du hast. Mit `native.mirror` an (Standard) überträgt Spell-Box deine Stufe auch darauf, verteilt über die kürzere Leiter des Spiels. Ein Charakter auf Stufe 100 steht auf der höchsten Stufe des Spiels, und die Gesundheit wächst mit dem Aufstieg. Das spieleigene Stufenaufstiegsbanner bleibt stumm, damit du unseres siehst.

## Belohnungen

Vergib per Config etwas bei bestimmten Stufen:

```json
"rewards": {
  "10": { "purse": "5g", "message": "The Ministry has heard of you." },
  "25": { "items": { "chocolate_frog": 3 } },
  "50": { "gringotts": "100g" }
}
```

Jede Belohnung wird einmal vergeben, wenn die Stufe erreicht ist, und auf dem Aufstiegsbildschirm aufgelistet. Schüler bekommen `gringotts`-Belohnungen in ihren Geldbeutel, weil sie noch kein Verlies haben. Andere Ressourcen können mit [`onLevelUp`](/api/leveling#onlevelup) eigene hinzufügen.

## Jobs, die eine Stufe verlangen

Jeder Job und jede Gang kann mit `requires.level` eine Stufe verlangen. Siehe [Jobs und Gangs](/core/jobs-and-gangs#requirements).

```json
"curse_breaker": {
  "label": "Curse-Breaker",
  "open": true,
  "requires": { "stage": "graduate", "level": 20 },
  "grades": { "0": { "label": "Trainee", "pay": "30g" } }
}
```

## Config

`config/leveling.json`. Jedes Feld steht in der [Config-Referenz](/reference/config#leveling-json).

| Einstellung | Standard | Was sie macht |
| --- | --- | --- |
| `maxLevel` | `100` | Die höchste Stufe. |
| `hoursToMax` | `500` | Stunden aktiver Spielzeit von Stufe 1 bis ganz oben. |
| `curve` | `2` | Wie steil der Aufstieg ist. `1` lässt jede Stufe gleich lang dauern. Höher macht frühe Stufen schneller und späte länger. |
| `xpPerMinute` | `10` | EP für jede aktive Minute. |
| `titles` | Grünschnabel ... Legendär | Titel nach der Stufe, ab der sie gelten. |
| `afk` | | Was als "an der Tastatur" zählt. |
| `native.mirror` | `true` | Die Stufe auf dem spieleigenen Stufenbalken zeigen. |
| `celebration` | | Der Effekt, Sound, Klang, das Leuchten und die serverweiten Ankündigungen. |
| `bar` | `true` | Der dünne EP-Balken unten am Rand. |
| `rewards` | `{}` | Belohnungen nach Stufe. |

## Befehle

| Befehl | Wer | Macht |
| --- | --- | --- |
| `/level` | Alle | Deine Stufenseite. |
| `/leveltop` | Alle | Die zehn Besten im Chat. |
| `/givexp <id> <amount> [reason]` | `admin.leveling` | EP geben. Ein negativer Betrag zieht sie ab. |
| `/setlevel <id> <level>` | `admin.leveling` | Setzt jemanden an den Anfang einer Stufe. |
| `/levelfx [list \| <number> \| <path>]` | `admin.leveling` | Spielt den Stufenaufstieg bei dir selbst ab, mit einem beliebigen Effekt aus dem Katalog des Spiels. |

::: tip Den Effekt aussuchen
`celebration.effect` steht ab Werk auf `"auto"` und nimmt damit einen Magieeffekt aus dem spieleigenen Katalog. Tipp `/levelfx list`, um die anderen zu sehen, `/levelfx 4`, um einen an dir auszuprobieren, und trag den Pfad, der dir gefällt, in die Config ein.
:::

## Für Entwickler

Mit der [Leveling-API](/api/leveling) vergibst du EP, änderst EP auf dem Weg hinein, hängst dich in Stufenaufstiege ein und liest die Stufe von jedem, online oder nicht. Events: `player:xpGained`, `player:levelChanged` und `player:awayChanged`.

Die Stufe wird am Charakter in den Metadaten gespeichert (`leveling`: `{ level, xp, minutes }`), und die Tabelle `sb_leveling` hält eine Kopie für Abfragen und die Ruhmeshalle.

Damit die minütliche Prüfung wenig kostet, werden Zeit-EP alle fünf Minuten beim Charakter verbucht. Stufenwechsel, EP aus `addXp` und Änderungen durch das Team gelten sofort. So bleibt `level` in den Metadaten für Jobanforderungen aktuell. Beim Verlassen wird der Ranglisteneintrag gespeichert. Beim Laden gilt der höhere Stand, sodass beim Ausloggen zwischen zwei Buchungen nichts verloren geht. Die Ruhmeshalle wird 30 Sekunden zwischengespeichert. Lies EP immer über `getLeveling().get(player)` aus, nie direkt aus den Metadaten.

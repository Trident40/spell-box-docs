---
source: 6314a3453a
---

# sb-creatures

<div class="api-meta"><span class="tag server">Server</span></div>

Kümmere dich direkt am Gehege um ein magisches Geschöpf. Geh bis auf drei Meter heran und prüfe mit `/creature`, wie viel Futter noch da ist und wie gut das Fell gepflegt ist. Beide Anzeigen starten bei 100 %. Nach vier Stunden ist das Futter aufgebraucht, nach acht Stunden sinkt die Fellpflege auf null. Das gilt auch bei leerem Gehege.

## Pflege

Mit `sb-3rdeye` kannst du das Gehege ansehen und eine Aktion auswählen. Die Befehle funktionieren auch ohne dieses Modul.

| Command | What happens |
| Befehl | Wirkung |
| `/creature feed` | Verbraucht einen Sack `creature_feed` und füllt die Futteranzeige. |
| `/creature groom` | Füllt die Anzeige für die Fellpflege. |
| `/creature muck` | Mistet das Gehege aus. |

Bleib die vier Sekunden, die die Aufgabe dauert, am Gehege. An jedem Gehege kann immer nur eine Person arbeiten. Warte eine Minute, bevor du dort dieselbe Aufgabe wiederholst. Mit `sb-leveling` bekommst du pro Aufgabe 2 EP, höchstens 20 EP pro Charakter und Stunde, bevor Modifikatoren angewendet werden.

## Ein Gehege einrichten

Starte `sb-creatures` nach `sb-core` und `sb-ui`. Gib deinem Team die Berechtigung `admin.creatures`.

1. Stell dich dorthin, wo das Tier erscheinen soll. Probier `/creatureplace pen Puffskein` aus. Gibst du eine unbekannte Art an, zeigt dir das Spiel seine Artenliste.
2. Mit `/creatureplace list` siehst du die IDs und Standorte der Gehege.
3. Mit `/creatureplace remove <id>` entfernst du ein Gehege.

Biete das Futter in einem Laden an oder lass einen Administrator mit der Berechtigung `admin.items` über `/giveitem 7 creature_feed 3` drei Säcke an Spieler 7 vergeben. Ein Sack wiegt standardmäßig 250 g.

Sobald sich ein Spieler im selben Gebiet und in derselben virtuellen Welt auf 50 Meter nähert, erscheint ein Tier. Es verschwindet, wenn der letzte Besucher geht. Spieler können es nicht einfangen. Das Gehege und die Zeitpunkte der Pflege bleiben in `sb_creatures_pens` auch nach einem Neustart gespeichert.

## Servereinstellungen

Beim ersten Start wird `config/creatures.json` angelegt. Für fehlende Einstellungen gelten die folgenden Standardwerte. Deine Datei bleibt unverändert.

```json
{
  "spawnRadius": 5000,
  "reach": 300,
  "hungerHours": 4,
  "groomingHours": 8,
  "careSeconds": 4,
  "cooldownSeconds": 60,
  "xp": { "amount": 2, "hourlyCap": 20 },
  "feedItem": "creature_feed"
}
```

Entfernungen werden in Zentimetern angegeben. Wähle für `reach` höchstens den Wert von `spawnRadius`. Setze `xp.amount` auf `0`, um die EP für die Pflege zu deaktivieren. Wenn du `feedItem` änderst, verwende die ID eines vorhandenen Gegenstands.

Um Futter für einen Sickel zu verkaufen, füge `"creature_feed": "1s"` unter `catalogues.hogwarts_kitchens.items` in `sb-shops/config/shops.json` ein. Starte die Gehege vor den Läden. Lade die Läden neu und verwende `/shopadmin restock <id> hogwarts_kitchens` in einem bestehenden Laden mit Zulassung des Zaubereiministeriums.

Um Gehege zu platzieren und Tiere anzuzeigen, brauchst du ArcaneMP 1.20.0 oder neuer. Auf älteren Servern kannst du weiterhin gespeicherte Gehege versorgen, die Anzeigen prüfen und Rundgänge machen. Die Tiere sind zahm und bleiben im Leerlauf im Umkreis von 150 cm um das Gehege. Bewegungsbefehle können sie aus diesem Bereich führen. Die Spiel-API bietet keine Schalter für Unverwundbarkeit oder Aggressivität.

## Rundgänge der Tierwesenpfleger

Mit `sb-jobs` fügt jedes Gehege dem Pool `pens` des Berufs `creature_keeper` eine Station hinzu. Bestehende Stationen bleiben erhalten. Gibt es den Beruf, aber keine Route, stellt das Modul eine Gehegekontrolle mit einer Station bereit, die eine Galleone einbringt. Berufliche Rundgänge und die Pflege am Gehege sind voneinander unabhängig. Ein abgeschlossener Rundgang verbraucht kein Futter und füllt die Anzeigen nicht auf.

Serverskripte können die aktuellen Gehege und Anzeigewerte mit `getCreatures()?.pens()` aus `@spellbox/sdk` abrufen.

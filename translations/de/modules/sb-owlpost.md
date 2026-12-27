---
source: c57516f714
---

# sb-owlpost

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Eulen bringen Briefe und Pakete von einem Charakter zum anderen, auch wenn der Empfänger gerade nicht da ist.

Für die Eulenpost müssen `sb-core` und `sb-ui` laufen. Mit `sb-inventory` kannst du Pakete verschicken, mit `sb-3rdeye` erreichst du die Eulenpost direkt am Schalter jedes Postamts.

Drück **P** oder gib `/owl` oder `/letters` ein, um die Eulenpost zu öffnen. Schüler und Absolventen können überall lesen und schreiben. Die Taste kannst du unter Steuerung ändern.

Deine Bürger-ID findest du mit `/me`. Die Vorschläge enthalten nur Personen, mit denen du schon Briefe ausgetauscht hast.

Mit der Bürger-ID kannst du einen Brief auch an jemanden schicken, der gerade nicht im Spiel ist. Du kannst auch den vollständigen Namen eines anwesenden Charakters oder eines Briefpartners aus deinen gespeicherten Briefen eingeben. Bis auf die Groß- und Kleinschreibung muss der Name genau stimmen. Bei zwei Treffern nimm die Bürger-ID aus den Papieren der Person. Mit *Antworten* geht dein Brief an die ID des Absenders.

Ein Brief kostet 3 Sickel aus deinem Geldbeutel. Im Eulenpostamt kannst du bis zu vier Stapel aus deinem Ranzen beilegen. Dann zahlst du statt des Briefportos 12 Sickel für das Paket. Zum Abholen kannst du den Brief überall öffnen und **Paket abholen** wählen. Schaff vorher Platz für das ganze Paket. Erst nach dem Abholen kannst du den Brief löschen.

Im Spiel meldet eine Eule jede Zustellung. Wenn du zurückkommst, erfährst du einmalig, wie viele ungelesene Briefe in deiner Eulerei liegen. Bei 50 Briefen macht der älteste gelesene Brief ohne Paket Platz für neue Post. Gibt es keinen solchen Brief, behält der Absender Porto und Gegenstände.

## Befehle

| Befehl | Berechtigung | Wirkung |
| --- | --- | --- |
| `/owl` | Alle im Spiel | Öffnet die Eulenpost. |
| `/letters` | Alle im Spiel | Wie `/owl`. |
| `/owlpost add <label>` | `admin.owlpost` | Richtet an deinem Standort ein Postamt ein. |
| `/owlpost remove <id>` | `admin.owlpost` | Entfernt ein vom Team eingerichtetes Postamt. |
| `/owlpost list` | `admin.owlpost` | Zeigt alle Postämter mit ihren IDs. |

## Ein Postamt einrichten

**Standardmäßig gibt es keine Postämter.** Gib deinem Team zum Verwalten der Postämter die Berechtigung `admin.owlpost`.

- Stell dich an den Schalter und gib `/owlpost add West Tower` ein.
- Mit `/owlpost list` siehst du die Namen und IDs.
- Mit `/owlpost remove <id>` entfernst du ein vom Team eingerichtetes Postamt.

Die vom Team eingerichteten Postämter bleiben in der Datenbank gespeichert. Sie erscheinen neben den Postämtern, die du in `config/owlpost.json` festlegst. Um ein dort eingetragenes Postamt zu entfernen, bearbeite die Datei. Die Befehle des Teams ändern sie nicht.

## Einstellungen

| Option | Standard | Wirkung |
| --- | --- | --- |
| `postage.letter` | `"3s"` | Porto für einen Brief ohne Paket. |
| `postage.parcel` | `"12s"` | Porto für einen Brief mit Paket. |
| `limits.subject` | 60 | Maximale Zeichenzahl im Betreff. |
| `limits.body` | 1200 | Maximale Zeichenzahl im Brief. |
| `limits.inbox` | 50 | Anzahl der Briefe pro Charakter, bevor Platz für neue Post geschaffen wird. |
| `limits.perMinute` | 4 | So viele Briefe kann ein Charakter pro Minute verschicken. |
| `office.radius` | 250 | Entfernung vom Schalter in Zentimetern. |
| `parcel.maxStacks` | 4 | So viele Stapel aus dem Ranzen kann eine Eule höchstens tragen. |
| `offices` | `[]` | Vom Serverbesitzer festgelegte Postämter. |

```json
{
  "key": "p",
  "postage": { "letter": "3s", "parcel": "12s" },
  "limits": { "subject": 60, "body": 1200, "inbox": 50, "perMinute": 4 },
  "office": { "radius": 250 },
  "parcel": { "maxStacks": 4 },
  "delivery": {
    "enabled": false,
    "areas": ["Overland"],
    "maxOwls": 8,
    "lifetimeSeconds": 12,
    "cooldownSeconds": 30
  },
  "offices": []
}
```

Mit `key` legst du die Standardtaste fest, die die Eulenpost öffnet. Voreingestellt ist P, weil O den Schulplaner öffnet. Eine Taste, die ein Spieler unter Steuerung gewählt hat, hat Vorrang vor dieser Einstellung. Mit `0` ist der Versand kostenlos. Der Radius wird in Zentimetern angegeben. Jedes Postamt braucht eine eindeutige ID, einen Namen, ein Gebiet und Koordinaten. Ersetze zum Beispiel die leere Liste durch ein Array mit dem Eintrag `{ "id": "west", "label": "West Tower", "area": "Overland", "x": 100, "y": 200, "z": 300 }` und setze deine eigenen Koordinaten ein.

## Echte Eulen (optional)

**Erfordert ArcaneMP 1.20.0 oder neuer. Diese Funktion wurde noch nicht im laufenden Spiel getestet.** Sie ist standardmäßig deaktiviert. Zum Ausprobieren kopierst du den Abschnitt `delivery` aus dem Beispiel oben in `config/owlpost.json`, setzt `enabled` auf `true` und startest die Ressource neu. Die Einstellungen in vorhandenen Dateien bleiben erhalten.

Kommt ein neuer Brief an, während der Empfänger spielt, kann eine Eule herabfliegen und neben ihm landen. Er kann den Brief sofort öffnen, selbst wenn die Eule nie landet. Ein Postamt ist dafür nicht nötig. Andere Spieler in der Nähe sehen die Eule ankommen, erfahren aber weder, wer den Brief geschrieben hat, noch was die Eule trägt. Sie lässt sich nicht einfangen. Wer sich mit ungelesenen Briefen im Postfach anmeldet, sieht nur den üblichen Hinweis.

| Einstellung unter `delivery` | Wirkung |
| --- | --- |
| `areas` | Genaue IDs der Karten, auf denen Eulen erscheinen dürfen. Fang mit `Overland` an. Prüfe die Flugbahnen in der Nähe von Wänden, Decken und Hängen, bevor du weitere Gebiete hinzufügst. Eine leere Liste deaktiviert die Flüge überall. |
| `maxOwls` | So viele Eulen dürfen auf dem gesamten Server gleichzeitig eintreffen. Eulen, die gleich erscheinen, zählen schon mit. Der Standardwert ist 8. |
| `lifetimeSeconds` | Standardmäßig verschwindet jede Eule nach spätestens 12 Sekunden oder schon etwa drei Sekunden nach der Landung, falls das früher ist. |
| `cooldownSeconds` | Mindestabstand zwischen zwei Ankünften beim selben Charakter, normalerweise 30 Sekunden. Mit 0 entfällt die Wartezeit. |

Ein Charakter kann immer nur Besuch von einer Eule bekommen. Weitere Briefe kommen wie gewohnt an, ohne dass sich andere Eulen in eine Warteschlange einreihen. Die Eule verschwindet, wenn sich der Empfänger zu weit entfernt, den Standortkontext wechselt oder sich abmeldet. Auf älteren Servern und auf Servern ohne Unterstützung für fliegende Eulen funktioniert die Post wie gewohnt.

## Server-API

```ts
import { getOwlPost } from '@spellbox/sdk';

const post = getOwlPost();
if (post) {
  const result = await post.send({
    from: { name: 'Ministry' }, to: player.citizenId,
    subject: 'Your licence', body: 'Your licence is ready for collection.'
  });
  if (!result.ok) console.warn(result.reason);
  const unread = await post.unread(player.citizenId);
}
```

Der Export `owlPost` nimmt die Empfänger-ID und den Brieftext entgegen. Betreff und Absender (Bürger-ID oder `{ name }`) sind optional. Ohne Absender verschickt das Eulenpostamt den Brief. Nur Charaktere können als Absender Antworten erhalten. Über das optionale Feld `items` vergibst du Gegenstände im Format `{ name, count, metadata? }`. Verwende dafür nur vertrauenswürdige Serverdaten. Bei Systempost entfallen das Porto, die Standortprüfung am Postamt und das Versandlimit pro Minute für Spieler. Die Grenzen für Textlänge und Stapelzahl gelten weiterhin. Wenn kein gelesener Brief entfernt werden kann, darf ein Systembrief das Postfachlimit überschreiten.

Der gemeinsame Ereignisbus löst nach dem Speichern `owlpost:sent(fromIdOrNull, toId, letterId)` aus. Das Ereignis `owlpost:delivered(toId, unreadCount)` folgt bei der Zustellung im Spiel oder bei der Benachrichtigung beim Laden des Charakters.

## Datenspeicherung

Vor dem Speichern eines Pakets entnimmt die Eulenpost die Gegenstände und fordert eine Speicherung des Charakters an. Beim Abholen reserviert sie zuerst den Datensatz und fügt dann die Gegenstände hinzu. Sobald die Transaktion abgeschlossen ist, speichert sie den Charakter. Scheitert die Übergabe, macht sie bereits erfolgte Teiländerungen rückgängig. Die Speicherung des Charakters und die Brieftransaktion laufen getrennt. Bei einem Absturz dazwischen können Gegenstände verloren gehen. Schlägt die Charakterspeicherung fehl und versucht der Kern es später erneut, kann auf dem Datenträger noch ein älterer Stand des Ranzens liegen. Sichere die Tabellen für Charaktere und Eulenpost immer zusammen.

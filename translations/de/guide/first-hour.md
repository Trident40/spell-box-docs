---
source: 2a79e5fe18
---

# Die erste Stunde auf deinem Server

Du hast installiert und bist Besitzer. Das hier würde ich als Nächstes machen, ungefähr in dieser Reihenfolge.

## Entscheide, wie die Einteilung läuft

Öffne `sb-school/config/school.json`. Die Einstellung `sorting` ist die große:

| Wert | Was passiert |
| --- | --- |
| `"random"` | Der Hut entscheidet, wenn der Charakter erstellt wird. Das ist der Standard. |
| `"quiz"` | Der Sprechende Hut stellt im Charaktereditor ein paar Fragen und teilt die Spieler anhand ihrer Antworten ein. Erst wenn er das Haus ausruft, erfahren sie, wohin sie gehören. |
| `"choice"` | Spieler wählen ihr Haus im Editor selbst. |
| `"staff"` | Neue Schüler kommen uneingeteilt an, und ein Professor teilt sie persönlich mit `/sortplayer` ein. Wunderbar für eine richtige Zeremonie. |

Mit `"quiz"` kannst du die Fragen in `sb-school/config/sorting.json` umschreiben. Mehr dazu unter [Die Fragen des Sprechenden Huts](/modules/sb-school#the-sorting-hat-s-questions).

Wenn du schon dabei bist: `allowMatureStudents` lässt neue Charaktere die Schule überspringen und als Absolventen starten. Standardmäßig ist es aus.

Du betreibst einen Server ganz ohne Schule? Lass `sb-school` weg und setz `characters.startingStage` in `sb-core/config/core.json` auf `"graduate"`. Dann starten alle als Erwachsene.

## Gib deinem Team seine Rollen

Rollen stehen in `core.json`. Von Haus aus gibt es diese:

| Rolle | Darf |
| --- | --- |
| `owner` | Alles. |
| `admin` | Jeden `admin.*`- und `school.*`-Befehl. |
| `headmaster` | Alles, was mit der Schule zu tun hat, auch den Hauspokal beenden. |
| `professor` | Unterricht halten, Punkte geben und abziehen, Prüfungen eintragen. |
| `prefect` | Punkte geben und abziehen. |
| `moderator` | Alltägliches Team: das Team-Menü, Kicks, Verwarnungen, Notizen, Meldungen, Zuschauen, Einfrieren, Teleport, Heilen und Noclip. Keine Bans, kein Geld, keine Gegenstände. |

Verteil sie über die Serverkonsole. `<who>` kann eine Spell-Box-ID sein, ein Kontoname oder die Sitzungsnummer von jemandem, der online ist:

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

Du kannst ändern, was jede Rolle darf, oder eigene Rollen erfinden. Das steht alles auf der [Berechtigungsseite](/core/permissions).

## Such einen Ort für den Charakterbildschirm aus

Während jemand einen Charakter auswählt oder erstellt, steht er an einem schönen Ort (standardmäßig draußen im Hogwarts-Tal zur goldenen Stunde). Für deinen eigenen Ort geh im Spiel dorthin, schau in die Richtung, in die sie schauen sollen, und tipp:

```
/creatorspot
```

Fertig. Es wird in `sb-characters/config/creator.json` gespeichert.

## Große Halle und Bibliothek markieren

Hogwarts läuft von selbst: Ein Schultag aus Glocken, Unterricht, Mittagessen und Sperrstunde wiederholt sich alle 4 Stunden, und Schülern wird mit dem goldenen Weg des Spiels der Weg zu jeder Stunde gezeigt. Jedes Klassenzimmer und jeder Gemeinschaftsraum weiß schon, wo er ist, dank der Raumdaten des Spiels, also gibt es hier sehr wenig zu tun.

Zwei Räume sind nicht in diesen Daten: die Große Halle (Mittagessen) und die Bibliothek (`/study`). Geh zu beiden (Noclip hilft), stell dich in die Mitte und tipp:

```
/place set great_hall 30
/place set library 25
```

Die Zahl ist der Radius in Metern. `/place list` zeigt, was noch fehlt, und die Serverkonsole listet es auch beim Start auf. Du willst eine Stunde in einem anderen Raum? `/place use` und die komplette Liste stehen auf der [sb-school-Seite](/modules/sb-school#setting-up-the-classrooms).

Solange Große Halle und Bibliothek nicht gesetzt sind, gibt es trotzdem Mittagessen und Lernzeit. Die Schüler werden nur nicht dorthin geführt.

## Wirf einen Blick auf die Wirtschaft

Ein paar Zahlen, die du kennen solltest, bevor Spieler anfangen zu verdienen:

| Einstellung | Wo | Standard |
| --- | --- | --- |
| Startgeld | `core.json` → `characters.startingMoney` | 20 Galleonen im Geldbeutel |
| Taschengeld für Schüler | `school.json` → `studentAllowance` | 5 Sickel alle 15 Minuten |
| Löhne | `sb-core/config/jobs.json`, pro Rang | 10 bis 100 Galleonen pro Zahltag |
| Wie oft Lohn gezahlt wird | `sb-jobs/config/jobs.json` → `paycheckMinutes` | 15 |
| Gringotts-Überweisungsgebühr | `gringotts.json` → `transferFee` | 1 % |

Überall, wo die Config Geld will, kannst du eine einfache Zahl schreiben (das sind Galleonen) oder es ausschreiben: `"25g"`, `"5s"`, `"2g 8s 14k"`.

## Entscheide dich bei der Zaubersperre

Standardmäßig kann ein Charakter nur zaubern, was er wirklich gelernt hat, genau wie Zauber im Einzelspieler-Spiel freigeschaltet werden. Wenn lieber alle ab dem ersten Tag alles zaubern können sollen, setz `lockSpells` in `sb-spells/config/spells.json` auf `false`. Oder triff dich in der Mitte und gib jedem neuen Charakter mit `starterSpells` ein paar mit.

## Probier es als Spieler aus

Ehrlich gesagt ist das Beste, was du jetzt tun kannst, einmal durchzuspielen:

1. Erstell einen Charakter und geh durch die Einteilung.
2. `/timetable`, um deine Gruppe und die nächste Stunde zu sehen, dann `/nextclass` und dem goldenen Weg folgen.
3. Geh rein und du sitzt. Bleib für den Unterricht und zeichne dann die Zauberstabbewegung nach, wenn die Übung erscheint.
4. Gib dir selbst die Professorenrolle und übernimm eine Stunde mit `/class start charms lumos`, dann `/class end charms pass`.
5. `/graduate <id>` für dich selbst, dann probier `/jobs`, `/gringotts` und den Ranzen auf **I**.

Jeder Befehl steht auf der [Befehlsseite](/reference/commands).

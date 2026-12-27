---
source: 2ce8184ddc
---

# sb-school

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Hogwarts. Jeder neue Charakter kommt als Erstklässler an und wird eingeteilt. Danach läuft ein lebendiger Schultag: Glocken, Unterricht in echten Klassenzimmern, Mittagessen in der Großen Halle, Sperrstunde im Gemeinschaftsraum. Unterwegs sammeln Schüler Zauber, Hauspunkte, ZAGs und UTZ und machen dann ihren Abschluss ins Erwachsenenleben.

Die Schule ist das erste Kapitel, nicht das ganze Buch. Ab Werk schafft ein Schüler alle sieben Jahrgänge in etwa 8 bis 10 Stunden Spielzeit, für die meisten also ein, zwei Tage. Jedes Detail dieses Tempos steht in der Config.

Prüfungsergebnisse bleiben als [Hogwarts-Akte](#hogwarts-records) beim Charakter, damit [Jobs](/core/jobs-and-gangs#requirements) sie verlangen und Arbeitgeber sie nachschlagen können. Die Aurorenzentrale will ordentliche UTZ sehen.

::: tip Keine Schule auf deinem Server?
Lass diese Ressource weg und setz `characters.startingStage` in `core.json` von `sb-core` auf `"graduate"`. Dann starten alle als Erwachsene.
:::

## Die Fragen des Sprechenden Huts

Standardmäßig entscheidet der Hut allein (`"sorting": "random"`). Mit `"sorting": "quiz"` in `school.json` stellt der Hut im Charaktereditor erst ein paar Fragen. Danach ruft er das Haus aus, zu dem die Antworten am besten passen. Erst dann sehen die Spieler ihr Haus.

Beim ersten Start wird `config/sorting.json` mit acht Fragen angelegt. So sieht eine davon aus.

```json
{
  "id": "table",
  "question": "Four things sit on a table. Which do you reach for?",
  "answers": [
    { "text": "A sword with a nicked blade", "houses": { "Gryffindor": 1 } },
    { "text": "A warm loaf, enough to share", "houses": { "Hufflepuff": 1 } },
    { "text": "A book with no title", "houses": { "Ravenclaw": 1 } },
    { "text": "A silver ring that fits perfectly", "houses": { "Slytherin": 1 } }
  ]
}
```

- `id` ist ein kurzer, eindeutiger Name, den du selbst wählst. Erlaubt sind Kleinbuchstaben, Ziffern und `_`.
- `answers` enthält 2 bis 6 Antworten. In `houses` steht, wie viele Punkte jedes Haus für eine Antwort bekommt. Eine Antwort kann auch für zwei Häuser sprechen, etwa `{ "Gryffindor": 2, "Slytherin": 1 }`.
- Das Haus mit den meisten Punkten gewinnt. Teilen sich zwei Häuser den ersten Platz, entscheidet der Hut zwischen ihnen.

Mit `sortingQuiz.questions` in `school.json` legst du fest, wie viele Fragen jeder neue Charakter bekommt (standardmäßig 6). Der Hut zieht sie zufällig aus der Datei, sodass zwei Spieler selten dieselben Fragen bekommen. Schreib so viele, wie du möchtest.

Das solltest du noch wissen.

- Der Server zählt die Punkte. Die Seite erhält nur die Fragen und Antworten und erfährt nie, welche Antwort welches Haus begünstigt. Der Charakter kommt in das Haus, das der Hut ausgerufen hat.
- Wenn keine einzige Antwort in deiner Datei einem bestimmten Haus Punkte gibt, startet sb-school nicht und nennt dir das betroffene Haus. So bleibt kein Haus unbemerkt leer.
- Die mitgelieferten Fragen gibt es in allen zwölf Sprachen. Eine umgeschriebene Frage erscheint genau so, wie du sie geschrieben hast.
- Auch Absolventen, die du mit `allowMatureStudents` erstellst, beantworten die Fragen. So erinnert sich der Hut daran, in welchem Haus sie waren.
- Erstellst du einen Charakter ohne Editor (`/newchar` im Chat), entfallen die Fragen und der Hut entscheidet allein.

## Der Schultag

Ein Schultag ist ein Zyklus aus Blöcken, der sich rund um die Uhr wiederholt, also steht immer eine Stunde an, egal wann sich jemand einloggt. Der Standardtag dauert 4 Stunden:

| Block | Echtzeit | Spieluhr | Große Halle |
| --- | --- | --- | --- |
| 5 Stunden à 15 Min. | 75 Min. | 08:00 bis 12:00 | Frühstück |
| Mittagessen | 30 Min. | 12:00 bis 13:00 | Mittagessen |
| 5 Stunden à 15 Min. | 75 Min. | 13:00 bis 17:00 | Teller weggeräumt |
| Freizeit | 30 Min. | 17:00 bis 21:00 | Abendessen |
| Sperrstunde | 30 Min. | 21:00 bis 08:00 | abgeräumt |

Die Uhr des Spiels läuft mit. ArcaneMP lässt den Server die Sonne steuern, also findet der Unterricht am Morgen bei Tageslicht statt und die Sperrstunde wirklich nachts, für alle. Die Tische in der Großen Halle sind passend gedeckt. Da der Tag 4 Stunden dauert, passt er zur echten Uhr: Ein neuer Tag beginnt um Mitternacht, um 4 Uhr, um 8 Uhr und so weiter (verschieben kannst du das mit `day.startsAt`).

::: warning Die Spieluhr gilt für den ganzen Server
Erwachsene draußen in Hogsmeade sehen dieselbe Sonne wie die Schüler. Willst du lieber deinen eigenen Tag-Nacht-Wechsel, setz `day.syncGameClock` auf `false`.
:::

Unter dem Geldbeutel sehen Schüler im HUD den aktuellen Programmpunkt mit Countdown. Erst erscheinen Fach und Raum („beginnt in“, dann „noch“), danach Mittagessen, Freizeit oder Sperrstunde. Die Karte zeigt den Weg („Auf zu das Zauberkunstklassenzimmer“) und im Raum „Auf deinem Platz“ samt Unterrichtsthema. In Freistunden und Freizeit nennt sie den nächsten Termin nach der Schlossuhr („Als Nächstes: Zaubertränke um 14:00“). Alle sehen die Schlossuhr neben ihrem Standort. Beides liefert `sb-school` über [`player.ui.track`](/api/player#player-ui-track) und die Uhr von sb-ui.

### Gruppen

Hunderte Schüler passen nicht alle in ein Zauberkunst-Klassenzimmer, also wird jeder Jahrgang nach den klassischen Hauspaarungen in **Gruppen** aufgeteilt: Gryffindor mit Slytherin, Hufflepuff mit Ravenclaw. Das sind 14 Gruppen über die sieben Jahrgänge. Die Paarungen änderst du in `day.pairings`; ein Haus, das in keinem Paar vorkommt, bekommt eine eigene Gruppe.

In jedem Stundenslot rotiert der Stundenplan jeden Jahrgang durch seine Fächer. Ein Klassenzimmer nimmt immer nur einen Jahrgang auf, und standardmäßig teilen sich beide Hälften eines Jahrgangs den Raum (`day.sectionsPerRoom: 2`), genau wie in den Büchern. Ist für einen Jahrgang nichts frei, bekommt diese Gruppe eine Freistunde: eine gute Zeit für die Bibliothek.

`/timetable` zeigt Schülern ihre Gruppe, die Spielzeit und die nächsten Stunden. » markiert den laufenden Abschnitt.

### Der Unterricht läuft von selbst

Wenn die Glocke läutet, erfährt jeder Schüler mit einer Stunde, wo sie stattfindet, und bekommt den Weg gezeigt. Die ersten 3 Minuten sind zum Hinlaufen (`day.walkMinutes`). Dann beginnt die Stunde, die Sätze des Professors erscheinen nach und nach (`theory` in `subjects.json`), und am Ende bekommt jeder, der geblieben ist, seine Hauspunkte und die Lektion.

Niemand muss online sein, um zu unterrichten. Ist ein Professor *doch* online, kann er jede Stunde übernehmen (siehe [Professoren](#professors)).

Schalt den selbstlaufenden Unterricht mit `day.autoLessons: false` ab, wenn du nur Stunden willst, die das Team hält. Schalt den ganzen Schultag mit `day.enabled: false` ab, dann bist du zurück bei Unterricht durchs Team plus den festen Extras aus `timetable`.

### Im Raum sein

Jedes Fach hat einen **Ort**: ein Klassenzimmer, Gewächshaus drei, das Quidditch-Feld für Fliegen, die Spitze des Astronomieturms. Ein Schüler, der während seiner Stunde an diesem Ort steht, wird automatisch als anwesend markiert. Nichts zu tippen.

- **Zu spät:** Wer mehr als 2 Minuten nach Beginn ankommt (`classes.lateAfterMinutes`), gilt als zu spät. Standardmäßig gibt es dann keine Anwesenheitspunkte (`classes.latePoints`).
- **Früher gehen:** Ein Schüler muss den Großteil der Stunde im Raum verbringen (`classes.minPresence`, 60 %), sonst zählt sie nicht.
- **Volle Stunden:** Eine Stunde fasst 40 Schüler (`classes.seats`). Wer danach kommt, wird zum Nachholen in die Bibliothek geschickt.

`/attend` funktioniert auch weiterhin. Dafür musst du im Raum sein (`classes.attendInRoom`).

### Mittagessen und Sperrstunde

Zum Mittagessen werden Schüler in die Große Halle geschickt. Zur Sperrstunde geht es zurück in den eigenen Gemeinschaftsraum. Fünf Minuten danach (`curfew.graceMinutes`) gilt jeder, der noch durch die Gänge streift, als **nicht im Bett**. Vertrauensschüler und Team sehen mit `/outofbed`, wer das ist, und was dann passiert, liegt bei ihnen. Setz `curfew.autoPoints`, wenn das Schloss lieber selbst Punkte abziehen soll.

Astronomie findet ausnahmsweise nachts zu Beginn der Sperrstunde statt, reihum ein Jahrgang pro Nacht. Nach Unterrichtsschluss erhalten Schüler die Schonfrist und den Weg zum Gemeinschaftsraum, bevor sie als unerlaubt unterwegs gelten.

## Den Weg zum Unterricht finden

Bei jeder Glocke bekommt ein Schüler die **goldene Missionsroute** des Spiels zu seinem nächsten Klassenzimmer, auf der Karte und der Minikarte, mit Markierung und Entfernung auf dem Kompass. Sie verschwindet, sobald er ankommt.

- `/nextclass` sagt, was als Nächstes ansteht, und zeigt die Route.
- `/nextclass library`, `/nextclass great_hall` oder `/nextclass common` führt zu diesen Orten.
- `/nextclass off` schaltet die automatischen Routen für diesen Schüler ab; `/nextclass on` holt sie zurück.
- `/pointme` wirkt den Vier-Punkte-Zauber: Der Zauberstab sagt, in welche Richtung du dich drehen musst, wie weit es ist und wie viele Stockwerke nach oben oder unten.

Weigert sich das Spiel mal, eine Route zu zeichnen, bekommt der Schüler stattdessen die Richtungsangaben von "Weise mir!".

## Die Klassenzimmer einrichten

Meistens musst du das gar nicht. Jedes Klassenzimmer und alle vier Gemeinschaftsräume sind in `config/places.json` schon eingetragen, anhand der Raumdaten des Spiels: ein Punkt in jedem Raum, zu dem die Route führt, und die echte Form des Raums, sodass "im Unterricht" und "im Bett" innerhalb der Wände bedeuten, nicht in der Nähe eines Punkts auf der Karte.

Zwei Orte sind nicht in diesen Daten: die **Große Halle** und die **Bibliothek**. Stell dich im Spiel jeweils in die Mitte und tipp

```
/place set great_hall
/place set library 25
```

Das speichert deine Position sofort in `config/places.json`. Die Zahl ist ein Radius in Metern. Hat das Spiel einen eigenen Namen für die Stelle, an der du stehst, wird der auch gespeichert, und jeder, den das Spiel in diesem Raum verortet, zählt als drin, egal welcher Radius.

| Orts-ID | Wo | Schon eingetragen |
| --- | --- | --- |
| eine Fach-ID (`charms`, `defence`, `transfiguration`, `potions`, `herbology`, `history_of_magic`, `flying`, `astronomy`, `care_of_magical_creatures`, `arithmancy`, `divination`) | das Klassenzimmer dieses Fachs | ja |
| `great_hall` | Mittagessen | nein, nimm `/place set` |
| `library` | `/study` und Üben | nein, nimm `/place set` |
| `common_gryffindor`, `common_hufflepuff`, `common_ravenclaw`, `common_slytherin` | Sperrstunde | ja |

### Eine Stunde woanders hin verlegen

- `/place set <id> [radius]` setzt den Ort dorthin, wo du stehst.
- `/place use <id> <game room>` lässt ihn auf einen anderen Raum des Spiels zeigen, etwa `/place use arithmancy HOG_Class_MuggleStudies`.
- `/place rooms [filter]` listet die Räume des Spiels: jedes Klassenzimmer (auch Alchemie, Muggelkunde, Musik, Kunstbetrachtung und Nachsitzen), ihre Eingänge, wo jeder Professor steht und die Gemeinschaftsräume. `/place rooms class` grenzt das ein.
- `/place clear <id>` setzt ihn zurück auf den eigenen Raum des Spiels (oder entfernt Große Halle und Bibliothek wieder).
- `/place list` zeigt jeden Ort und was er nutzt.
- `/place here` sagt dir, in welchen Orten du gerade stehst.

Du brauchst die Berechtigung `school.places`. Admins und Schulleiter haben sie über `school.*`.

Du betreibst schon einen Server mit einer `places.json` aus einer älteren Version? sb-school füllt für jeden Ort, den niemand gesetzt hat, die Räume des Spiels ein und lässt die, die du gesetzt hast, in Ruhe. Nichts zu löschen.

### Stattdessen /getloc nutzen

Du bearbeitest lieber die Datei? `/getloc` (aus [`sb-admin`](/modules/sb-admin)) kopiert deine Position genau in dem Format in die Zwischenablage, das `places.json` nutzt. Füg es in den Eintrag des Ortes ein und nimm sein `volume` heraus, falls er eins hat (ein Ort mit `volume` zählt jeden in dieser Box, nicht rund um die Position):

```json
"charms": {
  "label": "the Charms Classroom",
  "position": { "x": 123456, "y": -98765, "z": -4321 }, "yaw": 90,
  "radius": 12,
  "region": ""
}
```

Starte `sb-school` neu, damit die Datei geladen wird.

## Zauber lernen

Jeder Zauber gehört zu dem Fach, in dem er unterrichtet wird, in dem Jahrgang, in dem man ihn normalerweise lernt. Lumos und Wingardium Leviosa sind Zauberkunst im ersten Jahrgang, Expelliarmus ist Verteidigung im zweiten, Evanesco ist Verwandlung im fünften. Spell-Box weigert sich zu starten, wenn ein Zauber in zwei Fächern unterrichtet wird.

Einen zu lernen dauert zwei Schritte:

1. **Theorie.** Sitz die Stunde im Unterricht ab. Am Ende hast du die Theorie.
2. **Üben.** Die spieleigene Übung zum Nachzeichnen der Zauberstabbewegung erscheint. Zeichne sie richtig nach, und du kannst den Zauber. Vermasselst du es, versuch es später noch einmal mit `/practice`, in diesem Klassenzimmer oder in der Bibliothek.

Stunden ohne Zauber (etwa die meisten in Zaubertränke und Kräuterkunde) sind allein mit der Theorie bestanden. Für Zauber, zu denen das Spiel keine Zauberstabübung hat, gibt es stattdessen einen kurzen "Übe"-Balken.

Eine Stunde verpasst? `/study <subject>` in der Bibliothek liest die nächste Lektion in diesem Fach nach. Das dauert 3 Minuten, bringt keine Hauspunkte und hat eine Abklingzeit (`learning.studyMinutes`, `learning.studyCooldownMinutes`). Danach übst du ganz normal.

Eine selbstlaufende Stunde bringt jedem Schüler immer seine *eigene* nächste Lektion bei, auch aus früheren Jahrgängen. Niemand bleibt zurück.

Schalt das Üben mit `learning.practice: false` ab, dann bringt die Theorie allein den Zauber bei.

## Durch die Jahrgänge

Mit `progression.mode: "auto"` (Standard) steigen Schüler nach 4 besuchten Stunden im Jahrgang auf (`progression.classesPerYear`). Nach jeder Stunde sehen sie ihren Fortschritt („2 von 4 Stunden im 3. Jahrgang geschafft.“), ebenso mit `/school`. Danach geht es so weiter.

- Am Ende des **fünften Jahrgangs** legt er seine **ZAGs** ab und am Ende des **siebten** seine **UTZ**, in jedem Fach, das er belegt. Die Note ergibt sich daraus, wie viel er von diesem Fach beherrscht: 90 % der Lektionen sind ein O, 70 % ein E, 50 % ein A und so weiter bis T. Eine Note, die ein Professor schon mit `/exam` vergeben hat, bleibt. Die Ergebnisse kommen per Eule. (`progression.autoExams`)
- Nach dem siebten Jahrgang macht er automatisch seinen **Abschluss**, solange er die `graduation`-Regeln erfüllt (`progression.autoGraduate`).
- Ab dem fünften Jahrgang kann ein Schüler, der genug hat, `/leaveschool` tippen und direkt ins Erwachsenenleben gehen, ohne UTZ (`progression.leaveFromYear`, `0` schaltet es ab).

Setz `progression.mode` auf `"staff"`, dann bringt nur `/advanceyear` Schüler weiter, ganz klassisch.

## Professoren

Professor ist jeder mit der Rolle `professor` (in der Serverkonsole: `sbadmin role add <SB-id> professor`). Damit gibt es `/class`, `/points`, `/passlesson` und `/exam`.

Ein Professor kann jederzeit eine Stunde halten:

1. `/class start charms lumos` öffnet Zauberkunst mit der Lektion Lumos. Läuft gerade die selbstlaufende Zauberkunststunde laut Stundenplan, übernimmt der Professor sie, und die Schüler, die schon sitzen, bleiben sitzen. Jeder Schüler mit Zauberkunst bekommt Bescheid und den Weg gezeigt.
2. Schüler im Klassenzimmer werden beim Ankommen platziert, oder sie tippen `/attend`.
3. `/class end charms pass` beendet die Stunde. Alle, die geblieben sind, bekommen Anwesenheitspunkte. Mit `pass` haben sie die Theorie, also geht es bei Zauberlektionen weiter zum Üben, und der Rest ist bestanden. Lass `pass` weg bei einer Stunde, in der es keiner so richtig hinbekommen hat.

`/class list` zeigt, was gerade läuft, auch selbstlaufende Stunden. Loggt sich der Professor mitten in der Stunde aus, wird seine Stunde einfach geschlossen.

In Verteidigungsstunden, die einen Zauber beibringen, fährt der Duelliertisch aus dem Boden des Klassenzimmers (`day.duelingTable`).

## Hogwarts-Akten

Jeder Charakter trägt seine Hogwarts-Akte ein Leben lang mit sich: Haus, wie weit er gekommen ist, ZAGs, UTZ, beherrschte Zauber und besuchte Stunden. Sie liegt in der Datenbank, kann also auch nachgeschlagen werden, wenn er offline ist.

- `/transcript <id>` ruft die Akte von jemandem ab. Das klappt für das Team, für den Chef jedes Jobs und für jeden, der im Dienst eines Jobs aus `transcripts.readers` ist (standardmäßig die Aurorenzentrale, die Magische Polizeibrigade und das Ministerium). Die Akte erscheint auf einer Karte und im Chat, und der Charakter erfährt, dass jemand nachgefragt hat (`transcripts.notify`).
- `/showrecord <id>` gibt jemandem deine eigene Akte, etwa für ein Vorstellungsgespräch.

`<id>` ist eine Sitzungsnummer, eine Spell-Box-ID oder eine Citizen-ID (für jemanden, der offline ist).

## Die Stundengläser

Die vier riesigen Sanduhren in der Empfangshalle zeigen allen dieselben Hauspunkte des Servers. Viele gleichzeitige Vergaben (etwa bei Unterrichtsschluss für vierzig Schüler) bewegen die Sanduhren einmal und erzeugen einen Schreibvorgang je Haus. Standardmäßig zählen nur Spell-Box-Punkte. Setze `hourglasses.gameAwards` auf `"count"`, damit auch Punkte aus dem Spiel selbst zählen, etwa aus Einzelspielerquests.

Endet ein Schuljahr mit einem klaren Sieger, hängen dessen Banner in der Großen Halle.

## Der Hauspokal

Punkte sammeln sich über ein Schuljahr. Ist es vorbei, tippt jemand mit `school.housecup` (der Schulleiter oder ein Admin) `/housecup end`. Der Sieger wird allen, die online sind, verkündet, das Ergebnis wird gespeichert, die Stundengläser leeren sich und jedes Haus fängt wieder bei null an.

`/housecup` zeigt den aktuellen Stand und die letzten Sieger.

## Vertrauensschüler

Gib einem Schüler das Schulamt `prefect`:

```
/schoolrole <id> add prefect
```

Vertrauensschüler können mit `/prefect` ein paar Punkte geben oder abziehen (nie sich selbst, netter Versuch), Nachsitzen verteilen und zur Sperrstunde `/outofbed` prüfen. Nur das Team kann jemandem das Nachsitzen erlassen.

## Fächer und Lektionen

In `config/subjects.json` stehen die Fächer: welche Jahrgänge sie haben, ob sie Pflicht sind (alle sind eingeschrieben), ob sie nur nachts stattfinden, und die Lektionen in jedem.

```json
"charms": {
  "label": "Charms",
  "years": [1, 2, 3, 4, 5, 6, 7],
  "core": true,
  "lessons": [
    {
      "id": "lumos", "label": "Wand-Lighting Charm", "year": 1, "grantsSpell": "Lumos",
      "theory": ["Wands up, everyone. A clear, steady voice: Lumos.", "And to put it out again, Nox. Lovely."]
    }
  ]
}
```

- `grantsSpell` ist der Zauber, den die Lektion über [`sb-spells`](/modules/sb-spells) beibringt, unter dem spieleigenen Namen.
- `theory` ist das, was der Professor in einer selbstlaufenden Stunde sagt, eine Zeile nach der anderen (bis zu drei).
- `"night": true` bei einem Fach heißt, dass es nur während der Sperrstunde unterrichtet wird (Astronomie).

Ab Werk bekommst du Zauberkunst, Verteidigung gegen die dunklen Künste, Verwandlung, Zaubertränke, Kräuterkunde, Geschichte der Zauberei, Fliegen, Astronomie und die Wahlfächer Pflege magischer Geschöpfe, Arithmantik und Wahrsagen. Wahlfächer öffnen sich im dritten Jahrgang, und Schüler wählen sie mit `/enroll`. Füg ein Fach hinzu und gib ihm einen Ort in `places.json` (oder nimm `/place set` bzw. `/place use`).

Die Fach-IDs sind dieselben, die Jobs in ihren Voraussetzungen nutzen, `"newts": { "defence": "E" }` meint also das Fach `defence`.

## Config

`config/school.json`:

| Einstellung | Standard | Was sie macht |
| --- | --- | --- |
| `sorting` | `"random"` | `random`: Der Hut entscheidet bei der Erstellung. `quiz`: Der Hut stellt im Editor [seine Fragen](#the-sorting-hat-s-questions) und entscheidet anhand der Antworten. `choice`: Spieler wählen im Editor. `staff`: Ein Professor teilt sie mit `/sortplayer` ein. |
| `sortingQuiz.questions` | `6` | Bei `quiz` die Anzahl der Fragen, die der Hut für jeden neuen Charakter zufällig aus `sorting.json` zieht. Bei `0` stellt er alle Fragen. |
| `sortingQuiz.shuffle` | `true` | Bei `quiz` werden die Fragen und Antworten jedes Mal neu gemischt. |
| `allowMatureStudents` | `false` | Lässt neue Charaktere die Schule überspringen und als Absolventen starten. |
| `studentAllowance` | `"5s"` | Taschengeld für Schüler... |
| `allowanceMinutes` | `15` | ...so oft ausgezahlt. |
| `graduation.minYear` | `7` | Jahrgang, den sie für den Abschluss erreichen müssen. |
| `graduation.minNewtPasses` | `0` | Bestandene UTZ, die für den Abschluss nötig sind. |
| `progression.mode` | `"auto"` | `auto`: Schüler rücken von selbst auf. `staff`: nur über `/advanceyear`. |
| `progression.classesPerYear` | `4` | Stunden, die ein Schüler besucht, bevor er einen Jahrgang aufrückt. |
| `progression.autoExams` | `true` | ZAGs und UTZ nach den beherrschten Lektionen benoten. |
| `progression.autoGraduate` | `true` | Nach dem siebten Jahrgang automatisch den Abschluss machen. |
| `progression.leaveFromYear` | `5` | Jahrgang, ab dem `/leaveschool` geht. `0` schaltet es ab. |
| `maxPointsPerAward` | `50` | Die meisten Punkte, die ein `/points` geben oder abziehen kann. |
| `day.enabled` | `true` | Der Zyklus des Schultags. Aus: Unterricht nur, wenn das Team ihn hält. |
| `day.classMinutes` | `15` | Ein Stundenslot, von Glocke zu Glocke. |
| `day.walkMinutes` | `3` | Zeit zum Hinlaufen nach der Glocke, bevor die Stunde beginnt. |
| `day.blocks` | siehe oben | Die Blöcke des Tages, der Reihe nach. `{ "type": "classes", "count": 5, "from": "08:00", "meal": "breakfast" }` oder `{ "type": "lunch" \| "free" \| "curfew", "minutes": 30, "from": "12:00" }`. `from` ist die Uhrzeit im Spiel, zu der der Block beginnt. |
| `day.startsAt` | `"00:00"` | Echte Uhrzeit, zu der ein Zyklus beginnt. |
| `day.syncGameClock` | `true` | Spieluhr und Tische in der Großen Halle nach dem Schultag richten. |
| `day.pairings` | G+S, H+R | Häuser, die sich Stunden teilen. |
| `day.sectionsPerRoom` | `2` | Gruppen (desselben Jahrgangs), die ein Klassenzimmer gleichzeitig aufnimmt. |
| `day.autoLessons` | `true` | Stunden laufen von selbst, wenn kein Professor sie übernimmt. |
| `day.duelingTable` | `true` | Den Duelliertisch in Verteidigungsstunden mit Zauber ausfahren. |
| `timetable` | `[]` | Zusätzliche Stunden zu festen Zeiten, in der lokalen Zeit des Servers. |
| `classes.attendancePoints` | `5` | Hauspunkte für jeden Schüler, der bis zum Ende bleibt. |
| `classes.latePoints` | `0` | Stattdessen Punkte für Zuspätkommende. Negativ zieht Punkte ab. |
| `classes.lateAfterMinutes` | `2` | Minuten nach Stundenbeginn, ab denen jemand zu spät ist. |
| `classes.minPresence` | `0.6` | Anteil der Stunde, den ein Schüler im Raum verbringen muss. |
| `classes.seats` | `40` | Schüler pro Stunde. `0` heißt keine Grenze. |
| `classes.attendInRoom` | `true` | `/attend` geht nur im Klassenzimmer (sobald es gesetzt ist). |
| `classes.reminderMinutes` | `5` | Vorwarnung vor einer festen `timetable`-Stunde. `0` schaltet sie ab. |
| `learning.practice` | `true` | Zauber müssen nach der Theorie geübt werden. |
| `learning.practiceCooldownSeconds` | `60` | Zeit zwischen Übungsversuchen. |
| `learning.studyMinutes` | `3` | Wie lange `/study` dauert. |
| `learning.studyCooldownMinutes` | `20` | Zeit zwischen zwei `/study`-Runden. |
| `guidance.auto` | `true` | Schüler bekommen bei jeder Glocke, zum Mittagessen und zur Sperrstunde die goldene Route. |
| `curfew.graceMinutes` | `5` | Minuten nach Beginn der Sperrstunde, bevor jemand nicht im Bett ist. |
| `curfew.autoPoints` | `0` | Punkte, die das Schloss fürs Nicht-im-Bett-Sein abzieht, einmal pro Nacht. `0` überlässt das den Vertrauensschülern. |
| `hourglasses.enabled` | `true` | Die Stundengläser in der Empfangshalle folgen den Punkten des Servers. |
| `hourglasses.gameAwards` | `"refuse"` | Die spieleigenen Punktevergaben ablehnen (`refuse`) oder zählen (`count`). |
| `transcripts.readers` | `["auror", "mlep", "ministry"]` | Jobs, die im Dienst bei jedem `/transcript` nutzen können. Chefs jedes Jobs können das auch. |
| `transcripts.notify` | `true` | Dem Charakter Bescheid sagen, wenn seine Akte abgerufen wird. |
| `prefects.roles` | `["prefect", "head_student"]` | Schulämter, die als Vertrauensschüler zählen. |
| `prefects.maxPoints` | `5` | Die meisten Punkte, die ein Vertrauensschüler auf einmal geben oder abziehen kann. |

Ein festes Extra im Stundenplan sieht so aus. Füg `years` hinzu für eine Stunde, die nur manche Jahrgänge haben:

```json
{ "day": "saturday", "time": "18:00", "subject": "flying", "room": "the Quidditch pitch", "years": [1] }
```

In `config/places.json` stehen die [Orte](#setting-up-the-classrooms): `label`, `position` (oder `null`), `yaw`, `radius` in Metern, `region`, der spieleigene Raumname, und `volume`, die Form des Raums (Klassenzimmer und Gemeinschaftsräume kommen mit beidem).

## Befehle

| Befehl | Wer |
| --- | --- |
| `/school` | Schüler: deine Akte, was bereit zum Üben ist, und besuchte Stunden. |
| `/timetable` | Die Uhrzeit in Hogwarts, deine Gruppe und deine nächsten Stunden. |
| `/nextclass [off\|on\|<place>]` | Schüler: die goldene Route zur nächsten Stunde (oder zu einem Ort). |
| `/pointme` | Schüler: in welche Richtung es zur nächsten Stunde geht. |
| `/attend [subject]` | Schüler: in einer laufenden Stunde Platz nehmen. |
| `/practice [spell]` | Schüler: einen Zauber üben, dessen Theorie du hast. |
| `/study <subject>` | Schüler: eine Lektion in der Bibliothek nachholen. |
| `/leaveschool confirm` | Schüler ab dem fünften Jahrgang: Hogwarts früher verlassen. |
| `/subjects`, `/enroll <subject>` | Schüler: Fächer ansehen und belegen. |
| `/sort <house>` | Schüler, nur mit `"sorting": "choice"`. |
| `/showrecord <id>` | Alle: jemandem deine Hogwarts-Akte geben. |
| `/transcript <id>` | Team, Chefs von Jobs und `transcripts.readers` im Dienst. |
| `/outofbed` | Vertrauensschüler und `school.teach`: wer nach der Sperrstunde unterwegs ist. |
| `/housepoints` | Alle: der Punktestand. |
| `/housecup` | Alle: der aktuelle Stand und frühere Sieger. |
| `/prefect <id> <+/-n> <reason>` | Vertrauensschüler. |
| `/detention <id> <reason>` | Vertrauensschüler und `school.teach`. |
| `/detention clear <id>` | `school.teach` |
| `/class start <subject> [lesson]`, `/class end <subject> [pass]`, `/class list` | `school.teach` |
| `/points <id> <+/-n> <reason>` | `school.points` |
| `/passlesson <id> <subject> <lesson>` | `school.teach` |
| `/exam <id> owl\|newt <subject> <grade>` | `school.exam` |
| `/advanceyear <id>`, `/graduate <id>` | `school.teach` |
| `/sortplayer <id> <house>` | `school.teach` |
| `/schoolrole <id> add\|remove <role>` | `school.teach` |
| `/place set <id> [radius]`, `/place clear <id>`, `/place list`, `/place here` | `school.places` |
| `/housecup end` | `school.housecup` |

`<id>` ist eine Sitzungsnummer (aus `/id`) oder eine Spell-Box-ID.

## Für Entwickler

```ts
import { getSchool } from '@spellbox/sdk';

const school = getSchool();
school?.awardPoints(player, 10, 'won the duelling club');
school?.guide(player, 'next');            // the gold route to their next class
const record = await school?.transcript(citizenId);
```

Es löst `player:sorted`, `player:lessonPassed`, `player:examRecorded`, `player:yearAdvanced`, `player:graduated`, `school:classStarted`, `school:classEnded` und `school:houseCupWon` auf dem gemeinsamen Bus aus.

Schultag, nächste Stunden, Routen, Orte und Akten gibt es auch in der API, du könntest also einen richtigen Stundenplan-Bildschirm, ein Aktenarchiv des Ministeriums oder einen Pokalraum darauf bauen. Alles steht auf der [School-API-Seite](/api/school).

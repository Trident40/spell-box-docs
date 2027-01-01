---
source: 4abad7a456
---

# Die Module

Spell-Box besteht aus sechzehn Ressourcen. Eine ist der Kern, die anderen fünfzehn setzen darauf auf. Lass alle laufen, um alles zu bekommen, oder such dir aus, was du willst.

<div class="cards">
  <a class="card" href="./sb-core"><b>sb-core</b><span>Das Herzstück. Konten, Charaktere, Geld, die Datenbank und die API. Pflicht.</span></a>
  <a class="card" href="./sb-ui"><b>sb-ui</b><span>Das HUD (Gesundheit, Atem, Geldbeutel, Uhr, die laufende Stunde), Benachrichtigungen, Menüs, Texteingabe und Fortschrittsbalken.</span></a>
  <a class="card" href="./sb-login"><b>sb-login</b><span>Das Schlosstor: Anmeldung, Registrierung und das PIN-Feld.</span></a>
  <a class="card" href="./sb-characters"><b>sb-characters</b><span>Charakterauswahl und der Spiegel-Editor.</span></a>
  <a class="card" href="./sb-school"><b>sb-school</b><span>Die Einteilung, Unterricht, Hauspunkte, Prüfungen und der Abschluss.</span></a>
  <a class="card" href="./sb-sorting"><b>sb-sorting</b><span>Der Sprechende Hut wählt das Haus per Zufall, mit Fragen oder nach Wunsch. Eine Einkaufsliste ist optional.</span></a>
  <a class="card" href="./sb-spells"><b>sb-spells</b><span>Welche Zauber jeder Charakter kennt, und das Sperren der übrigen.</span></a>
  <a class="card" href="./sb-jobs"><b>sb-jobs</b><span>Dienst, Lohn, die Jobbörse des Ministeriums und Chefs.</span></a>
  <a class="card" href="./sb-gringotts"><b>sb-gringotts</b><span>Die Bank: Einzahlungen, Abhebungen, Überweisungen, Kontoauszüge.</span></a>
  <a class="card" href="./sb-inventory"><b>sb-inventory</b><span>Der Ranzen: Gegenstände, Kleidung, eine Schnellleiste, Koffer und Truhen.</span></a>
  <a class="card" href="./sb-leveling"><b>sb-leveling</b><span>Level 1 bis 100, verdient durch tatsächlich gespielte Zeit, mit einem richtigen Level-up-Moment.</span></a>
  <a class="card" href="./sb-billboards"><b>sb-billboards</b><span>Schilder, Plakate und Live-Tafeln überall in der Welt, vom Team mit einem Geisterumriss platziert.</span></a>
  <a class="card" href="./sb-owlpost"><b>sb-owlpost</b><span>Schreib überall Briefe und verschick Pakete im Eulenpostamt.</span></a>
  <a class="card" href="./sb-mirrors"><b>sb-mirrors</b><span>Namen austauschen, Nachrichten hinterlassen und schriftlich miteinander sprechen.</span></a>
  <a class="card" href="./sb-ministry"><b>sb-ministry</b><span>Apparier- und Besenlizenzen sowie Handelserlaubnisse ausstellen und prüfen.</span></a>
  <a class="card" href="./sb-shops"><b>sb-shops</b><span>Theken zum Kaufen und Verkaufen: Läden des Ministeriums, Läden, die ein Job betreibt, und Geschäftsräume, die Spieler mit einer Urkunde kaufen.</span></a>
  <a class="card" href="./sb-3rdeye"><b>sb-3rdeye</b><span>Halte die linke Alt-Taste, schau jemanden oder etwas an und wähl, was du tun willst. Interaktionen zwischen Spielern inklusive.</span></a>
  <a class="card" href="./sb-auror"><b>sb-auror</b><span>Auroren und die Streife: Incarcerous, Durchsuchungen, Zellen, Askaban, Geldstrafen, Haftbefehle und Strafregister.</span></a>
  <a class="card" href="./sb-admin"><b>sb-admin</b><span>Das Team-Menü (F7) und ein Web-Panel: Bans, Verwarnungen, Meldungen, Zuschauen, Noclip, eine Live-Konsole und Team-Rollen.</span></a>
</div>

## Was passiert, wenn ich eins weglasse?

Alles außer `sb-core` ist optional, und die anderen sind so geschrieben, dass sie klarkommen, wenn ein Nachbar fehlt.

| Ohne | Verlierst du | Gut zu wissen |
| --- | --- | --- |
| `sb-ui` | HUD (Gesundheit, Atem, Geldbeutel, Uhr, Tracker), Hinweise, Menüs, Eingaben und Fortschrittsbalken. | Wer ein Menü öffnet, bekommt nach zwei Minuten `null` zurück. `sb-jobs`, `sb-gringotts` und `sb-shops` benötigen eine Ressource namens `sb-ui` zum Starten. Behalte bei einer eigenen Oberfläche Namen und Export bei. |
| `sb-login` | Die Anmeldeseite. | Setz auch `accounts.login` in `core.json` auf `false`, sonst haben Spieler nichts, womit sie sich anmelden können. |
| `sb-characters` | Charakterauswahl und den Editor. | Du brauchst *irgendetwas*, um einen Charakter zu wählen. Schreib dein eigenes gegen `sb.characters`. |
| `sb-school` | Alles rund um Hogwarts. | Setz `characters.startingStage` auf `"graduate"` für einen Server nur für Erwachsene. |
| `sb-sorting` | Der Sprechende Hut, `/sort`, `/supplies` | Neue Schüler haben noch kein Haus. Nutze `/sortplayer` oder eine eigene Zeremonie. |
| `sb-spells` | Das Verfolgen und Sperren von Zaubern. | Jeder kann alles zaubern, und der Unterricht bringt keine Zauber mehr bei. |
| `sb-jobs` | Dienst, Lohn, die Jobbörse, Chef-Werkzeuge. | Jobs gibt es als Daten weiterhin im Kern, `player.setJob` funktioniert also noch. |
| `sb-gringotts` | Bankbefehle und Schalterseite. | Die Guthaben in den Verliesen bleiben erhalten, nur der Schalter fehlt. |
| `sb-inventory` | Den Ranzen-Bildschirm, Kleidung, Verstecke und `/give`. | Gegenstände gibt es weiterhin, und sie lassen sich über die API benutzen. |
| `sb-leveling` | Level, die XP-Leiste, `/level` und den Level-up-Moment. | Jeder zählt als Level 1, Jobs mit einem höheren `requires.level` sind also unerreichbar. |
| `sb-billboards` | Tafeln in der Welt und `/billboard`. | Sonst nutzt es nichts. Aufgestellte Tafeln bleiben gespeichert, bis es wieder da ist. |
| `sb-owlpost` | Briefe und Paketabholung. | Gespeicherte Briefe und Pakete warten, bis das Modul wieder läuft. |
| `sb-mirrors` | Namen austauschen, Nachrichten hinterlassen und schriftlich miteinander sprechen. | Anrufe enden. Kontakte und Nachrichten bleiben gespeichert. |
| `sb-ministry` | Apparier- und Besenlizenzen sowie Handelserlaubnisse ausstellen und prüfen. | Die Einträge bleiben gespeichert, das Register ist nicht verfügbar. |
| `sb-shops` | Ladentheken, Kassen, Urkunden und `/shop`. | Sonst braucht es nichts. Läden, Waren und Kassen bleiben gespeichert, bis es wieder da ist. |
| `sb-3rdeye` | Das Auge und die eingebauten Spieleroptionen (vorstellen, Papiere, Münzen, Gegenstände, Jobangebote, Hauspunkte). | `/give`, `/hire`, `/prefect` und die anderen Befehle erledigen weiterhin dieselben Aufgaben. Ressourcen, die Optionen ans Auge hängen, lassen sie weg, wenn `getThirdEye()` `undefined` ist. |
| `sb-auror` | Die Strafverfolgung: Fesseln, die Aurorenzentrale, Zellen, Askaban, Geldstrafen, Haftbefehle und Strafregister. | Die Jobs bei den Auroren und der Streife gibt es weiterhin, und sie werden bezahlt, nur verhaften können sie niemanden. Andere Ressourcen prüfen zuerst `getAuror()`. |
| `sb-admin` | Das Team-Menü, das Web-Panel, Bans, Verwarnungen, Meldungen und die Team-Befehle auf dieser Seite. | Du musst deine Spell-Box-ID von Hand in `permissions.owners` eintragen, und Rollen lassen sich nur noch über die Datenbank vergeben. |

## Wer braucht wen

Jedes Modul hängt von `sb-core` ab. Darüber hinaus:

- Alles, was ein Menü oder einen Fortschrittsbalken öffnet, will `sb-ui` zum Zeichnen.
- `sb-jobs`, `sb-gringotts` und `sb-shops` haben eigene Seiten im Spell-Box-Stil und brauchen `sb-ui`. Sie starten automatisch danach.
- `sb-school` bringt Zauber über `sb-spells` bei, wenn es da ist.
- Die Spieleroptionen von `sb-3rdeye` stützen sich auf `sb-inventory`, `sb-jobs` und `sb-school`, und jede taucht nur auf, wenn das Modul läuft, das sie braucht.
- `sb-jobs` zahlt Löhne ins Verlies, egal ob `sb-gringotts` läuft oder nicht.
- `sb-shops` füllt Regale aus dem Ranzen von `sb-inventory`, nimmt Zahlungen über die Konten von `sb-gringotts` aus dem Verlies, betreibt Fachgeschäfte über Jobs aus `sb-jobs` und hängt seine Theken ans Auge von `sb-3rdeye` (`/shop` funktioniert auch ohne).
- `sb-billboards` füllt Hauspokal-Tafeln aus `sb-school`, wenn es da ist.
- `sb-auror` hängt seine Optionen an `sb-3rdeye`, durchsucht über `sb-inventory`, nimmt Geldstrafen über `sb-gringotts` aus dem Verlies, hängt Fahndungsplakate an Tafeln von `sb-billboards` und schreibt ins Log von `sb-admin`, jeweils nur, wenn das Modul läuft.

Keins davon importiert Code eines anderen. Wo eins ein anderes nutzt, läuft das über die öffentliche API, und es prüft zuerst, ob es da ist, genauso wie es [deine Ressourcen tun sollten](/build/your-first-resource#using-the-other-modules).

## Jedes Modul hat seine eigene Config

Module mit Einstellungen legen beim ersten Start einen `config/`-Ordner in ihrem eigenen Ressourcenordner an. Jede Datei und jedes Feld steht in der [Config-Referenz](/reference/config).

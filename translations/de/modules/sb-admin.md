---
source: 926e16cca2
---

# sb-admin

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span><span class="tag staff">Team</span></div>

Alles, was dein Team braucht, an zwei Orten: ein Menü im Spiel (**F7**) und ein Web-Panel im Browser. Bans, Verwarnungen, Kicks, Notizen, Spielermeldungen, Charaktere bearbeiten (Schuljahr, Haus, Prüfungen, Job, Name und mehr), Zuschauen, Noclip, eine Live-Konsole, Teamrollen und Serverneustarts. Alles landet in einer Historie pro Spieler, damit wer als Nächstes Schicht hat sehen kann, was vorher passiert ist.

## Das Team-Menü

Drück **F7** oder tipp `/admin`. Links geht ein Panel mit sechs Reitern auf. Die Team-Oberfläche ist auf Englisch, deshalb stehen die Namen hier so, wie du sie siehst:

| Reiter | Was drauf ist |
| --- | --- |
| **Start** | Schalter für Noclip, Unsichtbar, Gottmodus und Sitzungsnummern über Köpfen. Heile dich, teleportiere dich zur Kartenmarkierung oder kopiere deine Position. **Wartende Meldungen** zeigt die drei neuesten offenen Meldungen, jeweils mit *Übernehmen*. |
| **Players** | Alle, die online sind, mit Ping und Job. Klick auf jemanden, um seine Karte zu öffnen. |
| **Meldungen** | Was Spieler mit `/report` gesendet haben. Übernimm eine Meldung, damit Team und Spieler Bescheid wissen. Schließe sie mit einer Notiz ab, dann wird der Spieler erneut informiert. |
| **History** | Jeder Ban, jede Verwarnung, jeder Kick, jede Notiz und jede Charakteränderung, durchsuchbar. Es gibt einen Filter für Bans, die noch laufen. |
| **Log** | Was der Rest des Teams gerade macht, live. |
| **Server** | Ankündigungen, geplante Neustarts, Spielzeit und Wetter. |

Mit `1` bis `6` wechselst du den Reiter, `/` öffnet die Spielersuche. **Esc** verlässt erst das aktive Textfeld und schließt beim zweiten Mal das Menü. Das Menü skaliert auch bei 1440p und 4K richtig.

Die Spielerkarte sitzt neben dem Menü. Oben sind die Knöpfe: Nachricht, hingehen, herholen, zurückschicken, zuschauen, einfrieren und heilen, dann alles zum [Bearbeiten des Charakters](#editing-a-character), dann verwarnen, kicken, bannen und Notiz. Darunter stehen die Details (Spell-Box-ID, Ping, Karte, Charakter, Geld, Schulakte, Stufe, Zauber, IP und Position) und seine komplette Historie.

Knöpfe erscheinen nur für das, was deine Rolle darf. Ein Moderator sieht zum Beispiel keinen Ban-Knopf.

### Was der Spieler sieht

- **Verwarnungen** sind nicht nur eine Chatzeile. In der Mitte seines Bildschirms erscheint eine Box, er muss sie ein paar Sekunden aushalten (`warns.holdSeconds`) und auf *Verstanden* klicken. War er offline, wartet sie beim nächsten Beitritt auf ihn. Die Historie zeigt, ob er sie gesehen hat.
- **Einfrieren** stoppt seine Bewegung und zeigt oben auf seinem Bildschirm eine kleine Leiste, damit er weiß, warum.
- **Ankündigungen** und **Team-Nachrichten** erscheinen oben auf dem Bildschirm und landen im Chat.
- **Kicks** und **Bans** zeigen den Grund auf dem Trennungsbildschirm des Spiels. Ein Ban zeigt außerdem seine ID, wann er endet, und deinen Link für Einsprüche, falls du einen gesetzt hast.

All das wird in die [Sprache](/core/languages) des Spielers übersetzt. Die Team-Seite ist auf Englisch.

### Zuschauen

Deine Kamera gleitet hinter dem Spieler her, wohin er auch geht. **Rücktaste** (oder noch einmal `/spectate`) beendet es und setzt dich zurück, wo du warst. Während du zuschaust, kann dich niemand sehen.

### Noclip

**F8** oder `/noclip`. Flieg durch Wände:

| Taste | Macht |
| --- | --- |
| W A S D | In Blickrichtung der Kamera bewegen |
| Leertaste | Hoch |
| Strg | Runter |
| Shift | Schnell |
| Alt | Langsam |

Solange es an ist, sieht dich niemand, niemand stößt gegen dich und nichts tut dir weh. Schaltest du es aus, wirst du auf dem Boden unter dir abgesetzt.

F7 und F8 lassen sich in der Steuerung des Spiels ändern (unter dem Namen deines Servers).

## Das Web-Panel

Das Web-Panel läuft direkt in sb-admin. Es gibt nichts weiter zu installieren.

**Anmelden:** Tipp `/panel` im Spiel. Du bekommst einen Einmal-Link im Chat (und in deiner Zwischenablage). Öffne ihn im Browser und du bist drin, ohne Passwörter, um die du dich kümmern musst. Beim allerersten Mal, bevor irgendwer eine Rolle hat, tipp stattdessen `sbadmin web` in die Serverkonsole. Das gibt dir einen Code mit vollem Zugriff.

**Erreichbar machen:** Es lauscht auf Port **40125**. Öffne diesen Port auf deinem Rechner (TCP), oder stell es hinter einen Reverse-Proxy und setz `web.publicUrl`, damit die Links auf die richtige Adresse zeigen.

| Seite | Was drauf ist |
| --- | --- |
| **Dashboard** | Spieler online, ein Spielerdiagramm über 24 Stunden, der Höchststand, Arbeitsspeicher, CPU, offene Meldungen, laufende Bans und die letzten Team-Aktionen. |
| **Players** | Alle, die online sind. Klick auf jemanden für dieselbe Karte wie im Spiel. Die Suche findet auch Offline-Konten, so kannst du jemanden bannen oder eine Notiz anlegen, der gerade nicht da ist. |
| **Reports** | Dasselbe wie im Spiel, mit einem Live-Zähler in der Seitenleiste. |
| **History** | Jeder Ban, jede Verwarnung, jeder Kick, jede Notiz und jede Charakteränderung. |
| **Live console** | Das Serverlog in Echtzeit und ein Feld, um Konsolenbefehle auszuführen (braucht `admin.console`). |
| **Staff activity** | Wer was gemacht hat, aus dem Spiel, dem Panel oder der Konsole. |
| **Staff roles** | Wer welche Rolle hat. Rollen vergeben oder wegnehmen (braucht `admin.roles`). |
| **Server** | Ankündigen, in ein paar Minuten neu starten, alle kicken, Spielzeit und Wetter. |

Übersicht, Meldungszähler und Live-Konsole erhalten Änderungen direkt im Browser, die Kennzahlen alle 10 Sekunden. Ständiges Abfragen entfällt.

Die **Live-Konsole** filtert nach Stufe und Text, ergänzt Befehle mit **Tab** und behält den Befehlsverlauf beim Neuladen. Scrollst du hoch, erscheint eine Schaltfläche für neue Zeilen, ohne dich zurückzusetzen. Im ganzen Panel springt `/` zur Suche, **Alt+1** bis **Alt+8** wechseln die Seite.

Eine Sitzung dauert `web.sessionHours` Stunden (12). Alle 15 Sekunden prüft das Panel `admin.panel`. Beim Entzug dieser Rolle endet der Zugriff bei der nächsten Prüfung. Dabei und beim Abmelden schließen sich die jeweiligen Livestreams sofort. Anmeldeversuche sind pro IP begrenzt. Nur mit `admin.ban` siehst du IPs und Hardware-IDs.

### So schützt sich das Panel

- Das Panel prüft `Origin` und `Sec-Fetch-Site` und weist Anfragen fremder Websites ab. So kann keine fremde Seite die Sitzung eines Teammitglieds nutzen.
- Änderungen müssen als JSON kommen (sonst `415`). Über 64 KB Nutzlast führen zu `413`. Pro Sitzung sind 120 Änderungen je Minute erlaubt, danach folgt `429` mit `Retry-After`.
- Jede Antwort enthält strengere Sicherheitsheader. Beginnt `web.publicUrl` mit `https://`, bekommt das Sitzungscookie das Attribut `Secure` und das Panel sendet HSTS.
- Das Panel vertraut `X-Forwarded-For` nur, wenn `web.publicUrl` gesetzt ist und die Anfrage vom selben Rechner kommt (deinem Reverse-Proxy). Sonst verwendet es die direkt sichtbare Adresse.
- Die Dateien des Panels werden mit ETag zwischengespeichert und mit Brotli oder gzip komprimiert übertragen. So öffnet es sich auch bei langsamer Verbindung schnell.

::: details Für alle, die mit der Panel-API arbeiten
Der Livestream sendet beim Verbinden `hello`, dann `logs` (mehrere Konsolenzeilen statt einer mit `log`), `stats` (Kennzahlen alle 10 Sekunden) und `counts` (offene Meldungen). `GET /api/counts` liefert dieselben Zähler, `GET /api/dashboard?points=N` ergänzt die letzten `N` Punkte des Spielerdiagramms. Im Spiel enthalten die Callbacks `sb-admin:open` und `sb-admin:refresh` jetzt `latestReports`.
:::

## Einen Charakter bearbeiten

Öffne die Karte von jemandem, und ihre Mitte dreht sich ganz um seinen Charakter. Das klappt bei jedem, der einen Charakter im Spiel hat, aus dem F7-Menü oder dem Web-Panel.

| Gruppe | Knöpfe | Berechtigung |
| --- | --- | --- |
| **Character** | Name und Details (Vor- und Nachname, Hexe oder Zauberer, Geburtsdatum, Nationalität). Charakterauswahl speichert und schickt ihn zurück zu seiner Charakterliste. | `admin.character` |
| **Hogwarts** | Jahrgang (1 bis 7), Haus (oder uneingeteilt), Abschluss / Zurück nach Hogwarts, Prüfungen (jede ZAG oder UTZ setzen oder löschen), Hauspunkte, Schulamt (Vertrauensschüler, Schulsprecher, Quidditch-Kapitän oder eines, das du eintippst) | `admin.school` |
| **Magic** | Zauber (einen beibringen oder wegnehmen), Stufe (eine Stufe setzen oder EP geben oder abziehen) | `admin.spells`, `admin.level` |
| **Work** | Job (jeder Job in `jobs.json`, jeder Rang), Job entfernen, Im Dienst / Außer Dienst, Gruppe (erscheint, wenn du Gangs eingerichtet hast) | `admin.jobs` |
| **Money & items** | Geld (geben, nehmen oder ein Konto auf einen Betrag setzen), Gegenstand (geben oder nehmen) | `admin.money`, `admin.items` |

Das sind Team-Eingriffe, also stehen die Regeln der Schule und der Jobs nicht im Weg. Du kannst einen Zweitklässler in den sechsten Jahrgang setzen, einen UTZ für jemanden eintragen, der ihn nie abgelegt hat, einen Absolventen zurück in die Schule schicken oder einen Erstklässler zum Auror machen. Ein paar Dinge gelten trotzdem: Der Rang eines Jobs muss existieren, Namen folgen denselben Regeln wie im Charakter-Editor, und Hauspunkte gehen nur an eingeteilte Schüler (sie zählen für den Hauspokal).

Was jede Änderung im Hintergrund macht:

- **Jahrgang** stellt seinen Unterricht auf die Fächer des neuen Jahrgangs um und startet die Zählung der Stunden bis zum nächsten Jahrgang neu. Bei einem Absolventen ändert es nur den letzten Jahrgang in seiner Akte.
- **Abschluss** beendet seinen Unterricht und seine Schulämter, genau wie das Verlassen der Schule über sb-school. **Zurück nach Hogwarts** macht ihn wieder zum Schüler im Jahrgang aus seiner Akte. Job und Geld bleiben, wie sie sind.
- **Haus** läuft über die Einteilung, also bekommt alles, was auf `player:sorted` hört, davon mit. Punkte, die er verdient hat, bleiben bei seinem alten Haus.
- **Job entfernen** setzt ihn auf den Standardjob zurück (`jobs.default` in core.json, ab Werk `unemployed`).
- **Stufe setzen** überspringt Belohnungen für Stufenaufstiege. EP geben spielt den Stufenaufstieg ganz normal ab.

Bei den meisten Änderungen bekommt der Spieler einen kleinen Hinweis auf dem Bildschirm ("Ein Teammitglied hat dich in den 4. Jahrgang versetzt"), in seiner eigenen Sprache. Zauber, Hauspunkte und EP sagen ihm ohnehin selbst Bescheid.

Jede Änderung wird doppelt festgehalten. Sie erscheint live im Reiter **Log**, und sie wird in der Akte des Spielers als **Edit** mit einer `E-`-ID gespeichert, mit dem Zustand vorher und nachher (`year 2 → 6`, `Unemployed → Auror · Head Auror`). Damit ist sie auch nach einem Neustart noch da, steht auf seiner Karte neben Verwarnungen und Bans, und der Reiter History kann auf reine Änderungen filtern.

## Bans

```
/ban 4 3d Duping Galleons through the satchel
/ban SB-7KQ2MX perm Hacking
/unban B-7KQ2MX Appeal accepted
```

Zeiten sind `30m`, `6h`, `3d`, `2w`, `1mo` oder `perm`. Du kannst jemanden, der offline ist, über seine Spell-Box-ID bannen, aus dem Chat oder über die Suche im Web-Panel.

Jeder Ban, jede Verwarnung, jeder Kick, jede Notiz und jede Charakteränderung bekommt eine kurze ID: `B-` für Bans, `W-` Verwarnungen, `K-` Kicks, `N-` Notizen, `E-` Änderungen. Spieler nennen sie bei einem Einspruch, und `/unban` nimmt sie.

Bans hängen am Spell-Box-Konto. Mit `bans.matchHardware` an (Standard) hängen sie auch an der Hardware-ID des PCs, ein frisches Konto hilft also nicht. Taucht ein gebannter Spieler mit einem neuen Konto auf, wird dieses Konto dem Ban hinzugefügt. `bans.matchIp` macht dasselbe mit IP-Adressen. Das ist standardmäßig aus, weil sich Leute Wohnungen, Uni-Netze und Mobilfunkanbieter teilen.

Der Serverbesitzer kann von niemand anderem gekickt, gebannt oder eingefroren werden.

## Meldungen

Jeder Spieler kann tippen:

```
/report someone is flying a broom through the library
/report 4 keeps casting Depulso at people in Hogsmeade
```

Eine Zahl am Anfang bezeichnet den betreffenden Spieler. Das Team sieht die Meldung sofort in beiden Panels. Ist niemand online, wartet sie gespeichert unter Meldungen und auf Start unter **Wartende Meldungen**. Wer sie eingereicht hat, erfährt von der Übernahme. Geschlossene Meldungen lassen sich kein zweites Mal schließen. Eine Wartezeit (`reports.cooldownSeconds`) verhindert Spam.

## Neustarts

`/restartin 15` (oder der Reiter Server) zählt herunter und warnt alle auf dem Bildschirm zu den Minuten in `restarts.warnAt`. Bei null werden alle gespeichert, und mit `restarts.exit` an stoppt der Serverprozess, damit dein Hoster oder Prozessmanager ihn wieder hochfährt. `/restartin cancel` bläst es ab.

Für tägliche Neustarts trag Uhrzeiten in `restarts.times` ein, etwa `["06:00", "18:00"]` (nach der Uhr des Servers).

## Rollen

Rollen stehen in `core.json` von sb-core ([Berechtigungen](/core/permissions)). Ab Werk:

- `owner` und `admin` dürfen hier alles.
- `moderator` deckt den Alltag ab: das Menü, Spieler, Kick, Verwarnung, Notizen, Historie, Meldungen, Nachrichten, Zuschauen, Einfrieren, Teleport, Heilen, Noclip und IDs. Keine Bans, kein Geld, keine Gegenstände, keine Charakteränderungen und keine Serversteuerung.

Jede Berechtigung, die sb-admin nutzt, steht auf der [Berechtigungsseite](/reference/permissions).

## Befehle

`<id>` ist die Sitzungsnummer des Spielers (er sieht sie mit `/id`). Die meisten Befehle nehmen auch eine Spell-Box-ID. Beträge schreibt man wie `5g 3s`.

| Befehl | Berechtigung |
| --- | --- |
| `/admin` | `admin.panel` |
| `/panel` | `admin.web` |
| `/kick <id> <reason>` | `admin.kick` |
| `/warn <id> <reason>` | `admin.warn` |
| `/ban <id> <time> <reason>` | `admin.ban` |
| `/unban <ban id> [reason]` | `admin.ban` |
| `/note <id> <text>` | `admin.notes` |
| `/dm <id> <message>` | `admin.dm` |
| `/announce <message>` | `admin.announce` |
| `/goto <id>`, `/bring <id>`, `/sendback <id>` | `admin.teleport` |
| `/tp <x> <y> <z>`, `/tpm` (deine Kartenmarkierung) | `admin.teleport` |
| `/spectate [id]` | `admin.spectate` |
| `/freeze <id>` | `admin.freeze` |
| `/heal [id]` | `admin.heal` |
| `/invisible`, `/god` | `admin.ghost` |
| `/ids` | `admin.ids` |
| `/settime <hour> [minute]`, `/setweather <name>` | `admin.world` |
| `/restartin <minutes> [reason]`, `/restartin cancel` | `admin.server` |
| `/givemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/takemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/setmoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/giveitem <id> <item> [count]` | `admin.items` |
| `/takeitem <id> <item> [count]` | `admin.items` |
| `/setyear <id> <1-7>` | `admin.school` |
| `/sethouse <id> <house or none>` | `admin.school` |
| `/setstage <id> student\|graduate` | `admin.school` |
| `/setexam <id> owl\|newt <subject> <O\|E\|A\|P\|D\|T\|none>` | `admin.school` |
| `/removejob <id>` | `admin.jobs` |
| `/setname <id> <first name> <last name>` | `admin.character` |
| `/charselect <id>` | `admin.character` |
| `/getloc [note]` | `admin.getloc` |
| `/noclip` | `admin.noclip` |
| `/report [id] <what happened>` | alle |

Geld, das das Team gibt, nimmt oder setzt, landet im Geldprotokoll als Admin-Gutschrift, -Abzug oder -Festsetzung markiert, damit man es leicht von dem unterscheiden kann, was Spieler verdient haben.

Um einen Job, eine Gruppe oder eine Stufe aus dem Chat zu setzen, gibt es weiterhin `/setjob`, `/setgang` (sb-jobs) und `/setlevel`, `/givexp` (sb-leveling). `/setjob` aus dem Chat prüft die Voraussetzungen des Jobs, die Spielerkarte nicht.

Steuert sb-school den Schultag, holt sich seine Uhr nach einem `/settime` beim nächsten Tick die Zeit zurück.

### `/getloc`

Gibt aus, wo du stehst und in welche Richtung du schaust, so geschrieben, wie Spell-Box-Configs einen Ort erwarten:

```json
"position": { "x": 1200, "y": -340, "z": 85 }, "yaw": 90
```

Es landet sofort in deiner Zwischenablage und auch in der Serverkonsole, mit deiner Notiz, falls du eine angegeben hast. So kannst du herumlaufen, Orte markieren (`/getloc owlery door`, `/getloc three broomsticks bar`) und sie später aus dem Log kopieren.

## Serverkonsole

```
sbadmin players
sbadmin kick <who> <reason>
sbadmin warn <who> <reason>
sbadmin ban <who> <time> <reason>
sbadmin unban <ban id>
sbadmin bans
sbadmin announce <text>
sbadmin restart <minutes>|cancel
sbadmin web
sbadmin role add <who> <role>
sbadmin role remove <who> <role>
```

`<who>` ist eine Spell-Box-ID, ein Kontoname oder eine Sitzungsnummer.

## Config

`config/admin.json` wird beim ersten Serverstart geschrieben. Jede Einstellung steht auf der [Config-Seite](/reference/config#sb-admin).

## Für deine eigenen Ressourcen

Ein Anticheat, ein Discord-Bot oder sonst etwas kann über die [Admin-API](/api/admin) bannen, verwarnen und die Historie lesen. Jede Team-Aktion löst außerdem [`admin:action`](/reference/events#admin) aus, und jede Meldung löst `admin:report` aus.

## Wo die anderen Team-Befehle wohnen

Team-Befehle sitzen bei dem Modul, zu dem sie gehören, du bekommst also nur die für das, was du laufen lässt:

| Für | Schau in |
| --- | --- |
| Konten: entsperren, zurücksetzen, trennen | [sb-core](/modules/sb-core#commands) |
| Schule: Unterricht, Punkte, Prüfungen, Einteilung | [sb-school](/modules/sb-school#commands) |
| Zauber: beibringen und vergessen | [sb-spells](/modules/sb-spells#commands) |
| Jobs und Gangs: `/setjob`, `/setgang` | [sb-jobs](/modules/sb-jobs#commands) |
| Der Charakterbildschirm: `/creatorspot` | [sb-characters](/modules/sb-characters#commands) |

Oder sieh sie alle auf einer Seite: [Befehle](/reference/commands).

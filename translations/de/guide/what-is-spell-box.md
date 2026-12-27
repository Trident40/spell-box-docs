---
source: 71355b862c
---

# Was ist Spell-Box?

Spell-Box ist ein Roleplay-Framework für [ArcaneMP](https://github.com/arcane-mp), die Multiplayer-Mod für Hogwarts Legacy. Du legst es in den `resources`-Ordner deines Servers und hast die Basis für einen richtigen RP-Server: Konten, Charaktere, Geld, Gegenstände, Jobs, eine Schule, eine Bank und eine API, auf der du den Rest deines Servers aufbaust.

Ich wollte etwas, das sich wirklich nach Hogwarts *anfühlt*. Deshalb fängt in Spell-Box jeder Charakter als Schüler an. Du wirst eingeteilt, gehst zum Unterricht, lernst Zauber, indem du Stunden bestehst, gewinnst (oder verlierst...) Punkte für dein Haus und legst deine ZAG und UTZ ab. Nach dem Abschluss lässt du Hogwarts hinter dir und das Erwachsenenleben beginnt: ein Job, ein Lohn, ein Verlies bei Gringotts.

Und deine Prüfungsnoten begleiten dich. Du willst Auror werden? Dann brauchst du ordentliche UTZ in Verteidigung, Zauberkunst, Zaubertränke und Verwandlung.

## Was drin ist

- **Eigene Konten.** Jeder Spieler bekommt eine feste Spell-Box-ID (zum Beispiel `SB-7KQ2MX`) und, wenn du willst, ein Vollbild-Login mit Passwort und PIN vor der Charakterauswahl. Wenn der PC kaputtgeht, sind die Charaktere trotzdem noch da.
- **Charaktere.** Mehrere pro Konto, jeder mit eigenem Aussehen, erstellt in einem Live-Charakter-Editor.
- **Schulleben.** Einteilung, ein Schultag, der von selbst läuft, ein goldener Weg zu jeder Stunde, Unterricht, der Zauber beibringt, Hauspunkte, der Hauspokal, Prüfungen und der Abschluss. Alle sieben Jahre passen in ein, zwei Tage Spielzeit.
- **Erwachsenenleben.** Jobs mit Rängen, Lohn und Dienst, eine Jobbörse, Chefs, die ihren Laden führen, Gangs, ein Gringotts-Verlies und Gegenstände in einem Ranzen.
- **Level.** Jeder Charakter steigt durch echtes Spielen von 1 bis 100 auf (AFK-Zeit zählt nicht), mit einem Level-up-Moment, auf den sich das Warten lohnt.
- **Richtiges Zauberergeld.** Galleonen, Sickel und Knuts (17 Sickel sind eine Galleone, 29 Knuts ein Sickel). Alles wird in Knuts gespeichert, damit nichts komisch gerundet wird, und jede Geldbewegung wird protokolliert.
- **Spricht die Sprache deiner Spieler.** Englisch, Deutsch, Niederländisch, Spanisch, Französisch, Italienisch, Ungarisch, Polnisch, Portugiesisch, Thai, Türkisch und Norwegisch, pro Spieler wählbar. Siehe [Sprachen](/core/languages).
- **Eine Entwickler-API, die wirklich Spaß macht.** Spieler holen, Geld geben, Job setzen, auf Events hören. Alles ist typisiert.
- **Gebaut für große Server.** MySQL / MariaDB mit Connection-Pool, gebündelten Speichervorgängen und sauberen Migrationen. 300 Charaktere speichern auf einer normalen MariaDB in deutlich unter einer Zehntelsekunde.

## Viele Ressourcen, kein großer Klumpen

Es gibt einen Kern, der das Wichtige enthält, und alles andere ist eine eigene Ressource, die darauf aufsetzt. Dir gefällt der Charakterbildschirm nicht? Tausch `sb-characters` aus. Du betreibst einen Server nur für Erwachsene? Lass `sb-school` einfach weg. Du willst dein eigenes Jobsystem? Wirf `sb-jobs` raus und schreib deins gegen dieselbe API.

| Ressource | Was sie macht |
| --- | --- |
| [`sb-core`](/modules/sb-core) | Das Herzstück: Konten, Charaktere, Geld, Gegenstände, Jobdaten, Berechtigungen, die Datenbank und die API. Alles andere braucht diese hier. |
| [`sb-ui`](/modules/sb-ui) | Das HUD (Gesundheit, Atem, Geldbeutel, Ort, Uhr und die laufende Stunde), Benachrichtigungen, Menüs, Texteingabe und Fortschrittsbalken. |
| [`sb-login`](/modules/sb-login) | Der Vollbild-Bildschirm für Anmeldung, Registrierung und PIN. |
| [`sb-characters`](/modules/sb-characters) | Charakterauswahl und der Spiegel-Editor. |
| [`sb-school`](/modules/sb-school) | Hogwarts: die Einteilung, Unterricht, Prüfungen, Hauspunkte und der Abschluss. |
| [`sb-spells`](/modules/sb-spells) | Welche Zauber jeder Charakter kennt, und das Sperren der unbekannten. |
| [`sb-jobs`](/modules/sb-jobs) | Dienst und Lohn, die Jobbörse des Ministeriums und Chefs, die ihren Arbeitsplatz führen. |
| [`sb-gringotts`](/modules/sb-gringotts) | Die Bank: Einzahlungen, Abhebungen, Überweisungen zwischen Verliesen, Kontoauszüge. |
| [`sb-inventory`](/modules/sb-inventory) | Der Ranzen (**I**): Gegenstände, Kleidung, eine Schnellleiste, Koffer, Truhen und der Boden. |
| [`sb-leveling`](/modules/sb-leveling) | Level 1 bis 100, verdient durch tatsächlich gespielte Zeit. |
| [`sb-billboards`](/modules/sb-billboards) | Schilder, Plakate, Aushänge und Live-Tafeln überall in der Welt, aufgestellt vom Team. |
| [`sb-shops`](/modules/sb-shops) | Ladentheken: Läden des Ministeriums, Läden, die ein Job betreibt, und Geschäftsräume, die Spieler mit einer Urkunde kaufen und selbst führen, mit Kasse, Personal und einer Ankaufsliste. |
| [`sb-3rdeye`](/modules/sb-3rdeye) | Halte die linke Alt-Taste und schau jemanden oder etwas an, um zu sehen, was du damit tun kannst: dich vorstellen, Papiere zeigen, Geld oder Gegenstände geben, einen Job anbieten, Hauspunkte vergeben. |
| [`sb-auror`](/modules/sb-auror) | Auroren und die Patrouille der Magischen Strafverfolgung: Incarcerous, Abführen, Durchsuchungen, Zauberstäbe, Arrestzellen, Askaban, Geldstrafen, Haftbefehle, Strafregister und Fahndungsplakate, alles aus dem Aurorenbüro. |
| [`sb-admin`](/modules/sb-admin) | Das Team-Menü (F7) und ein Web-Panel: Bans, Verwarnungen, Meldungen, Zuschauen, Noclip, eine Live-Konsole und Team-Rollen. |

Keine davon greift in den Code einer anderen. Sie reden nur über die öffentliche API und Events mit `sb-core`, und das ist genau dieselbe API, die auch deine eigenen Ressourcen bekommen.

## Wie du diese Doku liest

Kommt darauf an, wer du bist:

- **Du betreibst einen Server.** Fang mit [Installation](/guide/installation) an, dann [Die erste Stunde auf deinem Server](/guide/first-hour). Die [Config-Referenz](/reference/config) und die [Befehle](/reference/commands) sind die zwei Seiten, zu denen du immer wieder zurückkommst.
- **Du willst wissen, wie es funktioniert.** [Das große Ganze](/core/overview) und der Rest dieses Abschnitts gehen den Kern Stück für Stück durch.
- **Du baust eine Ressource.** Geh direkt zu [Deine erste Ressource](/build/your-first-resource). Der [API-Abschnitt](/api/) ist die vollständige Liste von allem, was du aufrufen kannst.

::: tip Was du brauchst
Einen ArcaneMP-Server ab Version 1.18.2, Node 22.5 oder neuer für die Server-Skripte und MySQL 8+ oder MariaDB 10.6+. Das war's.
:::

---
source: a422737257
---

# sb-core

<div class="api-meta"><span class="tag">Pflicht</span><span class="tag server">Server</span><span class="tag client">Client</span></div>

Das Herzstück von Spell-Box. Es hält Konten, Charaktere, Geld, Gegenstände, die Listen der Jobs und Gangs, Berechtigungen und die Datenbank, und es stellt die API bereit, auf der jede andere `sb-*`-Ressource (und deine) aufbaut.

Für sich allein zeichnet es nur eine Sache, die [Fehlerbox](/core/error-box), und bringt kaum eigenes Gameplay mit. Das ist Absicht: Die Bildschirme, die Schule, Löhne und Team-Werkzeuge leben jeweils in einer eigenen Ressource, damit du jede davon austauschen kannst.

Jedes Teil hat eine eigene Seite unter [So funktioniert der Kern](/core/overview). Diese Seite ist die Kurzreferenz.

## Was es macht

- Gibt jedem Spieler ein [Spell-Box-Konto](/core/accounts) und eine Sitzungsnummer und prüft sein Login.
- Lädt, speichert und erstellt [Charaktere](/core/characters) und setzt die Regeln für sie durch.
- Bewegt [Geld](/core/money) und protokolliert jede Münze.
- Verwaltet die [Gegenstandsliste](/core/items) und die Plätze jedes Charakters.
- Verwaltet die Listen der [Jobs und Gangs](/core/jobs-and-gangs) und prüft Voraussetzungen.
- Prüft [Berechtigungen](/core/permissions).
- Betreibt den [Event-Bus, Callbacks und Befehle](/core/events-and-callbacks).
- Entscheidet, [wer Maus und Tastatur hat](/core/focus-manager).
- Zeigt Skriptfehler aus jeder Ressource in einer [roten Box mit kopierbarem Bericht](/core/error-box).
- Verbindet sich mit [der Datenbank](/core/database) und führt Migrationen aus.

## Config

Vier Dateien in `sb-core/config/`. Alle Details in der [Config-Referenz](/reference/config#sb-core).

| Datei | Was drinsteht |
| --- | --- |
| `core.json` | Datenbank, der Login-Bildschirm, Sprachen, die Fehlerbox, der Serverzähler, Charakterlimits, Startgeld und Lebensphase zum Start, Geldkonten, der Standardjob, Rollen und Besitzer. |
| `items.json` | Jeder Gegenstand: Bezeichnung, Gewicht, ob er stapelbar oder benutzbar ist. |
| `jobs.json` | Jobs, ihre Ränge und ihr Lohn, und was man braucht, um sie zu bekommen. |
| `gangs.json` | Dasselbe Prinzip wie bei Jobs, für Gangs. |

`sb-core` überschreibt diese Dateien nie, wenn es sie schon gibt. Machst du eine kaputt, sagt es dir beim Serverstart genau, welches Feld falsch ist.

## Befehle

| Befehl | Wer | Macht |
| --- | --- | --- |
| `/help` | Jeder | Jeder Befehl, den du benutzen darfst, aus jeder Ressource. |
| `/id` | Jeder | Deine Sitzungsnummer und Spell-Box-ID. |
| `/me` | Jeder mit Charakter | Dein Charakter auf einen Blick. |
| `/language [code]` | Jeder | Wähl die [Sprache](/core/languages), in der Spell-Box mit dir spricht. Funktioniert auch auf dem Login-Bildschirm. |
| `/sbaccount info\|unlock\|reset\|unlink <who>` | `admin.accounts` | [Konto-Werkzeuge](/core/accounts#staff-tools). |
| `/errors` | Jeder | Öffnet das [Fehlerprotokoll](/core/error-box). **F10** macht dasselbe. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | Ein harmloser Testfehler, um die [Fehlerbox](/core/error-box) in Aktion zu sehen. |

### Serverkonsole

| Befehl | Macht |
| --- | --- |
| `spellbox save` | Speichert sofort alle aktiven Charaktere mit ungespeicherten Änderungen und meldet Anzahl und Dauer. |
| `spellbox stats` | Zeigt aktive Charaktere, Warteschlangen für Speichervorgänge und Geldprotokoll, vorgehaltene Rate-Limit-Buckets und Speicherverbrauch. |
| `spellbox players` | Listet, wer im Spiel ist, mit Sitzungsnummern. |
| `sbaccount info\|unlock\|reset\|unlink <who>` | Dieselben Konto-Werkzeuge wie im Spiel. |
| `sbcheck [session]` | Fragt das Spiel der Spieler, [was ihre Maus und Tastatur hat](/core/focus-manager#when-a-cursor-does-get-stuck-sbcheck). |
| `sberrors [ref]` | Die letzten [Fehler](/core/error-box), oder einen vollständig. |

## Meldungen in der Konsole

Neben Fehlern protokolliert sb-core kurz das Servergeschehen.

- Welcher Charakter für wen geladen wird, wann er geht und wie lange er gespielt hat.
- Warnungen bei langsamer Minutenspeicherung und [jeder langsamen Abfrage](/core/database#slow-queries).
- Die Anzahl beim Herunterfahren gespeicherter Charaktere.
- Die konkrete Ursache, wenn [MySQL unerreichbar ist](/guide/troubleshooting#sb-core-says-it-can-t-log-in-to-mysql) oder eine Migration scheitert.

Ungültige Callback-Eingaben werden mit einer kurzen Konsolenwarnung abgewiesen. Ein rotes Fehlerfenster erscheint dabei nicht.

## Was es exportiert

Zwei Dinge, und genau die holen dir die SDK-Helfer:

| Export | Wo | Bekommst du mit |
| --- | --- | --- |
| `core` | Server | [`waitForSpellBox()` / `getSpellBox()`](/api/server) |
| `client` | Client | [`getSpellBoxClient()`](/api/client) |

## Events, die es feuert

`account:connected`, `account:disconnected`, `character:created`, `player:loaded`, `player:unloaded`, `player:moneyChanged`, `player:jobChanged`, `player:gangChanged`, `player:dutyChanged`, `player:stageChanged`, `player:itemUsed`, `player:appearanceChanged` und `player:languageChanged`. Die Argumente zu jedem stehen in der [Event-Referenz](/reference/events).

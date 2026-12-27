---
source: 6ec718063b
---

# Installation

Das dauert etwa zehn Minuten, und die meiste Zeit davon geht für die Datenbank drauf. Auf dem Server muss nichts kompiliert und kein `npm install` ausgeführt werden: Jede Ressource kommt fertig gebaut, der MySQL-Treiber steckt schon in `sb-core`.

## Was du brauchst

- **Einen ArcaneMP-Server**, Version 1.18.2 oder neuer (mit 1.20.0 geprüft).
- **Node 22.5 oder neuer** auf dem Rechner, der die Server-Skripte ausführt. (Node 22 ist das Minimum; 22.5+, wenn du die SQLite-Option willst, die Nodes eingebautes `node:sqlite` nutzt.)
- **MySQL 8+ oder MariaDB 10.6+.**

## 1. Ressourcen reinlegen

Hol dir die neueste `spell-box-x.y.z.zip` von [GitHub Releases](https://github.com/Trident40/spell-box/releases) (neue Builds werden auch auf dem [Spell-Box-Discord](https://discord.gg/tkCjNeGZY6) angekündigt). Öffne sie und kopiere jeden `sb-*`-Ordner aus ihrem `resources`-Ordner in den `resources`-Ordner deines Servers, sodass du am Ende `resources/sb-core`, `resources/sb-ui` und so weiter hast, neben dem, was schon da ist.

```
resources/
  sb-core/          required, everything else needs it
  sb-ui/
  sb-login/
  sb-characters/
  sb-school/
  sb-spells/
  sb-jobs/
  sb-gringotts/
  sb-inventory/
  sb-leveling/
  sb-billboards/
  sb-shops/
  sb-3rdeye/
  sb-auror/
  sb-admin/
```

::: warning Benenne die Ordner nicht um
Die Module finden `sb-core` am Namen. Es startet zuerst. Benennst du es um, findet es keiner mehr. Dasselbe gilt für `sb-ui`. `sb-jobs`, `sb-gringotts` und `sb-shops` starten erst danach und ohne diese Ressource gar nicht.
:::

Du musst nicht alle fünfzehn laufen lassen. Nur `sb-core` ist Pflicht. Unter [die Module](/modules/) steht, was passiert, wenn du eins weglässt.

In der Zip sind außerdem ein `sdk`-Ordner und ein `examples`-Ordner. Die sind zum Bauen eigener Ressourcen da (siehe [Deine erste Ressource](/build/your-first-resource)); der Server braucht sie nicht.

Wenn bei dir schon etwas anderes läuft, das einen Charakterbildschirm oder ein HUD zeichnet, nimm es vorher raus, damit sich die beiden nicht um den Bildschirm streiten.

## 2. Eine Datenbank anlegen

Melde dich als root bei MySQL an und führe aus:

```sql
CREATE DATABASE spellbox CHARACTER SET utf8mb4;
CREATE USER 'spellbox'@'localhost' IDENTIFIED BY 'something-long-and-random';
GRANT ALL ON spellbox.* TO 'spellbox'@'localhost';
```

Läuft MySQL auf einem anderen Rechner, ersetze `localhost` in beiden Zeilen durch die IP des Gameservers (oder `%`).

Das war's. Tabellen legst du keine an: `sb-core` erstellt sie und hält sie selbst aktuell.

## 3. Einmal starten (es soll meckern)

Starte den Server. Beim ersten Start schreibt jede Ressource ihren eigenen `config/`-Ordner voller Standardwerte. `sb-core` sagt dir dann, dass es sich nicht bei MySQL anmelden kann, weil das Passwort in der frischen Config noch `change-me` ist. Das ist so gewollt. Stopp den Server.

## 4. Datenbankdaten eintragen

Öffne `resources/sb-core/config/core.json` und trag deine Daten im Block `database.mysql` ein:

```json
{
  "database": {
    "driver": "mysql",
    "mysql": {
      "host": "127.0.0.1",
      "port": 3306,
      "user": "spellbox",
      "password": "something-long-and-random",
      "database": "spellbox",
      "connectionLimit": 20
    }
  }
}
```

Lass alles andere erst mal in Ruhe. Eine komplette Tour durch diese Datei gibt es in der [Config-Referenz](/reference/config#core-json).

## 5. Jetzt richtig starten

Starte den Server noch einmal. In der Konsole siehst du, wie `sb-core` sich verbindet, seine Migrationen ausführt und die anderen `sb-*`-Ressourcen danach hochfahren. Probier diese zwei in der Serverkonsole, um zu prüfen, ob alles lebt:

```
spellbox players
spellbox save
```

## 6. Mach dich selbst zum Besitzer

Tritt dem Server bei und leg auf dem Login-Bildschirm dein Konto an. Dann tipp das hier in den Chat:

```
/id
```

Es zeigt deine Sitzungsnummer und deine Spell-Box-ID (sieht aus wie `SB-7KQ2MX`). Jetzt in der **Serverkonsole**:

```
sbadmin role add SB-7KQ2MX owner
```

Statt der ID kannst du dort auch deinen Kontonamen verwenden, wenn das einfacher ist. Oder, wenn es lieber in der Config stehen soll, trag die ID in `core.json` ein und starte neu:

```json
"permissions": { "owners": ["SB-7KQ2MX"] }
```

Tipp `/help` in den Chat und du siehst jeden Befehl, den du jetzt hast. Drück **F7** für das Team-Menü.

### Das Web-Panel

sb-admin betreibt außerdem ein Team-Panel, das du im Browser öffnest. Tipp `/panel` im Spiel für einen Einmal-Login-Link. Um es von einem anderen PC aus zu erreichen, öffne TCP-Port **40125** auf deinem Rechner (oder ändere `web.port` in `sb-admin/config/admin.json`). Mehr dazu auf der [sb-admin-Seite](/modules/sb-admin#the-web-panel).

Damit bist du installiert. Weiter geht's mit [Die erste Stunde auf deinem Server](/guide/first-hour), da steht, was du als Nächstes einrichtest.

## Nur mal reinschauen? Nimm SQLite

Wenn du nur auf deinem eigenen Rechner herumklicken willst, kannst du MySQL komplett weglassen. Setz nach dem ersten Start das hier in `core.json`:

```json
"database": { "driver": "sqlite" }
```

Die Daten landen in `resources/sb-core/spellbox.db`. Super zum Ausprobieren und zum Entwickeln von Ressourcen. Lass aber keine Spieler darauf los, MySQL ist das, was ein paar hundert Leute gleichzeitig schafft.

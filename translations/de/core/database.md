---
source: 94c77328bb
---

# Die Datenbank

Spell-Box speichert in MySQL oder MariaDB. Du zeigst ihm eine leere Datenbank, und den Rest erledigt es selbst.

## MySQL für Server, SQLite zum Herumprobieren

| Treiber | Nimm ihn für |
| --- | --- |
| `mysql` | Live-Server. MySQL 8+ oder MariaDB 10.6+. Der Standard. |
| `sqlite` | Zum Umschauen auf deinem eigenen PC und zum Entwickeln von Ressourcen. Eine einzige Datei, kein Datenbankserver. |

MySQL läuft über einen Connection-Pool. Die Standardeinstellung von 20 Verbindungen reicht locker für ein paar hundert Spieler; erhöh `database.mysql.connectionLimit`, wenn du deutlich darüber liegst.

Die Einrichtung steht in der [Installationsanleitung](/guide/installation#_2-make-a-database), die Einstellungen in der [Config-Referenz](/reference/config#database).

## Wann gespeichert wird

- **Jede Minute** wird jeder Charakter im Spiel, der sich geändert hat, in einem Rutsch gespeichert.
- **Wenn ein Charakter das Spiel verlässt** (Verbindung getrennt oder `/logout`), wird er sofort gespeichert.
- **Beim Serverstopp** werden alle Charaktere gespeichert. sb-core wartet vor dem Trennen der Datenbankverbindung auf laufende Schreibvorgänge.
- **Geldbewegungen werden sofort protokolliert**, unabhängig vom Speichern des Charakters. Zeitlich nahe Einträge werden gemeinsam eingefügt.

Für Tempo sorgen Pakete mit bis zu 50 Charakteren pro Transaktion und drei parallelen Transaktionen. Pro Charakter werden nur geänderte Spalten übertragen. Ohne Änderungen entfällt die Abfrage ganz. Dauert das minütliche Speichern zu lange, meldet sich die Konsole.

Mit `spellbox save` in der Konsole erzwingst du das Speichern und siehst Anzahl und Dauer. Im Code geht das mit `await player.save()`. `spellbox stats` zeigt dir die Warteschlangen für Speicherungen und Geldbewegungen.

### Abmelden und sofort wieder anmelden

Während des Speicherns ist der Charakter gesperrt. Die Charakterauswahl (`characters.select`) und Offlinezahlungen (`money.addOffline`) warten auf den Abschluss, meist nur wenige Millisekunden. So lädt schnelles Wiederanmelden keinen alten Stand und beim Abmelden wird keine Zahlung überschrieben.

## Langsame Abfragen

Dauert eine Abfrage länger als `database.slowQueryMs` (standardmäßig 1000 ms), warnt die Konsole mit Dauer und Abfrageanfang. Alle 10 Sekunden erscheint höchstens eine Warnung samt Anzahl der ausgelassenen Meldungen. So erkennst du Datenbankprobleme, ohne andere Meldungen zu übersehen. Mit `0` schaltest du die Warnung aus.

```
[sb-core] slow query: 1840 ms for select * from `sb_money_log` where ... (and 3 more slow ones since the last warning)
```

## Migrationen

Um Spell-Box zu installieren oder zu aktualisieren, führst du nie SQL von Hand aus. Der Kern und jedes Modul bringen ihre eigenen Migrationen mit, kleine nummerierte Schritte, die jeweils genau einmal laufen.

Die Migrationen jedes Besitzers werden in der Datenbank getrennt verfolgt, `sb-school` kann also eine Tabelle anlegen, ohne dass `sb-core` davon weiß oder es kümmert, und deine Ressource genauso.

Schlägt eine Migration fehl, nennt die Konsole sie und den Datenbankfehler. Weitere Migrationen warten. Beheb die Ursache und starte neu, dann geht es dort weiter.

## Die Tabellen

Für Neugierige und für alle, die Auswertungen direkt auf der Datenbank schreiben:

| Tabelle | Gehört zu | Enthält |
| --- | --- | --- |
| `sb_users` | sb-core | Spell-Box-Konten: ID, Kontoname, Passwort- und PIN-Hashes, Sperren. |
| `sb_user_devices` | sb-core | Welche PCs mit welchem Konto verknüpft sind. |
| `sb_characters` | sb-core | Jeden Charakter: Namen, Lebensphase, Schulakte, Job, Geld, Gegenstände, Metadaten, Aussehen. |
| `sb_money_log` | sb-core | Jede Münze, die sich je bewegt hat, mit Grund. |
| `sb_account_roles` | sb-core | Welches Konto welche Team-Rolle hat. |
| `sb_character_spawns` | sb-characters | Wo jeder Charakter zuletzt in der offenen Welt stand, fürs [Aufwachen](/modules/sb-characters#waking-up). |
| `sb_house_points` | sb-school | Die Hauspunkte dieses Halbjahres. |
| `sb_house_cup` | sb-school | Frühere Ergebnisse des Hauspokals. |
| `sb_migrations_*` | alle | Welche Migrationen gelaufen sind, pro Besitzer. |

::: warning Lesen, nicht schreiben
Frag diese Tabellen für Dashboards und Auswertungen ab, so viel du willst. Aber ändere Charaktere über die API, nicht mit `UPDATE`. Ein Charakter im Spiel lebt im Speicher, und das nächste Speichern überschreibt, was du geschrieben hast.
:::

## Die Datenbank aus deiner Ressource nutzen

Deine Ressource bekommt dieselbe Datenbank, über `sb.database`. `db` ist ein [Kysely](https://kysely.dev)-Query-Builder, Abfragen sind also typisiert und funktionieren auf MySQL und SQLite gleich.

Leg deine Tabellen mit einer Migration an:

```ts
await sb.database.migrate('honeydukes', {
  '0001_stock': {
    async up(db) {
      await db.schema.createTable('honeydukes_stock')
        .addColumn('item', 'varchar(48)', (c) => c.primaryKey())
        .addColumn('count', 'integer', (c) => c.notNull())
        .execute();
    },
  },
});
```

Dann frag einfach ab:

```ts
const rows = await sb.database.db
  .selectFrom('honeydukes_stock')
  .selectAll()
  .where('count', '>', 0)
  .execute();
```

Eine richtige Anleitung mit Faustregeln gibt es unter [Deine eigenen Tabellen](/build/database).

### Warum `db` deiner Ressource gehört

Denk daran, dass ArcaneMP Werte zwischen Ressourcen kopiert und Klassenmethoden die Reise nicht überstehen. Eine Kysely-Instanz besteht nur aus Methoden, die des Kerns käme in deiner Ressource also als leere Hülle an.

Deshalb baut das SDK eine Kysely-Instanz *in deiner Ressource*, wenn du `waitForSpellBox()` aufrufst, und diese Instanz schickt ihr SQL an `sb-core`, das es auf dem gemeinsamen Pool ausführt. Du bekommst einen ganz normalen Query-Builder, einen einzigen Connection-Pool für den ganzen Server und musst nie wieder darüber nachdenken.

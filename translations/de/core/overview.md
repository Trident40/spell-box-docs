---
source: 5dc1f0ab66
---

# Das große Ganze

Bevor es um Details geht, hier das Ganze auf einer Seite. Wenn du in diesem Abschnitt nur eine Seite liest, dann diese.

## Ein Kern und ein Ring aus Modulen

```
                    ┌───────────────────────────────────────────────┐
                    │                    sb-core                    │
                    │  accounts · characters · money · items        │
                    │  jobs & gangs data · permissions · database   │
                    │  events · callbacks · commands · focus        │
                    └───────────────────────┬───────────────────────┘
                                            │  the public API
      ┌──────────┬───────────┬──────────┬───┴──────┬───────────┬──────────┬──────────┐
   sb-ui    sb-login   sb-characters  sb-school  sb-spells   sb-jobs  sb-gringotts  ...
                                                                              your resources
```

`sb-core` gehören die Daten und die Regeln. Abgesehen von der [Fehlerbox](/core/error-box) zeichnet es nichts, und eigenes Gameplay bringt es kaum mit. Die Bildschirme, die Schule, Löhne, die Bank und die Team-Werkzeuge leben jeweils in einer eigenen Ressource, und jede davon baut auf derselben API auf, die auch du bekommst.

Das ist kein Werbespruch, das wird erzwungen: Im Repo gibt es einen Test, der fehlschlägt, sobald ein Modul Code aus einem anderen Modul importiert. Sie können nur so miteinander reden, wie du es auch kannst.

## Wofür der Kern zuständig ist

| Was | Kurz gesagt | Mehr dazu |
| --- | --- | --- |
| Konten | Jeder Spieler bekommt eine feste Spell-Box-ID, eine Sitzungsnummer für diesen Besuch und (optional) ein Login mit Passwort und PIN. | [Konten & IDs](/core/accounts) |
| Charaktere | Mehrere pro Konto. Jeder ist eine `citizenId`, eine Lebensphase, eine Schulakte, ein Job, Geld, Gegenstände und ein Aussehen. | [Charaktere](/core/characters) |
| Geld | Galleonen, Sickel und Knuts, gespeichert als ganze Knuts, mit einem Protokoll jeder Bewegung. | [Geld](/core/money) |
| Gegenstände | Die Gegenstandsliste, Plätze, Stapeln und was passiert, wenn einer benutzt wird. | [Gegenstände](/core/items) |
| Jobs & Gangs | Die Listen und ihre Ränge, und die Regeln, wer was darf. | [Jobs & Gangs](/core/jobs-and-gangs) |
| Berechtigungen | Rollen aus Berechtigungsmustern, vergeben an Konten. | [Berechtigungen](/core/permissions) |
| Kommunikation | Ein gemeinsamer Event-Bus, Callbacks vom Client zum Server, Pushes vom Server zum Client, Chat- und Konsolenbefehle. | [Events & Callbacks](/core/events-and-callbacks) |
| Eingabe | Ein Manager entscheidet, welcher Bildschirm Maus und Tastatur hat. | [Der Fokus-Manager](/core/focus-manager) |
| Speicher | MySQL mit Pool, gebündelten Speichervorgängen und Migrationen pro Ressource. | [Die Datenbank](/core/database) |

## Der Weg eines Spielers durchs System

Wenn man einem Spieler vom Beitreten bis zum Spielen folgt, sieht man, wie die Teile sich gegenseitig übergeben:

1. **Er verbindet sich.** `sb-core` gibt ihm eine Sitzungsnummer und sucht sein Spell-Box-Konto (oder legt es an).
2. **Das Tor.** Ist das Login an, zeigt `sb-login` die Vollbild-Anmeldung. Die ganze Prüfung passiert in `sb-core`; das Modul ist nur die Seite.
3. **`account:connected` feuert.** Er ist angemeldet. `sb-characters` hört das und zeigt die Charakterauswahl.
4. **Er wählt oder erstellt einen Charakter.** `sb-characters` ruft `sb.characters.select(...)` oder `create(...)` auf. Bei einem neuen Charakter laufen zuerst die Erstellungs-Hooks, und dort teilt `sb-school` ihn ein und schreibt ihn für die Stunden des ersten Jahres ein.
5. **`player:loaded` feuert.** Der Charakter ist im Spiel. `sb-ui` zeichnet das HUD, `sb-spells` setzt seine Zaubersperren, und deine Ressourcen sind dran.
6. **Er spielt.** Jede Änderung läuft über eine Methode am Spieler (`player.money.add`, `player.setJob`, ...), die sie prüft, mit seinem Client synchronisiert und ein Event feuert.
7. **Er geht, oder `/logout`.** Der Charakter wird gespeichert und `player:unloaded` feuert.

Charaktere im Spiel werden außerdem jede Minute gebündelt gespeichert, ein Absturz kostet dich also schlimmstenfalls eine Minute.

## Server und Client

Jede Ressource kann ein Server-Skript haben (läuft im Node.js des Servers), ein Client-Skript (läuft im Spiel des Spielers) und Webseiten (die UI). Spell-Box hält den Verkehr dazwischen bewusst schmal:

- **Server → Client** läuft über einen einzigen Kanal. Du rufst `player.push('my:event', data)` auf und hörst auf dem Client mit `getSpellBoxClient().on('my:event', ...)` zu.
- **Client → Server** läuft über Callbacks, die ratenbegrenzt und geprüft sind: `callbacks.trigger('my:thing', input)`.
- **Die Daten des Charakters** werden automatisch mit seinem eigenen Client synchronisiert, Client-Code kann also einfach `getPlayerData()` lesen.

Die Regel hinter allem: **Der Server entscheidet, der Client zeigt.** Preise, Beträge und Berechtigungen werden immer auf dem Server berechnet.

## Eine Falle, die man früh kennen sollte

ArcaneMP *kopiert* Werte, wenn sie zwischen Ressourcen wandern. Nur die eigenen Eigenschaften eines Objekts kommen mit, Klassenmethoden und Getter sind auf der anderen Seite also weg, und deine Kopie zu ändern ändert nicht das Original.

Spell-Box ist darum herum gebaut, sodass du es meistens nie merkst. Aber deshalb verlangen ein paar API-Aufrufe, dass du das Geänderte **zurückgibst**:

```ts
player.updateSchool((school) => { school.year = 3; return school; });
```

Und deshalb ist `sb.database.db` ein Query-Builder, der in *deiner* Ressource lebt. Mehr dazu unter [Die Datenbank](/core/database).

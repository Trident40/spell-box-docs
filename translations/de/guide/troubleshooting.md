---
source: de94a3c320
---

# Etwas ist kaputt

Die üblichen Verdächtigen, und was du jeweils tun kannst.

## sb-core sagt, es kann sich nicht bei MySQL anmelden

Bei einer Neuinstallation ist das normal, siehe [Schritt 3 der Installation](/guide/installation#_3-start-once-it-s-meant-to-complain). Die Meldung nennt den MySQL-Code und seine übliche Bedeutung.

| Code | Häufige Ursache |
| --- | --- |
| `ER_ACCESS_DENIED_ERROR` | Falscher Benutzer oder falsches Passwort, oder der Benutzer darf sich von diesem Rechner aus nicht verbinden. |
| `ER_BAD_DB_ERROR` | Die Datenbank fehlt. Leg sie zuerst an. |
| `ER_DBACCESS_DENIED_ERROR` | Der Benutzer hat keinen Zugriff auf diese Datenbank. Erteile ihm dafür `GRANT ALL`. |
| `ECONNREFUSED` | Unter dieser Adresse und diesem Port antwortet nichts. Läuft MySQL? |
| `ENOTFOUND` | Der Hostname lässt sich nicht auflösen. Prüfe `host` auf Tippfehler. |
| `ETIMEDOUT` | Zeitüberschreitung, möglicherweise wegen einer Firewall oder eines falschen Hosts. |

Bei dauerhaftem Fehler wie falschem Passwort, fehlender Datenbank oder falschem Hostnamen gibt es keinen neuen Versuch. Prüfe sonst den Block `database.mysql` in `sb-core/config/core.json`.

- Stimmt das Passwort? Das Standard-`change-me` ist nur ein Platzhalter.
- Läuft MySQL auf einem anderen Rechner? Dann muss der Benutzer von der Adresse des Gameservers aus erlaubt sein, nicht nur von `localhost`.
- Kannst du dich mit denselben Daten über die Kommandozeile verbinden? `mysql -u spellbox -p spellbox`

## "config/whatever.json is invalid"

Spell-Box prüft beim Start jede Config-Datei und weigert sich, mit einer kaputten hochzufahren. Das ist Absicht: lieber eine klare Meldung beim Start als ein seltsamer Bug drei Stunden später. Die Meldung nennt die Datei und das genaue Feld:

```
config/core.json is invalid:
  - characters.maxCharacters: Too big: expected number to be <=10
```

Korrigier dieses Feld und starte neu. Steht da, die Datei sei "not valid JSON", hast du wahrscheinlich ein Komma zu viel am Ende oder ein fehlendes Anführungszeichen.

## Eine andere Ressource sagt, sb-core läuft nicht

Drei Dinge zum Prüfen:

1. Der Ordner heißt genau `sb-core`.
2. `sb-core` selbst ist gestartet. Scroll in der Konsole hoch, sein eigener Fehler steht über diesem.
3. Wenn es *deine* Ressource ist, steht `sb-core` in ihren `resourceDependencies`. Siehe [Deine erste Ressource](/build/your-first-resource#_1-set-up).

## "These resources aren't Spell-Box x.y.z"

`sb-core` hat einen `sb-*`-Ordner aus einem anderen Release gefunden. Releases zu mischen kann seltsame Bugs verursachen, weil die Ressourcen die neuesten Funktionen voneinander erwarten. Ersetz `dist/` und `package.json` dieser Ressource durch die aus dem Release, auf dem `sb-core` ist, und starte neu. Siehe [Aktualisieren](/guide/updating#versions).

## Ein Spieler hat eine rote Box in der Ecke

Das ist die [Fehlerbox](/core/error-box): Ein Skript ist abgestürzt und Spell-Box sagt es ihm. Bitte ihn, **F10** zu drücken, auf den Fehler zu klicken und ihn dir zu schicken. Der Bericht hat eine Referenz wie `S-Q4XH2P` oder `C-7K2M9Q`; tipp `sberrors S-Q4XH2P` in die Serverkonsole für den vollständigen Fehler samt Stack.

Du willst eine sehen, ohne dass etwas kaputt ist? `/testerror`.

## Der Mauszeiger eines Spielers hängt auf dem Bildschirm

Tipp das in die **Serverkonsole**:

```
sbcheck
```

Oder `sbcheck 3` nur für den Spieler mit Sitzungsnummer 3. Es fragt sein Spiel, was gerade Maus und Tastatur hat, und gibt die Antwort in klaren Worten aus: welcher Bildschirm offen ist, ob eine geschlossene Seite noch ein Textfeld im Fokus hat und ob irgendeine Ressource eine Steuerungssperre hält. Spieler können `/sbcheck` in den Chat tippen und bekommen denselben Bericht.

Die eigenen Bildschirme von Spell-Box laufen alle über [den Fokus-Manager](/core/focus-manager), der die Eingabe immer zurückholt. Sagt der Bericht, dass eine Steuerungssperre gehalten wird, ist das eine andere Ressource auf deinem Server, denn Spell-Box nimmt nie eine.

## Ein Spieler hat PIN oder Passwort vergessen

PIN vergessen: Das kann er selbst lösen. Auf dem PIN-Bildschirm gibt es einen Link *PIN vergessen?*, und mit seinem Passwort setzt er eine neue.

Beides vergessen oder ausgesperrt:

```
sbaccount unlock <who>
sbaccount reset <who>
```

`unlock` hebt eine Sperre auf. `reset` löscht Passwort und PIN, und wenn er das nächste Mal von einem PC beitritt, der schon mit dem Konto verknüpft ist, wählt er neue. Mehr auf der [Kontenseite](/core/accounts#staff-tools).

## Ein Team-Befehl sagt, ich darf das nicht

Tipp `/id` und prüf, ob die Spell-Box-ID mit dem übereinstimmt, was in `permissions.owners` steht, oder ob die Rolle, die du bekommen hast, die Berechtigung wirklich enthält, die der Befehl will. Die [Berechtigungsreferenz](/reference/permissions) listet, welcher Befehl was braucht.

## Ein Befehl sagt "Pick a character first"

Die meisten Befehle brauchen einen Charakter im Spiel. Die, die auf dem Charakterbildschirm funktionieren, sind auf der [Befehlsseite](/reference/commands) markiert.

## Immer noch nicht weiter?

Tipp `sberrors` in die Konsole für die neuesten Fehler. Dann setz `"logLevel": "debug"` in `core.json`, starte neu und lies, was `sb-core` ausgibt, während das Problem passiert. Dann eröffne ein Issue mit diesem Log, deiner ArcaneMP-Version und dem, was du gerade gemacht hast, oder bring es auf den [Spell-Box-Discord](https://discord.gg/tkCjNeGZY6).

---
source: a242a9b1f7
---

# Aktualisieren

Spell-Box zu aktualisieren heißt meistens: gebaute Dateien ersetzen und neu starten.

## Die Kurzfassung

Neue Releases landen auf [GitHub Releases](https://github.com/Trident40/spell-box/releases) und werden auf dem [Spell-Box-Discord](https://discord.gg/tkCjNeGZY6) angekündigt.

1. Stopp den Server.
2. Mach ein Backup deiner Datenbank. (Das solltest du sowieso tun. `mysqldump spellbox > backup.sql` dauert Sekunden.)
3. Ersetze in jedem Ordner `sb-*` sowohl `dist/` als auch `package.json` durch die Fassungen aus `resources` der neuen Version. Mach das jedes Mal in allen Ordnern, denn `package.json` nennt dem Server auch die Skripte und Seiten der Ressource.
4. **Behalte deine `config/`-Ordner.** Kopier nicht darüber.
5. Starte den Server.

## Versionen

Spell-Box hat eine einzige Versionsnummer, und jede `sb-*`-Ressource eines Releases trägt sie in ihrer `package.json`. Wenn `sb-core` startet, gibt es als Allererstes diese Version aus:

```
[sb-core] Spell-Box 0.2.28 starting on ArcaneMP 1.18.2
```

Hat irgendein `sb-*`-Ordner neben `sb-core` eine andere Version, sagt es das direkt danach:

```
[sb-core] these resources aren't Spell-Box 0.2.28: sb-school (0.2.27). Update every sb-* folder from the same release (dist/ and package.json) so they match.
```

Das ist eine Warnung, kein Fehler, und der Server läuft weiter. Fast immer heißt es, dass beim Update ein Ordner vergessen wurde. Kopier `dist/` und `package.json` dieser Ressource aus dem Release und starte neu.

## Was passiert mit meiner Config?

Nichts. Spell-Box überschreibt eine Config-Datei nie, sobald sie existiert, deine Einstellungen überleben also jedes Update.

Neue Einstellungen bekommen automatisch ihre Standardwerte, auch wenn sie noch nicht in deiner Datei stehen. Willst du eine ändern, trag sie von Hand in deine Datei ein. Die [Config-Referenz](/reference/config) listet immer jedes Feld.

## Was passiert mit meiner Datenbank?

`sb-core` und die Module führen beim Start ihre eigenen Migrationen aus. Jede Migration läuft genau einmal und wird in der Datenbank vermerkt, eine neue Version wendet also nur an, was ihr fehlt, und macht weiter. Es gibt keinen Reset und nichts, was du von Hand ausführen musst.

## Starte den Server neu, nicht nur die Ressource

Starte nach dem Update den ganzen Server neu und lass die Spieler neu verbinden. Einzelne Ressourcen neu zu starten, während Leute verbunden sind, kann dazu führen, dass ihr Client noch die alten Skripte ausführt.

## Wenn ein Modul eine Seite bekommt

Manche reinen Servermodule bekommen ein Clientskript und eine eigene Seite, in 0.2.35 etwa sb-gringotts und sb-jobs. Die neuen Dateien liegen bereits in `dist/` und stehen in der neuen `package.json`. Kopierst du nur `dist/` und behältst die alte `package.json`, lädt der Server die Seite nie. Dann zeigen `/gringotts` oder `/job` kommentarlos nichts an.

Lass `sb-ui` laufen, denn diese Seiten brauchen es.

## Neue Ressourcen in einem Release

Bringt ein Release einen neuen `sb-*`-Ordner mit, kopier den ganzen Ordner rein. Er schreibt beim ersten Start seine eigene `config/`, genau wie bei einer frischen Installation.

---
source: b258fa1f72
---

# Der Serverzähler

Das Badge auf der Startseite und in der README zählt die Server, auf denen Spell-Box läuft. Hier steht genau, wie diese Zahl zustande kommt und wie du dich rausnimmst.

## Was gesendet wird

Etwa zweimal am Tag schickt `sb-core` eine kleine Nachricht an den Zähler:

```json
{ "id": "3f9c0a7e5b1d48c2a6e0f4b9d2c7183a", "v": "0.2.28", "p": "11-50" }
```

| Feld | Was es ist |
| --- | --- |
| `id` | Eine zufällige ID, erzeugt beim ersten Start von `sb-core` und gespeichert in `resources/sb-core/data/install-id`. Sie basiert auf nichts von deinem Server, lässt sich also nicht zu ihm zurückverfolgen. |
| `v` | Deine Spell-Box-Version. |
| `p` | Ungefähr, wie viele Spieler gerade online sind: `0`, `1-10`, `11-50`, `51-100`, `101-250` oder `250+`. Nie die genaue Zahl, nie wer. |

Das ist alles. Kein Servername, keine Adresse, keine Spielernamen, keine Config, nichts aus der Datenbank. Der Zähler speichert auch keine IP-Adressen. Jede ID wird einfach vergessen, wenn sie etwa einen Tag lang still war, die Zahl bedeutet also „Server, die am letzten Tag gesehen wurden“.

Die erste Nachricht geht ein paar Minuten nach dem Start raus, danach ungefähr alle 12 Stunden. Ist der Zähler nicht erreichbar, passiert nichts, und oberhalb von Debug wird nichts geloggt. Dein Server wartet nie darauf.

## Abmelden

Eine Zeile in `resources/sb-core/config/core.json`:

```json
"counter": { "enabled": false }
```

Starte `sb-core` neu, und es hört auf. Solange es an ist, sagt die Konsole das einmal beim Start, es ist also nie eine Überraschung.

Du kannst `data/install-id` jederzeit löschen. Beim nächsten Mal wird eine neue zufällige ID erzeugt.

## Die Zahlen ansehen

Jeder kann sich die [Live-Zählerseite](https://spellbox-stats.spellbox.workers.dev/) ansehen, mit den Versionen und Servergrößen. Für Code:

- [`/count.json`](https://spellbox-stats.spellbox.workers.dev/count.json) liefert die Zahl, dazu, wie viele Server auf welcher Version und in welchem Spielerbereich sind.
- [`/badge`](https://spellbox-stats.spellbox.workers.dev/badge) ist das Badge, in dem Format, das [shields.io](https://shields.io/badges/endpoint-badge) liest.

Die Aufteilung nach Versionen hilft bei der Entscheidung, wie lange ältere Releases noch unterstützt werden.

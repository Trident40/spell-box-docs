---
source: 74ae856ccf
---

# Die Fehlerbox

Wenn ein Skript kaputtgeht, soll niemand raten müssen. Spell-Box zeigt dem Spieler den Fehler sofort, in einer roten Box oben links, und gibt ihm eine Möglichkeit, das Ganze mit einem Klick zu kopieren und dir zu schicken.

<img src="/img/error-boxes.jpg" alt="Rote Fehlerboxen oben links" loading="lazy">

Jede Box sagt, welche Ressource kaputtgegangen ist, wo (ein Client-Skript, ein Server-Skript oder eine UI-Seite), den Fehler und eine kurze Referenz wie `C-7K2M9Q`. Deine Serverkonsole gibt denselben Fehler unter derselben Referenz aus, ein Spieler kann also „C-7K2M9Q“ einfügen, und du findest ihn.

## Einen Fehler kopieren

Die Boxen nehmen nie die Maus, sie können also beim Spielen nicht stören. Um eine anzuklicken, drückt der Spieler **F10** (oder tippt `/errors`), und das Fehlerprotokoll öffnet sich:

<img src="/img/error-log.jpg" alt="Das Fehlerprotokoll, ein Fehler kopiert und einer mit aufgeklapptem Stack" loading="lazy">

Ein Klick auf einen Fehler kopiert einen Bericht wie diesen in die Zwischenablage:

````
```
Spell-Box error report (C-7K2M9Q)
Where:   sb-inventory, client script (satchel)
Error:   TypeError: Cannot read properties of undefined (reading 'slot')
Seen:    4 times, first 2026-12-17 00:58:12, last 2026-12-17 00:59:40
Player:  session 4, SB-7KQ2MX, character CIT10293
Version: Spell-Box 0.2.28, ArcaneMP 1.18.2
Stack:
  at useItem (sb-inventory/dist/client.js:212:18)
  at Object.use (sb-inventory/dist/client.js:240:5)
```
````

Der Codeblock lässt sich sauber in Discord einfügen. **Alle kopieren** kopiert alle Fehler im Protokoll, **Details** zeigt den Stack und **Esc** oder erneut F10 schließt das Protokoll.

Mit **↑** und **↓** wechselst du den Fehler, mit **Pos1** und **Ende** springst du zum ersten oder letzten. **Enter** kopiert den aktuellen Fehler, **→** und **←** zeigen oder verbergen Details. Spieler können die Taste unter Steuerung im Abschnitt deines Servers ändern. Das Pausenmenü bleibt gesperrt, sodass Esc nur das Protokoll schließt.

## Was abgefangen wird

Alles in jeder `sb-*`-Ressource, ohne dass du etwas tun musst:

| Wo | Was |
| --- | --- |
| Client-Skripte | Alles, was mit `console.error` geloggt wird, `Events.on`-Handler, die werfen oder rejecten, Timer, die werfen. |
| UI-Seiten | Skriptfehler und unbehandelte Promise-Rejections in jeder Seite, die auf `@spellbox/ui-kit` aufbaut. |
| Server-Skripte | Befehle, Callbacks, `sb.on`-Listener, `sb.every`-Timer, alles, was mit `sb.logger(...).error` geloggt wird, und Fehler, die gar nichts abgefangen hat. |

Ein Serverfehler, der zu einem Spieler gehört (sein Befehl ist kaputtgegangen, sein Callback ist fehlgeschlagen), geht an diesen Spieler. Einer, der zu niemandem gehört, zum Beispiel von einem Timer, geht an das Team, das gerade online ist.

Deine eigenen Ressourcen können mit einer Zeile mitmachen. Siehe [eigene Fehler abfangen](#your-own-resources) weiter unten.

## Den Lärm klein halten

- Derselbe Fehler noch einmal ist dieselbe Box, mit einem Zähler dran (`×20`), nicht zwanzig Boxen.
- Boxen verblassen nach `fadeSeconds` (standardmäßig 12). Eine dünne Linie unten zeigt, wie viel Zeit noch bleibt.
- Es werden nur `maxOnScreen` Boxen (3) gleichzeitig gezeigt, die neueste oben. Ältere stehen weiter im Protokoll.
- Die Konsole gibt einen Fehler höchstens einmal pro Minute aus und sagt dann, wie oft er noch passiert ist.
- Ein Client kann nur eine begrenzte Zahl von Fehlern pro Sekunde schicken, und denselben nie öfter als zweimal pro Minute.

## Was Spieler nie sehen

Fehler können Dinge enthalten, die niemand außerhalb deines Servers lesen sollte, deshalb gibt es zwei Schichten.

**Serverfehler werden für Spieler zusammengefasst.** Standardmäßig sieht ein Spieler, der nicht im Team ist, „Auf dem Server ist etwas schiefgelaufen“ mit der Referenz und dem Befehl, der kaputtgegangen ist, aber nie den Fehlertext oder den Stack. Das Team, und du, sehen das Original.

**Alles, was ein Spieler sieht, wird bereinigt.** Ordnerpfade des Servers werden auf die Ressource gekürzt (`sb-core/dist/server.js:120`), und Passwörter, Tokens, Verbindungsstrings (`mysql://user:pass@...`), gespeicherte Hashes und IP-Adressen werden geschwärzt. Das gilt auch fürs Team.

Den vollständigen, unbereinigten Fehler gibt es nur in deiner Serverkonsole.

## Einstellungen

Unter `errors` in `sb-core/config/core.json`:

```json
"errors": {
  "enabled": true,
  "show": "everyone",
  "serverDetail": "staff",
  "serverErrorsToStaff": true,
  "logClientErrors": true,
  "fadeSeconds": 12,
  "maxOnScreen": 3
}
```

| Einstellung | Standard | Was sie macht |
| --- | --- | --- |
| `enabled` | `true` | Das Ganze an oder aus. |
| `show` | `"everyone"` | Wer die Boxen und das Protokoll sieht: `everyone`, `staff` (Spieler mit `admin.errors`) oder `off`. Deine Konsole bekommt trotzdem jeden Fehler. |
| `serverDetail` | `"staff"` | Wer den echten Text von Serverfehlern sieht. `everyone` zeigt ihn, bereinigt, auch Spielern. |
| `serverErrorsToStaff` | `true` | Serverfehler, die nicht zu einem Spieler gehören, gehen an das Team, das online ist. |
| `logClientErrors` | `true` | Client- und Seitenfehler von Spielern in deiner Konsole ausgeben, mit dem, bei dem sie aufgetreten sind. |
| `fadeSeconds` | `12` | Wie lange eine Box bleibt, bis zu 600. `0` lässt sie stehen, bis das Protokoll geöffnet wird. |
| `maxOnScreen` | `3` | Boxen gleichzeitig auf dem Bildschirm, 1 bis 8. |

„Team“ heißt hier die Berechtigung `admin.errors`. Besitzer und die Standardrolle `admin` haben sie.

## Befehle

| Befehl | Wer | Macht |
| --- | --- | --- |
| `/errors` | Jeder | Öffnet dein Fehlerprotokoll. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | Erzeugt einen harmlosen Testfehler, damit du siehst, dass alles funktioniert. Ohne Argument alle drei. |
| `sberrors` | Serverkonsole | Die letzten 15 Fehler mit ihren Referenzen. |
| `sberrors <ref>` | Serverkonsole | Ein Fehler vollständig, mit Stack und allem. |

## Deine eigenen Ressourcen

**Client-Skripte:** eine Zeile ganz oben.

```ts
import { catchErrors } from '@spellbox/sdk';
catchErrors('honeydukes');
```

Deine Fehler tauchen jetzt mit dem Label `honeydukes` auf. An der Art, wie dein Code läuft, ändert sich nichts: Fehler werden genauso weitergeworfen wie vorher. Es gibt eine Funktion zurück für Fehler, die du abfängst und trotzdem zeigen willst:

```ts
const report = catchErrors('honeydukes');
report({ message: 'The shop had no stock list', context: 'shop' });
```

**Seiten:** Nutzt deine Seite `@spellbox/ui-kit` und öffnest du sie mit [`createManagedView`](/api/views-and-focus), werden ihre Fehler schon abgefangen.

**Server-Skripte:** Fehler in deinen Befehlen, Callbacks und `sb.on`-Listenern werden für dich gemeldet, und alles, was du mit `sb.logger('honeydukes').error('restock failed', err)` loggst, auch. Für alles andere:

```ts
sb.errors.report(err, { source: player.source, context: 'restock' });
```

Mit `source` sieht ihn dieser Spieler. Ohne sieht ihn das Team. Es gibt die Referenz zurück.

Du nutzt in dieser Datei nicht die API von Spell-Box? `reportServerError('honeydukes', err)` aus dem SDK macht dasselbe und tut nichts, wenn `sb-core` nicht läuft.

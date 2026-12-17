---
source: 29f588f251
---

# Der Fokus-Manager

Das ist der Teil des Kerns, der entscheidet, welcher Bildschirm Maus und Tastatur hat. Wenn du nie eine eigene Web-View baust, kannst du diese Seite überspringen. Wenn doch, lies sie zuerst. Sie erspart dir einen furchtbaren Nachmittag.

## Das Problem, das er löst

ArcaneMP lässt jede Ressource eine Web-View fokussieren, und damit bekommt diese Seite Cursor und Tastatur. Den Fokus zu nehmen ist leicht, ihn zurückzugeben vergisst man sehr leicht. Ein vergessenes „Unfocus“ in einem einzigen Codepfad, und der Spieler steht mit einem Cursor auf dem Bildschirm im Schloss, und sein Charakter bewegt sich nicht.

Wenn fünfzehn Ressourcen Bildschirme öffnen, ist „bitte denkt alle ans Unfocus“ kein Plan. Deshalb fokussiert in Spell-Box niemand selbst etwas. Jeder Bildschirm fragt einen einzigen Manager, und der Manager holt sich die Eingabe immer zurück.

## Die Regeln

**Immer nur eine View hat die Eingabe.** Sind zwei Bildschirme offen, hat sie der mit dem höheren `zIndex`. Schließt der, bekommt der andere sie zurück.

**Die Eingabe kommt immer zurück ans Spiel.** Schließt der letzte Bildschirm, wird jede Spell-Box-View entfokussiert, und in den nächsten Sekunden noch ein paarmal, falls das Spiel es verpasst hat.

**Ein Charakter im Spiel schlägt einen Bildschirm vor dem Spiel.** Login und Charakterauswahl sind „Tore“. Sobald ein Charakter lädt, verliert jedes Tor die Eingabe, auch eins, das vergessen hat, sich zu schließen.

**Eine Seite, die nach dem Schließen noch Eingaben bekommt, wird erwischt.** Seiten melden die Tasten und Klicks, die sie bekommen. Bekommt eine geschlossene Seite noch welche, wird sie erneut entfokussiert. Passiert das immer wieder, wird die View weggeworfen und frisch neu gebaut.

**Keine Steuerungssperren.** Spell-Box ruft nie `Game.lockControls` auf. Eine fokussierte View hat die Eingabe sowieso schon, und eine Sperre ist nur noch etwas, das hängen bleiben kann.

## Tore und Bildschirme

Jeder Anspruch auf die Eingabe ist eine von zwei Arten:

| Art | Für | Was besonders ist |
| --- | --- | --- |
| `'gate'` | Dinge, die es nur gibt, bevor ein Charakter im Spiel ist: ein Login, eine Charakterauswahl. | Wird automatisch entzogen, wenn ein Charakter lädt. |
| `'screen'` | Alles, was ein Spieler beim Spielen öffnet: ein Menü, den Ranzen, deinen Laden. | Bleibt, bis du sie zurückgibst. |

## So nutzt du ihn: `createManagedView`

Du redest nicht direkt mit dem Manager. Du baust deine View mit `createManagedView` aus dem SDK, statt mit `Web.createView`, und das übernimmt das Gespräch für dich.

```ts
import { createManagedView, getSpellBoxClient } from '@spellbox/sdk';

const view = createManagedView(getSpellBoxClient(), {
  resource: 'honeydukes',
  name: 'shop',
  zIndex: 30,
  url: 'fw://resources/honeydukes/dist/ui/index.html',
  onRevoked: () => view.emit('close'),   // the manager took input back, so close your screen
});

view.on('buy', ({ item }) => { /* from the page, payload already parsed */ });
view.emit('stock', stock);               // to the page, held until the page says 'ready'

view.take('screen', 'sweet shop');       // the mouse and keyboard are yours
view.give();                             // ...and back to the game. Calling it twice is fine.
```

Das ist der ganze Tanz: `take`, wenn du öffnest, `give`, wenn du schließt.

::: danger Zwei Dinge, die du lassen solltest
Ruf nicht selbst `Web.focusView` auf, und ruf nicht `Game.lockControls` auf. Beide gehen am Manager vorbei, und genau so bleiben Cursor hängen.
:::

Eine vollständige Anleitung, inklusive der Seite selbst, gibt es unter [Client-Skripte & Web-Views](/build/client-and-ui).

## Was deine Seite tun muss

Zwei Kleinigkeiten:

1. `ready` schicken, sobald sie geladen ist. Bis dahin wird alles, was du mit `emit` schickst, in eine Warteschlange gestellt.
2. `send` und `on` aus `@spellbox/ui-kit` benutzen. Das Kit übernimmt still die Meldungen, auf die sich der Manager verlässt: Es sagt Bescheid, wenn die Seite eine Taste oder einen Klick bekommt, und lässt jedes fokussierte Textfeld los, wenn es hört, dass der Bildschirm geschlossen wurde.

```ts
import { on, send } from '@spellbox/ui-kit';

on('stock', (stock) => render(stock));
send('ready');
```

## Wenn doch ein Cursor hängt: `sbcheck`

Tipp `sbcheck` in die Serverkonsole (oder `sbcheck 3` für den Spieler mit der Sitzungsnummer 3). Das fragt beim Spiel des Spielers nach und gibt in einfachen Worten aus, was es findet:

```
Input: HELD. honeydukes/shop holds the mouse and keyboard (screen: sweet shop).
Movement keys last reached the game: 42s ago | Control lock: no | Chat open: no
  sb-ui/hud (view 1): closed, visible, last key/click never
  honeydukes/shop (view 4): HAS INPUT, visible, last key/click 3s ago
```

Damit weißt du sofort, welche Ressource die Eingabe hat und warum. Spieler können `/sbcheck` in den Chat tippen und bekommen denselben Bericht, was für Bug-Reports praktisch ist.

Wenn alles in Ordnung ist, sagt es das:

```
Input: Spell-Box holds nothing. No screen is open, no page has the keyboard, no control lock.
```

Meldet es eine Steuerungssperre, gehört die zu einer Ressource außerhalb von Spell-Box.

Die Clients passen auch selbst auf sich auf. Lädt ein Charakter und hält ein paar Sekunden später immer noch etwas die Eingabe, sagt der Client dem Server Bescheid, und in deiner Konsole taucht eine Warnung auf, ohne dass jemand fragen muss.

## Die Low-Level-API

Wenn du etwas Ungewöhnliches schreibst und `createManagedView` nicht passt, findest du den Manager selbst unter `getSpellBoxClient().focus`: `register`, `claim`, `release`, `stray`, `unregister` und `report`. Er ist auf der Seite [Verwaltete Views & Fokus](/api/views-and-focus#the-focus-manager) dokumentiert. In neun von zehn Fällen willst du die verwaltete View.

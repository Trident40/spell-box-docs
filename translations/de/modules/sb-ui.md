---
source: 124a6b6adf
---

# sb-ui

<div class="api-meta"><span class="tag client">Client</span><span class="tag">Server</span></div>

Alles, was du beim Spielen siehst: das HUD, die Benachrichtigungen, das Seitenmenü, die Texteingabe und der Fortschrittsbalken. Eine einzige Web-Ansicht im mitternachtsblau-goldenen Look von Spell-Box. `sb-core` sagt ihr, was sie zeigen soll, und sie schickt die Antworten zurück. Der Server sendet jedem Spieler seine HUD-Einstellungen und filtert die Liste der Personen, die in der Nähe sprechen.

<figure>
  <img src="/img/hud.jpg" alt="Das Spell-Box-HUD bei einer Schülerin: Ort, Uhr, Namenskarte, Geldbeutel, die laufende Stunde, Gesundheit und Atem" loading="lazy">
  <figcaption>Eine Drittklässlerin auf dem Weg zu Zauberkunst.</figcaption>
</figure>

## Das HUD

**Oben rechts**

- **Ort und Zeit.** Die Minikarte liefert Schloss Hogwarts mit Stockwerk, Hogsmeade oder die Highlands. Steuert [`sb-school`](/modules/sb-school#the-school-day) die Spielzeit, erscheint daneben die Schlossuhr. Sonne und Mond wechseln bei Morgen- und Abenddämmerung.
- **Die Namenskarte.** Unter dem Namen und der Sitzungsnummer (die du in Befehle eingibst) steht eine dezente Zeile mit Haus und Jahrgang für Schüler („Ravenclaw · Jahrgang 3“) oder mit dem Beruf und dem Hinweis **Im Dienst** für Erwachsene. Du möchtest das Wappen zurück? Mit [`house.style`](#the-house-line) erscheint ein kleines Wappen neben der Zeile.
- **Der Geldbeutel.** Galleonen, Sickel und Knuts. Bei Einnahmen zählt der Betrag hoch und die Differenz schwebt als „+ 3S“ davon. Bei Ausgaben zählt er herunter und die Differenz erscheint rot. Erwachsene sehen darunter ihr Gringotts-Verlies.
- **Der Tracker.** Andere Ressourcen blenden hier Zeilen mit Countdown ein. `sb-school` zeigt den Unterricht, danach Mittagessen, Freizeit und Sperrstunde. Neue Zeilen gleiten hinein, erledigte hinaus. Wie du eigene ergänzt, steht [weiter unten](#putting-things-on-the-tracker).

**Unten in der Mitte**, weg von der Minikarte des Spiels

- **Deine Zauber.** Die vier ausgerüsteten Zauber stehen in einer kleinen Reihe über dem Gesundheitsbalken. Daneben siehst du das Zauberset (I bis IV). Während der Abklingzeit wird der Zauber dunkler und ein feiner Balken darunter füllt sich wieder. Die Reihe ersetzt die spieleigene Zauberraute, die [standardmäßig ausgeblendet ist](#the-game-s-own-hud).
- **Gesundheit**, direkt aus dem Spiel. Ein Treffer hinterlässt eine blasse Spur, die nach einem Moment abläuft, Heilung leuchtet, und bei einem Viertel oder weniger schlägt das Herz und die Bildschirmränder pulsieren rot.
- **Atem** (Ausdauer). Das ist Spell-Box' eigener: Sprinten, Springen und Ausweichen verbrauchen ihn, und er kommt zurück, sobald du aufhörst. Ist er leer, bist du **außer Atem** und kannst nicht sprinten, bis etwa ein Drittel zurück ist. Ist er voll, blendet er sich aus.
- **Besen und Reittier.** Die Boost-Anzeige des Besens, während du fliegst, und die Gesundheit deines Hippogreifs oder Thestrals, während du reitest.
- Ein kleines Spell-Box-Zeichen unter den Anzeigen, oder der Name deines Servers.

<figure>
  <img src="/img/hud-adult.jpg" alt="Das HUD bei einem Auror im Dienst, auf einem Besen" loading="lazy">
  <figcaption>Ein Auror auf Streife, auf dem Besen.</figcaption>
</figure>

Gehst du zu Boden, wird es dunkel und **Schwer verwundet** erscheint, bis du wieder stehst. Die Karte tritt zurück, nur die Gesundheit bleibt. Atem-, Besen- und Reittieranzeigen verschwinden. Das ganze HUD verschwindet im Pausenmenü, bei der Charakterauswahl und auf Seiten anderer Ressourcen (Ranzen, Laden, alles mit `createManagedView`). Seitenmenüs schieben die Namenskarte beiseite, Textfelder dimmen das HUD. Es skaliert mit der Bildschirmhöhe, bei schmalen Bildschirmen auch mit der Breite.

Bei voller Gesundheit und Luft, ohne Ritt und ohne Änderungen im Geldbeutel oder Tracker verblassen Anzeigen und Namenskarte nach `fadeWhenIdle` Sekunden. Die nächste Änderung bringt sie sofort zurück.

Der Fortschrittsbalken steht über den Anzeigen und rückt beim Reiten mit ihnen nach oben. So überlappt nichts. Wiederholungen einer sichtbaren Meldung werden darin gezählt (×3).

<figure>
  <img src="/img/hud-low.jpg" alt="Wenig Gesundheit, außer Atem, auf einem Thestral" loading="lazy">
  <figcaption>Wenig Gesundheit und außer Atem, auf einem Thestral.</figcaption>
</figure>

## Sprachchat

Wenn du sprichst, erscheint unter deiner Namenskarte eine goldene Schallwelle. Meldet das Spiel deine Sprachreichweite, siehst du außerdem „Flüstern“, „Normale Stimme“ oder „Rufen“. Die Liste darunter zeigt bis zu vier Personen, die in deiner Nähe sprechen. Wer dir am nächsten ist, steht ganz oben. Du siehst nur Charaktere in deinem Gebiet und deiner virtuellen Welt, die in Reichweite sind und die du hören kannst. Stummgeschaltete Personen erscheinen nicht in der Liste.

Beide Einstellungen sind standardmäßig aktiviert, auch mit einer älteren Version von `config/hud.json`. Setze `voice.nearby` auf `false`, um die Namen auszublenden, oder `voice.show` auf `false`, um die gesamte Anzeige auszublenden. Diese Einstellungen wirken sich nur auf das HUD aus.

## Config

`config/hud.json`, wird beim ersten Start mit den Standardwerten geschrieben. Jede Einstellung steht in der [Config-Referenz](/reference/config#hud-json).

```json
{
  "health": { "show": true, "numbers": true, "lowAt": 25 },
  "stamina": { "enabled": true, "max": 100, "sprintPerSecond": 12, "jumpCost": 6, "dodgeCost": 10, "regenPerSecond": 18, "regenDelay": 1.2, "windedBelow": 30 },
  "mounts": true,
  "location": true,
  "clock": true,
  "tracker": true,
  "session": true,
  "brand": { "show": true, "text": "" },
  "scale": 1,
  "vitals": "bottom-centre",
  "crests": "crests/{house}.webp",
  "house": { "style": "text" },
  "spells": "auto",
  "voice": { "show": true, "nearby": true },
  "hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false },
  "fadeWhenIdle": 12
}
```

Ein paar, die man kennen sollte:

- In `brand.text` kommt der Name deines Servers.
- `stamina.enabled: false` entfernt die Atemanzeige und gibt das Sprinten wieder ans Spiel zurück.
- `vitals: "bottom-left"` schiebt die Anzeigen in die Ecke, falls deine Spieler die Minikarte ausschalten.
- `house.style` legt fest, wie das Haus eines Schülers angezeigt wird. Zur Wahl stehen `"text"`, `"crest"` und `"off"`. Siehe [die Hauszeile](#the-house-line).
- `crests` gibt den Pfad zu den Hauswappen für `house.style: "crest"` an. Er enthält `{house}`. Standardmäßig kommen die vier Wappen aus dem Ordner `dist/ui/crests/` von sb-ui zum Einsatz. Die Charakterauswahl und die Charaktererstellung nutzen dieselben Grafiken. Ersetze sie durch eigene Dateien oder gib eine Webadresse an. Lädt ein Bild nicht, erscheint ein gezeichneter Schild.
- `hideGameHud` blendet den Gesundheitsbalken und die Zauberraute des Spiels aus, da unsere Anzeigen sie ersetzen. Siehe [das spieleigene HUD](#the-game-s-own-hud).
- `spells` steuert unsere Reihe mit den ausgerüsteten Zaubern. Mit `"auto"` erscheint sie, sobald die Zauberanzeige des Spiels ausgeblendet ist. Mit `true` zeigst du die Reihe immer an, mit `false` nie.
- `fadeWhenIdle` bestimmt die Ruhezeit in Sekunden bis zum Verblassen von Anzeigen und Karte (0 bis 600). Mit `0` bleiben sie immer voll sichtbar.

### Die Hauszeile

Beim Testen wirkte das große Wappen auf der Namenskarte zu dominant. Deshalb steht das Haus jetzt in einer Zeile unter dem Namen.

| `house.style` | Was Schüler sehen |
| --- | --- |
| `"text"` (Standard) | `Ravenclaw · Year 3` und ein schmaler Streifen in der Hausfarbe am Rand der Karte. |
| `"crest"` | Dieselbe Zeile mit einem kleinen Wappen daneben. |
| `"off"` | Nur `Year 3`, ohne Angabe des Hauses. |

Vor der Einteilung steht dort `Year 1 · awaiting the Sorting`. Erwachsene haben die Schule hinter sich. Unabhängig vom Stil steht bei ihnen immer der Beruf (oder „Zwischen zwei Jobs“) und nie das Haus.

<figure>
  <img src="/img/hud-house.png" alt="Die Namenskarte mit dem Haus als Textzeile und mit einem kleinen Wappen daneben" loading="lazy">
  <figcaption>Links „text“, rechts „crest“.</figcaption>
</figure>

### Das spieleigene HUD

Unsere Anzeigen und die Zauberreihe ersetzen den Gesundheitsbalken und die Zauberraute des Spiels. Deshalb sind beide standardmäßig ausgeblendet.

```json
"hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false }
```

- `health` und `spells` lassen sich getrennt schalten. Schaltest du `spells` aus, erscheint die Zauberraute des Spiels wieder. Mit `"spells": "auto"` verschwindet dann unsere Reihe, damit du die Zauber nur einmal siehst.
- Mit `groups` blendest du weitere Elemente aus. Gib dafür die genauen Gruppennamen aus dem Spiel an.
- `useGameSettings` ist eine Ausweichlösung und standardmäßig deaktiviert. Mehr dazu weiter unten.

Das Spiel legt selbst fest, welche benannten Gruppen sein HUD enthält. sb-ui fragt die Liste ab und blendet Gruppen aus, deren Namen auf den Gesundheitsbalken oder die Zauberraute hinweisen. Gruppen, deren Namen auf gegnerische Lebensbalken, den Zauberunterricht, das Werkzeugrad oder die Minikarte hinweisen, bleiben unverändert. sb-ui blendet die Gruppen nur vorübergehend aus. Die HUD-Einstellungen des Spielers bleiben unverändert und beim Trennen der Verbindung hebt das Spiel die Ausblendung auf.

Beim Laden eines Charakters zeigt die Client-Konsole, welche Gruppen sb-ui gefunden und welche es ausgeblendet hat.

```
[sb-ui] the game's HUD groups: Minimap, PlayerHealth, SpellLoadout, ... Hidden: PlayerHealth, SpellLoadout.
```

Findet sich kein passender Name für den Gesundheitsbalken oder die Zauber, steht das in derselben Zeile. Wähle die richtigen Namen aus der Liste und trage sie in `groups` ein. Gibt es dafür wirklich keine Gruppe, blendet `"useGameSettings": true` die Elemente über die HUD-Einstellungen des Spielers aus und stellt diese wieder her, wenn der Charakter das Spiel verlässt. Diese Option ist standardmäßig deaktiviert, weil das Spiel die vorübergehend geänderten Einstellungen speichern kann.

::: tip Update von 0.2.36 oder älter
In deiner `hud.json` steht `"hideGameHud": []`. Die leere Liste war der bisherige Standard und aktiviert jetzt den neuen Standard. Der Gesundheitsbalken und die Zauberraute des Spiels werden ausgeblendet. Hast du selbst Gruppennamen eingetragen, werden weiterhin nur diese Gruppen ausgeblendet. Damit das HUD des Spiels unverändert bleibt, verwende `"hideGameHud": { "health": false, "spells": false }`.
:::

### Weniger Last

Das HUD liest das Spiel nur bei Bewegung zehnmal pro Sekunde aus (Sprint, Atemholen, Ritt, frischer Treffer). Sonst sind es fünfmal, im Pausenmenü noch weniger. Der Atem richtet sich nach der tatsächlich verstrichenen Zeit und leert und füllt sich bei jeder Bildrate gleich schnell.

Nur Änderungen gehen an die Seite, die bestehende Elemente aktualisiert. Animationen beschränken sich auf Bewegung und Überblendungen. Hinter der Karte gibt es keinen Weichzeichner. Nach einem Neuaufbau bekommt die Seite Anzeigen, Einstellungen und Tracker sofort zurück.

## So benutzt du es

Meistens rufst du `sb-ui` gar nicht direkt auf. Du rufst den Spieler vom Server aus auf, und `sb-ui` ist das, was es zeichnet:

```ts
player.notify('The owl post has arrived.', 'info');

const pick = await player.ui.menu('Honeydukes', [
  { label: 'Sugar Quill', description: '3 Sickles', value: 'sugar_quill' },
  { label: 'Chocolate Frog', description: '5 Sickles', value: 'chocolate_frog' },
], 'Sweets for every occasion');

const name = await player.ui.input('Name your owl', 'Name', 'Hedwig');
const done = await player.ui.progress('Wrapping it up...', 3000);
```

Aus Client-Code nimmst du direkt seinen Export:

```ts
import { getSpellBoxUi } from '@spellbox/sdk';

getSpellBoxUi()?.notify('Sweets!', 'success');
```

Alles, was im Export steckt, steht auf der [UI-API-Seite](/api/ui).

### Dinge auf den Tracker setzen

```ts
player.ui.track('honeydukes:shift', {
  title: 'Shift at Honeydukes',
  detail: 'Restock the shelves',
  icon: 'briefcase',
  endsInMs: 20 * 60_000,
});

player.ui.track('honeydukes:shift', null); // take it off
```

Gleicher Schlüssel, gleiche Zeile: Schickst du ihn noch einmal, wird sie ersetzt. Mit `startsInMs` zählt sie bis zum Start herunter, dann bis zum Ende, und verschwindet kurz nachdem sie endet. Das Icon kann jedes der [Glyphen](/build/glyphs) von Spell-Box sein, nach Namen (`bell`, `book`, `goblet`, `hourglass`, `case`, `potion`...); ein unbekannter Name zeigt den Stern. Bis zu vier Zeilen sind gleichzeitig zu sehen.

## Die Bausteine

| Baustein | Wofür er da ist |
| --- | --- |
| HUD | Wer du bist, dein Geldbeutel, Gesundheit, Atem, wo du bist, die Uhrzeit und was gerade läuft. Aktualisiert sich selbst. |
| Benachrichtigungen | Toasts in vier Varianten, `info`, `success`, `warning` (oder `warn`) und `error`. Wiederholungen erscheinen im sichtbaren Toast als ×2, ×3. |
| Menü | Liste mit Titel. Wähle einen Eintrag (Maus, Pfeile, Pos1/Ende, Eingabe) oder schließe sie. |
| Eingabe | Eine Textzeile mit Beschriftung. |
| Fortschrittsbalken | Ein zeitgesteuerter Balken, den der Spieler abbrechen kann. |

## Mach es zu deinem

Du kannst es umgestalten oder rauswerfen und dein eigenes schreiben. Wenn du es ersetzt, behalte den Export `ui` (`notify`, `menu`, `input`, `progress`, `cancelProgress`, `track`), damit alles andere weiter funktioniert, und hör auf diese Pushes vom Client von `sb-core`:

| Push | Was zu tun ist |
| --- | --- |
| `notify` | Einen Toast zeigen: `{ message, kind }`. |
| `ui` | Der Server wartet auf ein Menü, eine Eingabe oder einen Fortschrittsbalken. Antworte mit `getSpellBoxClient().respond(id, value)`. |
| `characters` | Die Charakterauswahl ist offen, also blende dein HUD aus. |
| `hud:track` | Eine Tracker-Zeile: `{ key, title, detail?, icon?, startsInMs?, endsInMs? }`, oder `{ key, off: true }`. |
| `hud:clock` | Die Spielzeit: `{ minute, perSecond }`, Minuten nach Mitternacht und Spielminuten pro echter Sekunde. |
| `sb-ui:hud` | Die eigene Config von sb-ui und die Sitzungsnummer des Spielers. |

Die Daten des Spielers kommen über `getSpellBoxClient().onPlayerData(...)` an.

```ts
const client = getSpellBoxClient();

client.on('notify', ({ message, kind }) => showToast(message, kind));
client.on('ui', async (request) => {
  // request is { id, kind: 'menu' | 'input' | 'progress', ...whatever that kind needs }
  const answer = await drawIt(request);
  client.respond(request.id, answer);
});
client.onPlayerData((data) => drawHud(data));
```

Bau deine Ansicht mit [`createManagedView`](/build/client-and-ui), damit die Eingabe richtig behandelt wird.

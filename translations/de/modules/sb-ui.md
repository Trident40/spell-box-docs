---
source: 0003582e1d
---

# sb-ui

<div class="api-meta"><span class="tag client">Client</span><span class="tag">Server</span></div>

Alles, was du beim Spielen siehst: das HUD, die Benachrichtigungen, das Seitenmenü, die Texteingabe und der Fortschrittsbalken. Eine einzige Web-Ansicht im mitternachtsblau-goldenen Look von Spell-Box. `sb-core` sagt ihr, was sie zeigen soll, und sie schickt die Antworten zurück. Ihre Serverhälfte liest nur `config/hud.json` und gibt es an das HUD jedes Spielers weiter.

<figure>
  <img src="/img/hud.jpg" alt="Das Spell-Box-HUD bei einer Schülerin: Ort, Uhr, Namenskarte, Geldbeutel, die laufende Stunde, Gesundheit und Atem" loading="lazy">
  <figcaption>Eine Drittklässlerin auf dem Weg zu Zauberkunst.</figcaption>
</figure>

## Das HUD

**Oben rechts**

- **Wo und wann.** Schloss Hogwarts (und welches Stockwerk), Hogsmeade oder die Highlands, abgelesen von der Minikarte des Spiels. Daneben die Schlossuhr, wenn [`sb-school`](/modules/sb-school#the-school-day) die Spielzeit steuert, mit einer Sonne am Tag und einem Mond in der Nacht.
- **Die Namenskarte.** Das Hauswappen (eigene Wappen-Grafiken von Spell-Box, austauschbar mit [`crests`](#config)), der Name, die Sitzungsnummer (die, die man in Befehle tippt), dann Haus und Jahrgang, oder bei Erwachsenen ihr Job und ein **Im Dienst**-Schild.
- **Der Geldbeutel.** Galleonen, Sickel und Knuts. Geld, das reinkommt, glitzert kurz und schwebt als "+ 3S" davon; Geld, das rausgeht, macht dasselbe in Rot. Erwachsene sehen ihr Gringotts-Verlies darunter.
- **Der Tracker.** Zeilen, die andere Ressourcen mit einem Countdown auf dem Bildschirm halten. `sb-school` zeigt dort die laufende Stunde, dann Mittagessen, Freizeit und Sperrstunde. Deine Ressource kann das auch, siehe [unten](#putting-things-on-the-tracker).

**Unten in der Mitte**, weg von der Minikarte des Spiels

- **Gesundheit**, direkt aus dem Spiel. Ein Treffer hinterlässt eine blasse Spur, die nach einem Moment abläuft, Heilung leuchtet, und bei einem Viertel oder weniger schlägt das Herz und die Bildschirmränder pulsieren rot.
- **Atem** (Ausdauer). Das ist Spell-Box' eigener: Sprinten, Springen und Ausweichen verbrauchen ihn, und er kommt zurück, sobald du aufhörst. Ist er leer, bist du **außer Atem** und kannst nicht sprinten, bis etwa ein Drittel zurück ist. Ist er voll, blendet er sich aus.
- **Besen und Reittier.** Die Boost-Anzeige des Besens, während du fliegst, und die Gesundheit deines Hippogreifs oder Thestrals, während du reitest.
- Ein kleines Spell-Box-Zeichen unter den Anzeigen, oder der Name deines Servers.

<figure>
  <img src="/img/hud-adult.jpg" alt="Das HUD bei einem Auror im Dienst, auf einem Besen" loading="lazy">
  <figcaption>Ein Auror auf Streife, auf dem Besen.</figcaption>
</figure>

Wenn du zu Boden gehst, wird der Bildschirm dunkel und zeigt **Schwer verwundet**, bis du wieder auf den Beinen bist. Das ganze HUD blendet sich aus, solange das Pausenmenü des Spiels offen ist, der Charakterbildschirm angezeigt wird oder der Bildschirm einer anderen Ressource offen ist (der Ranzen, ein Laden: alles, was den Bildschirm mit `createManagedView` beansprucht), und es skaliert mit der Bildschirmhöhe.

<figure>
  <img src="/img/hud-low.jpg" alt="Wenig Gesundheit, außer Atem, auf einem Thestral" loading="lazy">
  <figcaption>Wenig Gesundheit und außer Atem, auf einem Thestral.</figcaption>
</figure>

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
  "hideGameHud": []
}
```

Ein paar, die man kennen sollte:

- In `brand.text` kommt der Name deines Servers.
- `stamina.enabled: false` entfernt die Atemanzeige und gibt das Sprinten wieder ans Spiel zurück.
- `vitals: "bottom-left"` schiebt die Anzeigen in die Ecke, falls deine Spieler die Minikarte ausschalten.
- `crests` gibt an, woher die Hauswappen kommen, mit `{house}` darin. Standard sind die vier Wappen, die in `dist/ui/crests/` von sb-ui mitkommen (Charakterauswahl und -erstellung nutzen dieselben Grafiken). Leg deine eigenen Dateien darüber oder lass es auf eine Adresse zeigen. Lädt ein Bild nicht, erscheint ein gezeichneter Schild.
- `hideGameHud` blendet Teile des spieleigenen HUDs beim Spielen aus. Wenn ein Charakter lädt, listet die Client-Konsole die Namen, die das Spiel kennt.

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
| Benachrichtigungen | Toasts in drei Sorten: `info`, `success` und `error`. |
| Menü | Eine Liste mit Titel. Der Spieler wählt etwas aus oder schließt sie. |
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

---
source: 28c8d38c4b
---

# Charaktere

Ein Charakter ist das, was ein Spieler tatsächlich spielt. Ein Konto kann mehrere haben (standardmäßig drei, bis zu zehn, wenn du `characters.maxCharacters` erhöhst).

## Die Citizen-ID

Jeder Charakter hat eine feste **Citizen-ID** aus acht Zeichen, zum Beispiel `AB12CD34`. Sie ändert sich nie und wird nie wiederverwendet.

Das ist die ID für deine eigenen Tabellen. Nicht die Sitzungsnummer und nicht `source`: Beide gehören zu einer Verbindung und bedeuten später jemand anderen.

```ts
const player = sb.getPlayer(source);            // by connection
const same = sb.getPlayerByCitizenId('AB12CD34'); // by character, if they're in play

// Works whether they're online or not
const who = await sb.characters.lookup('AB12CD34');
// -> { citizenId: 'AB12CD34', name: 'Hermione Granger', stage: 'graduate' }
```

## Woraus ein Charakter besteht

`player.data` ist alles über ihn. Es ist schreibgeschützt; um etwas zu ändern, nutzt du die Methoden am Spieler.

| Feld | Was drinsteht |
| --- | --- |
| `citizenId` | Die feste Charakter-ID. |
| `accountId` | Die Spell-Box-ID des Kontos, dem er gehört. |
| `source` | Seine aktuelle Verbindung. |
| `charinfo` | Vor- und Nachname, Geburtsdatum, Geschlecht, Nationalität. |
| `stage` | `'student'` oder `'graduate'`. Siehe unten, das ist sehr wichtig. |
| `school` | Haus, Jahrgang, Stunden, bestandene Lektionen, ZAG- und UTZ-Ergebnisse, Hauspunkte, Schulämter. Bleibt ein Leben lang. |
| `job` / `gang` | Name, Bezeichnung, Rang, Lohn, im Dienst, Chef. |
| `money` | `purse` und `gringotts`, in Knuts. |
| `items` | Sein Ranzen, Platz für Platz. |
| `metadata` | Ein Beutel für alles, was sich deine Ressourcen merken wollen. |
| `appearance` | Sein Aussehen: Gesicht, Haare, Haut, Stimme. |

Die genaue Form von allem steht auf der [Typen-Seite](/api/types#playerdata).

## Schüler oder Absolvent

Das ist die Idee, an der das ganze Framework hängt. Jeder Charakter ist in einer von zwei Phasen:

- **`student`**: in Hogwarts. Er hat ein Haus, einen Jahrgang und Stunden. Er hat einen Geldbeutel, aber noch kein Verlies.
- **`graduate`**: Er hat die Schule verlassen. Jobs, Löhne, die Bank und die Jobbörse öffnen sich.

Vieles prüft die Phase für dich. Befehle können `studentsOnly` oder `graduatesOnly` sein. Jobs können `stage: 'graduate'` verlangen. Geld, das ins Verlies eines Schülers gezahlt wird, landet stattdessen in seinem Geldbeutel.

```ts
if (player.data.stage === 'student') {
  player.notify(`Shouldn't you be in ${player.data.school.house} tower by now?`);
}
```

Der Wechsel von einer Phase zur anderen ist der Abschluss, und den erledigt [`sb-school`](/modules/sb-school). Die Schulakte bleibt danach am Charakter, so kann ein Job Jahre später nach UTZ fragen.

## Einen Charakter ändern

Jede Änderung läuft über eine Methode. Jede prüft, was du verlangt hast, aktualisiert den Charakter, synchronisiert seinen Client und feuert ein Event.

```ts
player.money.add('purse', coins(5), 'found it down the back of a sofa');
player.items.add('chocolate_frog', 3);
player.setJob('auror', 0);     // { ok: false, reason: 'You need at least E in your Defence...' }
player.setDuty(true);
player.metadata.set('quidditch:position', 'seeker');
player.notify('Welcome to the team!', 'success');
```

Methoden, die aus einem echten Grund abgelehnt werden können, geben ein `Result` zurück: entweder `{ ok: true }` oder `{ ok: false, reason }`, wobei `reason` schon so geschrieben ist, dass der Spieler es lesen kann. Du kannst also Folgendes tun:

```ts
const result = player.setJob('healer', 0);
if (!result.ok) player.notify(result.reason, 'error');
```

Alles, was du aufrufen kannst, steht auf der [Spieler-API-Seite](/api/player).

## Metadaten: deine eigenen Notizen zu einem Charakter

In `metadata` merkt sich deine Ressource Dinge über einen Charakter, ohne eine eigene Tabelle zu brauchen. Es wird mit dem Charakter gespeichert.

```ts
player.metadata.set('ollivanders:wand', 'wand_holly');
const wand = player.metadata.get<string>('ollivanders:wand');
```

Setz den Namen deiner Ressource vor deine Schlüssel, damit sich nie zwei Ressourcen um denselben streiten. Für alles Große oder alles, was du über viele Charaktere hinweg abfragen musst, leg stattdessen [eine eigene Tabelle](/build/database) an.

## Aussehen

Jeder Charakter behält sein eigenes Gesicht, seine Haare, Haut und Stimme, erstellt im [Spiegel](/modules/sb-characters#the-looking-glass). `sb-core` legt das Aussehen jedes Mal wieder an, wenn der Charakter gespielt wird.

Kleidung gehört nicht zum Aussehen. Die kommt aus der Ausrüstung des Charakters, so kann ein Aussehen niemandem kostenlose Umhänge verschaffen.

Das Aussehen ändert sich über Code, und genau das willst du für einen Friseur, einen Spiegel oder einen Vielsaft-Trank, der nachlässt:

```ts
const look = player.appearance.get();
if (look) {
  player.appearance.set({ ...look, presets: { ...look.presets, hairStyle: 'HairFemale040' } });
}
```

`sb-core` säubert jedes Aussehen vor dem Speichern, damit Müll von einem Client nie in deiner Datenbank landet.

::: info Änderungen übernehmen, die das Spiel meldet
Standardmäßig ändert sich ein Aussehen nur über `appearance.set`. Wenn du lieber Änderungen behalten willst, die das Spiel selbst meldet, setz `characters.keepGameLookChanges` in `core.json` auf `true`. Es ist aus, weil ein manipulierter Client sonst sein eigenes Gesicht dauerhaft umschreiben könnte.
:::

## Der Lebenszyklus, und wo du dich einklinken kannst

| Moment | Event | Gut für |
| --- | --- | --- |
| Angemeldet, noch kein Charakter | `account:connected` | Einen eigenen Charakterbildschirm zeigen |
| Ein Charakter wurde gerade erstellt | `character:created` | Willkommenseulen, einmalige Einrichtung |
| Ein Charakter kam ins Spiel | `player:loaded` | Fast alles: Zustand wiederherstellen, ihn begrüßen |
| Ein Charakter hat das Spiel verlassen | `player:unloaded` | Aufräumen, was du verfolgt hast |

Um zu ändern, womit ein brandneuer Charakter startet, oder um einen abzulehnen, nutz einen Erstellungs-Hook. Er läuft, bevor der Charakter gespeichert wird:

```ts
sb.characters.onCreate((draft, input) => {
  if (input.lastName.toLowerCase() === 'voldemort') return 'We do not say that name here.';
  draft.items.push({ slot: 1, name: 'chocolate_frog', count: 3, metadata: {} });
  return draft;
});
```

Gib einen String zurück, um den Charakter mit dieser Meldung abzulehnen. Ansonsten gib den Entwurf zurück. Dieses `return draft` ist wichtig, denn deine Ressource bekommt eine Kopie.

Die Bildschirme dafür sind [`sb-characters`](/modules/sb-characters). Die Logik darunter (`sb.characters.list / create / select / remove / logout`) steckt im Kern, deshalb kannst du [die Bildschirme ersetzen](/build/replacing-a-module), ohne die Regeln neu zu schreiben.

---
source: eb18e49486
---

# sb-auror

Recht und Ordnung für deine Stadt. Auroren und die Magische Polizeibrigade können Leute mit Incarcerous fesseln, am Arm abführen, durchsuchen, ihnen den Zauberstab abnehmen und dann in der **Aurorenzentrale** entscheiden, was passiert: eine Verwarnung, ein Bußgeld, eine Arrestzelle oder eine Weile in Askaban. Alles landet in einem Strafregister, das in der Datenbank bleibt, und Steckbriefe erscheinen von selbst auf deinen sb-billboards-Tafeln.

Es braucht [sb-core](/modules/sb-core). Deutlich besser wird es mit [sb-3rdeye](/modules/sb-3rdeye) (alles Handfeste läuft darüber), [sb-inventory](/modules/sb-inventory) (Durchsuchen und Beschlagnahmen), [sb-gringotts](/modules/sb-gringotts) (Bußgelder, die ans Verlies gehen) und [sb-billboards](/modules/sb-billboards) (Steckbriefe).

## Wer was darf

Standardmäßig sind zwei Jobs aus `jobs.json` für die Strafverfolgung zuständig. Jede Befugnis wird ab einem bestimmten Rang freigeschaltet, und du kannst jede davon in `config/auror.json` verschieben:

| Befugnis | Aurorenzentrale | Magische Polizeibrigade |
| --- | --- | --- |
| Fesseln, abführen, durchsuchen, Arrestzellen, Bußgelder, Register | Auror in Ausbildung (0) | Streifenzauberer (0) |
| Zauberstab abnehmen | Auror in Ausbildung (0) | Oberstreifenzauberer (1) |
| Nach Askaban schicken | Auror (1) | nie |
| Haftbefehle erlassen | Oberauror (2) | Hauptmann der Streife (2) |
| Eine Akte begnadigen | Leitung der Aurorenzentrale (3) | nie |

Beamte müssen im Dienst sein (`/duty`), außer du schaltest `dutyRequired` ab. Der höchste Rang jeder Truppe ist ihr Chef, er stellt also über das übliche [Chef-Menü](/modules/sb-jobs#running-a-workplace) ein, entlässt und befördert.

## Auf der Straße

Halt das dritte Auge auf jemanden in Reichweite:

- **Incarcerous (fesseln)**: ein kurzer Zauber, dann Seile. Die Person kann nicht laufen, nicht zaubern und nicht an ihren Ranzen. Loggt sie sich gefesselt aus, kommt sie gefesselt an derselben Stelle zurück.
- **Relashio (freilassen)**: Die Seile fallen ab.
- **Am Arm abführen**: Die Person läuft hinter dir her, bis du loslässt.
- **Durchsuchen**: Du siehst ihren Geldbeutel und ihren Ranzen. Verbotene Ware (standardmäßig ein Verfluchtes Artefakt) kann als Beweismittel beschlagnahmt werden. Höhere Beamte können alles beschlagnahmen.
- **Zauberstab beschlagnahmen / zurückgeben**: kein Zauberstab, keine Zauber.
- **Akte anlegen / Vorstrafen prüfen**: springt direkt in die Zentrale, mit der Person schon ausgewählt.

Wer gefesselt ist, kann die **Leertaste** drücken, um sich zu wehren. Das dauert ein paar Sekunden, klappt in einem von fünf Fällen und braucht dazwischen eine Verschnaufpause. Wer gerade abgeführt wird, kann sich nicht wehren. Beamte im Dienst in der Nähe (bis 50 m) bekommen Bescheid, wenn sich jemand befreit. Gefällt dir nicht? Setz `restrain.struggle` auf `false`.

Es gibt auch Befehle, für den Fall, dass das Auge gerade nicht passt: `/incarcerous <id>`, `/relashio <id>`, `/escort <id>`, `/search <id>` und `/backup`, das einen Patronus an alle Beamten im Dienst schickt und eine Markierung auf ihre Karte setzt.

## Die Aurorenzentrale

**F5** (oder `/auror`) öffnet sie für Beamte. Spieler können die Taste unter Steuerung im Spiel ändern.

- **Akte**: Wähl den Verdächtigen (jemanden in der Stadt oder eine Citizen-ID für jemanden, der nicht da ist), hak die Anklagepunkte an, füg Notizen hinzu und entscheide: Verwarnung, Bußgeld, Arrestzelle oder Askaban. Bußgeld und Zeit ergeben sich aus den Anklagepunkten. Bußgelder kommen zuerst aus dem Geldbeutel und dann aus dem Verlies. Was nicht bezahlt werden kann, wird in der Akte vermerkt.
- **Gesucht**: offene Haftbefehle als Steckbriefe auf Pergament. Erlass einen neuen mit Grund und optionaler Belohnung oder zieh einen zurück. Wird gegen jemanden eine Akte angelegt, sind seine Haftbefehle damit vollstreckt.
- **Register**: jede Akte und jeder Haftbefehl einer Person, mit der Summe der Bußgelder und Askaban-Strafen. Die Leitung der Zentrale kann hier eine Akte begnadigen: Sie bleibt gespeichert, als begnadigt markiert, und lässt die Person frei, falls sie noch sitzt.
- **Gewahrsam**: alle in einer Zelle oder in Askaban, wie lange sie noch haben und ein Knopf, um sie früher rauszulassen.

## Zellen und Askaban

Die Zeit läuft nur ab, solange der Gefangene in der Stadt ist, also kann niemand seine Strafe durch Ausloggen absitzen. Wer sich zu weit entfernt, wird zurückgeholt. Ist die Zeit um, wird er am Entlassungspunkt freigelassen.

Das Team richtet die Orte im Spiel ein. Stell dich dorthin, wo er sein soll, und tipp:

```
/aurorplace azkaban                 where Azkaban prisoners are kept
/aurorplace release                 where people are let out
/aurorplace cell <name> [label]     a holding cell (add as many as you like)
/aurorplace remove <name>
/aurorplace list
```

Solange es Askaban und einen Entlassungspunkt nicht gibt, schickt die Zentrale niemanden dorthin und sagt das auch. Bei einer Arrestzelle kommt die Person in die leerste.

Team mit `admin.auror` bekommt außerdem `/release <id>` (aus dem Gewahrsam, Seile ab, Zauberstab zurück) und `/clearrecord <id or citizen id>` (begnadigt jede Akte im Register und schließt die Haftbefehle).

## Steckbriefe

Läuft sb-billboards, zeigt jede Tafel, deren Name `wanted` enthält, die offenen Haftbefehle als Steckbriefe, und einen Aushang "Niemand wird gesucht", wenn es keine gibt. Das Wort änderst du mit `billboards.match`.

## Config

`config/auror.json` wird beim ersten Serverstart geschrieben. Die Teile, die du am ehesten anfasst, stehen unten, und jedes Feld steht in der [Config-Referenz](/reference/config#auror-json).

| Einstellung | Standard | Was sie macht |
| --- | --- | --- |
| `key` | `"f5"` | Öffnet die Zentrale. F9 und F12 gehen nicht. |
| `dutyRequired` | `true` | Nur im Dienst arbeiten. |
| `forces` | auror, mlep | Welche Jobs für die Strafverfolgung zuständig sind und ab welchem Rang jede Befugnis gilt. |
| `reach` | `250` | Wie nah du für Handfestes sein musst, in cm. |
| `restrain.castMs` | `1500` | Wie lange Incarcerous dauert. |
| `restrain.struggle` / `breakChance` / `struggleCooldown` | `true` / `0.2` / `30` | Sich freikämpfen. |
| `restrain.keepOnLogout` | `true` | Ausloggen löst die Fesseln nicht. |
| `search.contraband` | `["dark_artefact"]` | Gegenstände, die jeder Beamte beschlagnahmen darf. |
| `search.seizeAnythingFrom` | `2` | Rang, der alles beschlagnahmen darf. `-1` für niemanden. |
| `cells.maxMinutes` / `defaultMinutes` | `15` / `5` | Grenzen für Arrestzellen. |
| `azkaban.maxMinutes` | `60` | Längste Askaban-Strafe. |
| `fines.max` | `"1000g"` | Höchstes Bußgeld pro Akte. |
| `fines.mode` | `"vanish"` | `"vanish"` nimmt Bußgelder aus dem Spiel, `"treasury"` behält sie in einer Staatskasse des Ministeriums, die die Zentrale sehen kann. |
| `fines.fromVault` | `true` | Den Rest aus Gringotts nehmen, wenn der Geldbeutel leer ist. |
| `charges` | 12 Anklagepunkte | Jeder Anklagepunkt mit Bußgeld und Askaban-Minuten. Füg eigene hinzu. |
| `warrants.maxReward` | `"500g"` | Höchste Belohnung auf einem Haftbefehl. |
| `billboards.enabled` / `match` | `true` / `"wanted"` | Steckbriefe auf sb-billboards-Tafeln. |
| `backup.seconds` | `180` | Wie lange eine Verstärkungs-Markierung auf der Karte bleibt. |

## Für Entwickler

Andere Ressourcen kommen über [`getAuror()`](/api/auror) an all das heran: prüfen, ob jemand gefesselt ist, eine Akte anlegen, einen Haftbefehl erlassen, ein Register lesen. Die [Events](/reference/events#auror) sagen dir, wenn jemand gefesselt, angeklagt, eingesperrt oder freigelassen wird.

Jede Aktion eines Beamten landet außerdem über [`getAdmin().log()`](/api/admin#log) im Aktivitätsprotokoll von [sb-admin](/modules/sb-admin).

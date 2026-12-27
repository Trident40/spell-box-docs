---
source: f9ae81db8f
---

# sb-inventory

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Dein Ranzen, deine Garderobe und jede Truhe und Kiste in der Welt, alles auf einem Bildschirm. Drück **I** (ändern kannst du das unter Steuerung, im Abschnitt mit dem Namen deines Servers) oder tipp `/inventory`. Da das spieleigene Inventar gesperrt ist, öffnet I stattdessen unseres.

<figure>
  <img src="/img/satchel.jpg" alt="Der Ranzen, der Spiegel und ein Schulkoffer" loading="lazy">
  <figcaption>Der Ranzen, der Spiegel und ein Schulkoffer an der Seite.</figcaption>
</figure>

Der Bildschirm hat drei Teile:

- **Der Ranzen** links. 40 Plätze, eine Gewichtsanzeige, dein Geldbeutel, ein Suchfeld und Reiter, um nach Art zu filtern (Essen, Tränke, Bücher, Kleidung...).
- **Der Spiegel** in der Mitte. Ein Live-Spiegelbild deines Charakters mit einem Platz für alles, was du tragen kannst: Kopf, Gesicht, Hals, Handschuhe, Umhang, Kleidung und Zauberstab. Zieh am Spiegel, um dich zu drehen, und wechsel zwischen ganzer Figur, Hüfte und Gesicht.
- **Die Seitenleiste** rechts. Alles in deiner Nähe: ein Koffer, eine gemeinsame Kiste oder Sachen, die jemand auf dem Boden liegen gelassen hat. Zieh Dinge auf die freie Fläche, um sie dort zu lassen.

Unter dem Spiegel liegt die **Schnellleiste**: die ersten fünf Ranzenplätze, standardmäßig auf **5 6 7 8 9** gelegt (1 bis 4 wirken schon deine Zauber). Drück eine Taste, um zu benutzen, was auf diesem Platz liegt, ohne etwas zu öffnen.

## Sachen verschieben

| Mach das | Und |
| --- | --- |
| Ziehen | Verschieben, stapeln oder tauschen. Klappt zwischen Ranzen, Plätzen am Körper, Lager und Boden. |
| Shift + Ziehen | Den halben Stapel verschieben. |
| Strg + Klick | Schnell auf die andere Seite verschieben (Ranzen ↔ Lager, oder anziehen). |
| Doppelklick | Benutzen, anziehen, ausziehen oder aufheben. |
| Rechtsklick | Alles andere: benutzen, anziehen, teilen, geben, ablegen oder für immer verschwinden lassen (*Evanesco*). |
| Schnellzugriff (5 bis 9) | Bei offenem Ranzen legst du den Gegenstand unter dem Mauszeiger auf diesen Platz. Anderswo benutzt du, was dort liegt. |
| `/` oder Strg + F | Springt zur Suche nach Namen, Arten und Beschreibungen. Esc leert das Feld. |

**Ordnen** neben der Suche vereint passende Stapel und sortiert den Ranzen nach Art und Namen. Der Schnellzugriff bleibt unverändert. Seitlich findest du **Alles nehmen** für alles, was hineinpasst, auch Teile zu schwerer Stapel, und **Ordnen**. Bei Truhen und Kisten ergänzt **Passendes verstauen** vorhandene Stapel um alles Passende aus deinem Ranzen.

Beim Ziehen zeigt die Gewichtsleiste „Platz für 2 kg mehr“ oder rot „300 g zu schwer“ an. Ungeeignete Plätze und zu schwere Ziele leuchten vor dem Loslassen rot. Beim Teilen oder Weitergeben wählst du die Menge, auch per **1**, **Hälfte** oder **Alle**.

Wer dieselbe Truhe oder dieselben Sachen am Boden betrachtet, sieht deine Änderungen sofort. Überreichte Gegenstände erscheinen direkt im offenen Ranzen.

<figure>
  <img src="/img/satchel-menu.jpg" alt="Rechtsklick auf einen Umhang im Ranzen" loading="lazy">
  <figcaption>Rechtsklick auf irgendwas für die volle Liste.</figcaption>
</figure>

Alles wird auf dem Server geprüft. Die Seite fragt nur, sb-core entscheidet. Nichts wird verdoppelt, egal wie schnell jemand klickt, und beim Geben verlässt der Gegenstand deinen Ranzen, bevor er im anderen ankommt (sind dessen Taschen voll, kommt er direkt zurück).

Wer mit Incarcerous gefesselt wurde ([sb-auror](/modules/sb-auror)), kann in seinen Ranzen schauen, aber nichts verschieben, benutzen, ablegen, geben oder anziehen, bis die Fesseln ab sind. Deine eigenen Ressourcen können dasselbe mit `player.metadata.get('restrained')` prüfen.

## Kleidung sind jetzt Gegenstände

Die spieleigenen Seiten für Inventar und Ausrüstung sind ausgegraut (`blockGameMenus`), also ist der Ranzen der einzige Weg, sich anzuziehen. Umhänge, Hüte, Schals, alles davon sind echte Gegenstände: Du kannst sie tragen, tauschen, verkaufen, verlieren.

Wenn ein Charakter zum ersten Mal damit spielt, wird alles, was er anhat, in Gegenstände umgewandelt und ihm angezogen (`takeWornClothes`), damit sich niemand nackt einloggt. Danach trägst du das, was auf deinen Plätzen am Körper liegt, und sonst nichts. Ändert das Spiel heimlich deine Kleidung, wirst du wieder in deine eigene gesteckt.

Getragene Kleidung ist standardmäßig **nur Optik** (`gearStats: false`): kein zusätzlicher Schutz und keine Eigenschaften durch einen schicken Hut. Stell es auf `true`, wenn du die Ausrüstungswerte des Spiels zurückhaben willst.

### wardrobe.json

`config/wardrobe.json` ist die Liste der Dinge, die man tragen kann. Sie wird beim ersten Serverstart geschrieben, mit einem Startset (Schulumhänge, Hausschals, ein paar Hüte, Brillen, Kräuterkunde-Handschuhe und so weiter). Jeder Eintrag zeigt auf eine GearID des Spiels:

```json
{
  "robe_traditional": { "label": "Traditional School Robe", "slot": "back", "id": "Back_001", "weight": 900 },
  "scarf_house": { "label": "Striped House Scarf", "slot": "neck", "id": "Neck_001", "weight": 200 }
}
```

Die Plätze sind `head`, `face`, `neck`, `hands`, `back` (Umhänge und Mäntel), `outfit` (die Uniform oder Kleidung darunter) und `wand` (ein Zauberstab-*Stil*).

Du kennst die ID nicht? Zieh es im Spiel an und tipp `/wardrobe worn`, oder such mit `/gearids scarf`. Dann trägt `/wardrobe add neck Neck_014 Woollen Scarf` es für dich in die Datei ein.

Das Spiel hängt manchmal etwas an eine ID an (`/wardrobe worn` sagt vielleicht `Outfit_002_Basic`). Das ist dasselbe Teil wie `Outfit_002`, und beide Schreibweisen funktionieren überall. Alles, was jemand trägt und noch nicht in der Datei steht, wird von selbst hinzugefügt, mit seinem richtigen Namen aus dem Spiel ("Common Victorian Garb"), du musst also selten selbst etwas benennen.

Du kannst auch jedem Gegenstand in `items.json` von sb-core ein `gear`-Feld geben (`{ "slot": "head", "id": "Head_015" }`), dann kann man ihn tragen. Tragbares lässt sich nicht stapeln.

## Lager und der Boden

Stell dich dorthin, wo eines hin soll, und tipp:

```
/stash add gryffindor_trunks 30 personal Your school trunk house=gryffindor stage=student
/stash add ministry_chest 50 shared Evidence locker job=auror
/stash add flat_wardrobe 40 personal Wardrobe stage=adult
```

`personal` heißt, jeder bekommt an dieser Stelle seinen eigenen privaten Koffer. `shared` ist eine Kiste, in die alle greifen können. `job=` und `house=` beschränken es auf einen Job oder ein Haus, und `stage=student` oder `stage=adult` auf Schüler oder auf Leute, die Hogwarts verlassen haben (so bleiben Schlafsaalkoffer in der Schule und Lager für Erwachsene sind für Erwachsene). Kombinier das, wie du willst. Der Name ist das, was du am Ende tippst, es wird nichts für dich ergänzt. `/stash list` zeigt sie, `/stash remove <id>` entfernt eines (der Inhalt bleibt erhalten, stellst du es mit derselben ID wieder auf, ist alles wieder da).

Lager liegen in der Datenbank (`sb_stashes` und `sb_stash_items`). Die erste Änderung an einer Truhe wird sofort gespeichert, rasche Folgeänderungen nach rund 750 ms gemeinsam. So braucht das Leeren nicht für jeden Platz einen Schreibvorgang. Beim Ressourcenstopp wird alles Ausstehende gespeichert, beim Ausloggen werden eigene Truhen gespeichert und aus dem Speicher entfernt. Gegenstände am Boden verschwinden nach `ground.minutes` Minuten ohne Berührung oder beim Serverneustart.

## Gegenstandsbilder {#item-pictures}

Für jeden Gegenstand probiert der Ranzen in dieser Reihenfolge:

1. `images/<item>.png` im Ordner dieser Ressource (leg deine eigenen dort ab, sie werden von git ignoriert)
2. das `image` des Gegenstands aus `items.json`. `cdn:items/drinks/wy_bottle_of_butterbeer.webp` heißt "vom Icon-CDN"
3. bei Kleidung das passende Bild vom Icon-CDN, ausgewählt nach GearID, Geschlecht und Haus
4. unser eigenes kleines Strich-Icon für diesen Platz oder diese Art Gegenstand

Die Bilder stammen von **[hogwarts-icons](https://github.com/denizwp/hogwarts-icons) von [denizwp](https://github.com/denizwp)**. Ein riesiges Dankeschön dafür, dass sie das zusammengestellt haben und wir es nutzen dürfen. Sie werden direkt von deren CDN geladen, wenn der Ranzen aufgeht, und nichts davon wird in dieses Repo kopiert. Setz `icons.cdn` auf `""`, wenn du sie lieber nicht nutzen willst (oder lass es auf deinen eigenen Mirror zeigen).

## Config

`config/inventory.json`:

| Einstellung | Standard | Was sie macht |
| --- | --- | --- |
| `maxWeight` | `25000` | Wie viel ein Charakter tragen kann, in Gramm. `0` heißt keine Grenze. Getragene Kleidung zählt nicht. |
| `hotbar` | `5` | Wie viele der ersten Ranzenplätze die Schnellleiste bilden (0 bis 10). |
| `gearStats` | `false` | `false`: Kleidung ist nur Optik. `true`: Sie behält die Werte und Eigenschaften des Spiels. |
| `blockGameMenus` | `true` | Graut die spieleigenen Seiten für Inventar und Ausrüstung aus. |
| `mirrorLight` | `1.8` | Wie hell dein Charakter im Spiegel beleuchtet ist. `1` ist das eigene Studiolicht des Spiels. |
| `takeWornClothes` | `true` | Beim ersten Laden eines Charakters wird das, was er trägt, zu Gegenständen. |
| `giveReach` | `400` | Wie nah du sein musst, um etwas zu übergeben, in cm. |
| `stashReach` | `250` | Standardreichweite für Lager, die mit `/stash` aufgestellt werden, in cm. |
| `icons.cdn` | `"https://cdn.tools.deniz.cyou/icons/"` | Woher Gegenstandsbilder geladen werden. `""` schaltet das ab. |
| `ground.enabled` | `true` | Erlaubt, Dinge auf den Boden zu legen. |
| `ground.reach` | `250` | Wie nah ein Haufen sein muss, damit man ihn sieht, in cm. |
| `ground.minutes` | `30` | Unberührte Haufen verschwinden nach dieser Zeit. |
| `ground.slots` | `30` | Wie viel in einen Haufen passt. |

## Befehle

| Befehl | Wer | Macht |
| --- | --- | --- |
| `/inventory` | alle | Öffnet den Ranzen (I auch). |
| `/give <id> <slot> [count]` | alle | Gibt jemandem in der Nähe etwas. |
| `/stash add\|remove\|list` | `admin.stashes` | Koffer und Kisten aufstellen, entfernen und auflisten. |
| `/gearids [filter]` | `admin.items` | Die Kleidungs-IDs des Spiels. |
| `/wardrobe add <slot> <GearID> <label>` | `admin.items` | Macht etwas tragbar. |
| `/wardrobe worn` | `admin.items` | Was du gerade anhast, als GearIDs. |
| `/wardrobe check` | `admin.items` | Zieht dir die Kleidung aus deinem Ranzen noch einmal an und sagt im Chat genau, was das Spiel abgelehnt hat. |

## Für Entwickler

Alles, was du mit `player.items.add` oder `sb.items.define` hinzufügst, taucht von selbst im Ranzen auf. Bewegungen auf Platzebene gibt es auch direkt am Spieler: `player.items.at(slot)`, `take(slot, count)`, `put(item, slot)` und `move(from, to, count)` (siehe [die Player-API](/api/player#items)).

Brauchst du den Ranzen selbst, exportiert er das hier:

```ts
const inv = Imports('sb-inventory');

inv.equipment(player);              // { back: 'robe_traditional', neck: 'scarf_house' }
inv.equip(player, 12);              // put on what's in satchel slot 12
inv.unequip(player, 'head');        // back into the satchel
inv.weight(player);                 // grams

// A stash your resource opens itself, like a Gringotts vault or a shop's back room
inv.defineStash({ id: 'vault_713', label: 'Vault 713', personal: true, slots: 20 });
await inv.openStash(player, 'vault_713');
inv.closeStash(player, 'vault_713'); // when they walk away from the counter

inv.refresh(player);                // your resource changed their satchel: show it if it's open
await inv.flush();                  // write every trunk that's waiting to be saved
```

`refresh(player)` aktualisiert den offenen Ranzen, wenn deine Ressource den Inhalt unbemerkt ändert. `flush()` schreibt alle ausstehenden Truhenänderungen, praktisch vor dem eigenen Lesen von `sb_stash_items`.

### Wenn du einen eigenen Ranzenbildschirm baust

Die Seite nutzt die Server-Callbacks `sb-inventory:open`, `move`, `quick`, `use`, `unequip`, `give`, `drop`, `destroy` und `side` sowie neuerdings `sort`, `takeAll`, `stow` und `close`. Öffnest du mit `{ diff: true }`, bekommst du nach jeder Aktion nur Änderungen (`delta`). Solange die Seite offen ist, sendet der Server `inventory:delta` auch bei fremden Zugriffen auf dieselbe Truhe oder Geldeingängen. Ohne die Option enthält jede Antwort wie bisher die ganze `view`. So funktionieren ältere Seiten weiter. Sende beim Schließen `close`, damit keine weiteren Updates kommen.

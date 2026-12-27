---
source: 6bc6db8e11
---

# sb-shops

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Ladentheken, an die Spieler herantreten und ihre Galleonen ausgeben. Es gibt drei Arten:

- **Läden des Ministeriums.** Das Team stellt sie auf und füllt die Regale aus einer Preisliste. Die Ware geht nie aus und das Geld verlässt die Wirtschaft, also sind sie gut für das Grundlegende: Süßigkeiten, Pergament, ein oder zwei Wiggenweld-Tränke.
- **Fachgeschäfte.** Ein Job aus `jobs.json` betreibt sie (Apotheke, Drei Besen, Zauberstabmacher). Alle Beschäftigten füllen die Regale aus ihrem Ranzen, höhere Ränge setzen Preise und der Chef holt die Einnahmen ab. Im Reiter **Personal** am Tresen stellt die Leitung Leute ein, befördert sie, stuft sie zurück oder entlässt sie. Es gelten dieselben Regeln wie auf der Seite `/boss` von sb-jobs.
- **Urkundenläden.** Leere Räume, deren Urkunde zu verkaufen ist. Wer sie kauft, wird zum **Inhaber**: Er füllt die Regale, legt die Preise fest, stellt eigenes Personal ein und behält die Kasse. Er kann die Urkunde gegen einen Preis an jemand anderen weitergeben oder sie an das Ministerium zurückverkaufen.

Jeder Verkauf in einem Gewerbe- oder Urkundenladen landet in der eigenen Kasse des Ladens, abzüglich der Handelsabgabe des Ministeriums (standardmäßig 5 %). Die Kasse hat ein Kassenbuch, so sieht der Besitzer, wer was verkauft und wer Geld herausgenommen hat.

## An der Ladentheke

Halt die linke Alt-Taste gedrückt und schau auf die Theke (sb-3rdeye), oder stell dich davor und tipp `/shop`.

| Option | Wer sie sieht |
| --- | --- |
| Regale ansehen | Alle (nicht in leeren Räumen) |
| An den Laden verkaufen | Alle, wenn der Laden etwas ankauft |
| Hinterzimmer | Das Personal des Ladens und Team mit `admin.shops` |
| Urkunde lesen | Alle, in Räumen, die zu verkaufen sind |

Die Theke hat Reiter für alles, was du darfst: **Regale** (ein Korb, bezahlt aus deinem Geldbeutel oder deinem Gringotts-Verlies), **Ankauf**, **Hinterzimmer** (Ware aus deinem Ranzen, Preise, die Ankaufsliste, das Schild Geöffnet/Geschlossen), **Kasse**, **Personal** und **Urkunde**.

Preise erscheinen als goldene Galleonen, silberne Sickel und bronzene Knuts. Das Preisfeld zeigt deine Eingabe vor dem Speichern ausgeschrieben („5 Galleonen, 3 Sickel“).

Ein Klick aufs Regal legt ein Stück in den Korb, Umschalt-Klick fünf, Rechtsklick nimmt eins heraus. Jede Zeile hat **−** / **+** und ein Mengenfeld. Der Korb zeigt Restbetrag oder Fehlbetrag. Im Reiter **Ankauf** gibt es dieselbe Mengenwahl mit **Alle**. Die Verkaufsschaltfläche zeigt den Erlös.

Mit `1` bis `6` wechselst du den Reiter, mit `/` durchsuchst du die Regale und mit `Esc` schließt du den Tresen. Käufe, Verkäufe und Nachschub sehen alle am geöffneten Tresen sofort.

<figure>
  <img src="/img/shop-shelves.jpg" alt="Die Ladentheke: Regale und ein Korb" loading="lazy">
  <figcaption>Die Ladentheke. Füll einen Korb und bezahl dann aus deinem Geldbeutel oder deinem Verlies.</figcaption>
</figure>

<figure>
  <img src="/img/shop-stock.jpg" alt="Das Hinterzimmer: Ware aus deinem Ranzen" loading="lazy">
  <figcaption>Das Hinterzimmer. Stell Sachen aus deinem Ranzen ins Regal und leg die Preise fest.</figcaption>
</figure>

## Wer was darf

| | Verkaufshilfe | Ladenhüter | Geschäftsführer | Inhaber / Chef |
| --- | --- | --- | --- | --- |
| Ware ins Regal stellen und wieder herausnehmen | ✓ | ✓ | ✓ | ✓ |
| Preise und Ankaufsliste festlegen, das Schild umdrehen | | ✓ | ✓ | ✓ |
| Kasse und Kassenbuch sehen, Geld einzahlen | | | ✓ | ✓ |
| Untergebene einstellen, befördern, zurückstufen, entlassen | | | ✓ | ✓ (Fachgeschäfte über sb-jobs) |
| Geld aus der Kasse nehmen, die Urkunde weitergeben oder verkaufen | | | | ✓ |

In Gewerbeläden kommen die Ränge vom Job: Rang 0 ist Verkaufshilfe, höhere Ränge sind Ladenhüter, und der `isBoss`-Rang des Jobs ist der Chef. Team mit `admin.shops` kann Regale und Personal jedes Ladens verwalten, aber niemandes Kasse leeren.

Neue Leute beginnen als Verkaufshilfe und müssen zusagen. Alle können im Reiter Personal kündigen. In Fachgeschäften haben Verkaufshilfen nur Leserechte für die Liste und eine eigene Schaltfläche zum Kündigen.

Die Datenbank speichert jeden Verkauf, jede Auszahlung und jeden Urkundenwechsel zusammen mit dem Bucheintrag in einer Transaktion. So stimmen Kasse und Verlauf immer überein. Pro Urkunde gibt es höchstens ein offenes Angebot.

<figure>
  <img src="/img/shop-till.jpg" alt="Die Kasse und ihr Kassenbuch" loading="lazy">
  <figcaption>Die Kasse. Jeder Verkauf, die Abgabe und wer Geld herausgenommen hat.</figcaption>
</figure>

## An einen Laden verkaufen

Über die Ankaufsliste docken Handwerk und Tränkebrauen an: Jemand braut zehn Edurus-Tränke, verkauft sie zum angebotenen Preis an die Apotheke, und die Apotheke bietet sie zum Verkauf an. Der Laden zahlt aus seiner Kasse (Läden des Ministeriums zahlen aus dem Nichts), und eine Zeile kann eine Obergrenze haben ("Will 10") oder jede Menge nehmen.

<figure>
  <img src="/img/shop-deed.jpg" alt="Eine Ladenurkunde, die zu verkaufen ist" loading="lazy">
  <figcaption>Leere Räume. Lies die Urkunde, und für den Preis darauf gehören sie dir.</figcaption>
</figure>

## Befehle

| Befehl | Wofür |
| --- | --- |
| `/shop` | Öffnet die Ladentheke, an der du stehst |
| `/myshops` | Die Läden, in denen du arbeitest. Ab Geschäftsführer gibt es Kasse und Personal von überall |
| `/shopadmin create` | Stellt dort, wo du stehst, einen Laden auf (fragt nach Art, Preisliste, Job oder Urkundenpreis und Name) |
| `/shopadmin list`, `open <id>` | Alle Läden; öffnet das Hinterzimmer eines beliebigen Ladens von überall |
| `/shopadmin move <id>`, `rename <id> <name>`, `reach <id> <cm>`, `price <id> <amount>` | Ändert einen im Spiel aufgestellten Laden |
| `/shopadmin setowner <id> <player>`, `evict <id>` | Gibt jemandem eine Urkunde oder nimmt sie zurück (er bekommt die Kasse und den vollen Urkundenpreis, die Regale werden geleert) |
| `/shopadmin remove <id>` | Baut einen Laden ab (vorher den Inhaber hinauswerfen) |

Alle `/shopadmin`-Befehle brauchen die Berechtigung `admin.shops`.

## Config

`config/shops.json`. Jedes Feld steht in der [Config-Referenz](/reference/config#shops-json).

| Einstellung | Standard | Was sie macht |
| --- | --- | --- |
| `levy` | `0.05` | Der Anteil des Ministeriums an jedem Verkauf in Gewerbe- und Urkundenläden (0 bis 0.5). `0` schaltet ihn ab. |
| `deedRefund` | `0.5` | Wie viel vom Urkundenpreis das Ministerium zurückzahlt, wenn ein Inhaber verkauft. |
| `maxDeeds` | `1` | Wie viele Urkunden ein Charakter besitzen kann. |
| `reach` | `300` | Wie nah du an der Theke stehen musst, in cm. |
| `maxPrice` | `"10000g"` | Das Teuerste, was etwas kosten darf. |
| `maxListings` | `40` | Zeilen in den Regalen eines Ladens (und auf seiner Ankaufsliste). |
| `defaultDeedPrice` | `"500g"` | Was eine neue Urkunde kostet, wenn das Team nichts angibt. |
| `catalogues` | Honigtopf, Drei Besen, Schreiberlings, J. Pippins Zaubertränke | Preislisten für Läden des Ministeriums: `{ "label": "...", "items": { "chocolate_frog": "7s" } }`. |
| `shops` | `[]` | Läden, die in der Config stehen statt im Spiel aufgestellt zu werden: `{ "id", "label", "kind", "spot": { "area", "x", "y", "z" }, "catalogue" \| "job" \| "deedPrice", "reach" }`. Nimm `/getloc` an der Theke für den Ort. |

Preise nehmen Galleonen, Sickel und Knuts: `"1g 2s 10k"`, `"7s"` oder eine einfache Zahl Galleonen.

Die mitgelieferten Preislisten verkaufen ein paar Dinge, die in `items.json` von sb-core fehlen, deshalb fügt sb-shops sie hinzu: Bertie Botts Bohnen jeder Geschmacksrichtung, Pfefferkobolde, Säuredrops, Kiemenwasser, ein Tintenfass sowie Edurus- und Maxima-Tränke. Ein Gegenstand mit demselben Namen in deiner `items.json` gewinnt immer.

## Für Entwickler

Andere Ressourcen können Regale füllen, in Kassen einzahlen, einen Verkauf stoppen oder einen Preis ändern. Siehe die [Shops-API](/api/shops) für den Export `shops` und die [Event-Referenz](/reference/events#shops) für `shop:purchased`, `shop:sold` und `shop:deedChanged`.

Bei einem eigenen Tresen sendet der Server `shops:refresh` mit der aktuellen Ansicht an alle, die den Laden geöffnet haben, sobald sich Regale, Kasse oder Personal ändern.

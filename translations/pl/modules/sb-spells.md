---
source: b723fe07b2
---

# sb-spells

<div class="api-meta"><span class="tag server">Serwer</span><span class="tag client">Klient</span></div>

Pilnuje, które zaklęcia zna każda postać. Uczniowie uczą się zaklęć w [`sb-school`](/modules/sb-school#learning-spells): teoria na zajęciach, a potem ćwiczenie z lekcją odtwarzania ruchu różdżki z samej gry. Zalicz ćwiczenie, a zaklęcie jest twoje. Zaklęcia przyznane w inny sposób (`/teachspell`, twój własny kod) odtwarzają lekcję z gry w chwili nauki, o ile ArcaneMP ma taką lekcję dla danego zaklęcia.

Zaklęć może uczyć też cokolwiek innego: książka, quest, podejrzany korepetytor w Hogsmeade.

```ts
import { getSpells } from '@spellbox/sdk';

getSpells()?.grant(player, 'Accio');
```

## Blokowanie zaklęć

Domyślnie postacie mogą rzucać tylko to, czego naprawdę się nauczyły. `sb-spells` używa do tego blokad zaklęć z samej gry, więc zaklęcia, którego nie znasz, po prostu nie ma, tak samo jak na początku gry dla jednego gracza.

Odebrane zaklęcie znów jest zablokowane i znika z zestawów postaci. Gracz widzi „Accio uleciało ci z pamięci.” Przy zmianie postaci blokują się zaklęcia znane tylko poprzedniej. Jeśli gra jeszcze się ładuje, blokady wchodzą w życie zaraz potem.

Nauka zaklęcia uruchamia lekcję z gry. Trzy zaklęcia z jednej książki odtwarzają się kolejno. Podczas scenki lub przy otwartym menu lekcja czeka do końca.

To dzięki temu szkoła *ma znaczenie*. Pierwszoroczny naprawdę nie rzuci Drętwoty, dopóki ktoś go jej nie nauczy.

## Nazwy zaklęć

Zaklęcia nazywają się tak, jak nazywa je gra: `Lumos`, `Accio`, `Levioso`, `WingardiumLeviosa`, `Reparo`, `Protego`, `Stupefy`, `Expelliarmus`, `PetrificusTotalus`, `Incendio`, `Evanesco` i tak dalej. Używaj tych samych nazw w `subjects.json`, w `starterSpells` i w kodzie.

Komendy administracji ignorują wielkość liter. `/teachspell 3 accio` uczy tego samego Accio co lekcja Zaklęć, bez duplikatów.

## Config

`config/spells.json`:

| Ustawienie | Domyślnie | Co robi |
| --- | --- | --- |
| `lockSpells` | `true` | Wyłącz, żeby każdy mógł rzucać wszystko. Zaklęcia dalej są śledzone. |
| `starterSpells` | `[]` | Zaklęcia, które zna już każda nowa postać, np. `["Lumos"]`. |

## Komendy

| Komenda | Kto |
| --- | --- |
| `/spells` | Każdy: zaklęcia, które znasz. |
| `/teachspell <id> <spell>` | `school.teach` |
| `/forgetspell <id> <spell>` | `school.teach` |

## Dla twórców

```ts
const spells = getSpells();

spells?.list(player);               // ['Lumos', 'Levioso']
spells?.has(player, 'Accio');       // false
spells?.grant(player, 'Accio');     // true (false if they already knew it)
spells?.grant(player, 'Accio', { lesson: false });  // skip the game's lesson
spells?.revoke(player, 'Accio');
```

Odpala `player:spellLearned` i `player:spellForgotten`:

```ts
sb.on('player:spellLearned', (player, spell) => {
  if (spell === 'Expelliarmus') player.notify('The duelling club would like a word.');
});
```

Więcej na [stronie API zaklęć](/api/spells).

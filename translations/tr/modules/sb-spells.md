---
source: b723fe07b2
---

# sb-spells

<div class="api-meta"><span class="tag server">Sunucu</span><span class="tag client">İstemci</span></div>

Her karakterin hangi büyüleri bildiğini takip eder. Öğrenciler büyüleri [`sb-school`](/modules/sb-school#learning-spells) içinde öğrenir: önce derste teori, sonra oyunun kendi asa hareketi çizme dersiyle alıştırma. Alıştırmayı geçersen büyü artık senindir. Başka bir yolla verilen büyüler (`/teachspell`, kendi kodun) öğrenildiklerinde, ArcaneMP'de dersi olan büyüler için oyunun dersini oynatır.

Başka her şey de büyü öğretebilir: bir kitap, bir görev, Hogsmeade'de şüpheli bir özel öğretmen.

```ts
import { getSpells } from '@spellbox/sdk';

getSpells()?.grant(player, 'Accio');
```

## Büyü kilidi

Varsayılan olarak karakterler yalnızca gerçekten öğrendikleri büyüleri yapabilir. `sb-spells` bunun için oyunun kendi büyü kilitlerini kullanır, yani bilmediğin bir büyü, tıpkı tek oyunculu oyunun başlarındaki gibi, basitçe orada yoktur.

Bir büyüyü geri alırsan yeniden kilitlenir, karakterin büyü setlerinden çıkar ve oyuncu “Accio hafızandan silindi.” mesajını görür. Karakter değiştirince yalnızca öncekinin bildiği büyüler kilitlenir. Oyun yükleniyorsa kilitler hazır olur olmaz uygulanır.

Büyü öğrenince oyunun kendi dersi başlar. Bir kitaptaki üç büyü sırayla oynatılır. Ara sahne sırasında veya menü açıkken öğrenilen büyünün dersi bunlar bitene kadar bekler.

Okulu *önemli* kılan şey bu. Bir birinci sınıf öğrencisi, biri ona öğretene kadar gerçekten Stupefy yapamaz.

## Büyü adları

Büyüler oyunun onları adlandırdığı şekilde adlandırılır: `Lumos`, `Accio`, `Levioso`, `WingardiumLeviosa`, `Reparo`, `Protego`, `Stupefy`, `Expelliarmus`, `PetrificusTotalus`, `Incendio`, `Evanesco` ve diğerleri. `subjects.json` içinde, `starterSpells` içinde ve kodda aynı adları kullan.

Ekip komutları büyük küçük harf ayrımı yapmaz. `/teachspell 3 accio` Tılsım dersindekiyle aynı Accio’yu öğretir, kimse aynı büyüyü iki kez öğrenmez.

## Config

`config/spells.json`:

| Ayar | Varsayılan | Ne yapar |
| --- | --- | --- |
| `lockSpells` | `true` | Herkesin her şeyi yapabilmesi için kapat. Büyüler yine de takip edilir. |
| `starterSpells` | `[]` | Her yeni karakterin zaten bildiği büyüler, örneğin `["Lumos"]`. |

## Komutlar

| Komut | Kim |
| --- | --- |
| `/spells` | Herkes: bildiğin büyüler. |
| `/teachspell <id> <spell>` | `school.teach` |
| `/forgetspell <id> <spell>` | `school.teach` |

## Geliştiriciler için

```ts
const spells = getSpells();

spells?.list(player);               // ['Lumos', 'Levioso']
spells?.has(player, 'Accio');       // false
spells?.grant(player, 'Accio');     // true (false if they already knew it)
spells?.grant(player, 'Accio', { lesson: false });  // skip the game's lesson
spells?.revoke(player, 'Accio');
```

`player:spellLearned` ve `player:spellForgotten` olaylarını tetikler:

```ts
sb.on('player:spellLearned', (player, spell) => {
  if (spell === 'Expelliarmus') player.notify('The duelling club would like a word.');
});
```

Daha fazlası [büyüler API sayfasında](/api/spells).

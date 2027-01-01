---
source: 07bf43cde6
---

# sb-sorting

<div class="api-meta"><span class="tag server">Sunucu</span><span class="tag client">İstemci</span></div>

Seçmen Şapka binayı rastgele, sorularla veya öğrencinin tercihiyle belirler. Malzeme alışverişi zorunlu tutulabilir.

[sb-school](/modules/sb-school) binayı kaydeder. Bu isteğe bağlı modül yoksa öğrenciler binasız gelir ve yetkililer kendi törenlerini düzenleyebilir.

`sb-core`, `sb-ui` ve `sb-school` gerekir. Listede `sb-sorting` modülünü `sb-school` sonrasına ekle.

## Bina seçimi

- `"random"` — Varsayılan rastgele seçim.
- `"quiz"` — Yanıtlar binayı belirler. Sonuç en son açıklanır.
- `"choice"` — Öğrenci seçer.
- `"off"` — Klasörü silmeden seçimi kapatır.

- `"creation"` — Varsayılan olarak [karakter oluştururken](/modules/sb-characters).
- `"arrival"` — Varışta mesaj gelir. `/sort` yaz.

`/newchar` kullanıldığında Şapka soru sormadan karar verir. `allowMatureStudents` ile oluşturulan mezunların da eski binasını hatırlar. Her atama `sb-school` üzerinden yapılır ve `player:sorted` olayını tetikler.

## Oyunda seçim

Binası olmayan herkes `/sort` kullanabilir. Kararı sunucu verir. Seçim serbestse `/sort ravenclaw` da çalışır.

### Şapka ekranı

İşaret yeterli miktarı gösterir. Eksikleri alıp `/sort` ile dön. Şapkayı tak veya bir flama seçip özellikleri oku ve onayla. Yanıta tıkla ya da **1–6** tuşlarını kullan. Son yanıttan önce geri dönebilirsin. **Tab** ve **Enter** ile gezinebilirsin. **Esc** sonucu değiştirmeden ekranı kapatır.

<figure>
  <img src="/img/sitting-supplies.webp" alt="Okul malzemeleri" loading="lazy">
  <figcaption>Okul malzemeleri</figcaption>
</figure>

<figure>
  <img src="/img/sitting-choice.webp" alt="Binanı seç" loading="lazy">
  <figcaption>Binanı seç</figcaption>
</figure>

<figure>
  <img src="/img/sitting-question.webp" alt="Hangi binaya gireceğini öğrenmek için Şapka’nın sorularını yanıtla." loading="lazy">
  <figcaption>Hangi binaya gireceğini öğrenmek için Şapka’nın sorularını yanıtla.</figcaption>
</figure>

## Şapkanın soruları

İlk açılışta `config/questions.json` dosyasına sekiz soru yazılır.

```json
{
  "id": "table",
  "question": "Bir masanın üzerinde dört şey duruyor. Hangisine uzanırsın?",
  "answers": [
    { "text": "Ağzı çentikli bir kılıç", "houses": { "Gryffindor": 1 } },
    { "text": "Paylaşmaya yetecek sıcak bir somun", "houses": { "Hufflepuff": 1 } },
    { "text": "Adı olmayan bir kitap", "houses": { "Ravenclaw": 1 } },
    { "text": "Tam oturan gümüş bir yüzük", "houses": { "Slytherin": 1 } }
  ]
}
```

Her `id` benzersiz olmalı (küçük harf, rakam ve alt çizgi). 2–6 yanıt ekle. Bir yanıt birden çok binaya puan verebilir, örneğin `{"Gryffindor":2,"Slytherin":1}`. En yüksek puan kazanır. Eşitlikte kura çekilir.

Puanları sadece sunucu bilir. Puan alamayan bina varsa başlangıç durur ve adı gösterilir. İstediğin kadar soru ekle. Hazır sorular on iki dilde, kendi soruların yazdığın gibi görünür.

## Önce okul malzemeleri

Alışverişi zorunlu tutmak için `supplies.required` ayarını aç.

```json
"supplies": {
  "required": true,
  "items": [
    { "item": "quill", "count": 1 },
    { "item": "parchment", "count": 3 },
    { "item": "ink_bottle", "count": 1 }
  ]
}
```

Karakter oluştururken çanta olmadığı için `arrival` uygulanır. Açılış kaydı bunu belirtir. Binasız her girişte eksikler gösterilir. Şapka hiçbir eşya almaz.

[Geçerli eşyaları](/reference/config#items-json) kullan. Bilinmeyen adlar kayıtta uyarı verir. [sb-shops](/modules/sb-shops) kırtasiye kataloğunda tüy kalem, parşömen ve mürekkep vardır. Henüz ortak salon olmadığından dükkânı başlangıç noktasına yakın [yerleştir](/guide/setting-up-locations).

## Ayarlar

`config/sorting.json` · `config/questions.json`

- `mode = "random"` — Rastgele, soru, tercih veya kapalı.
- `when = "creation"` — Oluşturma veya varış.
- `quiz.questions = 6` — Oturum başına rastgele soru sayısı, 0 hepsi.
- `quiz.shuffle = true` — Soruları ve yanıtları karıştırır.
- `supplies.required = false` — Varışta tüm malzemeleri ister.
- `supplies.items` (`quill`, `parchment`, `ink_bottle`) — Birer tüy kalem, parşömen ve mürekkep şişesi. Zorunlu değilse kullanılmaz.

## Komutlar

- `/sort` — Binasız karakterler için ekranı açar. Tercih modunda `/sort <house>` da olur.
- `/supplies` — Herkes listeyi ve elindekileri görebilir.
- `/sortplayer <id> <house>` — Yetkililer bina atayabilir veya değiştirebilir.

## 0.2.38 veya öncesinden güncelleme

`sb-sorting` klasörünü `resources` içine kopyala ve `sb-school` sonrasına ekle. İlk açılışta `sb-school/config/school.json` içindeki `sorting` ve `sortingQuiz` ayarlarıyla `sb-school/config/sorting.json` soruları aktarılır. `staff` değeri `off` olur. Kaydı kontrol et.

Sonra yalnız iki yeni dosya geçerlidir. Eski ayarları ve soruları silebilirsin. Modül yoksa öğrenciler binasız gelir. Uyarıyı kaldırmak için eski ayarları sil.

```
[sb-school] school.json still has "sorting": "random", but the Sorting Hat is its own resource now: sb-sorting. It isn't running, so new students arrive unsorted and staff sort them with /sortplayer <id> <house>. ...
```

## Kendi törenin

Modülü çıkar veya `off` seç. Binasız karakter her yüklendiğinde `player:needsSorting` tetiklenir. `getSchool().sort(player, house)` oyun içindeki binayı da ayarlar ve `player:sorted` tetiklenir.

```ts
import { getSchool, waitForSpellBox } from '@spellbox/sdk';

waitForSpellBox().then((sb) => {
  sb.on('player:needsSorting', (player) => {
    player.notify('Birinci sınıflar, seçim için saat sekizde Büyük Salon’da toplanın.', 'info');
  });

  sb.commands.register('sorthat', { help: '/sorthat <id> <house>', permission: 'school.teach' }, (_staff, args, source) => {
    const student = sb.getPlayer(Number(args[0]));
    const house = ['Gryffindor', 'Hufflepuff', 'Ravenclaw', 'Slytherin'].find((h) => h.toLowerCase() === args[1]?.toLowerCase());
    if (!student || !house) return sb.sendChat(source, '/sorthat <id> <house>');
    const result = getSchool()?.sort(student, house as 'Gryffindor');
    if (result && !result.ok) sb.sendChat(source, result.reason);
  });
});
```

Karakter ekranı bir profesörden söz eder. Şapkayı duyurmak için `sb.characters.setOption('sorting', 'arrival')` kullan.

## Geliştiriciler için

`getSorting()` arayüzü, modül yoksa `undefined` döndürür.

```ts
import { getSorting } from '@spellbox/sdk';

const sorting = getSorting();
sorting?.mode();                // 'random' | 'quiz' | 'choice' | 'off'
sorting?.when();                // 'creation' | 'arrival'
sorting?.supplies(player);      // [{ item, label, need, have }] | []
sorting?.hasSupplies(player);   // boolean
sorting?.open(player);          // /sort → Result
```

Dükkânda `hasSupplies`, taburede [sb-3rdeye](/modules/sb-3rdeye) ile `open` kullan. Kendi olayı yoktur. [player:sorted](/reference/events#school) olayını dinle.

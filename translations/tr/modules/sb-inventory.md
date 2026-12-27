---
source: f9ae81db8f
---

# sb-inventory

<div class="api-meta"><span class="tag server">Sunucu</span><span class="tag client">İstemci</span></div>

Çantan, gardırobun ve dünyadaki her bavul ve sandık, hepsi tek bir ekranda. **I**'ya bas (Kontroller menüsünde, sunucunun adının olduğu bölümden değiştirebilirsin) ya da `/inventory` yaz. Oyunun kendi envanteri engellendiği için I bizimkini açar.

<figure>
  <img src="/img/satchel.jpg" alt="Çanta, Ayna ve bir okul bavulu" loading="lazy">
  <figcaption>Çanta, Ayna ve yanda bir okul bavulu.</figcaption>
</figure>

Ekranın üç bölümü var:

- Solda **çanta**. 40 yuva, bir ağırlık çubuğu, kesen, bir arama kutusu ve türe göre süzmek için sekmeler (yiyecek, iksirler, kitaplar, kıyafetler...).
- Ortada **Ayna**. Karakterinin canlı bir yansıması, giyebileceğin her şey için bir yuvayla: şapka, yüz, boyun, eldiven, cüppe, kıyafet ve asa. Döndürmek için aynayı sürükle, boydan, bel hizası ve yüz arasında geçiş yap.
- Sağda **yan panel**. Yakınında ne varsa: bir bavul, ortak bir sandık ya da birinin yerde bıraktığı eşyalar. Oraya bırakmak için bir şeyi boş alana sürükle.

Aynanın altında **kısayol çubuğu** var: çantanın ilk beş yuvası, varsayılan olarak **5 6 7 8 9** tuşlarına bağlı (1 ile 4 zaten büyülerini yapıyor). O yuvadaki şeyi hiçbir şey açmadan kullanmak için tuşa dokun.

## Eşyaları taşımak

| Bunu yap | Ve |
| --- | --- |
| Sürükle | Taşı, üst üste koy ya da yer değiştir. Çanta, giyim yuvaları, zula ve yer arasında çalışır. |
| Shift + sürükle | Yığının yarısını taşı. |
| Ctrl + tık | Hızlıca diğer tarafa taşı (çanta ↔ zula, ya da üzerine giy). |
| Çift tık | Kullan, giy, çıkar ya da yerden al. |
| Sağ tık | Geri kalan her şey: kullan, giy, böl, ver, bırak ya da kalıcı olarak yok et (*Evanesco*). |
| Kısayol tuşu (5-9) | Çanta açıkken bir eşyanın üzerine gelerek onu ilgili yuvaya ata. Başka bir yerde basarsan yuvadaki eşyayı kullanırsın. |
| `/` veya Ctrl + F | Ada, türe ve açıklamaya göre ara. Esc alanı temizler. |

Arama kutusunun yanındaki **Düzenle** aynı tür yığınları birleştirip çantayı türe ve ada göre sıralar. Kısayol çubuğun değişmez. Yan panelde **Hepsini al** ile sığan her şeyi, hatta ağır bir yığının bir kısmını alabilirsin. Burada **Düzenle** de var. Bavul ve sandıklarda **Eşleşenleri koy** yanında taşıdığın eşleşen eşyaları mevcut yığınlara ekler.

Sürüklerken ağırlık çubuğu sonucu gösterir (“2 kg daha sığar” veya kırmızıyla “300 g fazla ağır”). Uygun olmayan yuvalar ve fazla ağır gelecek hedefler bırakmadan önce kırmızı yanar. Bölerken veya verirken **1**, **Yarısı** ve **Hepsi** ile miktar seçebilirsin.

Aynı sandığa veya yerdeki aynı eşyalara bakanlar değişikliklerini anında görür. Sana verilen eşya açık çantanda hemen belirir.

<figure>
  <img src="/img/satchel-menu.jpg" alt="Çantadaki bir pelerine sağ tık" loading="lazy">
  <figcaption>Tam liste için herhangi bir şeye sağ tıkla.</figcaption>
</figure>

Her şey sunucuda kontrol edilir. Sayfa sadece sorar; karar sb-core'undur. Kim ne kadar hızlı tıklarsa tıklasın hiçbir şey kopyalanmaz, ve bir şey vermek onu karşı tarafın çantasına ulaşmadan önce seninkinden çıkarır (karşındakinin cepleri doluysa doğrudan geri gelir).

Incarcerous ile bağlanmış biri ([sb-auror](/modules/sb-auror)) çantasına bakabilir ama çözülene kadar hiçbir şeyi taşıyamaz, kullanamaz, bırakamaz, veremez ya da giyemez. Kendi resource'ların aynı şeyi `player.metadata.get('restrained')` ile kontrol edebilir.

## Kıyafetler artık eşya

Oyunun kendi Envanter ve Teçhizat sayfaları griye çekilir (`blockGameMenus`), yani giyinmenin tek yolu çanta. Cüppeler, şapkalar, atkılar, hepsi gerçek eşya: taşıyabilir, takas edebilir, satabilir, kaybedebilirsin.

Bir karakter bununla ilk kez oynadığında üzerindeki ne varsa eşyaya çevrilir ve ona giydirilir (`takeWornClothes`), böylece kimse çıplak giriş yapmaz. Ondan sonra ne giydiğin, yuvalarında ne olduğudur, başka hiçbir şey değil. Oyun arkamızdan kıyafetlerini değiştirirse, kendi kıyafetlerine geri döndürülürsün.

Giyilen kıyafetler varsayılan olarak **sadece görünüş** içindir (`gearStats: false`): güzel bir şapkadan ekstra savunma ya da özellik gelmez. Oyunun teçhizat istatistiklerini geri istiyorsan `true` yap.

### wardrobe.json

`config/wardrobe.json` giyilebilecek şeylerin listesi. Sunucu ilk başladığında bir başlangıç setiyle yazılır (okul cüppeleri, bina atkıları, birkaç şapka, gözlükler, Bitkibilim eldivenleri vb.). Her girdi oyundaki bir GearID'yi gösterir:

```json
{
  "robe_traditional": { "label": "Traditional School Robe", "slot": "back", "id": "Back_001", "weight": 900 },
  "scarf_house": { "label": "Striped House Scarf", "slot": "neck", "id": "Neck_001", "weight": 200 }
}
```

Yuvalar `head`, `face`, `neck`, `hands`, `back` (cüppeler ve pelerinler), `outfit` (altındaki üniforma ya da kıyafet) ve `wand` (bir asa *stili*).

Kimliği bilmiyor musun? Oyunda giy ve `/wardrobe worn` yaz, ya da `/gearids scarf` ile ara. Sonra `/wardrobe add neck Neck_014 Woollen Scarf` senin yerine onu dosyaya ekler.

Oyun bazen bir kimliğin sonuna bir şey ekler (`/wardrobe worn` `Outfit_002_Basic` diyebilir). Bu `Outfit_002` ile aynı parça, iki yazım da her yerde çalışır. Birinin giydiği ve henüz dosyada olmayan her şey, oyundaki gerçek adıyla ("Common Victorian Garb") kendiliğinden eklenir, yani bir şeylere kendin ad vermen nadiren gerekir.

sb-core'un `items.json` dosyasındaki herhangi bir eşyaya bir `gear` alanı (`{ "slot": "head", "id": "Head_015" }`) da verebilirsin, böylece giyilebilir olur. Giyilebilir eşyalar üst üste konamaz.

## Zulalar ve yer

İstediğin yerde dur ve yaz:

```
/stash add gryffindor_trunks 30 personal Your school trunk house=gryffindor stage=student
/stash add ministry_chest 50 shared Evidence locker job=auror
/stash add flat_wardrobe 40 personal Wardrobe stage=adult
```

`personal`, o noktada herkesin kendi özel bavulu olduğu anlamına gelir. `shared`, herkesin uzanabildiği tek bir sandıktır. `job=` ve `house=` onu bir mesleğe ya da bir binaya kilitler, `stage=student` ya da `stage=adult` da öğrencilere ya da Hogwarts'tan ayrılmış kişilere (böylece yatakhane bavulları okulda kalır, yetişkin depoları da yetişkinler içindir). İstediğin gibi karıştır. Ad sonuna ne yazarsan odur, senin yerine bir şey eklenmez. `/stash list` onları gösterir, `/stash remove <id>` birini kaldırır (içindekiler saklanır, yani aynı kimlikle geri koymak her şeyi geri getirir).

Depolar veritabanında saklanır (`sb_stashes` ve `sb_stash_items`). Bavuldaki ilk değişiklik hemen, peşinden gelenler yaklaşık 750 ms sonra topluca yazılır. Böylece her yuva için ayrı yazma gerekmez. Kaynak durduğunda bekleyen her şey kaydedilir. Çıkış yaptığında kendi bavulların kaydedilip bellekten kaldırılır. Yerdeki eşyalar `ground.minutes` dakika dokunulmazsa veya sunucu yeniden başlatılırsa kaybolur.

## Eşya resimleri {#item-pictures}

Çanta her eşya için sırasıyla şunları dener:

1. Bu resource'un klasöründe `images/<item>.png` (kendininkileri içine at, git tarafından yok sayılırlar)
2. eşyanın `items.json`'daki `image` değeri. `cdn:items/drinks/wy_bottle_of_butterbeer.webp` "simge CDN'inden" demek
3. kıyafetler için, simge CDN'inde GearID'ye, cinsiyete ve binaya göre seçilen eşleşen resim
4. o yuva ya da eşya türü için kendi küçük çizgi simgemiz

Resimler **[denizwp](https://github.com/denizwp) tarafından yapılan [hogwarts-icons](https://github.com/denizwp/hogwarts-icons)** projesinden geliyor. Bunu bir araya getirdikleri ve kullanmamıza izin verdikleri için kocaman teşekkürler. Çanta açıldığında doğrudan onların CDN'inden yüklenirler ve bu repoya hiçbir şey kopyalanmaz. Kullanmak istemezsen `icons.cdn`'i `""` yap (ya da kendi aynana yönlendir).

## Config

`config/inventory.json`:

| Ayar | Varsayılan | Ne yapar |
| --- | --- | --- |
| `maxWeight` | `25000` | Bir karakterin ne kadar taşıyabileceği, gram cinsinden. `0` sınır yok demek. Giyilen kıyafetler sayılmaz. |
| `hotbar` | `5` | Çantanın ilk yuvalarından kaçının kısayol çubuğu olduğu (0 ile 10 arası). |
| `gearStats` | `false` | `false`: kıyafetler sadece görünüş içindir. `true`: oyunun istatistiklerini ve özelliklerini korurlar. |
| `blockGameMenus` | `true` | Oyunun kendi Envanter ve Teçhizat sayfalarını griye çeker. |
| `mirrorLight` | `1.8` | Karakterinin Ayna'da ne kadar parlak aydınlatıldığı. `1` oyunun kendi stüdyo ışığı. |
| `takeWornClothes` | `true` | Karakterin ilk yüklenişinde, üzerindekileri eşyaya çevirir. |
| `giveReach` | `400` | Bir şey uzatmak için ne kadar yakın olman gerektiği, cm cinsinden. |
| `stashReach` | `250` | `/stash` ile yerleştirilen zulalar için varsayılan erişim mesafesi, cm cinsinden. |
| `icons.cdn` | `"https://cdn.tools.deniz.cyou/icons/"` | Eşya resimlerinin nereden yüklendiği. `""` kapatır. |
| `ground.enabled` | `true` | İnsanların yere bir şeyler bırakmasına izin verir. |
| `ground.reach` | `250` | Bir yığını görmek için ne kadar yakın olması gerektiği, cm cinsinden. |
| `ground.minutes` | `30` | Dokunulmayan yığınlar bu süreden sonra kaybolur. |
| `ground.slots` | `30` | Bir yığına ne kadar sığdığı. |

## Komutlar

| Komut | Kim | Ne yapar |
| --- | --- | --- |
| `/inventory` | herkes | Çantayı açar (I de açar). |
| `/give <id> <slot> [count]` | herkes | Yakındaki birine bir şey verir. |
| `/stash add\|remove\|list` | `admin.stashes` | Bavulları ve sandıkları yerleştirir, kaldırır ve listeler. |
| `/gearids [filter]` | `admin.items` | Oyunun kıyafet kimlikleri. |
| `/wardrobe add <slot> <GearID> <label>` | `admin.items` | Bir şeyi giyilebilir yapar. |
| `/wardrobe worn` | `admin.items` | Şu an üzerinde ne olduğu, GearID olarak. |
| `/wardrobe check` | `admin.items` | Çantandaki kıyafetleri sana yeniden giydirir ve oyunun neyi reddettiğini tam olarak sohbette söyler. |

## Geliştiriciler için

`player.items.add` ya da `sb.items.define` ile eklediğin her şey çantada kendiliğinden görünür. Yuva düzeyindeki taşımalar da oyuncuda durur: `player.items.at(slot)`, `take(slot, count)`, `put(item, slot)` ve `move(from, to, count)` (bkz. [oyuncu API'si](/api/player#items)).

Çantanın kendisine ihtiyacın varsa, şunu export eder:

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

Kaynağın çantanın fark edemeyeceği bir değişiklik yaptığında `refresh(player)` açık çantayı yeniler. `flush()` bekleyen değişiklikleri yazar, ardından `sb_stash_items` tablosunu kendin okuyabilirsin.

### Kendi çanta ekranını yapıyorsan

Sayfa sunucuyla şu geri çağrılar üzerinden konuşur: `sb-inventory:open`, `move`, `quick`, `use`, `unequip`, `give`, `drop`, `destroy`, `side`, `sort`, `takeAll`, `stow`, `close`. `{ diff: true }` ile açarsan her işlemden sonra yalnızca değişiklikleri (`delta`) alırsın. Başkası aynı sandığa dokunduğunda veya para geldiğinde sunucu açık ekrana `inventory:delta` gönderir. Bu seçenek olmadan her yanıt tüm `view` verisini içerir, böylece eski ekranlar çalışır. Güncellemeleri durdurmak için kapanırken `close` gönder.

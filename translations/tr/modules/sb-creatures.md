---
source: 6314a3453a
---

# sb-creatures

<div class="api-meta"><span class="tag server">Sunucu</span></div>

Yaratığın bakımını ağılında yap. Ağıldan en fazla üç metre uzakta dur ve `/creature` ile ne kadar yem kaldığını ve yaratığın tımar durumunu kontrol et. İki gösterge de %100 ile başlar. Ağıl boşken bile yem dört saatte tükenir, tımar göstergesi sekiz saatte sıfıra iner.

## Bakım

`sb-3rdeye` kullanıyorsan ağıla bakıp bir eylem seç. Bu modül olmasa da komutlar çalışır.

| Komut | Ne işe yarar |
| --- | --- |
| `/creature feed` | Bir torba `creature_feed` kullanarak yem göstergesini doldurur. |
| `/creature groom` | Yaratığı tımar ederek tımar göstergesini doldurur. |
| `/creature muck` | Ağılı temizler. |

İşin tamamlanması için dört saniye boyunca ağılın yanında kal. Bir ağılda aynı anda yalnızca bir kişi çalışabilir. Aynı işi orada tekrarlamak için bir dakika bekle. `sb-leveling` kullanıyorsan her iş 2 XP kazandırır. Değiştiriciler uygulanmadan önce karakter başına saatlik sınır 20 XP'dir.

## Ağıl kurma

`sb-creatures` modülünü `sb-core` ve `sb-ui` modüllerinden sonra başlat. Ekibe `admin.creatures` yetkisini ver.

1. Yaratığın görünmesini istediğin yerde dur. `/creatureplace pen Puffskein` komutunu dene. Bilinmeyen bir tür girersen oyunun tür listesi açılır.
2. Ağıl kimliklerini ve konumlarını görmek için `/creatureplace list` kullan.
3. Bir ağılı kaldırmak için `/creatureplace remove <id>` kullan.

Yaratık yemini bir dükkânda satışa çıkar. İstersen `admin.items` yetkisi olan bir yönetici de `/giveitem 7 creature_feed 3` komutuyla 7 numaralı oyuncuya üç torba yem verebilir. Varsayılan olarak her torba 250 gramdır.

Aynı bölgede ve aynı sanal dünyada bulunan bir oyuncu ağılın 50 metre yakınına geldiğinde bir yaratık belirir. Son ziyaretçi ayrılınca yaratık kaybolur. Oyuncular onu yakalayamaz. Sunucu yeniden başlatılsa bile ağıl ve bakım zamanları `sb_creatures_pens` tablosunda saklanır.

## Sunucu ayarları

İlk açılışta `config/creatures.json` dosyası oluşturulur. Belirtmediğin ayarlar için aşağıdaki varsayılan değerler kullanılır. Dosyan yazdığın gibi kalır.

```json
{
  "spawnRadius": 5000,
  "reach": 300,
  "hungerHours": 4,
  "groomingHours": 8,
  "careSeconds": 4,
  "cooldownSeconds": 60,
  "xp": { "amount": 2, "hourlyCap": 20 },
  "feedItem": "creature_feed"
}
```

Mesafeler santimetre cinsindendir. `reach` değeri `spawnRadius` değerini aşmamalı. Bakım karşılığında XP verilmesini kapatmak için `xp.amount` değerini `0` yap. `feedItem` değerini değiştirirsen mevcut bir eşyanın kimliğini kullan.

Yemin torbasını bir Sickle karşılığında satmak için `"creature_feed": "1s"` satırını `catalogues.hogwarts_kitchens.items` bölümüne ekle. Bu bölüm `sb-shops/config/shops.json` dosyasında yer alır. Ağıl modülünü dükkân modülünden önce başlat. Dükkânları yeniden yükle ve mevcut bir Bakanlık dükkânında `/shopadmin restock <id> hogwarts_kitchens` komutunu kullan.

Ağıl yerleştirmek ve yaratıkları göstermek için ArcaneMP 1.20.0 veya daha yeni bir sürüm gerekir. Eski sunucularda kayıtlı ağıllarda bakım yapabilir, göstergeleri kontrol edebilir ve turları tamamlayabilirsin. Yaratıklar evcildir ve boştayken ağılın 150 cm yakınında kalır. Hareket komutları onları bu alanın dışına çıkarabilir. Oyunun API'sinde hasar almazlığı veya saldırganlığı açıp kapatacak bir seçenek yoktur.

## Bakıcı turları

`sb-jobs` kullanıyorsan her ağıl, `pens` havuzuna `creature_keeper` mesleği için bir durak ekler. Mevcut duraklar korunur. Meslek varsa ama rotası yoksa modül tek duraklı bir kontrol turu ekler. Bu tur bir Galleon kazandırır. Meslek turları ile yaratığın bakımı birbirinden bağımsızdır. Turu tamamlamak yem harcamaz ve göstergeleri doldurmaz.

Sunucu betikleri, `getCreatures()?.pens()` çağrısıyla güncel ağılları ve göstergeleri okuyabilir. Bu işlev `@spellbox/sdk` paketinde bulunur.

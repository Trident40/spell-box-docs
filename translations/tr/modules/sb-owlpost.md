---
source: c57516f714
---

# sb-owlpost

<div class="api-meta"><span class="tag server">Sunucu</span><span class="tag client">İstemci</span></div>

Baykuşlar, alıcı oyunda olmasa bile karakterler arasında mektup ve paket taşır.

Baykuş Postası için `sb-core` ve `sb-ui` çalışıyor olmalı. Paketler için `sb-inventory`, her postanede bir kısayol olması için de `sb-3rdeye` ekle.

Baykuş Postası'nı açmak için **P** tuşuna bas veya `/owl` ya da `/letters` yaz. Öğrenciler ve mezunlar her yerde mektup okuyup yazabilir. Tuşu Kontroller bölümünden değiştirebilirsin.

Kendi vatandaş kimliğini görmek için `/me` yaz. Önerilerde yalnızca daha önce mektuplaştığın kişiler görünür.

Diğer karakter oyunda olmasa bile vatandaş kimliğini kullanarak ona mektup gönderebilirsin. Oyundaki birinin veya kayıtlı mektuplarında yazıştığın birinin adını ve soyadını da yazabilirsin. Büyük küçük harf farkı dışında yazım birebir aynı olmalı. Aynı adı taşıyan iki kişi varsa alıcının belgelerindeki vatandaş kimliğini kullan. **Yanıtla** düğmesi alıcı alanına gönderenin kimliğini girer.

Mektup başına kesenden 3 Sickle alınır. Baykuş postanesinde çantandan en fazla dört yığın eşya ekleyebilirsin. Bu durumda mektup ücreti yerine 12 Sickle paket ücreti ödersin. Mektubu istediğin yerde açıp **Paketi al** düğmesine basabilirsin. Önce çantanda paketin tamamına yer aç. Mektubu silmeden önce paketi al.

Oyundayken her teslimatı bir baykuş haber verir. Geri döndüğünde okunmamış mektup sayısını tek bir bildirimde görürsün. Mektup sayısı 50'ye ulaştığında, yeni postaya yer açmak için okunmuş ve paketi olmayan en eski mektup silinir. Silinebilecek mektup yoksa posta ücreti ve eşyalar gönderende kalır.

## Komutlar

| Komut | Yetki | Ne işe yarar |
| --- | --- | --- |
| `/owl` | Oyundaki herkes | Baykuş Postası'nı açar. |
| `/letters` | Oyundaki herkes | `/owl` ile aynı işi yapar. |
| `/owlpost add <label>` | `admin.owlpost` | Durduğun yere bir postane ekler. |
| `/owlpost remove <id>` | `admin.owlpost` | Ekibin yerleştirdiği bir postaneyi kaldırır. |
| `/owlpost list` | `admin.owlpost` | Tüm postaneleri kimlikleriyle listeler. |

## Postane kurma

**Varsayılan olarak hiç postane yoktur.** Postaneleri yönetebilmeleri için ekibe `admin.owlpost` yetkisini ver.

- Gişenin önünde durup `/owlpost add West Tower` yaz.
- Etiketleri ve kimlikleri görmek için `/owlpost list` yaz.
- Ekibin yerleştirdiği bir postaneyi kaldırmak için `/owlpost remove <id>` yaz.

Ekibin yerleştirdiği postaneler veritabanına kaydedilir. Bunlar `config/owlpost.json` dosyasında tanımladığın postanelerle birlikte görünür. Dosyada tanımladığın bir postaneyi kaldırmak için dosyayı düzenle. Ekip komutları bu dosyayı değiştirmez.

## Ayarlar

| Seçenek | Varsayılan | Ne işe yarar |
| --- | --- | --- |
| `postage.letter` | `"3s"` | Paketsiz mektubun posta ücreti. |
| `postage.parcel` | `"12s"` | Paketli mektubun posta ücreti. |
| `limits.subject` | 60 | Konu alanındaki karakter sınırı. |
| `limits.body` | 1200 | Mektup metnindeki karakter sınırı. |
| `limits.inbox` | 50 | Yeni postaya yer açılmadan önce karakter başına saklanan mektup sayısı. |
| `limits.perMinute` | 4 | Bir karakterin bir dakikada gönderebileceği mektup sayısı. |
| `office.radius` | 250 | Gişeye olan uzaklık, santimetre cinsinden. |
| `parcel.maxStacks` | 4 | Bir baykuşun çantandan taşıyabileceği en fazla eşya yığını sayısı. |
| `offices` | `[]` | Sunucu sahibinin tanımladığı postaneler. |

```json
{
  "key": "p",
  "postage": { "letter": "3s", "parcel": "12s" },
  "limits": { "subject": 60, "body": 1200, "inbox": 50, "perMinute": 4 },
  "office": { "radius": 250 },
  "parcel": { "maxStacks": 4 },
  "delivery": {
    "enabled": false,
    "areas": ["Overland"],
    "maxOwls": 8,
    "lifetimeSeconds": 12,
    "cooldownSeconds": 30
  },
  "offices": []
}
```

`key`, Baykuş Postası'nı açan varsayılan tuştur. O tuşu Okul Ajandası'nı açtığı için bu tuş P'dir. Oyuncunun Kontroller bölümünden seçtiği tuş bu ayardan önce gelir. Ücretsiz gönderim için `0` kullan. Yarıçap santimetre cinsindendir. Her postanenin benzersiz bir kimliği, etiketi, bölgesi ve koordinatları olmalı. Örneğin boş listeyi `{ "id": "west", "label": "West Tower", "area": "Overland", "x": 100, "y": 200, "z": 300 }` içeren bir diziyle değiştirip kendi koordinatlarını girebilirsin.

## Gerçek baykuşlar (isteğe bağlı)

**ArcaneMP 1.20.0 veya daha yeni bir sürüm gerekir. Bu özellik henüz canlı oyunda denenmedi.** Varsayılan olarak kapalıdır. Denemek için yukarıdaki `delivery` bölümünü `config/owlpost.json` dosyasına kopyala, `enabled` değerini `true` yap ve kaynağı yeniden başlat. Mevcut dosyalardaki ayarlar korunur.

Alıcı oyundayken yeni bir mektup gelirse bir baykuş süzülüp yanına konabilir. Baykuş hiç konmasa bile alıcı mektubu hemen açabilir. Postane gerekmez. Yakındakiler baykuşun gelişini görebilir ama kuşa bakarak mektubu kimin yazdığını veya kuşun ne taşıdığını anlayamazlar. Oyuncular baykuşu yakalayamaz. Oyuna girdiğinde okunmamış mektupların varsa yalnızca her zamanki bildirimi görürsün.

| `delivery` altındaki ayar | Ne işe yarar |
| --- | --- |
| `areas` | Baykuşların görünebileceği haritaların kimliklerini birebir yaz. Önce `Overland` ile başla. Başka bölgeler eklemeden önce duvar, tavan ve yamaç yakınlarındaki uçuş yollarını kontrol et. Liste boşsa uçuşlar her yerde devre dışı kalır. |
| `maxOwls` | Sunucu genelinde aynı anda teslimata gelebilecek en fazla baykuş sayısıdır. Görünmek üzere olan kuşlar da sayılır. Varsayılan değer 8'dir. |
| `lifetimeSeconds` | Varsayılan olarak her baykuş en geç 12 saniye sonra kaybolur. Kuşun konmasından yaklaşık üç saniye sonra bu süre henüz dolmamışsa kuş o anda kaybolur. |
| `cooldownSeconds` | Aynı karaktere iki baykuşun gelişi arasında geçmesi gereken en kısa süredir. Normalde 30 saniyedir. Beklemeyi kaldırmak için 0 yap. |

Bir karakteri aynı anda yalnızca bir baykuş ziyaret edebilir. Yeni mektuplar normal şekilde ulaşır, başka baykuşlar sıraya girmez. Alıcı fazla uzaklaşırsa, başka bir bölgeye veya sanal dünyaya geçerse veya oyundan çıkarsa baykuş gider. Eski sunucularda ve uçan baykuşları desteklemeyen sunucularda normal posta çalışmaya devam eder.

## Sunucu API'si

```ts
import { getOwlPost } from '@spellbox/sdk';

const post = getOwlPost();
if (post) {
  const result = await post.send({
    from: { name: 'Ministry' }, to: player.citizenId,
    subject: 'Your licence', body: 'Your licence is ready for collection.'
  });
  if (!result.ok) console.warn(result.reason);
  const unread = await post.unread(player.citizenId);
}
```

`owlPost` dışa aktarımı alıcının kimliğini ve mektup metnini alır. İstersen konu ve gönderen de belirtebilirsin (vatandaş kimliği veya `{ name }`). Göndereni boş bırakırsan Baykuş Postanesi adına gönderilir. Yalnızca gönderen bir karakterse yanıt alabilir. İsteğe bağlı `items` alanıyla `{ name, count, metadata? }` biçiminde eşya verebilirsin. Yalnızca güvenilir sunucu verilerini kullan. Sistem postasında ücret alınmaz, postane kontrolü yapılmaz ve oyunculara uygulanan dakikalık gönderim sınırı geçerli değildir. Metin uzunluğu ve yığın sayısı sınırları yine geçerlidir. Silinebilecek okunmuş mektup yoksa sistem mektubu gelen kutusu sınırını aşabilir.

Ortak olay veri yolu, kayıt sonrasında `owlpost:sent(fromIdOrNull, toId, letterId)` olayını, oyun sırasında teslimat yapıldığında veya karakter yüklenirken bildirim gönderildiğinde ise `owlpost:delivered(toId, unreadCount)` olayını tetikler.

## Verilerin saklanması

Baykuş Postası paketi kaydetmeden önce eşyaları çantadan alır ve karakterin kaydedilmesini ister. Paketi teslim alırken sistem önce ilgili satırı ayırır, ardından eşyaları çantaya ekler. Teslim alma işlemi veritabanında kesinleşince karakteri kaydeder. Teslimat başarısız olursa kısmi değişiklikleri geri alır. Karakter kaydı ve mektup işlemi ayrı ayrı kalıcı hale gelir. Sistem bu iki işlem arasında çökerse eşya kaybı yaşanabilir. Karakter kaydı başarısız olur ve çekirdek daha sonra yeniden denerse diskte çantanın eski bir sürümü kalabilir. Karakter ve Baykuş Postası tablolarını birlikte yedekle.

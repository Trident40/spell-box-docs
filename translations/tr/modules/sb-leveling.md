---
source: b01ca2cf27
---

# sb-leveling

<div class="api-meta"><span class="tag server">Sunucu</span><span class="tag client">İstemci</span></div>

Her karakterin 1'den 100'e bir seviyesi var ve yukarı çıkmanın tek yolu gerçekten oynamak. Oturup beklemek değil. Oynamak.

Spell-Box dakikada bir o dakika boyunca gerçekten orada olup olmadığına bakar, oradaysan o dakika XP kazandırır. Varsayılan config ile 10. seviyeye yaklaşık 4 saat, 25'e bir günden biraz fazla, 50'ye 120 saat civarı ve zirveye 500 saat oyun gerekir. İlk seviyeler hızlı gelir, böylece yeni oyuncular bunu hemen hisseder. Son seviyeler ise neredeyse sunucunda yaşayan insanlar için.

## Seviye atlama

Seviye atlamak hakkıyla kutlanır. Ekranda altın bir mühür kendini çizer, sayı bir kıvılcım patlaması ve küçük bir cam çan sesiyle iner, kamera bir saniyeliğine altın rengine bürünür ve yakınında duran herkes etrafında bir büyü patlaması görür. Yeni bir unvanın kendi damgası olur, ödüller de altında listelenir.

<figure>
  <img src="/img/level-up.jpg" alt="Seviye atlama ekranı" loading="lazy">
  <figcaption>24. seviye. Kıvılcımlar binanın renklerini alır.</figcaption>
</figure>

Her onuncu seviye bir dönüm noktasıdır ve daha büyük olur: fazladan bir halka, daha çok ışık, parıltıda bina renkleri ve daha kalın, daha dolgun bir çan sesi. Seviye atlama nerede olursan ol gerçekleşir ve asla fareyi ya da klavyeyi almaz, yani kimse düellonun ortasında bir menüde takılıp kalmaz.

<figure>
  <img src="/img/level-up-milestone.jpg" alt="Yeni bir unvanla dönüm noktası seviye atlaması" loading="lazy">
  <figcaption>30. seviye, bir dönüm noktası ve yeni bir unvan.</figcaption>
</figure>

Ekranın alt kenarı boyunca, solda seviyenle birlikte ince altın bir XP çubuğu var. Çanta ya da başka bir Spell-Box ekranı açıkken yoldan çekilir, süren sayılmıyorken de bir **Uzakta** notuyla griye döner.

## /level

`/level` kendi sayfanı açar: seviyen ve unvanın, sıradaki unvan ve ne zaman geleceği, bir sonraki seviyeye ne kadar kaldığı, toplam XP, oynama süresi, bu ziyarette kazandıkların, unvan merdiveni ve sunucunun ilk onunu gösteren bir Şöhretler Galerisi.

Sayfa açıkken kendini günceller. `1` `2` `3` veya ok tuşlarıyla sekme değiştir, `Esc` ile kapat. Şöhretler Galerisi herkesin unvanını gösterir, ilk üçe taç takar ve ilk onda değilsen sıranı altta belirtir. Son XP listesinde kazanma zamanı yazar (“2 dk önce”). Aradan sonra “Tekrar hoş geldin” mesajı görünür. Art arda gelen XP bildirimleri birleşir.

<figure>
  <img src="/img/level-page.jpg" alt="/level sayfası" loading="lazy">
  <figcaption>/level sayfası.</figcaption>
</figure>

<figure>
  <img src="/img/level-titles.jpg" alt="Unvan merdiveni" loading="lazy">
  <figcaption>Yavru'dan Efsanevi'ye unvanlar.</figcaption>
</figure>

## AFK kasmak neden işe yaramaz

Her dakika iki tür sinyale göre değerlendirilir:

- **Gerçek eylemler.** Sesli konuşma, sohbet mesajı, komut, büyü yapma, eşya kullanma, kapı veya sandık açma, ganimet toplama, jest, iksir hazırlama, bitki bakımı, mektup okuma, ders, dövüş ve herhangi bir Spell-Box ekranında yazma veya tıklama (çanta, dükkân, menü). Otomatik fare oynatıcı bunları taklit edemez.
- **Hafif sinyaller.** Etrafta yürümek (sunucu konumunu kendisi kontrol eder) ve etrafa bakmak (kameranın dönmesi).

Gerçek sinyali olan bir dakika her zaman sayılır. Yalnızca hafif sinyalleri olan bir dakika, son 15 dakika içinde gerçek bir şey yaptıysan sayılır (`afk.proofMinutes`). Keşif yaparak etrafta uçan biri kazanmaya devam eder. Bir duvara otomatik yürümek, daireler çizerek koşmak, üzerine ağırlık konmuş bir tuş ya da bir titretici birkaç dakika sonra kazandırmayı bırakır.

Üç sessiz dakika (`afk.awayAfterMinutes`) ve **uzakta** olarak işaretlenirsin. Gerçek herhangi bir şey yap, anında geri dönersin.

Ses için bir istisna var. Televizyon veya müzik yanında açık kalan mikrofon kesintisiz ses gönderir. Üst üste `afk.proofMinutes` dakika başka etkinlik olmazsa başka bir şey yapana kadar ses sayılmaz. Duraklamalı normal konuşmalar etkilenmez.

::: details Birinin bunu istemcisinden taklit etmesini ne engelliyor?
İstemci dakikada bir küçük bir rapor gönderir (kameranın ne kadar döndüğü, ne kadar hareket ettiğin, ses, eylemler). Hareket yalnızca sunucu da seni hareket ederken gördüyse sayılır, her sayı sınırlanır, raporlar hız sınırına tabidir ve yalnızca en yenisi kullanılır. Komutları, eşya kullanımını, dersleri ve oyunun kendi olaylarını (kapılar, ganimet, büyüler, dövüşler) sunucu doğrudan görür, yani uydurulamazlar.
:::

## Oyunun kendi seviyesi

Oyunun duraklatma menüsünde görünen ve ne kadar canın olacağına karar veren kendi seviyesi ve XP çubuğu var. `native.mirror` açıkken (varsayılan), Spell-Box seviyeni oraya da koyar, oyunun daha kısa merdivenine yayarak. 100. seviyedeki bir karakter oyunun en üst seviyesinde durur ve sen tırmandıkça canın artar. Oyunun kendi seviye atlama afişi sessiz tutulur, böylece gördüğün bizimki olur.

## Ödüller

Config'ten belirli seviyelerde bir şeyler ver:

```json
"rewards": {
  "10": { "purse": "5g", "message": "The Ministry has heard of you." },
  "25": { "items": { "chocolate_frog": 3 } },
  "50": { "gringotts": "100g" }
}
```

Her ödül seviyeye ulaşıldığında bir kez verilir ve seviye atlama ekranında listelenir. Öğrencilerin henüz kasası olmadığından `gringotts` ödülleri kesesine gider. Diğer resource'lar [`onLevelUp`](/api/leveling#onlevelup) ile kendi ödüllerini ekleyebilir.

## Seviye isteyen meslekler

Herhangi bir meslek ya da çete `requires.level` ile bir seviye isteyebilir. Bkz. [meslekler ve çeteler](/core/jobs-and-gangs#requirements).

```json
"curse_breaker": {
  "label": "Curse-Breaker",
  "open": true,
  "requires": { "stage": "graduate", "level": 20 },
  "grades": { "0": { "label": "Trainee", "pay": "30g" } }
}
```

## Config

`config/leveling.json`. Her alan [config başvurusunda](/reference/config#leveling-json).

| Ayar | Varsayılan | Ne yapar |
| --- | --- | --- |
| `maxLevel` | `100` | En üst seviye. |
| `hoursToMax` | `500` | 1. seviyeden zirveye aktif oyun saati. |
| `curve` | `2` | Tırmanışın ne kadar dik olduğu. `1` her seviyeyi eşit uzunlukta yapar. Daha yüksek değer ilk seviyeleri hızlandırır, son seviyeleri uzatır. |
| `xpPerMinute` | `10` | Her aktif dakika için XP. |
| `titles` | Yavru ... Efsanevi | Başladıkları seviyeye göre unvanlar. |
| `afk` | | Klavye başında sayılmanın ne demek olduğu. |
| `native.mirror` | `true` | Seviyeyi oyunun kendi seviye çubuğunda gösterir. |
| `celebration` | | Patlama, ses, çan, parıltı ve sunucu çapındaki duyurular. |
| `bar` | `true` | Alttaki ince XP çubuğu. |
| `rewards` | `{}` | Seviyeye göre ödüller. |

## Komutlar

| Komut | Kim | Ne yapar |
| --- | --- | --- |
| `/level` | Herkes | Seviye sayfan. |
| `/leveltop` | Herkes | Sohbette ilk on. |
| `/givexp <id> <amount> [reason]` | `admin.leveling` | XP verir. Negatif bir miktar XP'yi geri alır. |
| `/setlevel <id> <level>` | `admin.leveling` | Birini bir seviyenin başına koyar. |
| `/levelfx [list \| <number> \| <path>]` | `admin.leveling` | Seviye atlamayı kendi üzerinde, oyunun kataloğundaki herhangi bir efektle oynatır. |

::: tip Patlamayı seçmek
`celebration.effect` kutudan `"auto"` olarak çıkar, bu da oyunun kendi kataloğundan bir büyü efekti seçer. Diğerlerini görmek için `/levelfx list`, birini kendinde denemek için `/levelfx 4` yaz ve beğendiğin yolu config'e koy.
:::

## Geliştiriciler için

[Seviye API'si](/api/leveling) XP verir, gelen XP'yi değiştirir, seviye atlamalara bağlanır ve çevrimiçi olsun olmasın herkesin seviyesini okur. Olaylar: `player:xpGained`, `player:levelChanged` ve `player:awayChanged`.

Seviye karakterin metadata'sında tutulur (`leveling`: `{ level, xp, minutes }`), `sb_leveling` tablosu da aramalar ve Şöhretler Galerisi için bir kopyasını saklar.

Dakikalık denetimin yükünü azaltmak için süre XP’si karaktere beş dakikada bir eklenir. Seviye değişiklikleri, `addXp` ile gelen XP ve ekip müdahaleleri anında uygulanır. Böylece iş şartları için meta verideki `level` güncel kalır. Çıkarken sıralama satırı kaydedilir, girişte daha ileri olan kopya yüklenir. İki kayıt arasında çıkmak kayıp yaratmaz. Şöhretler Galerisi 30 saniye önbellekte kalır. XP’yi doğrudan meta veriden okumak yerine her zaman `getLeveling().get(player)` kullan.

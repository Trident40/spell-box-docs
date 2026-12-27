---
source: dbdda2ab43
---

# sb-auror

Şehrin için kanun ve düzen. Seherbazlar ve Sihirli Yasa Uygulama Devriyesi insanları Incarcerous ile bağlayabilir, kolundan tutup götürebilir, üstünü arayabilir, asasını alabilir ve sonra **Seherbaz Ofisi**'nde ne olacağına karar verebilir: bir uyarı, bir para cezası, bir nezarethane hücresi ya da Azkaban'da bir süre. Her şey veritabanında kalan bir sabıka kaydına geçer, aranıyor afişleri de sb-billboards panolarına kendiliğinden asılır.

[sb-core](/modules/sb-core) gerekir. [sb-3rdeye](/modules/sb-3rdeye) (elle yapılan her şey orada), [sb-inventory](/modules/sb-inventory) (arama ve el koyma), [sb-gringotts](/modules/sb-gringotts) (kasaya uzanan para cezaları) ve [sb-billboards](/modules/sb-billboards) (aranıyor afişleri) ile çok daha iyi olur.

## Kim ne yapabilir

Varsayılan olarak `jobs.json`'daki iki meslek kolluk kuvvetidir. Her yetki bir rütbede açılır ve hepsini `config/auror.json`'da değiştirebilirsin:

| Yetki | Seherbaz Ofisi | Sihirli Yasa Uygulama Devriyesi |
| --- | --- | --- |
| Bağlamak, götürmek, aramak, nezarethane, para cezaları, siciller | Stajyer Seherbaz (0) | Devriye Büyücüsü (0) |
| Asaya el koymak | Stajyer Seherbaz (0) | Kıdemli Devriye Büyücüsü (1) |
| Azkaban'a göndermek | Seherbaz (1) | asla |
| Arama emri çıkarmak | Kıdemli Seherbaz (2) | Devriye Kaptanı (2) |
| Bir dosyayı affetmek | Seherbaz Ofisi Başkanı (3) | asla |

`/duty` ile göreve çıkmak zorunludur, ancak `dutyRequired` ayarını kapatırsan şart kalkar. Her birimin en üst rütbesindeki amir, [yönetim sayfasından](/modules/sb-jobs#running-a-workplace) (`/boss`) veya Seherbaz Bürosundaki **Personel** sekmesinden işe alır, işten çıkarır ve terfi verir.

## Sokakta

Erişim mesafesindeki birine üçüncü gözle bak:

- **Incarcerous (bağla)**: kısa bir büyü, sonra ipler. Yürüyemez, büyü yapamaz ve çantasına dokunamaz. Bağlıyken oyundan çıkarsa, bağlı olarak kaldığı yere geri gelir.
- **Relashio (çöz)**: ipler çözülür.
- **Kolundan tutup götür**: sen bırakana kadar arkandan yürür.
- **Üstünü ara**: kesesini ve çantasını görürsün. Kaçak eşyalara (varsayılan olarak Lanetli Eşya) delil olarak el konabilir. Kıdemli memurlar her şeye el koyabilir.
- **Asasına el koy / Asasını geri ver**: asa yoksa büyü de yok.
- **Dosya aç / Sicilini kontrol et**: doğrudan o kişi seçili olarak Ofis'e atlar.

Bağlı biri çırpınmak için **Boşluk** tuşuna basabilir. Birkaç saniye sürer, beşte bir ihtimalle işe yarar ve arada bir mola gerekir. Götürülürken kimse çırpınamaz. Biri kurtulduğunda yakındaki (50 m içindeki) görevdeki memurlar bundan haberdar olur. Beğenmedin mi? `restrain.struggle`'ı `false` yap.

Göz el altında değilken komutlar da var: `/incarcerous <id>`, `/relashio <id>`, `/escort <id>`, `/search <id>` ve görevdeki her memura bir Patronus gönderip haritalarına bir işaret koyan `/backup`.

## Seherbaz Ofisi

Görevliler büroyu **F5** (veya `/auror`) ile açar. Tuşu oyunun kontrollerinden değiştirebilirsin. **1** ile **5** arası tuşlar sayfa değiştirir, **/** aramaya geçer, **Enter** iletişim kutusunu onaylar ve **Esc** kapatır.

- **Dosya**. Şehirden bir şüpheli seç veya şehir dışındakinin vatandaş kimliğini ya da dosya numarasını gir. Suçlamaları işaretle, not ekle ve uyarı, para cezası, nezarethane veya Azkaban seçeneklerinden birini seç. İşaretledikçe para cezası ve iki ayrı hapis süresi toplanır. **Ceza cetvelini** kontrol etmeden kayıt yapılmaz. Kişi şehirde olmasa bile önce keseden, sonra kasadan, gerekirse ikisinden birden tahsil edilir. Kalan borç dosyaya yazılır. Şehir dışındakini uyarabilir veya para cezası verebilirsin. Hapse atmak yerine büro **Bunun yerine tutuklama emri çıkar** seçeneğini sunar.
- **Arananlar**: açık arama emirleri parşömen afişler olarak. Bir sebep ve isteğe bağlı bir ödülle yenisini çıkar ya da birini geri çek. Birine dosya açmak onun arama emirlerini de yerine getirir.
- **Siciller**. Şehir dışındakiler dahil herkesi ad, vatandaş kimliği, dosya veya tutuklama emri numarasıyla ara. Sicilde tüm dosyalar ve emirler, toplam para cezası, borç ve Azkaban mahkûmiyeti sayısı görünür. Büro amirleri af verebilir. Dosya af işaretiyle kalır ve hâlâ içeride olan kişi serbest bırakılır.
- **Gözaltı**: hücrede ya da Azkaban'da olan herkes, ne kadar süreleri kaldığı ve onları erken salıvermek için bir düğme.
- **Personel** (yalnızca birim amiri). Şehirdeki birim üyelerini rütbe ve görev durumlarıyla gör. Astlarının rütbesini değiştirebilir, onları işten çıkarabilir veya şehirden birine en düşük rütbeyi teklif edebilirsin. Kişi kendi ekranında yanıt verir ve olağan iş şartları geçerlidir. Bunun için [sb-jobs](/modules/sb-jobs) çalışmalıdır.

## Hücreler ve Azkaban

Ceza süresi yalnızca şehirde geçer, oyundan çıkmak işe yaramaz. Fazla uzaklaşanlar geri çekilir ve bilgilendirilir. Süre dolunca kişi tahliye noktasına çıkar. Şehir dışındayken erken tahliye edilenler (af, **Gözaltı**, `/release`) döndüklerinde asalarıyla birlikte tahliye noktasına götürülür.

Yerleri ekip oyunda kurar. İstediğin yerde dur ve yaz:

```
/aurorplace azkaban                 where Azkaban prisoners are kept
/aurorplace release                 where people are let out
/aurorplace cell <name> [label]     a holding cell (add as many as you like)
/aurorplace remove <name>
/aurorplace list
```

Azkaban ve bir salıverme noktası olana kadar Ofis kimseyi oraya göndermez ve bunu söyler. Nezarethane cezası en boş hücreye gider.

`admin.auror` yetkisi olan ekip ayrıca `/release <id>` (gözaltından çıkarır, ipleri çözer, asayı geri verir) ve `/clearrecord <id or citizen id>` (sicilindeki her dosyayı affeder ve arama emirlerini kapatır) komutlarını alır.

## Aranıyor afişleri

sb-billboards çalışıyorsa, adında `wanted` geçen her pano açık arama emirlerini afiş olarak gösterir, hiç yoksa da "aranan kimse yok" duyurusu. Kelimeyi `billboards.match` ile değiştir.

## Config

`config/auror.json` sunucu ilk başladığında yazılır. En çok dokunacağın kısımlar aşağıda, her alan da [config başvurusunda](/reference/config#auror-json).

| Ayar | Varsayılan | Ne yapar |
| --- | --- | --- |
| `key` | `"f5"` | Ofis'i açar. F9 ve F12 kullanılamaz. |
| `dutyRequired` | `true` | Yalnızca görevdeyken çalışır. |
| `forces` | auror, mlep | Hangi mesleklerin kolluk kuvveti olduğu ve her yetkinin hangi rütbede açıldığı. |
| `reach` | `250` | Elle yapılan işler için ne kadar yakın olman gerektiği, cm cinsinden. |
| `restrain.castMs` | `1500` | Incarcerous'un ne kadar sürdüğü. |
| `restrain.struggle` / `breakChance` / `struggleCooldown` | `true` / `0.2` / `30` | Çırpınarak kurtulmak. |
| `restrain.keepOnLogout` | `true` | Oyundan çıkmak ipleri çözmez. |
| `search.contraband` | `["dark_artefact"]` | Herhangi bir memurun el koyabileceği eşyalar. |
| `search.seizeAnythingFrom` | `2` | Her şeye el koyabilen rütbe. Hiç kimse için `-1`. |
| `cells.maxMinutes` / `defaultMinutes` | `15` / `5` | Nezarethane sınırları. |
| `azkaban.maxMinutes` | `60` | En uzun Azkaban cezası. |
| `fines.max` | `"1000g"` | Tek bir dosyadaki en büyük para cezası. |
| `fines.mode` | `"vanish"` | `"vanish"` para cezalarını oyundan çıkarır, `"treasury"` onları Ofis'in görebileceği bir Bakanlık hazinesinde tutar. |
| `fines.fromVault` | `true` | Kese boşaldığında kalanı Gringotts'tan alır. |
| `charges` | 12 suçlama | Para cezası ve Azkaban dakikalarıyla her suçlama. Kendininkileri ekle. |
| `warrants.maxReward` | `"500g"` | Bir arama emrindeki en büyük ödül. |
| `billboards.enabled` / `match` | `true` / `"wanted"` | sb-billboards panolarında afişler. |
| `backup.seconds` | `180` | Bir destek işaretinin haritada ne kadar kaldığı. |

## Geliştiriciler için

Diğer resource'lar bunların hepsine [`getAuror()`](/api/auror) üzerinden ulaşır: birinin bağlı olup olmadığını kontrol etmek, dosya açmak, arama emri çıkarmak, sicil okumak. [Olaylar](/reference/events#auror) biri bağlandığında, suçlandığında, hapsedildiğinde ya da salıverildiğinde haber verir.

Büro sunucuyla geri çağrılar üzerinden konuşur. 0.2.35 sürümü `sb-auror:search`, `sb-auror:promote`, `sb-auror:dismiss` ve `sb-auror:recruit` çağrılarını ekler. Sicille birlikte `online` ve `totals` de döner. İki geçiş otomatik çalışır. `006_lookups` sicil araması ve arananlar listesi için dizinler oluşturur, `007_pending` yokluğunda tahliye edilenleri kaydeder.

Her memur eylemi ayrıca [`getAdmin().log()`](/api/admin#log) aracılığıyla [sb-admin](/modules/sb-admin) etkinlik günlüğüne düşer.

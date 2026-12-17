---
source: eb18e49486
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

`dutyRequired`'ı kapatmadığın sürece memurların görevde (`/duty`) olması gerekir. Her gücün en üst rütbesi onun patronudur, yani alışılmış [patron menüsünden](/modules/sb-jobs#running-a-workplace) işe alır, kovar ve terfi ettirirler.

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

**F5** (ya da `/auror`) memurlar için onu açar. Oyuncular tuşu oyunun Kontroller menüsünden değiştirebilir.

- **Dosya**: şüpheliyi seç (şehirdeki herhangi biri, ya da orada olmayan biri için bir vatandaş kimliği), suçlamaları işaretle, not ekle ve seç: uyarı, para cezası, nezarethane ya da Azkaban. Para cezası ve süre suçlamalardan toplanır. Para cezaları önce keseden, sonra kasadan çıkar. Ödeyemedikleri her şey dosyaya not edilir.
- **Arananlar**: açık arama emirleri parşömen afişler olarak. Bir sebep ve isteğe bağlı bir ödülle yenisini çıkar ya da birini geri çek. Birine dosya açmak onun arama emirlerini de yerine getirir.
- **Siciller**: bir kişinin her dosyası ve arama emri, toplam para cezaları ve Azkaban cezalarıyla. Ofis başkanları burada bir dosyayı affedebilir: dosya kayıtta affedildi olarak kalır ve hâlâ içerideyse kişiyi salıverir.
- **Gözaltı**: hücrede ya da Azkaban'da olan herkes, ne kadar süreleri kaldığı ve onları erken salıvermek için bir düğme.

## Hücreler ve Azkaban

Süre yalnızca mahkûm şehirdeyken işler, yani kimse cezasını oyundan çıkarak bekleyip geçiremez. Fazla uzaklaşan geri çekilir. Süre dolunca salıverme noktasında serbest bırakılırlar.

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

Her memur eylemi ayrıca [`getAdmin().log()`](/api/admin#log) aracılığıyla [sb-admin](/modules/sb-admin) etkinlik günlüğüne düşer.

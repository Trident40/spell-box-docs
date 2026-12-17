---
source: fd9f9c5a67
---

# sb-3rdeye

<div class="api-meta"><span class="tag server">Sunucu</span><span class="tag client">İstemci</span></div>

**Sol Alt**'a basılı tut, ekranın ortasında küçük bir göz açılır. Bir şeye bak; onunla yapabileceğin bir şey varsa göz uyanır (altın bir iris, yavaşça dönen bir rün halkası) ve seçenekler yanında belirir. Menüyü açmak için **tıkla**, sonra birini seç ya da numarasına bas.

Diğer oyuncularda, NPC'lerde, yaratıklarda, objelerde, haritanın kendi yerleştirilmiş nesnelerinde (banklar, sandıklar, kapılar) ve dünyadaki sıradan noktalarda çalışır. Seçenekleri diğer resource'lar ekler. sb-3rdeye gözü, ışını, menüyü, mesafe kontrollerini ve güvenliği halleder.

<figure>
  <img src="/img/eye-on-player.jpg" alt="Başka bir oyuncunun üzerinde duran üçüncü göz, yanında seçenekleriyle" loading="lazy">
  <figcaption>Başka bir öğrenciye bakarken Alt basılı. Yapılacak bir şey varsa göz altın rengine döner.</figcaption>
</figure>

## Diğer oyunculara neler yapabilirsin

Kutudan çıktığı gibi epey şey yapıyor, böylece sunucunda ilk günden bir şeyler olur. Birkaç metre içindeki birine bak:

| Seçenek | Kim görür | Ne olur |
| --- | --- | --- |
| **Kendini tanıt** | Herkes | Adın ona söylenir. Görgü kuralı, ve RP'de isimler böyle yayılır. |
| **Belgelerini göster** | Herkes | Ekranında bir kart açılır: adın, nereli olduğun, binan ve sınıfın (öğrenciler) ya da mesleğin (mezunlar), sb-leveling çalışıyorsa seviyen de. |
| **Para ver** | Kesesinde parası olan herkes | Bir tutar yaz (`2g 5s`), keseden keseye geçer. Varsayılan olarak tek seferde en fazla 100 Galleon, ve sen sayarken karşındaki çekip giderse para sende kalır. |
| **Bir şey ver** | Çantasında bir şey olan herkes | Bir eşya seç, kaç tane olduğunu söyle. Çantanın kendi verme işleminden geçer, yani taşıma ağırlığı sayılır ve hiçbir şey kopyalanamaz. sb-inventory gerekir. |
| **İş teklif et** | Patronlar | İş teklifi karşı tarafa gider, kabul ya da reddedebilir. sb-jobs gerekir. |
| **Çalışanı yönet** | Kendi çalışanına bakan patronlar | Terfi ettir, rütbesini düşür ya da işten çıkar. sb-jobs gerekir. |
| **Bina puanı ver / düş** | Sınıf başkanları (en fazla 5) ve `school.points` yetkisi olan ekip (en fazla 50) | Kaç puan olduğunu seç, sebebini yaz, bitti. Binalar Kupası kaydına geçer. sb-school gerekir. |
| **Bu kim? (ekip)** | `admin.lookup` yetkisi olan ekip | Oturum numarası, Spell-Box kimliği, vatandaş kimliği, sınıf ya da meslek, kese. Daha uzaktan da çalışır. |

Kendini tanıtma ve belge gösterme her ikili için kısa bir bekleme süresine sahip, böylece kimse birinin ekranını spam'leyemez. Her seçeneği config'ten kapatabilirsin, kendi seçeneklerini getirmek istersen hepsini birden de.

<figure>
  <img src="/img/eye-menu.jpg" alt="Numaralı seçenekleriyle açık üçüncü göz menüsü" loading="lazy">
  <figcaption>Tıkla ve menü açılır. Fareyle ya da 1 ile 9 arası tuşlarla seç.</figcaption>
</figure>

## Kontroller

| Eylem | Varsayılan |
| --- | --- |
| Gözü aç | **Sol Alt**'a basılı tut. Oyuncular bunu oyunun Kontroller menüsünde, sunucunun adı altında değiştirebilir. |
| Menüyü aç | **Sol tık** |
| Seç | Üzerine tıkla, ya da **1 ile 9**, ya da **↑/↓** (veya W/S) sonra **Enter** |
| Kapat | Alt'ı bırak, **Esc**, **sağ tık** ya da başka bir yere tıkla |

Göz açıkken yalnızca büyü yapmak durdurulur, böylece tıklaman aynı anda bir büyü de fırlatmaz. Yürümeye ve etrafa bakmaya devam edebilirsin. Çanta, bir menü ya da sohbet klavyeyi tutarken ve henüz bir karakterle oyuna girilmemişken göz kapalı kalır.

## Config

`config/3rdeye.json`. Her alan [config başvurusunda](/reference/config#_3rdeye-json).

| Ayar | Varsayılan | Ne yapar |
| --- | --- | --- |
| `key` | `"lalt"` | Gözün varsayılan tuşu. |
| `mode` | `"hold"` | `"hold"` ya da `"toggle"`. |
| `selectKey` | `"mouse1"` | Menüyü açar. |
| `rayLength` | `1500` | Gözün ne kadar uzağı gördüğü, cm cinsinden. |
| `defaultDistance` | `300` | Mesafe belirtmeyen bir seçenek için ne kadar yakın olman gerektiği, cm cinsinden. |
| `freezeMovement` | `false` | Göz açıkken oyuncunun yürümesini durdurur. |
| `interactions` | | Yerleşik oyuncu seçenekleri: her biri açık ya da kapalı, erişim mesafesi, para sınırı, puan sınırları, bekleme süresi. |

## Komutlar

| Komut | Kim | Ne yapar |
| --- | --- | --- |
| `/3rdeye list` | `admin.3rdeye` | Kayıtlı her şey: kimlik, tür, resource, seçenekler. |
| `/3rdeye debug` | `admin.3rdeye` | İnsanların neye baktığını ve ne seçtiğini sunucu konsoluna yazar. Haritanın kendi nesnelerinin anahtarlarını da gösterir. |

Aynı ikisi sunucu konsolunda `3rdeye list` ve `3rdeye debug` olarak çalışır.

## Göz görünmüyorsa

- Sunucu konsolunda `[sb-3rdeye] ready` yazmalı.
- Oyuncunun bilgisayarında Sol Alt'ı başka bir şeyin kullanmadığından emin ol. Ya da `key`'i başka bir şeye (`"g"`, `"mouse4"`) veya `mode`'u `"toggle"` yap.
- Sohbet, çanta ya da herhangi bir Spell-Box menüsü klavyeyi tutarken göz kapalı kalır.
- Birinin üzerinde hiçbir şey çıkmıyor mu? `/3rdeye debug`'ı aç, ona bak ve konsolu izle. `0 option(s)` hiçbir şeyin eşleşmediği anlamına gelir: ya çok uzaktasın ya da her `canInteract` hayır dedi.

## Geliştiriciler için

[Üçüncü göz API'si](/api/thirdeye) kendi seçeneklerini oyunculara, NPC'lere, yaratıklara, objelere, haritanın nesnelerine ve bölgelere koymanı sağlar. Her seçenek sunucuda çalışabilir, bir olay tetikleyebilir ya da oyuncunun istemcisine kendi ekranını açmasını söyleyebilir. `{ resource: 'your-resource' }` geçersen, resource'un durduğunda seçeneklerin kendiliğinden toplanır.

Olay: `3rdeye:selected`.

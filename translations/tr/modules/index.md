---
source: 4abad7a456
---

# Modüller

Spell-Box on altı resource'tan oluşur. Biri çekirdek, diğer on beşi onun üzerine oturur. Tam deneyim için hepsini çalıştır ya da istediklerini seç.

<div class="cards">
  <a class="card" href="./sb-core"><b>sb-core</b><span>İşin kalbi. Hesaplar, karakterler, para, veritabanı ve API. Zorunlu.</span></a>
  <a class="card" href="./sb-ui"><b>sb-ui</b><span>HUD (can, nefes, kese, saat, devam eden ders), bildirimler, menüler, metin girişi ve ilerleme çubuğu.</span></a>
  <a class="card" href="./sb-login"><b>sb-login</b><span>Şato kapısı: giriş, kayıt ve PIN tuş takımı.</span></a>
  <a class="card" href="./sb-characters"><b>sb-characters</b><span>Karakter seçimi ve ayna oluşturucu.</span></a>
  <a class="card" href="./sb-school"><b>sb-school</b><span>Binalara ayrılma, dersler, bina puanları, sınavlar ve mezuniyet.</span></a>
  <a class="card" href="./sb-sorting"><b>sb-sorting</b><span>Seçmen Şapka binayı rastgele, sorularla veya öğrencinin tercihiyle belirler. Malzeme alışverişi zorunlu tutulabilir.</span></a>
  <a class="card" href="./sb-spells"><b>sb-spells</b><span>Her karakterin hangi büyüleri bildiği ve geri kalanların kilitlenmesi.</span></a>
  <a class="card" href="./sb-jobs"><b>sb-jobs</b><span>Görev, maaşlar, Bakanlık iş panosu ve patronlar.</span></a>
  <a class="card" href="./sb-gringotts"><b>sb-gringotts</b><span>Banka: para yatırma, çekme, havaleler, hesap dökümleri.</span></a>
  <a class="card" href="./sb-inventory"><b>sb-inventory</b><span>Çanta: eşyalar, kıyafetler, kısayol çubuğu, bavullar ve sandıklar.</span></a>
  <a class="card" href="./sb-leveling"><b>sb-leveling</b><span>Gerçekten oynanan süreyle kazanılan 1'den 100'e seviyeler, hakkıyla bir seviye atlama anıyla.</span></a>
  <a class="card" href="./sb-billboards"><b>sb-billboards</b><span>Dünyanın her yerinde tabelalar, posterler ve canlı panolar; ekip tarafından hayalet bir taslakla yerleştirilir.</span></a>
  <a class="card" href="./sb-owlpost"><b>sb-owlpost</b><span>Her yerden mektup yaz, baykuş postanesinden paket gönder.</span></a>
  <a class="card" href="./sb-mirrors"><b>sb-mirrors</b><span>İsim paylaşın, ileti bırakın ve yazılı görüşün.</span></a>
  <a class="card" href="./sb-ministry"><b>sb-ministry</b><span>Cisimlenme, süpürge ve ticaret izinlerini düzenleyin ve denetleyin.</span></a>
  <a class="card" href="./sb-shops"><b>sb-shops</b><span>Alıp satabileceğin tezgâhlar: Bakanlık dükkânları, bir mesleğin işlettiği dükkânlar ve oyuncuların tapuyla satın aldığı mekânlar.</span></a>
  <a class="card" href="./sb-3rdeye"><b>sb-3rdeye</b><span>Sol Alt'ı basılı tut, birine ya da bir şeye bak, ne yapacağını seç. Oyuncu etkileşimleri dahil.</span></a>
  <a class="card" href="./sb-auror"><b>sb-auror</b><span>Seherbazlar ve Devriye: Incarcerous, aramalar, nezarethaneler, Azkaban, para cezaları, tutuklama emirleri ve sabıka kayıtları.</span></a>
  <a class="card" href="./sb-admin"><b>sb-admin</b><span>Ekip menüsü (F7) ve bir web paneli: banlar, uyarılar, şikâyetler, izleme, noclip, canlı konsol ve ekip rolleri.</span></a>
</div>

## Birini dışarıda bırakırsam ne olur?

`sb-core` dışındaki her şey isteğe bağlı ve diğerleri bir komşu yokken idare edecek şekilde yazılmış.

| Olmadan | Kaybettiğin | Bilmeye değer |
| --- | --- | --- |
| `sb-ui` | HUD (sağlık, nefes, kese, saat, takip), bildirimler, menüler, giriş alanları ve ilerleme çubukları. | Menü açan her çağrı iki dakika sonra `null` alır. `sb-jobs`, `sb-gringotts` ve `sb-shops`, adı `sb-ui` olan bir kaynağa bağlıdır ve onsuz başlamaz. Kendi arayüzünle değiştirirsen adı ve dışa aktarımı koru. |
| `sb-login` | Giriş sayfası. | `core.json` içinde `accounts.login` değerini de `false` yap, yoksa oyuncuların giriş yapacak bir şeyi olmaz. |
| `sb-characters` | Karakter seçimi ve oluşturucu. | Karakter seçmek için *bir şeye* ihtiyacın var. `sb.characters` üzerine kendininkini yaz. |
| `sb-school` | Hogwarts'la ilgili her şey. | Sadece yetişkinlere yönelik bir sunucu için `characters.startingStage` değerini `"graduate"` yap. |
| `sb-sorting` | Seçmen Şapka, `/sort`, `/supplies` | Öğrenciler binasız gelir. `/sortplayer` veya kendi törenini kullan. |
| `sb-spells` | Büyü takibi ve kilitler. | Herkes her şeyi yapabilir ve dersler büyü öğretmeyi bırakır. |
| `sb-jobs` | Görev, maaşlar, iş panosu, patron araçları. | Meslekler çekirdekte veri olarak hâlâ var, yani `player.setJob` hâlâ çalışır. |
| `sb-gringotts` | Banka komutları ve gişe sayfası. | Kasa bakiyeleri kalır, yalnızca gidilecek bir gişe olmaz. |
| `sb-inventory` | Çanta ekranı, kıyafetler, zulalar ve `/give`. | Eşyalar hâlâ var ve API üzerinden kullanılabilir. |
| `sb-leveling` | Seviyeler, XP çubuğu, `/level` ve seviye atlama anı. | Herkes 1. seviye sayılır, yani daha yüksek bir `requires.level` isteyen mesleklere ulaşılamaz. |
| `sb-billboards` | Dünyadaki panolar ve `/billboard`. | Başka hiçbir şey kullanmıyor. Zaten asılı panolar, modül geri geldiğinde kullanılmak üzere kayıtlı kalır. |
| `sb-owlpost` | Mektuplar ve paket teslim alma. | Kayıtlı mektuplar ve paketler modül yeniden başlayana kadar bekler. |
| `sb-mirrors` | İsim paylaşın, ileti bırakın ve yazılı görüşün. | Görüşmeler sona erer. Kişiler ve iletiler saklanır. |
| `sb-ministry` | Cisimlenme, süpürge ve ticaret izinlerini düzenleyin ve denetleyin. | Kayıtlar saklanır, sicile erişilemez. |
| `sb-shops` | Dükkân tezgâhları, kasalar, tapular ve `/shop`. | Başka hiçbir şeyin ona ihtiyacı yok. Dükkânlar, stoklar ve kasalar, modül geri geldiğinde kullanılmak üzere kayıtlı kalır. |
| `sb-3rdeye` | Üçüncü göz ve yerleşik oyuncu seçenekleri (kendini tanıtma, belgeler, para, eşyalar, iş teklifleri, bina puanları). | `/give`, `/hire`, `/prefect` ve diğer komutlar aynı işleri yapmaya devam eder. Göze seçenek ekleyen resource'lar `getThirdEye()` `undefined` olduğunda bunları atlar. |
| `sb-auror` | Kolluk: etkisiz hale getirme, Seherbaz Ofisi, nezarethaneler, Azkaban, para cezaları, tutuklama emirleri ve sicil kayıtları. | Seherbaz ve Devriye meslekleri hâlâ var ve maaş alır, sadece kimseyi tutuklayamazlar. Diğer resource'lar önce `getAuror()`'u kontrol eder. |
| `sb-admin` | Ekip menüsü, web paneli, banlar, uyarılar, şikâyetler ve o sayfadaki ekip komutları. | Spell-Box kimliğini `permissions.owners` içine elle yazman gerekir ve roller ancak veritabanı düzenlenerek verilebilir. |

## Kim kime ihtiyaç duyar

Her modül `sb-core`'a bağlıdır. Bunun ötesinde:

- Menü ya da ilerleme çubuğu açan her şey onu çizmesi için `sb-ui` ister.
- `sb-jobs`, `sb-gringotts` ve `sb-shops` modüllerinin Spell-Box tarzında kendi sayfaları vardır. `sb-ui` çalışır durumda olmalıdır. Ardından otomatik olarak başlarlar.
- `sb-school`, `sb-spells` varsa büyüleri onun üzerinden öğretir.
- `sb-3rdeye`'ın oyuncu seçenekleri `sb-inventory`, `sb-jobs` ve `sb-school`'a dayanır ve her biri yalnızca ihtiyaç duyduğu modül çalışıyorsa görünür.
- `sb-jobs`, `sb-gringotts` çalışsa da çalışmasa da maaşları kasaya öder.
- `sb-shops` rafları `sb-inventory` çantasından doldurur, ödemeyi `sb-gringotts` hesapları üzerinden kasadan alır, `sb-jobs` mesleklerinden ticari dükkânlar işletir ve tezgâhlarını `sb-3rdeye` gözüne koyar (`/shop` onsuz da çalışır).
- `sb-billboards`, `sb-school` varsa Binalar Kupası panolarını ondan doldurur.
- `sb-auror` seçeneklerini `sb-3rdeye`'a koyar, `sb-inventory` üzerinden arama yapar, para cezalarını `sb-gringotts` üzerinden kasadan alır, aranıyor posterlerini `sb-billboards` panolarına asar ve `sb-admin` loguna yazar; her biri yalnızca o modül çalışıyorsa.

Hiçbiri birbirinin kodunu import etmez. Biri diğerini kullandığında, herkese açık API üzerinden gider ve önce orada olup olmadığını kontrol eder, tıpkı [senin resource'larının yapması gerektiği](/build/your-first-resource#using-the-other-modules) gibi.

## Her modülün kendi config'i var

Ayarları olan modüller, ilk çalıştıklarında kendi resource klasörlerinin içine bir `config/` klasörü yazar. Her dosya ve her alan [config başvurusunda](/reference/config).

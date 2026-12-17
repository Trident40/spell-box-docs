---
source: 47a1ef1a2a
---

# sb-billboards

<div class="api-meta"><span class="tag server">Sunucu</span><span class="tag client">İstemci</span></div>

Dünyanın her yerine kendi tabelalarını, posterlerini, duyurularını ve canlı panolarını koy. Sadece ekip için.

Bir tane yerleştirmek bir hayatta kalma oyununda inşa etmek gibi hissettirir: paneli aç, panoda ne olacağını seç, **Place in the world**'e bas ve parlayan altın bir çerçeve nişangâhını takip eder. Duvarlara düz yapışır, zeminde dik durur ve tavandan sarkar. Fare tekerleğiyle döndür, boyutunu değiştir, biraz yukarı ya da aşağı kaydır, tıkla ve herkes için asılmış olur. Nişan alırken resmi üzerine yerleşmiş gerçek modeli de görürsün (onu sadece sen görürsün).

Perde arkasında her pano, sunucunun herkes için oluşturduğu bir model, ve her oyuncunun oyunu resmi ArcaneMP'nin `Billboards` API'siyle (1.18.2+) onun üzerine boyar. Malzeme oyunun kendi ışığını korur, böylece oraya aitmiş gibi görünür.

<figure>
  <img src="/img/billboard-placing.jpg" alt="Bir pano yerleştirmek: kontrol şeridi" loading="lazy">
  <figcaption>Bir pano yerleştirmek. Şerit neye yapıştığını ve ne kadar büyük olduğunu söyler.</figcaption>
</figure>

## Bir pano neler gösterebilir

| Tür | Nedir | Biçimler |
| --- | --- | --- |
| **Tasarım** | Panelden doldurulan yerleşik panolardan biri: Notice (duyuru), Wanted poster (aranıyor afişi), Shop sign (dükkân tabelası), Daily Prophet ön sayfası, House Cup puan durumu (canlı). Hareketlidirler (parşömende mum ışığı, ışığı yakalayan altın varak, hareket eden fotoğraflar, bina kum saatlerine akan kum). Hareketsiz bir tane için *Animated* işaretini kaldır. | - |
| **Resim bağlantısı** | Webden kendi resmin, bağlantıyla. Imgur sayfa bağlantıları da çalışır (albümler için resmi aç ve kendi bağlantısını kopyala). | PNG, JPEG, **GIF (hareketli)**, WebP, SVG, AVIF, BMP. Imgur `.gifv` ve kısa `mp4`/`webm` klipleri sessizce döngüde oynar. |
| **Sunucu resmi** | Sunucundaki `sb-billboards/images/` klasöründe bir dosya. Bir tane ekledikten sonra resource'u yeniden başlat. | PNG, JPEG, BMP (oyunun düz doku olarak yüklediği bunlar, yani burada hareketli GIF yok: onlar için resim bağlantısı kullan) |
| **Web sayfası** | Herhangi bir `https://` sayfası, canlı çizilir. Kimse tıklayamaz. | Sayfa ne yapıyorsa |

<figure>
  <img src="/img/billboard-designs.jpg" alt="Beş yerleşik pano tasarımı" loading="lazy">
  <figcaption>Yerleşik tasarımlar: Notice, Wanted poster, Daily Prophet, Shop sign ve canlı House Cup.</figcaption>
</figure>

Resmin şekli önemli: 2:1 bir tabelada 2:1 bir resim doğru görünür, kare bir resim kırpılır (ya da *Whole picture*'ı seçersen kenarlarına boşluk konur).

## Pano modelleri (önce bunu oku)

Bir panonun, üzerinde resim taşıyabilen oyundan bir modele ihtiyacı var: bir tabela, bir tablo, bir poster. Spell-Box hiçbir model yolu ile gelmez, çünkü bir tahmine güvenmektense senin sürümünde gerçekten var olanları seçmeni tercih ederim. On saniye sürer:

1. `/billboard` → **Models** → **Pick from the world**.
2. Dünyanın parçası olan bir tabelaya ya da tabloya nişan al (mavi bir kutu neyi yakaladığını gösterir) ve tıkla.
3. Bir ad ver ve **Save model**'e bas.

Spell-Box modeli ve boyutunu oyundan okur ve hangi yöne baktığını tahmin eder. Yerleştirilen bir pano ters çıkarsa modelde **Flip**'e bas; resim görünmüyorsa diğer doku adlarını (tabelalarda `Diffuse Map`, tablolarda `Diffuse`) ya da 1. yuvayı dene. Bir modeli düzeltmek onu kullanan her panoyu da düzeltir, yani hiçbirini baştan yapmak zorunda kalmazsın.

<figure>
  <img src="/img/billboard-model.jpg" alt="Bir pano modelini düzenlemek" loading="lazy">
  <figcaption>Dünyadan seçilmiş bir model. Flip ters çıkanı düzeltir.</figcaption>
</figure>

Sürüm kontrolünde olsunlar istersen modelleri `config/billboards.json`'a da koyabilirsin.

## Yerleştirirken kontroller

| Tuş | Ne yapar |
| --- | --- |
| Sol fare / Enter | As |
| Shift + sol fare | As ve aynısından bir tane daha yerleştir |
| Fare tekerleği, Q / E | Döndür (1° için Shift'e basılı tut) |
| Z / X | Küçült / büyüt |
| R / F | Yükselt / alçalt (1 cm için Shift) |
| G | Yüzeylere yapışmayı aç/kapat (kapalıyken önünde havada tutar) |
| T | Dönüşü ve yüksekliği sıfırla |
| Alt'a basılı tut | Aracı bırakmadan etrafta yürü |
| Sağ fare / Backspace | İptal |

Yerleştirirken karakterin hareket etmez ve büyü yapmaz (kamera hareket eder), böylece tıklamaların duvara büyü fırlatmaz.

## Panel

`/billboard` onu açar. **Boards** asılı olan her şeyi, en yakından başlayarak, Edit, Move ve Take down ile listeler. **New board** bir panoyu doldurup asılmadan önce canlı gördüğün yerdir. **Models** panoların kullanabileceği modellerin listesidir.

<figure>
  <img src="/img/billboard-panel.jpg" alt="Pano paneli" loading="lazy">
  <figcaption>/billboard: her pano, en yakından başlayarak.</figcaption>
</figure>

<figure>
  <img src="/img/billboard-edit.jpg" alt="Canlı önizlemeyle bir panoyu düzenlemek" loading="lazy">
  <figcaption>Bir panoyu düzenlemek, sağda canlı önizlemeyle.</figcaption>
</figure>

## Komutlar

| Komut | Kim | Ne yapar |
| --- | --- | --- |
| `/billboard` (ayrıca `/billboards`, `/bb`) | `admin.billboards` | Paneli açar. Önce bir panoya bakarsan doğrudan o panoda açılır. |
| `sbbillboards list` | sunucu konsolu | Kimlikleriyle birlikte her pano |
| `sbbillboards remove <id>` | sunucu konsolu | Birini kaldırır |

`admin` rolünde zaten `admin.*` var, yani adminlerde bu izin var.

## Config

`config/billboards.json` (ilk başlatmada varsayılanlarla yazılır):

| Ayar | Varsayılan | Ne yapar |
| --- | --- | --- |
| `maxBoards` | `200` | Sunucudaki en fazla pano sayısı. Her oyuncunun oyunu, tüm resource'lar dahil, en fazla 256 özel doku çizer. |
| `allowImageLinks` | `true` | Ekip bağlantıyla resim kullanabilir. |
| `allowUrls` | `true` | Ekip panolara dışarıdan web sayfaları koyabilir. |
| `streamRange` | `30000` | Bu kadar yakındaki (cm) oyunculara panonun modeli gönderilir. |
| `drawDistance` | `20000` | Oyuncular bu mesafenin (cm) ötesinde panoyu çizmeyi bırakır. `0` hiç bırakmaz. |
| `webRange` | `3000` | Canlı panolar (tasarımlar, resim bağlantıları, web sayfaları) yalnızca bu kadar yakındaki (cm) oyuncular için çalışır. Her canlı pano arka planda küçük bir tarayıcıdır, o yüzden makul tut. Sunucu resimleri bunu dikkate almaz. |
| `collision` | `true` | Oyuncular panolara çarpar. |
| `ghostMesh` | `true` | Yerleştirene nişan alırken sadece çerçeveyi değil, gerçek modeli de gösterir. |
| `houseCupSeconds` | `60` | House Cup panolarının puan durumunu ne sıklıkla kontrol ettiği. `0` kapatır. |
| `models` | `{}` | Ada göre pano modelleri: `{ "mesh", "slot", "parameter", "size": { "width", "height", "depth" }, "pivotUp", "faceYaw", "material"? }` |

Oyunda seçilen panolar ve modeller veritabanında durur (`sb_billboards`, `sb_billboard_models`). Tam config başvurusu [config sayfasında](/reference/config#billboards-json).

## Geliştiriciler için

Diğer resource'lar da pano asabilir, değiştirebilir ve kaldırabilir. Bkz. [Billboards API'si](/api/billboards).

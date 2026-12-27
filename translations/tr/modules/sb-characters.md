---
source: 5fa2de6493
---

# sb-characters

<div class="api-meta"><span class="tag server">Sunucu</span><span class="tag client">İstemci</span></div>

Karakter seçimi ve oluşturma. Oyuna girince veya `/logout` yazınca karakter kartlarını tam ekranda görürsün. Son oynadığın karakter seçilidir. Oklarla, rakamlarla, Home/End veya fareyle seç. Silmek için ✕ veya `Delete` tuşuna basıp dört saniye içinde tekrarla. Oluşturma dört aşamalıdır. Kimlik, görünüş ve Seçme Töreni sonrasında Hogwarts mektubu gelir. Sunucun yaşı büyük öğrencilerin okulu atlamasına izin veriyorsa mektup Bakanlıktan gelir.

<figure>
  <img src="/img/character-select.jpg" alt="Karakter seçimi" loading="lazy">
  <figcaption>Karakter seçimi.</figcaption>
</figure>

## Ayna

**Görünüşün** adımında ekranın ortası boy aynasına dönüşür. Kamera her değişikliği karakterinde anında gösterir. Döndürmek için sürükle veya `Q` / `E` tuşunu basılı tut. Tekerlekle tam boydan yüze yaklaş ya da *Beni şaşırt* seçeneğini kullan. *Geri al* (veya `Ctrl+Z`) ile 40 adıma kadar geri dönersin. *Baştan başla* ilk görünüşü geri getirir.

<figure>
  <img src="/img/looking-glass.jpg" alt="Ayna, saç stili seçilirken" loading="lazy">
  <figcaption>Aynada saç seçimi.</figcaption>
</figure>

Neyi değiştirebileceğin oyunun kendi oluşturucusundan gelir, yani ArcaneMP yeni seçenekler eklediğinde kendiliğinden ortaya çıkarlar:

- **Vücut**: vücut ve başlangıç hazır ayarı
- **Yüz**, **Ten**, **Gözler**, **Kaşlar**, **İzler**
- **Saç**: stil ve renk, oyunun hazır renklerinden ya da istediğin herhangi bir renkten
- **Sakal bıyık** ve **Gözlük**
- **Ses**: birinci ya da ikinci ses ve perde, örnek bir replikle
- **Son dokunuşlar**: oyunun sunduğu diğer her şey

Bitmiş görünüş yeni karakterle birlikte gönderilir ve `sb-core` tarafından kaydedilir. Nasıl saklandığı ve sonradan nasıl değiştirileceği için bkz. [görünüşler](/core/characters#looks).

## Seçme Töreni ve mektup

<figure>
  <img src="/img/sorting.jpg" alt="Seçme Töreni adımı" loading="lazy">
  <figcaption>Seçme Töreni.</figcaption>
</figure>

`sorting` ayarının [`school.json`](/reference/config#school-json) dosyasındaki değerine göre **Seçme Töreni** adımında Seçmen Şapka'nın kararını, sorularını, seçebileceğin dört binayı veya bir profesörün seni bizzat bir binaya yerleştireceğini belirten bir not görürsün. Ardından mektup gelir. *Kabul et ve başla* ile yeni karta tekrar tıklamadan doğrudan uyanacağın yeri seçersin.

`"sorting": "quiz"` ayarında Şapka soruları tek tek sorar. Bir cevaba tıkla veya numarasına bas. Önceki soruya dönmek için *Geri* düğmesini kullan. Son sorudan sonra Şapka biraz düşünür ve binanın adını söyler. Mektup gelmeden bir kez daha denemek istersen *Şapka'yı yeniden tak* düğmesine bas.

<figure>
  <img src="/img/sorting-quiz.jpg" alt="Seçmen Şapka'nın sorularından biri" loading="lazy">
  <figcaption>Şapka'nın soruları var.</figcaption>
</figure>

<figure>
  <img src="/img/sorting-verdict.jpg" alt="Seçmen Şapka bir binanın adını söylüyor" loading="lazy">
  <figcaption>En iyisi…</figcaption>
</figure>

Soruları ve her cevabın hangi binaya puan kazandıracağını [`sorting.json`](/modules/sb-school#the-sorting-hat-s-questions) dosyasında belirlersin.

<figure>
  <img src="/img/letter.jpg" alt="Hogwarts mektubu" loading="lazy">
  <figcaption>Size bildirmekten mutluluk duyarız ki...</figcaption>
</figure>

## Sahne

Biri karakter seçerken ya da oluştururken güzel bir yerde durur: varsayılan olarak oyunun bildiği Hogwarts Vadisi'ndeki ilk Floo Alevi (Falbarton Şatosu, sonra birkaç tane daha), altın saatte. Bir karakter seçtiklerinde [uyanmak](#waking-up) için seçtikleri yere giderler.

Kendi yerini mi istiyorsun? Herhangi bir karakterle oraya yürü ve `/creatorspot` yaz (adminlerde olan `admin.creator` iznini ister). Tam yeri ve baktığın yönü `config/creator.json`'a kaydeder.

## Uyanmak

Oyuncular bir karakter seçtikten sonra nerede uyanacaklarını seçer.

<figure>
  <img src="/img/wake-up.jpg" alt="Nerede uyanacağını seçmek" loading="lazy">
  <figcaption>Nerede uyanacaksın?</figcaption>
</figure>

- **Kaldığın yerde.** Spell-Box her karakterin açık dünyada nerede olduğunu hatırlar. Birkaç saniyede bir yerini not alır, her dakika ve oyundan çıktığında da kaydeder. Zindanlar ve diğer haritalar hatırlanmaz, yani birinin içindeyken çıkan biri dışarıda en son bulunduğu yerde uyanır.
- **Ortak salonun**, binalara ayrılmış öğrenciler için.
- **Kurduğun herhangi bir nokta**: adıyla bir Floo Alevi ya da tam bir yer. Kutudan çıktığı gibi herkes için Hogsmeade, öğrenciler için de Büyük Salon var.

Her karakterin son uyandığı yer seçilidir. Rakamlar hemen seçim yapar, Backspace veya Esc karakterlere döner. Tek seçenek varsa ekran atlanır. [sb-auror](/modules/sb-auror) tarafından nezarethanede veya Azkaban’da tutulanlar da doğrudan hücrelerine döner. Uçuş noktası yalnızca oyun ilgili Uçuş Alevi’ni haritada bulursa görünür.

Oyun, oyuncuları seçilen noktanın hemen altındaki zemine yerleştirir ve oda yüklenene kadar orada tutar. Böylece şatonun üst katlarındaki bir yatakhane, kule veya ortak salon da uyanma noktası olabilir. Süpürgedeyken oyundan çıkanlar yere düştüklerinde hasar almaz.

Sohbetten `/play <slot>` onları kaldıkları yerde uyandırır, `/play <slot> <where>` ise kimliğiyle başka bir nokta seçer: `last`, `common_room` ya da senin Floo olmayan noktalarından biri.

### Noktaları kurmak

Noktaya yürü ve `/spawnspot add <id> <name>` yaz, örneğin `/spawnspot add leaky_cauldron The Leaky Cauldron`. Yeri ve baktığın yönü `config/spawns.json`'a kaydeder. `/spawnspot list` onları gösterir, `/spawnspot remove <id>` birini kaldırır. Adminlerde olan `admin.spawns` iznini ister.

Bir nokta öğrencilere ya da mezunlara, belirli mesleklere (`auror` için bir Seherbaz Ofisi noktası) ya da bir izni olan hesaplara ayrılabilir. Her şey [`spawns.json`](/reference/config#spawns-json) içinde.

Son konumlar kendi tablolarında, `sb_character_spawns` içinde, karakter başına bir satır olarak tutulur.

## Kamerayı ayarlamak

Ayna ekranın ortasında durur ve kamera karakteri orada kadraja alır. Kameranın arkasında bir duvar varsa kendi kendine öne gelir ve lensi genişletir.

Karakterin tuhaf görünüyorsa oyunda oluşturucuyu aç ve `F7`'ye bas. Karakter aynada güzelce durana kadar kaydırıcıları sürükle, hem *Boydan* hem *Yakın plan* için, sonra *creator.json için kopyala*'ya bas ve sonucu `config/creator.json`'a yapıştır. Resource başlarken okunur.

| Alan | Anlamı |
| --- | --- |
| `dist` | Kameranın karakterin ne kadar önünde durduğu, cm cinsinden. |
| `height` | Kameranın oyuncunun başlangıç noktasından ne kadar yukarıda olduğu, cm cinsinden. |
| `pitch` | Eğim, derece cinsinden. Negatif aşağı bakar. |
| `fov` | Yatay görüş alanı, derece cinsinden. Düşük değer daha yakın demektir. |
| `shift` | Karakteri ekranda sola (negatif) ya da sağa kaydırır, cm cinsinden. |

Dosyanın tamamı [config başvurusunda](/reference/config#creator-json).

## Komutlar

`/logout` ve `/spawnspot` dışında hepsi bir karakter seçmeden önce çalışır.

| Komut | Ne yapar |
| --- | --- |
| `/characters` | Karakterlerini listeler (ve ekranı açar). |
| `/newchar <first> <last> [male\|female] [mature] [house]` | Sohbetten bir karakter oluşturur. |
| `/play <slot> [where]` | Bir karakteri oynar, istersen başka bir yerde uyanarak (`last`, `common_room` ya da bir nokta kimliği). |
| `/deletechar <slot> confirm` | Birini kalıcı olarak siler. |
| `/logout` | Karakter seçimine döner. |
| `/creatorspot` | Ekip: durduğun yeri karakter ekranı sahnesi olarak kullanır. |
| `/spawnspot add <id> <name>`, `remove <id>`, `list` | Ekip: oyuncuların uyanabileceği noktaları kurar. |
| `/sbcheck` | Fareni ve klavyeni hangi ekranın tuttuğunu (varsa) sohbette söyler. |

## Değiştirmek

Yuva, ad denetimi, bina ve kayıt kurallarını `sb-core` ve `sb-school` yönetir. Bu kaynak yalnızca ekranları gösterip seçimleri iletir. Başka bir görünüş istersen kolayca yeniden yazabilirsin.

İstemci betiğini tutup yalnızca sayfayı değiştirirsen ayna üç ek mesaj kullanır. Sayfa `creatorUndo` ve `creatorReset` gönderir. İstemci düğmeleri etkinleştirebilmen için `creatorHistory` ile yanıtlar (`{ undo, changed }` kaç adımın geri alınabildiğini ve görünüşün değişip değişmediğini bildirir).

Karakter listesi bu ekranda 30 saniye önbellekte tutulur ve değişiklikte hemen silinir. Uyanma yerleri bir kez sorgulanır, böylece seçim sırasında aynı satırlar üç kez okunmaz. Bkz. [Yerleşik modülü değiştirme](/build/replacing-a-module).

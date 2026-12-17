---
source: 6717b21bf6
---

# sb-characters

<div class="api-meta"><span class="tag server">Sunucu</span><span class="tag client">İstemci</span></div>

Karakter seçimi ve oluşturma. Biri sunucuya girdiğinde (ya da `/logout` yazdığında) karakterlerinin kartlar hâlinde durduğu tam ekran bir sayfa açılır. Birini seçebilir, birini silebilir (iki kez sorar) ya da dört adımda yeni bir tane yapabilir: kim olduğu, görünüşü, Seçme Töreni ve Hogwarts mektubu. Sunucun olgun öğrencilerin okulu atlamasına izin veriyorsa, bir Bakanlık mektubu.

<figure>
  <img src="/img/character-select.jpg" alt="Karakter seçimi" loading="lazy">
  <figcaption>Karakter seçimi.</figcaption>
</figure>

## Ayna

Görünüş adımı ekranın ortasını boy aynasına çevirir ve oyun kamerasını oyuncunun kendi karakterine çevirir, böylece her seçim anında karakterin üzerinde görünür. Döndürmek için sürükle (ya da `Q` / `E`'ye basılı tut), boydan görünümden yüze yakın plana geçmek için kaydır, ya da *Beni şaşırt*'a bas.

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

Seçme Töreni adımında ne görüneceği [`school.json`](/reference/config#school-json) içindeki `sorting` ayarına bağlı: Şapka'nın kararı, dört bina arasından bir seçim ya da bir profesörün onları bizzat seçeceğine dair bir not. Sonra mektup gelir ve içeridedirler.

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

Tek bir seçenek varsa ekran atlanır. [sb-auror](/modules/sb-auror) tarafından nezarethanede ya da Azkaban'da tutulan biri de atlar, çünkü hücresine geri döner. Bir Floo noktası yalnızca oyuncunun oyunu o Floo Alevi'ni haritasında bulabiliyorsa görünür.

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

Kurallar (yuvalar, isim kontrolleri, bina, kaydetme) tamamen `sb-core` ve `sb-school` içinde durur. Bu resource sadece ekranları gösterir ve seçimleri iletir, yani farklı bir görünüş istiyorsan yeniden yazmak için güzel bir aday. [Yerleşik bir modülü değiştirmek](/build/replacing-a-module) sayfasında nasıl yapılacağı anlatılıyor.

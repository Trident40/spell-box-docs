---
source: 6bc6db8e11
---

# sb-shops

<div class="api-meta"><span class="tag server">Sunucu</span><span class="tag client">İstemci</span></div>

Oyuncuların yanına gidip Galleon'larını harcadığı tezgâhlar. Üç türü var:

- **Bakanlık dükkânları.** Ekip kurar ve rafları bir fiyat listesinden doldurur. Stok asla bitmez ve para ekonomiden çıkar, bu yüzden temel şeyler için iyidirler: şekerlemeler, parşömen, bir iki Wiggenweld İksiri.
- **Meslek dükkânları.** `jobs.json`'daki bir meslek tarafından işletilir (Eczacı, Üç Süpürge, Asa Yapımcısı). O meslekteki herkes rafları çantasından doldurur, üst rütbeler fiyatları belirler ve hasılatı patron alır. Patron tezgâhtaki **Çalışanlar** sekmesinden sb-jobs içindeki `/boss` sayfasıyla aynı kurallara göre işe alır, terfi verir, rütbe düşürür ve işten çıkarır.
- **Tapulu dükkânlar.** Tapusu satılık boş dükkânlar. Tapuyu alan **Dükkân Sahibi** olur: stoklar, fiyatları belirler, kendi çalışanlarını alır ve kasayı elinde tutar. Tapuyu bir bedel karşılığında başkasına devredebilir ya da Bakanlığa geri satabilir.

Meslek ya da tapulu bir dükkândaki her satış, Bakanlığın ticaret vergisi (varsayılan %5) düşüldükten sonra dükkânın kendi kasasına gider. Kasanın bir defteri var, böylece sahibi kimin ne sattığını ve kimin para çektiğini görebilir.

## Tezgâhta

Sol Alt'a basılı tut ve tezgâha bak (sb-3rdeye), ya da orada dur ve `/shop` yaz.

| Seçenek | Kim görür |
| --- | --- |
| Raflara göz at | Herkes (boş dükkânlarda değil) |
| Dükkâna sat | Herkes, dükkân bir şey alıyorsa |
| Arka oda | Dükkânın çalışanları ve `admin.shops` yetkisi olan ekip |
| Tapuyu oku | Herkes, satılık dükkânlarda |

Tezgâh sayfasında yapmana izin verilen her şey için sekmeler var: **Raflar** (bir sepet, kesenden ya da Gringotts kasandan ödeme), **Alıyoruz**, **Arka oda** (çantandan stok, fiyatlar, "alıyoruz" listesi, Açık/Kapalı tabelası), **Kasa**, **Çalışanlar** ve **Tapu**.

Fiyatlar altın Galleon, gümüş Sickle ve bronz Knut olarak görünür. Fiyat kutusu kaydetmeden önce girdiğin tutarı gösterir (“5 Galleon, 3 Sickle”).

Raftaki ürüne tıklayınca sepete bir tane, Shift ile tıklayınca beş tane eklenir. Sağ tıkla bir tane geri koyarsın. Her satırda **−** / **+** ve miktar kutusu vardır. Sepet ne kadar kalacağını veya eksik olduğunu gösterir. **Alıyoruz** sekmesinde aynı seçici ve **Tümü** düğmesi bulunur. Satış düğmesi alacağın tutarı gösterir.

`1` ile `6` arasındaki tuşlar sekme değiştirir, `/` raflarda arar, `Esc` tezgâhı kapatır. Tezgâhı açık olan herkes alış, satış ve stok yenilemelerini raflarda hemen görür.

<figure>
  <img src="/img/shop-shelves.jpg" alt="Tezgâh: raflar ve bir sepet" loading="lazy">
  <figcaption>Tezgâh. Bir sepet doldur, sonra kesenden ya da kasandan öde.</figcaption>
</figure>

<figure>
  <img src="/img/shop-stock.jpg" alt="Arka oda: çantandan stok" loading="lazy">
  <figcaption>Arka oda. Çantandan bir şeyler çıkar ve fiyatlarını belirle.</figcaption>
</figure>

## Kim ne yapabilir

| | Tezgâhtar | Dükkâncı | Müdür | Dükkân Sahibi / patron |
| --- | --- | --- | --- | --- |
| Raflara stok koymak, geri almak | ✓ | ✓ | ✓ | ✓ |
| Fiyatları ve "alıyoruz" listesini belirlemek, tabelayı çevirmek | | ✓ | ✓ | ✓ |
| Kasayı ve defterini görmek, para yatırmak | | | ✓ | ✓ |
| İşe alma, terfi, rütbe düşürme, işten çıkarma (kendi rütbesinin altı) | | | ✓ | ✓ (meslek patronları sb-jobs üzerinden) |
| Kasadan para çekmek, tapuyu devretmek ya da satmak | | | | ✓ |

Meslek dükkânlarında rütbeler meslekten gelir: 0. rütbe tezgâhtardır, üst rütbeler dükkâncıdır, mesleğin `isBoss` rütbesi de patrondur. `admin.shops` yetkisi olan ekip her dükkânın raflarını ve çalışanlarını yönetebilir, ama kimsenin kasasını boşaltamaz.

Yeni çalışanlar Tezgâhtar olarak başlar ve teklifi kabul etmelidir. Herkes Çalışanlar sekmesinden istifa edebilir. Meslek dükkânlarında tezgâhtarlar listeyi yalnızca okuyabilir ve kendi istifa düğmelerini kullanabilir.

Her satış, ödeme ve tapu değişikliği defter satırıyla tek işlemde veritabanına yazılır. Böylece kasa ve geçmişi hep uyuşur. Tapu başına bir açık teklif olabilir.

<figure>
  <img src="/img/shop-till.jpg" alt="Kasa ve defteri" loading="lazy">
  <figcaption>Kasa. Her satış, vergi ve kimin para çektiği.</figcaption>
</figure>

## Dükkâna satmak

Zanaat ve iksir yapımı "alıyoruz" listesi üzerinden bağlanır: biri on tane Edurus İksiri yapar, Eczacı'ya onun teklif ettiği fiyattan satar, Eczacı da onları satışa koyar. Dükkân parayı kasasından öder (Bakanlık dükkânları yoktan öder) ve bir satırın bir sınırı olabilir ("10 istiyor") ya da ne kadar olsa alabilir.

<figure>
  <img src="/img/shop-deed.jpg" alt="Satılık bir dükkân tapusu" loading="lazy">
  <figcaption>Boş bir dükkân. Tapuyu oku, üzerindeki fiyata senin olur.</figcaption>
</figure>

## Komutlar

| Komut | Kim |
| --- | --- |
| `/shop` | Durduğun tezgâhı açar |
| `/myshops` | Çalıştığın dükkânlar. Müdür ve üstü kasaya ve çalışanlara her yerden ulaşır |
| `/shopadmin create` | Durduğun yere bir dükkân kurar (türünü, fiyat listesini, mesleği ya da tapu fiyatını ve adını sorar) |
| `/shopadmin list`, `open <id>` | Bütün dükkânlar; herhangi bir dükkânın arka odasını her yerden aç |
| `/shopadmin move <id>`, `rename <id> <name>`, `reach <id> <cm>`, `price <id> <amount>` | Oyunda kurulmuş bir dükkânı değiştirir |
| `/shopadmin setowner <id> <player>`, `evict <id>` | Tapuyu birine verir ya da geri alır (kasayı ve tapunun tam fiyatını alır, raflar boşaltılır) |
| `/shopadmin remove <id>` | Bir dükkânı kaldırır (önce Dükkân Sahibini çıkar) |

Bütün `/shopadmin` komutları `admin.shops` iznini ister.

## Config

`config/shops.json`. Her alan [config başvurusunda](/reference/config#shops-json).

| Ayar | Varsayılan | Ne yapar |
| --- | --- | --- |
| `levy` | `0.05` | Meslek ve tapulu dükkânlardaki her satıştan Bakanlığın payı (0 ile 0.5 arası). `0` kapatır. |
| `deedRefund` | `0.5` | Bir Dükkân Sahibi dükkânı elden çıkardığında Bakanlığın tapu fiyatının ne kadarını geri ödediği. |
| `maxDeeds` | `1` | Bir karakterin kaç tapuya sahip olabileceği. |
| `reach` | `300` | Tezgâha ne kadar yakın durman gerektiği, cm cinsinden. |
| `maxPrice` | `"10000g"` | Bir şeyin olabileceği en yüksek fiyat. |
| `maxListings` | `40` | Bir dükkânın raflarındaki (ve "alıyoruz" listesindeki) satır sayısı. |
| `defaultDeedPrice` | `"500g"` | Ekip bir şey söylemezse yeni bir tapunun fiyatı. |
| `catalogues` | Honeydukes, Üç Süpürge, Scrivenshaft's, J. Pippin's Potions | Bakanlık dükkânları için fiyat listeleri: `{ "label": "...", "items": { "chocolate_frog": "7s" } }`. |
| `shops` | `[]` | Oyunda kurulmak yerine config'e yazılan dükkânlar: `{ "id", "label", "kind", "spot": { "area", "x", "y", "z" }, "catalogue" \| "job" \| "deedPrice", "reach" }`. Nokta için tezgâhta `/getloc` kullan. |

Fiyatlar Galleon, Sickle ve Knut alır: `"1g 2s 10k"`, `"7s"` ya da düz bir Galleon sayısı.

Başlangıç fiyat listeleri sb-core'un `items.json` dosyasında olmayan birkaç şey satar, bu yüzden sb-shops onları ekler: Bertie Bott'un Her Çeşit Fasulyesi, Biberli Cin, Asitli lolipop, Solungaçotu suyu, bir Mürekkep şişesi, ve Edurus ile Maxima İksirleri. Senin `items.json`'ındaki aynı adlı bir eşya her zaman kazanır.

## Geliştiriciler için

Diğer resource'lar rafları doldurabilir, kasalara para yatırabilir, bir satışı durdurabilir ya da bir fiyatı değiştirebilir. `shops` export'u için [dükkânlar API'sine](/api/shops), `shop:purchased`, `shop:sold` ve `shop:deedChanged` için de [olaylar başvurusuna](/reference/events#shops) bak.

Kendi tezgâh sayfanı yazarsan raflar, kasa veya çalışanlar değiştiğinde sunucu dükkânı açık olan herkese `shops:refresh` ile güncel görünümü gönderir.

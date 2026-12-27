---
source: 71355b862c
---

# Spell-Box nedir?

Spell-Box, Hogwarts Legacy'nin çok oyunculu modu [ArcaneMP](https://github.com/arcane-mp) için bir roleplay framework'üdür. Sunucunun `resources` klasörüne atarsın ve düzgün bir RP sunucusunun temeli hazır olur: hesaplar, karakterler, para, eşyalar, meslekler, bir okul, bir banka ve sunucunun geri kalanını üzerine kuracağın bir API.

Gerçekten Hogwarts gibi *hissettiren* bir şey istedim. Bu yüzden Spell-Box'ta her karakter öğrenci olarak başlar. Binalara ayrılırsın, derslere girersin, dersleri geçtikçe büyü öğrenirsin, binana puan kazandırırsın (ya da kaybettirirsin...) ve S.B.D. ile F.B.S. sınavlarına girersin. Mezun olunca Hogwarts'ı geride bırakırsın ve yetişkin hayatı başlar: bir iş, maaş, Gringotts'ta bir kasa.

Sınav notların da peşini bırakmaz. Seherbaz mı olmak istiyorsun? Karanlık Sanatlara Karşı Savunma, Tılsımlar, İksir ve Biçim Değiştirme'den iyi F.B.S. notların olsa iyi olur.

## Kutunun içinde ne var

- **Kendine ait hesaplar.** Her oyuncuya kalıcı bir Spell-Box kimliği (`SB-7KQ2MX` gibi) ve istersen karakter seçiminden önce şifre ve PIN ile tam ekran bir giriş. Bilgisayarını kaybetsen bile karakterlerin yerinde durur.
- **Karakterler.** Hesap başına birden fazla, her birinin kendi görünüşü var, canlı bir karakter oluşturucuda yapılır.
- **Okul hayatı.** Binalara ayrılma, kendi kendine işleyen bir okul günü, her derse altın bir yol, büyü öğreten dersler, bina puanları, Binalar Kupası, sınavlar ve mezuniyet. Yedi yılın tamamı bir iki günlük oyuna sığar.
- **Yetişkin hayatı.** Rütbeli, maaşlı ve mesaili meslekler, bir iş ilanı panosu, iş yerini yöneten patronlar, çeteler, Gringotts'ta bir kasa ve çantada eşyalar.
- **Seviyeler.** Her karakter gerçekten oynayarak 1'den 100'e tırmanır (AFK süresi sayılmaz), beklemeye değer bir seviye atlama anıyla.
- **Gerçek büyücü parası.** Galleon, Sickle ve Knut (17 Sickle bir Galleon, 29 Knut bir Sickle). Her şey Knut olarak saklanır, böylece hiçbir şey tuhaf yuvarlanmaz ve her para hareketi kayda geçer.
- **Oyuncularının dilini konuşur.** İngilizce, Almanca, Felemenkçe, İspanyolca, Fransızca, İtalyanca, Macarca, Lehçe, Portekizce, Tayca, Türkçe ve Norveççe, her oyuncu kendi seçer. Bkz. [Diller](/core/languages).
- **Gerçekten keyif alacağın bir geliştirici API'si.** Bir oyuncu al, para ver, mesleğini ayarla, olayları dinle. Her şey tipli.
- **Büyük sunucular için yapıldı.** Connection pool, toplu kayıtlar ve düzgün migration'larla MySQL / MariaDB. 300 karakter, standart bir MariaDB'de saniyenin onda birinden çok daha kısa sürede kaydedilir.

## Bir yığın resource, tek bir kütle değil

Önemli şeyleri tutan bir çekirdek var, geri kalan her şey onun üzerine oturan ayrı bir resource. Karakter ekranının görünüşünü beğenmedin mi? `sb-characters`'ı değiştir. Sadece yetişkinlere yönelik bir sunucu mu açıyorsun? `sb-school`'u eklemeyiver. Kendi meslek sistemini mi istiyorsun? `sb-jobs`'u at ve kendininkini aynı API'yle yaz.

| Resource | Ne yapar |
| --- | --- |
| [`sb-core`](/modules/sb-core) | İşin kalbi: hesaplar, karakterler, para, eşyalar, meslek verileri, izinler, veritabanı ve API. Diğer her şey buna ihtiyaç duyar. |
| [`sb-ui`](/modules/sb-ui) | HUD (can, nefes, kese, konum, saat ve devam eden ders), bildirimler, menüler, metin girişi ve ilerleme çubuğu. |
| [`sb-login`](/modules/sb-login) | Tam ekran giriş, kayıt ve PIN ekranı. |
| [`sb-characters`](/modules/sb-characters) | Karakter seçimi ve ayna oluşturucu. |
| [`sb-school`](/modules/sb-school) | Hogwarts: binalara ayrılma, dersler, sınavlar, bina puanları ve mezuniyet. |
| [`sb-spells`](/modules/sb-spells) | Her karakterin hangi büyüleri bildiği ve bilmediklerinin kilitlenmesi. |
| [`sb-jobs`](/modules/sb-jobs) | Mesai ve maaş, Bakanlık iş ilanı panosu ve iş yerini yöneten patronlar. |
| [`sb-gringotts`](/modules/sb-gringotts) | Banka: para yatırma, çekme, kasalar arası havale, hesap dökümleri. |
| [`sb-inventory`](/modules/sb-inventory) | Çanta (**I**): eşyalar, giydiğin kıyafetler, kısayol çubuğu, sandıklar, bavullar ve yer. |
| [`sb-leveling`](/modules/sb-leveling) | Gerçekten oynanan süreyle kazanılan 1'den 100'e seviyeler. |
| [`sb-billboards`](/modules/sb-billboards) | Dünyanın her yerinde tabelalar, posterler, duyurular ve canlı panolar, ekip tarafından asılır. |
| [`sb-shops`](/modules/sb-shops) | Dükkân tezgâhları: Bakanlık dükkânları, bir mesleğin işlettiği dükkânlar ve oyuncuların tapuyla satın alıp kendilerinin işlettiği dükkânlar; kasa, çalışanlar ve "alıyoruz" listesiyle. |
| [`sb-3rdeye`](/modules/sb-3rdeye) | Sol Alt'a basılı tut ve birine ya da bir şeye bak, onunla ne yapabileceğini gör: kendini tanıt, belgelerini göster, para ya da eşya ver, iş teklif et, bina puanı ver. |
| [`sb-auror`](/modules/sb-auror) | Seherbazlar ve Sihirli Yasa Uygulama Devriyesi: Incarcerous, kolundan götürme, aramalar, asalar, nezarethaneler, Azkaban, para cezaları, tutuklama emirleri, sabıka kayıtları ve aranıyor posterleri, hepsi Seherbaz Ofisi'nden. |
| [`sb-admin`](/modules/sb-admin) | Ekip menüsü (F7) ve bir web paneli: banlar, uyarılar, şikâyetler, izleme, noclip, canlı konsol ve ekip rolleri. |

Hiçbiri diğerinin koduna dokunmaz. `sb-core` ile yalnızca herkese açık API ve olaylar üzerinden konuşurlar, bu da senin resource'larının aldığı API'nin ta kendisidir.

## Bu dokümanları nasıl okumalı

Kim olduğuna bağlı:

- **Bir sunucu işletiyorsun.** [Kurulum](/guide/installation) ile başla, sonra [Sunucundaki ilk saat](/guide/first-hour). [Config başvurusu](/reference/config) ve [komutlar](/reference/commands) sürekli döneceğin iki sayfa.
- **Nasıl çalıştığını bilmek istiyorsun.** [Genel tablo](/core/overview) ve o bölümün geri kalanı çekirdeği parça parça anlatır.
- **Bir resource yapıyorsun.** Doğrudan [İlk resource'un](/build/your-first-resource) sayfasına git. [API bölümü](/api/) çağırabileceğin her şeyin tam listesi.

::: tip Neye ihtiyacın var
1.18.2 veya daha yeni sürümde bir ArcaneMP sunucusu, sunucu betikleri için Node 22.5 veya daha yenisi ve MySQL 8+ ya da MariaDB 10.6+. Bu kadar.
:::

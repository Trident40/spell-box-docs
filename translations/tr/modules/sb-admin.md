---
source: 926e16cca2
---

# sb-admin

<div class="api-meta"><span class="tag server">Sunucu</span><span class="tag client">İstemci</span><span class="tag staff">Ekip</span></div>

Ekibinin ihtiyaç duyduğu her şey, iki yerde: oyunda bir menü (**F7**) ve tarayıcında bir web paneli. Banlar, uyarılar, atmalar, notlar, oyuncu şikâyetleri, karakter düzenleme (sınıf, bina, sınavlar, meslek, ad ve dahası), izleme, noclip, canlı konsol, ekip rolleri ve sunucu yeniden başlatmaları. Hepsi oyuncu başına tek bir geçmişe düşer, böylece sıradaki nöbetçi kendisinden önce ne olduğunu görebilir.

## Ekip menüsü

**F7**'ye bas ya da `/admin` yaz. Solda altı sekmeli bir panel açılır (ekip tarafı İngilizce, o yüzden sekme ve düğme adları aşağıda İngilizce):

| Sekme | Neler var |
| --- | --- |
| **Ana sayfa** | Noclip, Görünmez, Ölümsüzlük ve başların üzerindeki oturum numaralarını açıp kapat. Kendini iyileştir, harita işaretine ışınlan veya konumunu kopyala. **Bekleyen raporlar** en yeni üç açık raporu ve her biri için *Üstlen* düğmesini gösterir. |
| **Players** | Ping'leri ve meslekleriyle çevrimiçi herkes. Kartını açmak için birine tıkla. |
| **Raporlar** | Oyuncuların `/report` ile gönderdikleri. Birini üstlendiğinde ekibin ve oyuncu haberdar olur. Bir notla kapattığında oyuncuya tekrar bildirim gider. |
| **History** | Her ban, uyarı, atma, not ve karakter düzenlemesi, aranabilir. Hâlâ geçerli banlar için bir filtre var. |
| **Log** | Ekibin geri kalanının ne yaptığı, canlı. |
| **Server** | Duyurular, planlı yeniden başlatmalar, oyun saati ve hava durumu. |

`1` ile `6` arasındaki tuşlar sekme değiştirir, `/` oyuncu aramasına gider. **Esc** önce etkin metin alanından çıkar, ikinci basışta menüyü kapatır. Menü 1440p ve 4K ekranlara uyum sağlar.

Oyuncu kartı menünün yanında durur. En üstte düğmeler var: mesaj, yanına git, yanına getir, geri gönder, izle, dondur ve iyileştir, sonra [karakterini düzenlemek](#editing-a-character) için her şey, ardından uyarı, atma, ban ve not. Onların altında bilgileri (Spell-Box kimliği, ping, harita, karakter, para, okul sicili, seviye, büyüler, IP ve konum) ve bütün geçmişi var.

Düğmeler yalnızca rolünün izin verdiği şeyler için görünür. Örneğin bir moderatör Ban düğmesini görmez.

### Oyuncu ne görür

- **Uyarılar** sadece bir sohbet satırı değildir. Ekranının ortasında bir kutu açılır, birkaç saniye (`warns.holdSeconds`) beklemesi ve *Anladım*'a tıklaması gerekir. Çevrimdışıysa, bir sonraki girişinde onu bekliyor olur. Geçmiş, uyarıyı görüp görmediğini gösterir.
- **Dondurma** hareket etmesini durdurur ve nedenini bilsin diye ekranının üstüne küçük bir çubuk koyar.
- **Duyurular** ve **ekip mesajları** ekranın üstünden düşer ve sohbete de yazılır.
- **Atmalar** ve **banlar** sebebi oyunun bağlantı kesilme ekranında gösterir. Bir ban ayrıca kimliğini, ne zaman biteceğini ve ayarladıysan itiraz bağlantını da gösterir.

Bunların hepsi oyuncunun [diline](/core/languages) çevrilir. Ekip tarafı İngilizce.

### İzleme

Kameran oyuncunun arkasından, nereye giderse gitsin süzülerek takip eder. **Backspace** (ya da tekrar `/spectate`) durdurur ve seni olduğun yere geri koyar. İzlerken seni kimse göremez.

### Noclip

**F8** ya da `/noclip`. Duvarların içinden uç:

| Tuş | Ne yapar |
| --- | --- |
| W A S D | Kameranın baktığı yöne doğru hareket |
| Boşluk | Yukarı |
| Ctrl | Aşağı |
| Shift | Hızlı |
| Alt | Yavaş |

Açıkken seni kimse göremez, kimse sana çarpmaz ve hiçbir şey canını yakmaz. Kapattığında bulunduğun yerin altındaki zemine indirilirsin.

F7 ve F8 oyunun Kontroller menüsünde (sunucunun adı altında) değiştirilebilir.

## Web paneli

Web paneli doğrudan sb-admin'in içinde çalışır. Kurulacak başka bir şey yok.

**Giriş yapmak:** oyunda `/panel` yaz. Sohbette (ve panonda) tek kullanımlık bir bağlantı alırsın. Tarayıcında aç ve içeridesin, aklında tutman gereken şifre yok. En ilk seferde, henüz kimsenin rolü yokken, onun yerine sunucu konsoluna `sbadmin web` yaz. Bu sana tam erişimli bir kod verir.

**Dışarıya açmak:** **40125** portunu dinler. Makinende bu portu aç (TCP), ya da bir reverse proxy'nin arkasına koy ve bağlantılar doğru adrese gitsin diye `web.publicUrl`'yi ayarla.

| Sayfa | Neler var |
| --- | --- |
| **Dashboard** | Çevrimiçi oyuncular, 24 saatlik oyuncu grafiği, zirve, bellek, CPU, açık şikâyetler, geçerli banlar ve son ekip eylemleri. |
| **Players** | Çevrimiçi herkes. Oyundakiyle aynı kart için birine tıkla. Arama çevrimdışı hesapları da bulur, yani oyunda olmayan birini banlayabilir ya da ona not düşebilirsin. |
| **Reports** | Oyundakiyle aynı, kenar çubuğunda canlı bir rozetle. |
| **History** | Her ban, uyarı, atma, not ve karakter düzenlemesi. |
| **Live console** | Sunucu logu anlık olarak, ve konsol komutları çalıştırmak için bir kutu (`admin.console` gerekir). |
| **Staff activity** | Kimin ne yaptığı, oyundan, panelden ya da konsoldan. |
| **Staff roles** | Kimin hangi rolü olduğu. Rol dağıt ya da geri al (`admin.roles` gerekir). |
| **Server** | Duyuru yap, birkaç dakika içinde yeniden başlat, herkesi at, oyun saati ve hava durumu. |

Tarayıcı, gösterge panelindeki, rapor sayacındaki ve canlı konsoldaki değişiklikleri doğrudan alır. Paneldeki sayılar 10 saniyede bir gelir. Sürekli sorgulamaya gerek kalmaz.

**Canlı konsol** düzey ve metne göre filtreler, **Tab** ile komutları tamamlar ve sayfa yenilendiğinde komut geçmişini korur. Yukarı kaydırdığında seni aşağı çekmek yerine yeni satırlar için bir düğme gösterir. Panelin her yerinde `/` arama kutusuna gider, **Alt+1** ile **Alt+8** arasında sayfa değiştirirsin.

Oturum `web.sessionHours` saat sürer (12). Panel 15 saniyede bir `admin.panel` yetkisini kontrol eder. Rolü kaldırırsan sonraki kontrolde erişim biter ve canlı akışlar tıpkı oturum kapatıldığında olduğu gibi hemen kapanır. Giriş denemeleri IP başına sınırlıdır. IP adreslerini ve donanım kimliklerini yalnızca `admin.ban` yetkisi olanlar görür.

### Panel kendini nasıl korur?

- Panel `Origin` ve `Sec-Fetch-Site` değerlerini kontrol eder, diğer sitelerin ekip üyelerinin oturumunu kullanmasını önlemek için bu sitelerden gelen istekleri reddeder.
- Değişiklikleri JSON olarak gönder, aksi halde `415` alırsın. İstek gövdesi 64 KB'ı aşarsa `413` döner. Oturum başına dakikada 120 değişiklik yapılabilir, ardından `429` ile `Retry-After` başlığı gelir.
- Her yanıtta daha sıkı güvenlik başlıkları bulunur. `web.publicUrl` değeri `https://` ile başlarsa oturum çerezi `Secure` olarak işaretlenir ve panel HSTS gönderir.
- Panel `X-Forwarded-For` başlığına yalnızca `web.publicUrl` ayarlıysa ve istek aynı makineden (ters vekil sunucundan) geliyorsa güvenir. Aksi halde doğrudan gördüğü adresi kullanır.
- Panel dosyaları ETag ile önbelleğe alınır ve Brotli veya gzip ile sıkıştırılarak gönderilir. Böylece yavaş bağlantıda bile hızla açılır.

::: details Panel API'sini kullanıyorsan
Canlı akış bağlanınca `hello`, ardından `logs` (tek satırlık `log` yerine bir grup konsol satırı), `stats` (10 saniyede bir panel verileri) ve `counts` (açık raporlar) gönderir. `GET /api/counts` aynı sayıları döndürür, `GET /api/dashboard?points=N` oyuncu grafiğinin son `N` noktasını ekler. Oyunda `sb-admin:open` ve `sb-admin:refresh` geri çağrıları artık `latestReports` alanını da içerir.
:::

## Bir karakteri düzenlemek

Birinin kartını aç, ortası tamamen karakteriyle ilgili. Oyunda karakteri olan herkes üzerinde, F7 menüsünden ya da web panelinden çalışır.

| Grup | Düğmeler | İzin |
| --- | --- | --- |
| **Character** | Ad ve bilgiler (ad ve soyad, cadı ya da büyücü, doğum tarihi, uyruk). Karakter seçimi onları kaydeder ve karakter listesine geri gönderir. | `admin.character` |
| **Hogwarts** | Sınıf (1 ile 7 arası), Bina (ya da seçilmemiş), Mezun et / Hogwarts'a geri gönder, Sınavlar (herhangi bir S.B.D. ya da F.B.S. notunu ayarla veya sil), Bina puanları, Okul rolü (sınıf başkanı, okul birincisi, Quidditch kaptanı ya da senin yazdığın bir rol) | `admin.school` |
| **Magic** | Büyüler (birini öğret ya da geri al), Seviye (bir seviye ayarla ya da XP ver veya al) | `admin.spells`, `admin.level` |
| **Work** | Meslek (`jobs.json`'daki herhangi bir meslek, herhangi bir rütbe), Mesleği kaldır, Görevde/Görev dışı, Grup (çeteleri kurduysan görünür) | `admin.jobs` |
| **Money & items** | Para (bir hesaba para ver, al ya da bir tutara ayarla), Eşya (ver ya da al) | `admin.money`, `admin.items` |

Bunlar ekip müdahaleleridir, yani okulun ve mesleklerin kuralları yolu kesmez. İkinci sınıf bir öğrenciyi 6. sınıfa koyabilir, hiç girmemiş birine F.B.S. notu yazabilir, bir mezunu okula geri gönderebilir ya da birinci sınıf bir öğrenciyi Seherbaz yapabilirsin. Yine de birkaç şey geçerli: bir mesleğin rütbesi var olmalı, adlar karakter oluşturucuyla aynı kurallara uyar ve bina puanları yalnızca binaya ayrılmış öğrencilere gider (Binalar Kupası'na sayılırlar).

Her değişikliğin perde arkasında ne yaptığı:

- **Sınıf** derslerini yeni sınıfın derslerine taşır ve bir sonraki sınıfa geçmek için ders sayımını sıfırlar. Bir mezun için yalnızca sicilindeki son sınıfı değiştirir.
- **Mezun et** derslerini ve okul rollerini bitirir, sb-school üzerinden ayrılmakla aynı şekilde. **Hogwarts'a geri gönder** onu sicilindeki sınıfta yeniden öğrenci yapar. Mesleği ve parası olduğu gibi kalır.
- **Bina** Seçme Töreni'nden geçer, yani `player:sorted`'ı dinleyen her şey bundan haberdar olur. Kazandığı puanlar eski binasında kalır.
- **Mesleği kaldır** onu varsayılan mesleğe geri koyar (core.json'da `jobs.default`, kutudan çıktığı gibi `unemployed`).
- **Seviye ayarlamak** seviye atlama ödüllerini atlar. XP vermek seviye atlamayı normal şekilde oynatır.

Oyuncu çoğu değişiklik için ekranda kendi dilinde küçük bir not görür ("Bir yetkili seni 4. sınıfa geçirdi."). Büyüler, bina puanları ve XP bunu zaten kendileri söyler.

Her değişiklik iki kez kaydedilir. **Log** sekmesinde canlı olarak görünür, ve oyuncunun siciline öncesini ve sonrasını söyleyen `E-` kimlikli bir **düzenleme** olarak kaydedilir (`year 2 → 6`, `Unemployed → Auror · Head Auror`). Bu da yeniden başlatmadan sonra hâlâ orada olduğu, kartında uyarılarının ve banlarının yanında durduğu ve History sekmesinin yalnızca düzenlemelere süzebildiği anlamına gelir.

## Banlar

```
/ban 4 3d Duping Galleons through the satchel
/ban SB-7KQ2MX perm Hacking
/unban B-7KQ2MX Appeal accepted
```

Süreler `30m`, `6h`, `3d`, `2w`, `1mo` ya da `perm`. Çevrimdışı birini Spell-Box kimliğiyle, sohbetten ya da web panelinin aramasından banlayabilirsin.

Her ban, uyarı, atma, not ve karakter düzenlemesi kısa bir kimlik alır: banlar için `B-`, uyarılar `W-`, atmalar `K-`, notlar `N-`, düzenlemeler `E-`. Oyuncular itiraz ederken bunu belirtir, `/unban` da bunu alır.

Banlar Spell-Box hesabına yapışır. `bans.matchHardware` açıkken (varsayılan) bilgisayarın donanım kimliğine de yapışırlar, yani yeni bir hesap onları atlatamaz. Banlı bir oyuncu yeni bir hesapla gelirse, o hesap da bana eklenir. `bans.matchIp` aynısını IP adresleriyle yapar. Varsayılan olarak kapalı, çünkü insanlar ev, üniversite ağı ve mobil operatör paylaşır.

Sunucu sahibi başka kimse tarafından atılamaz, banlanamaz ya da dondurulamaz.

## Şikâyetler

Herhangi bir oyuncu şunu yazabilir:

```
/report someone is flying a broom through the library
/report 4 keeps casting Depulso at people in Hogsmeade
```

Baştaki sayı oyuncuyu belirtir. Çevrimiçi ekip üyeleri raporu iki panelde de hemen görür. Kimse yoksa rapor kaydedilir ve Raporlar sekmesiyle Ana sayfa sekmesindeki **Bekleyen raporlar** bölümünde bekler. Biri üstlendiğinde oyuncuya bildirim gider. Kapatılmış bir rapor tekrar kapatılamaz, böylece iki görevli aynı raporu iki kez kapatamaz. Bekleme süresi (`reports.cooldownSeconds`) ileti yağmurunu önler.

## Yeniden başlatmalar

`/restartin 15` (ya da Server sekmesi) geri sayar ve `restarts.warnAt` içindeki dakikalarda herkesi ekranda uyarır. Sıfırda herkes kaydedilir ve `restarts.exit` açıksa sunucu süreci durur, böylece hostun ya da süreç yöneticin onu yeniden ayağa kaldırır. `/restartin cancel` iptal eder.

Günlük yeniden başlatmalar için `restarts.times`'a saatler yaz, `["06:00", "18:00"]` gibi (sunucunun saatiyle).

## Roller

Roller sb-core'un `core.json` dosyasında durur ([İzinler](/core/permissions)). Hazır olarak:

- `owner` ve `admin` buradaki her şeyi yapabilir.
- `moderator` günlük işleri kapsar: menü, oyuncular, atma, uyarı, notlar, geçmiş, şikâyetler, mesajlar, izleme, dondurma, ışınlama, iyileştirme, noclip ve kimlikler. Ban, para, eşya, karakter düzenleme ya da sunucu kontrolleri yok.

sb-admin'in kullandığı her izin [izinler sayfasında](/reference/permissions).

## Komutlar

`<id>` oyuncunun oturum numarasıdır (`/id` ile görür). Çoğu komut bir Spell-Box kimliği de alır. Tutarlar `5g 3s` gibi yazılır.

| Komut | İzin |
| --- | --- |
| `/admin` | `admin.panel` |
| `/panel` | `admin.web` |
| `/kick <id> <reason>` | `admin.kick` |
| `/warn <id> <reason>` | `admin.warn` |
| `/ban <id> <time> <reason>` | `admin.ban` |
| `/unban <ban id> [reason]` | `admin.ban` |
| `/note <id> <text>` | `admin.notes` |
| `/dm <id> <message>` | `admin.dm` |
| `/announce <message>` | `admin.announce` |
| `/goto <id>`, `/bring <id>`, `/sendback <id>` | `admin.teleport` |
| `/tp <x> <y> <z>`, `/tpm` (harita işaretin) | `admin.teleport` |
| `/spectate [id]` | `admin.spectate` |
| `/freeze <id>` | `admin.freeze` |
| `/heal [id]` | `admin.heal` |
| `/invisible`, `/god` | `admin.ghost` |
| `/ids` | `admin.ids` |
| `/settime <hour> [minute]`, `/setweather <name>` | `admin.world` |
| `/restartin <minutes> [reason]`, `/restartin cancel` | `admin.server` |
| `/givemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/takemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/setmoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/giveitem <id> <item> [count]` | `admin.items` |
| `/takeitem <id> <item> [count]` | `admin.items` |
| `/setyear <id> <1-7>` | `admin.school` |
| `/sethouse <id> <house or none>` | `admin.school` |
| `/setstage <id> student\|graduate` | `admin.school` |
| `/setexam <id> owl\|newt <subject> <O\|E\|A\|P\|D\|T\|none>` | `admin.school` |
| `/removejob <id>` | `admin.jobs` |
| `/setname <id> <first name> <last name>` | `admin.character` |
| `/charselect <id>` | `admin.character` |
| `/getloc [note]` | `admin.getloc` |
| `/noclip` | `admin.noclip` |
| `/report [id] <what happened>` | herkes |

Ekibin verdiği, aldığı ya da ayarladığı para, para loguna bir admin verişi, alışı ya da ayarı olarak işaretlenerek düşer, böylece oyuncuların kazandığından kolayca ayırt edilir.

Sohbetten meslek, grup ya da seviye ayarlamak için `/setjob`, `/setgang` (sb-jobs) ve `/setlevel`, `/givexp` (sb-leveling) hâlâ yerinde. Sohbetten `/setjob` mesleğin gereksinimlerini kontrol eder, oyuncu kartı etmez.

Okul gününü sb-school yönetiyorsa, bir `/settime`'dan sonraki ilk tıkında saat yeniden onun kontrolüne geçer.

### `/getloc`

Durduğun yeri ve baktığın yönü, Spell-Box config'lerinin bir noktayı aldığı biçimde yazdırır:

```json
"position": { "x": 1200, "y": -340, "z": 85 }, "yaw": 90
```

Anında panona kopyalanır, ve bir not verdiysen notunla birlikte sunucu konsoluna da yazılır. Böylece etrafta dolaşıp noktaları işaretleyebilir (`/getloc owlery door`, `/getloc three broomsticks bar`) ve sonra logdan kopyalayabilirsin.

## Sunucu konsolu

```
sbadmin players
sbadmin kick <who> <reason>
sbadmin warn <who> <reason>
sbadmin ban <who> <time> <reason>
sbadmin unban <ban id>
sbadmin bans
sbadmin announce <text>
sbadmin restart <minutes>|cancel
sbadmin web
sbadmin role add <who> <role>
sbadmin role remove <who> <role>
```

`<who>` bir Spell-Box kimliği, bir hesap adı ya da bir oturum numarası olabilir.

## Config

`config/admin.json` sunucu ilk başladığında yazılır. Her ayar [config sayfasında](/reference/config#sb-admin).

## Kendi resource'ların için

Bir anticheat, bir Discord botu ya da başka herhangi bir şey [admin API'si](/api/admin) üzerinden ban atabilir, uyarabilir ve geçmişi okuyabilir. Her ekip eylemi ayrıca [`admin:action`](/reference/events#admin) olayını, her şikâyet de `admin:report` olayını tetikler.

## Diğer ekip komutları nerede

Ekip komutları ait oldukları modülle birlikte durur, yani yalnızca çalıştırdıkların için olanları alırsın:

| Ne için | Nereye bak |
| --- | --- |
| Hesaplar: kilit açma, sıfırlama, bağlantı kaldırma | [sb-core](/modules/sb-core#commands) |
| Okul: dersler, puanlar, sınavlar, binalara ayırma | [sb-school](/modules/sb-school#commands) |
| Büyüler: öğretme ve unutturma | [sb-spells](/modules/sb-spells#commands) |
| Meslekler ve çeteler: `/setjob`, `/setgang` | [sb-jobs](/modules/sb-jobs#commands) |
| Karakter ekranı: `/creatorspot` | [sb-characters](/modules/sb-characters#commands) |

Ya da hepsini tek sayfada gör: [Komutlar](/reference/commands).

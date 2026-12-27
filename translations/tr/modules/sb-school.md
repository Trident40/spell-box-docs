---
source: 2ce8184ddc
---

# sb-school

<div class="api-meta"><span class="tag server">Sunucu</span><span class="tag client">İstemci</span></div>

Hogwarts. Her yeni karakter birinci sınıf öğrencisi olarak gelir ve binasına seçilir. Oradan sonrası canlı bir okul günü: ziller, gerçek sınıflarda dersler, Büyük Salon'da öğle yemeği, ortak salonunda yat saati. Bu yolda öğrenciler büyüler, bina puanları, S.B.D.'ler ve F.B.S.'ler toplar, sonra mezun olup yetişkin hayatına geçer.

Okul kitabın tamamı değil, açılış bölümü. Kutudan çıktığı gibi bir öğrenci yedi yılın hepsini yaklaşık 8 ila 10 saatlik oyunda bitirir, bu da çoğu insan için bir iki gün demek. Bu temponun her parçası config'te.

Sınav sonuçları karakterin [Hogwarts sicili](#hogwarts-records) olarak onunla kalır, böylece [meslekler](/core/jobs-and-gangs#requirements) bunları isteyebilir ve işverenler bakabilir. Seherbaz Ofisi düzgün F.B.S. notları ister.

::: tip Sunucunda okul yok mu?
Bu resource'u dışarıda bırak ve `sb-core`'un `core.json` dosyasında `characters.startingStage`'i `"graduate"` yap. Herkes yetişkin olarak başlar.
:::

## Seçmen Şapka'nın soruları

Varsayılan ayarda Şapka kararı kendi verir (`"sorting": "random"`). `"sorting": "quiz"` ayarını `school.json` dosyasında seçersen Şapka karakter oluşturulurken önce birkaç soru sorar, sonra cevapların işaret ettiği binanın adını söyler. O ana kadar kimse binasını göremez.

Sorular `config/sorting.json` dosyasında bulunur. İlk açılışta dosya sekiz örnek soruyla oluşturulur. Her soru şu biçimdedir.

```json
{
  "id": "table",
  "question": "Four things sit on a table. Which do you reach for?",
  "answers": [
    { "text": "A sword with a nicked blade", "houses": { "Gryffindor": 1 } },
    { "text": "A warm loaf, enough to share", "houses": { "Hufflepuff": 1 } },
    { "text": "A book with no title", "houses": { "Ravenclaw": 1 } },
    { "text": "A silver ring that fits perfectly", "houses": { "Slytherin": 1 } }
  ]
}
```

- `id` senin belirlediğin kısa ve benzersiz bir addır. Küçük harf, rakam ve `_` kullanabilirsin.
- `answers` alanına 2 ile 6 arasında cevap yazabilirsin. `houses` her cevabın hangi binaya kaç puan kazandırdığını belirtir. Aynı cevap iki binaya birden puan verebilir, örneğin `{ "Gryffindor": 2, "Slytherin": 1 }`.
- Sonunda en çok puanı toplayan bina kazanır. İki bina birinciliği paylaşırsa Şapka bu ikisinden birini seçer.

`sortingQuiz.questions` ayarı `school.json` dosyasında her yeni karaktere kaç soru sorulacağını belirler (varsayılan 6). Sorular dosyadan rastgele çekildiği için iki oyuncuya aynı soruların gelmesi nadirdir. İstediğin kadar soru yazabilirsin.

Bilmen gereken birkaç ayrıntı var.

- Puanları sunucu hesaplar. Sayfaya yalnızca sorular ve cevaplar gider. Hangi cevabın hangi binaya puan verdiği gönderilmez. Karakter, Şapka'nın açıkladığı binaya yerleşir.
- Dosyada bir binaya puan veren hiçbir cevap yoksa sb-school başlamaz ve hangi binanın eksik olduğunu bildirir. Böylece bir binaya hiç öğrenci seçilmemesi gözünden kaçmaz.
- Hazır sorular on iki dilde sunulur. Yeniden yazdığın sorular aynen yazdığın gibi görünür.
- `allowMatureStudents` ile mezun olarak oluşturulan karakterler de soruları cevaplar. Şapka eskiden hangi binada olduklarını böyle hatırlar.
- Karakter oluşturma ekranını kullanmadan (sohbette `/newchar` ile) oluşturulan karakterler soruları atlar. Şapka kararı kendi verir.

## Okul günü

Bir okul günü, saat boyunca tekrarlanan bloklardan oluşan bir döngüdür, yani biri ne zaman girerse girsin yaklaşan bir ders vardır. Varsayılan gün 4 saat sürer:

| Blok | Gerçek süre | Oyun saati | Büyük Salon |
| --- | --- | --- | --- |
| 15'er dakikalık 5 ders | 75 dk | 08:00 - 12:00 | kahvaltı |
| Öğle yemeği | 30 dk | 12:00 - 13:00 | öğle yemeği |
| 15'er dakikalık 5 ders | 75 dk | 13:00 - 17:00 | tabaklar kalkmış |
| Serbest zaman | 30 dk | 17:00 - 21:00 | akşam yemeği |
| Yat saati | 30 dk | 21:00 - 08:00 | toplanmış |

Oyunun kendi saati de buna uyar. ArcaneMP güneşi sunucunun yönetmesine izin verir, böylece sabah dersleri gün ışığında olur ve yat saati gerçekten gecedir, herkes için. Büyük Salon'un masaları da buna göre kurulur. Gün 4 saat olduğu için gerçek saatle hizalanır: yeni bir gün gece yarısı, sabah 4'te, sabah 8'de vb. başlar (bunu `day.startsAt` ile kaydırabilirsin).

::: warning Oyun saati bütün sunucu için geçerli
Hogsmeade'deki yetişkinler de öğrencilerle aynı güneşi görür. Kendi gece ve gündüzünü yönetmeyi tercih edersen `day.syncGameClock`'u `false` yap.
:::

Öğrenciler HUD’da kesenin altında etkinliği geri sayımla görür. Önce ders ve sınıf (“sonra başlıyor”, ardından “kaldı”), sonra Öğle yemeği, Serbest zaman veya Yat saati görünür. Kart “Tılsım sınıfı yolunu tut”, sınıfa girince de “Yerindesin” ve dersin konusunu gösterir. Boş derste veya serbest zamanda şato saatine göre sonraki dersi bildirir (“Sıradaki: İksir, saat 14:00”). Herkes konumunun yanında şato saatini görür. İkisi de `sb-school` üzerinden [`player.ui.track`](/api/player#player-ui-track) ve sb-ui saatiyle gelir.

### Gruplar

Yüzlerce öğrenci tek bir Tılsım sınıfına sığamaz, bu yüzden her sınıf klasik bina eşleşmelerine göre **gruplara** ayrılır: Gryffindor ile Slytherin, Hufflepuff ile Ravenclaw. Yedi yılda toplam 14 grup eder. Eşleşmeleri `day.pairings` içinde değiştir; hiçbir çiftte yer almayan bir bina kendine ait bir grup alır.

Her ders saatinde ders programı her sınıfı kendi dersleri arasında döndürür. Bir sınıf odası aynı anda tek bir sınıf düzeyini alır, ve varsayılan olarak bir sınıfın iki yarısı odayı paylaşır (`day.sectionsPerRoom: 2`), tıpkı kitaplardaki gibi. Bir sınıf için boş oda yoksa o grup boş ders alır: kütüphane için iyi bir zaman.

`/timetable` şubeni, oyun saatini ve sıradaki birkaç dersi gösterir. » geçerli zaman dilimini işaretler.

### Dersler kendi kendine işler

Zil çaldığında dersi olan her öğrenciye dersin nerede olduğu söylenir ve yolu gösterilir. İlk 3 dakika yürümek içindir (`day.walkMinutes`). Sonra ders başlar, profesörün sözleri ders ilerledikçe ekrana gelir (`subjects.json` içindeki `theory`), ve sonunda kalan herkes bina puanlarını ve dersi alır.

Ders vermek için kimsenin çevrimiçi olması gerekmez. Bir profesör *çevrimiçiyse* herhangi bir dersi devralabilir (bkz. [Profesörler](#professors)).

Dersleri yalnızca ekip yönettiğinde istiyorsan kendi kendine işleyen dersleri `day.autoLessons: false` ile kapat. Bütün okul gününü `day.enabled: false` ile kapatırsan, ekibin yönettiği derslere ve sabit `timetable` eklerine geri dönersin.

### Sınıfta olmak

Her dersin bir **yeri** var: bir sınıf, Üç Numaralı Sera, Uçuş için Quidditch sahası, Astronomi Kulesi'nin tepesi. Dersi varken o yerin içinde duran bir öğrenci otomatik olarak orada sayılır. Yazacak bir şey yok.

- **Geç kalmak:** dersin başlamasından 2 dakikadan fazla sonra gelirsen (`classes.lateAfterMinutes`) geç kalmış sayılırsın. Varsayılan olarak devam puanı yok (`classes.latePoints`).
- **Erken çıkmak:** bir öğrencinin dersin çoğunu sınıfta geçirmesi gerekir (`classes.minPresence`, %60), yoksa sayılmaz.
- **Dolu sınıflar:** bir ders 40 öğrenci alır (`classes.seats`). Ondan sonra gelen herkes açığını kapatmak için kütüphaneye gönderilir.

`/attend` de hâlâ çalışır. Bunun için sınıfta olman gerekir (`classes.attendInRoom`).

### Öğle yemeği ve yat saati

Öğle yemeğinde öğrenciler Büyük Salon'a yönlendirilir. Yat saatinde kendi ortak salonlarına geri gönderilirler. Beş dakika sonra (`curfew.graceMinutes`) hâlâ koridorlarda dolaşan herkes **yatağın dışında** sayılır. Sınıf başkanları ve ekip kimin olduğunu `/outofbed` ile görebilir, sonra ne olacağı onlara kalmış. Şatonun puanları kendi kendine düşmesini tercih edersen `curfew.autoPoints`'i ayarla.

Astronomi istisnadır. Gece yat saatinin başında her gece sırayla bir sınıf katılır. Ders bitince öğrencilere ortak salonlarına dönüş rotası ve yatak dışında sayılmadan önce ek süre verilir.

## Derse giden yolu bulmak

Her zilde öğrenci bir sonraki sınıfına giden oyunun kendi **altın görev yolunu** alır; haritada ve mini haritada, pusulada bir işaret ve mesafeyle. Vardıklarında kaybolur.

- `/nextclass` sıradaki dersi söyler ve yolu gösterir.
- `/nextclass library`, `/nextclass great_hall` ya da `/nextclass common` o yerlere yol çizer.
- `/nextclass off` o öğrenci için otomatik yolları kapatır; `/nextclass on` geri getirir.
- `/pointme` Dört Nokta Büyüsü'nü yapar: asa hangi yöne döneceğini, ne kadar uzakta olduğunu ve kaç kat yukarıda ya da aşağıda olduğunu söyler.

Oyun bir yolu çizmeyi reddederse, öğrenci onun yerine Point Me yönlerini alır.

## Sınıfları kurmak

Çoğunlukla bir şey yapman gerekmez. Her sınıf ve dört ortak salonun hepsi oyunun kendi oda verileri kullanılarak `config/places.json`'da hazır yerleştirilmiş gelir: her odada yolun götüreceği bir nokta ve odanın gerçek şekli, böylece "derste" ve "yatakta" haritadaki bir noktanın yakını değil, duvarların içi anlamına gelir.

İki yer bu verilerde yok: **Büyük Salon** ve **Kütüphane**. Oyunda ikisinin de ortasında dur ve yaz

```
/place set great_hall
/place set library 25
```

Bu, konumunu hemen `config/places.json`'a kaydeder. Sayı metre cinsinden yarıçap. Oyunun bulunduğun nokta için kendi bir adı varsa o da kaydedilir, ve oyunun o odaya koyduğu herkes, yarıçap ne olursa olsun içeride sayılır.

| Yer kimliği | Nerede | Hazır geliyor mu |
| --- | --- | --- |
| bir ders kimliği (`charms`, `defence`, `transfiguration`, `potions`, `herbology`, `history_of_magic`, `flying`, `astronomy`, `care_of_magical_creatures`, `arithmancy`, `divination`) | o dersin sınıfı | evet |
| `great_hall` | öğle yemeği | hayır, `/place set` kullan |
| `library` | `/study` ve pratik | hayır, `/place set` kullan |
| `common_gryffindor`, `common_hufflepuff`, `common_ravenclaw`, `common_slytherin` | yat saati | evet |

### Bir dersi başka yere taşımak

- `/place set <id> [radius]` onu durduğun yere koyar.
- `/place use <id> <game room>` onu oyunun diğer odalarından birine yönlendirir, örneğin `/place use arithmancy HOG_Class_MuggleStudies`.
- `/place rooms [filter]` oyunun odalarını listeler: her sınıf (Simya, Muggle Bilimi, Müzik, Sanat Takdiri ve Ceza odası dahil), kapıları, her profesörün durduğu yer ve ortak salonlar. `/place rooms class` listeyi daraltır.
- `/place clear <id>` onu oyunun kendi odasına geri koyar (ya da Büyük Salon ve Kütüphane ayarını kaldırır).
- `/place list` her yeri ve neyi kullandığını gösterir.
- `/place here` hangi yerlerin içinde durduğunu söyler.

`school.places` iznine ihtiyacın var. Adminlerde ve müdürlerde `school.*` üzerinden bu izin var.

Eski bir sürümden kalma `places.json` ile zaten bir sunucu mu işletiyorsun? sb-school kimsenin ayarlamadığı her yer için oyunun odalarını doldurur, senin ayarladıklarına dokunmaz. Silecek bir şey yok.

### Onun yerine /getloc kullanmak

Dosyayı düzenlemeyi mi tercih ediyorsun? `/getloc` ([`sb-admin`](/modules/sb-admin)'den) konumunu tam olarak `places.json`'ın kullandığı biçimde panoya kopyalar. Yerin girdisine yapıştır, ve varsa `volume`'unu çıkar (`volume`'u olan bir yer, konumun etrafındakileri değil o kutunun içindeki herkesi sayar):

```json
"charms": {
  "label": "the Charms Classroom",
  "position": { "x": 123456, "y": -98765, "z": -4321 }, "yaw": 90,
  "radius": 12,
  "region": ""
}
```

Dosyanın okunması için `sb-school`'u yeniden başlat.

## Büyü öğrenmek

Her büyü, genellikle öğrenildiği sınıf düzeyinde, öğretildiği derse aittir. Lumos ve Wingardium Leviosa birinci sınıf Tılsım, Expelliarmus ikinci sınıf Savunma, Evanesco beşinci sınıf Biçim Değiştirme. Bir büyü iki derste öğretiliyorsa Spell-Box başlamayı reddeder.

Bir büyüyü öğrenmek iki adım sürer:

1. **Teori.** Derste dersin sonuna kadar otur. Sonunda teoriyi almış olursun.
2. **Pratik.** Oyunun kendi asa çizme dersi açılır. Doğru çizersen büyüyü bilirsin. Beceremezsen daha sonra o sınıfta ya da kütüphanede `/practice` ile tekrar dene.

Büyüsü olmayan dersler (örneğin İksir ve Bitkibilim'in çoğu) yalnızca teoriyle geçilir. Oyunun asa dersi olmayan büyüler için pratik, onun yerine kısa bir "pratik yapılıyor" çubuğudur.

Bir dersi mi kaçırdın? Kütüphanede `/study <subject>` o dersteki sıradaki konunu okur. 3 dakika sürer, bina puanı vermez ve bir bekleme süresi var (`learning.studyMinutes`, `learning.studyCooldownMinutes`). Ondan sonra her zamanki gibi pratik yap.

Kendi kendine işleyen bir ders her öğrenciye her zaman *kendi* sıradaki konusunu öğretir, önceki yıllarınki dahil. Kimse geride takılı kalmaz.

Pratiği `learning.practice: false` ile kapatırsan büyüyü yalnızca teori öğretir.

## Sınıf atlamak

Varsayılan `progression.mode: "auto"` ayarında o yıl 4 derse katılınca sınıf atlarsın (`progression.classesPerYear`). Her dersten sonra ve `/school` ile ilerlemeni görürsün (“3. yılda 4 dersin 2 tanesi tamam.”). Ardından şunlar olur.

- **5. sınıfın** sonunda **S.B.D.** sınavlarına, **7. sınıfın** sonunda da **F.B.S.** sınavlarına aldığı her dersten girer. Not, o dersin ne kadarında ustalaştığından gelir: konularının %90'ı O, %70'i E, %50'si A, ve böyle T'ye kadar iner. Bir profesörün `/exam` ile zaten verdiği not korunur. Sonuçlar baykuşla gelir. (`progression.autoExams`)
- 7. sınıftan sonra, `graduation` kurallarını karşıladıkları sürece otomatik olarak **mezun olurlar** (`progression.autoGraduate`).
- 5. sınıftan itibaren, artık yeter diyen bir öğrenci `/leaveschool` yazıp F.B.S. olmadan doğrudan yetişkin hayatına geçebilir (`progression.leaveFromYear`, kapatmak için `0`).

`progression.mode`'u `"staff"` yaparsan öğrencileri eski usulle yalnızca `/advanceyear` ilerletir.

## Profesörler

Profesör, `professor` rolüne sahip herkestir (sunucu konsolundan: `sbadmin role add <SB-id> professor`). Bu `/class`, `/points`, `/passlesson` ve `/exam` komutlarını verir.

Bir profesör istediği zaman ders yapabilir:

1. `/class start charms lumos` Lumos konusunu öğreten bir Tılsım dersi açar. Ders programındaki kendi kendine işleyen Tılsım dersi şu an devam ediyorsa, profesör onu devralır ve zaten oturmuş öğrenciler oturmaya devam eder. Tılsım alan her öğrenciye haber verilir ve yolu gösterilir.
2. Sınıftaki öğrenciler geldikçe oturtulur, ya da `/attend` yazarlar.
3. `/class end charms pass` dersi bitirir. Kalan herkes devam puanlarını alır. `pass` ile teoriyi almış olurlar, yani büyü konuları pratiğe geçer, geri kalanlar geçilmiş olur. Kimsenin pek beceremediği bir ders için `pass`'i yazma.

`/class list` neyin devam ettiğini gösterir, kendi kendine işleyen dersler dahil. Profesör dersin ortasında çıkarsa dersi basitçe kapanır.

Büyü öğreten Savunma derslerinde düello masası sınıfın zemininden yükselir (`day.duelingTable`).

## Hogwarts sicilleri

Her karakter Hogwarts sicilini ömür boyu taşır: binası, ne kadar ilerlediği, S.B.D.'leri, F.B.S.'leri, ustalaştığı büyüler ve girdiği dersler. Veritabanında tutulur, yani çevrimdışıyken de bakılabilir.

- `/transcript <id>` birinin sicilini açar. Ekip, herhangi bir mesleğin patronu ve `transcripts.readers` içinde listelenen bir meslekte görevde olan herkes için çalışır (varsayılan olarak Seherbaz Ofisi, Sihirli Yasa Uygulama Devriyesi ve Bakanlık). Sicil bir kartta ve sohbette görünür, karaktere de birinin sorduğu söylenir (`transcripts.notify`).
- `/showrecord <id>` kendi sicilini birine verir, bir iş görüşmesi için.

`<id>` bir oturum numarası, bir Spell-Box kimliği ya da bir vatandaş kimliği (çevrimdışı biri için) olabilir.

## Kum saatleri

Karşılama Salonu’ndaki dört dev kum saati herkese sunucudaki aynı bina puanlarını gösterir. Aynı anda çok puan verilirse (kırk öğrenci dersten birlikte çıkarsa) kum saatleri bir kez hareket eder ve bina başına tek kayıt yapılır. Varsayılan olarak yalnızca Spell-Box puanları sayılır. Tek kişilik görevler gibi oyunun kendi puanlarını da saymak için `hourglasses.gameAwards` değerini `"count"` yap.

Bir dönem açık bir kazananla biterse, onların sancakları Büyük Salon'a asılır.

## Binalar Kupası

Puanlar bir dönem boyunca birikir. Dönem bittiğinde `school.housecup` yetkisi olan biri (müdür ya da bir admin) `/housecup end` yazar. Kazanan çevrimiçi herkese duyurulur, sonuç kaydedilir, kum saatleri boşalır ve her bina sıfırdan yeniden başlar.

`/housecup` bu dönemin puan durumunu ve son birkaç kazananı gösterir.

## Sınıf başkanları

Bir öğrenciye `prefect` okul rolünü ver:

```
/schoolrole <id> add prefect
```

Sınıf başkanları `/prefect` ile birkaç puan verebilir ya da düşebilir (kendilerine asla, iyi denemeydi), ceza verebilir ve yat saatinde `/outofbed`'e bakabilir. Birini cezadan yalnızca ekip affedebilir.

## Dersler ve konular

`config/subjects.json` dersleri içerir: hangi sınıflarda okutuldukları, zorunlu olup olmadıkları (herkes kayıtlı), yalnızca gece mi yapıldıkları ve her birindeki konular.

```json
"charms": {
  "label": "Charms",
  "years": [1, 2, 3, 4, 5, 6, 7],
  "core": true,
  "lessons": [
    {
      "id": "lumos", "label": "Wand-Lighting Charm", "year": 1, "grantsSpell": "Lumos",
      "theory": ["Wands up, everyone. A clear, steady voice: Lumos.", "And to put it out again, Nox. Lovely."]
    }
  ]
}
```

- `grantsSpell`, konunun [`sb-spells`](/modules/sb-spells) aracılığıyla öğrettiği büyüdür, oyunun ona verdiği adla.
- `theory`, profesörün kendi kendine işleyen bir derste söyledikleridir, her seferinde bir satır (en fazla üç).
- Bir derste `"night": true`, o dersin yalnızca yat saatinde okutulduğu anlamına gelir (Astronomi).

Kutudan çıktığı gibi Tılsım, Karanlık Sanatlara Karşı Savunma, Biçim Değiştirme, İksir, Bitkibilim, Sihir Tarihi, Uçuş, Astronomi ve seçmeli dersler olarak Sihirli Yaratıkların Bakımı, Aritmansi ve Kehanet gelir. Seçmeli dersler üçüncü sınıfta açılır ve öğrenciler onları `/enroll` ile seçer. Bir ders ekle ve ona `places.json`'da bir yer ver (ya da `/place set` veya `/place use` ile ayarla).

Ders kimlikleri, mesleklerin gereksinimlerinde kullandıklarıyla aynıdır, yani `"newts": { "defence": "E" }` `defence` dersi demektir.

## Config

`config/school.json`:

| Ayar | Varsayılan | Ne yapar |
| --- | --- | --- |
| `sorting` | `"random"` | `random` ile karakter oluşturulurken Şapka karar verir. `quiz` ile Şapka oluşturma ekranında [sorularını](#the-sorting-hat-s-questions) sorar ve cevaplara göre karar verir. `choice` ile oyuncular aynı ekranda kendileri seçer. `staff` ile bir profesör `/sortplayer` kullanarak öğrencileri binalara yerleştirir. |
| `sortingQuiz.questions` | `6` | `quiz` seçeneğinde her yeni karakter için `sorting.json` dosyasından rastgele kaç soru çekileceğini belirler. `0` ile tüm sorular sorulur. |
| `sortingQuiz.shuffle` | `true` | `quiz` seçeneğinde her seferinde hem soruların hem de cevapların sırasını karıştırır. |
| `allowMatureStudents` | `false` | Yeni karakterlerin okulu atlayıp mezun olarak başlamasına izin verir. |
| `studentAllowance` | `"5s"` | Öğrenciler için harçlık... |
| `allowanceMinutes` | `15` | ...bu sıklıkla ödenir. |
| `graduation.minYear` | `7` | Mezun olmak için ulaşmaları gereken sınıf. |
| `graduation.minNewtPasses` | `0` | Mezun olmak için geçilmesi gereken F.B.S. sayısı. |
| `progression.mode` | `"auto"` | `auto`: öğrenciler kendi kendine sınıf atlar. `staff`: yalnızca `/advanceyear`. |
| `progression.classesPerYear` | `4` | Bir öğrencinin sınıf atlamadan önce girdiği ders sayısı. |
| `progression.autoExams` | `true` | S.B.D. ve F.B.S. notlarını ustalaşılan konulardan verir. |
| `progression.autoGraduate` | `true` | 7. sınıftan sonra otomatik olarak mezun eder. |
| `progression.leaveFromYear` | `5` | `/leaveschool`'un çalıştığı sınıf. `0` kapatır. |
| `maxPointsPerAward` | `50` | Tek bir `/points`'in verebileceği ya da düşebileceği en fazla puan. |
| `day.enabled` | `true` | Okul günü döngüsü. Kapalıyken dersler yalnızca ekip yönettiğinde olur. |
| `day.classMinutes` | `15` | Zilden zile bir ders saati. |
| `day.walkMinutes` | `3` | Zilden sonra, ders başlamadan önceki yürüme süresi. |
| `day.blocks` | yukarıya bak | Günün blokları, sırayla. `{ "type": "classes", "count": 5, "from": "08:00", "meal": "breakfast" }` ya da `{ "type": "lunch" \| "free" \| "curfew", "minutes": 30, "from": "12:00" }`. `from`, bloğun başladığı oyun içi saat. |
| `day.startsAt` | `"00:00"` | Bir döngünün başladığı gerçek saat. |
| `day.syncGameClock` | `true` | Oyun saatini ve Büyük Salon'un masalarını okul gününe göre yönetir. |
| `day.pairings` | G+S, H+R | Dersleri paylaşan binalar. |
| `day.sectionsPerRoom` | `2` | Bir sınıfın aynı anda aldığı (aynı sınıf düzeyinden) grup sayısı. |
| `day.autoLessons` | `true` | Hiçbir profesör devralmadığında dersler kendi kendine işler. |
| `day.duelingTable` | `true` | Savunma büyü derslerinde düello masasını yükseltir. |
| `timetable` | `[]` | Sunucunun yerel saatinde, sabit saatlerdeki ek dersler. |
| `classes.attendancePoints` | `5` | Sonuna kadar kalan her öğrenci için bina puanı. |
| `classes.latePoints` | `0` | Geç gelen için onun yerine verilen puan. Negatif değer puan düşer. |
| `classes.lateAfterMinutes` | `2` | Bir gelişin geç sayılması için dersin kaçıncı dakikası. |
| `classes.minPresence` | `0.6` | Bir öğrencinin sınıfta geçirmesi gereken ders oranı. |
| `classes.seats` | `40` | Ders başına öğrenci. `0` sınır yok demek. |
| `classes.attendInRoom` | `true` | `/attend` yalnızca sınıfta çalışır (sınıf ayarlandıktan sonra). |
| `classes.reminderMinutes` | `5` | Sabit bir `timetable` dersinden önce hatırlatma. `0` kapatır. |
| `learning.practice` | `true` | Büyüler teoriden sonra pratik ister. |
| `learning.practiceCooldownSeconds` | `60` | Pratik denemeleri arasındaki süre. |
| `learning.studyMinutes` | `3` | `/study`'nin ne kadar sürdüğü. |
| `learning.studyCooldownMinutes` | `20` | İki `/study` oturumu arasındaki süre. |
| `guidance.auto` | `true` | Öğrenciler her zilde, öğle yemeğinde ve yat saatinde altın yolu alır. |
| `curfew.graceMinutes` | `5` | Birinin yatağın dışında sayılması için yat saatinin kaçıncı dakikası. |
| `curfew.autoPoints` | `0` | Yatağın dışında olmak için şatonun gecede bir kez düştüğü puan. `0` işi sınıf başkanlarına bırakır. |
| `hourglasses.enabled` | `true` | Karşılama Salonu'ndaki kum saatleri sunucunun puanlarını takip eder. |
| `hourglasses.gameAwards` | `"refuse"` | Oyunun kendi puan dağıtımlarını `refuse` (reddet) ya da `count` (say). |
| `transcripts.readers` | `["auror", "mlep", "ministry"]` | Görevdeyken herkese `/transcript` yapabilen meslekler. Herhangi bir mesleğin patronları da yapabilir. |
| `transcripts.notify` | `true` | Sicili açıldığında karaktere haber verir. |
| `prefects.roles` | `["prefect", "head_student"]` | Sınıf başkanı sayılan okul rolleri. |
| `prefects.maxPoints` | `5` | Bir sınıf başkanının tek seferde verebileceği ya da düşebileceği en fazla puan. |

Sabit bir ek ders böyle görünür. Yalnızca bazı sınıfların aldığı bir ders için `years` ekle:

```json
{ "day": "saturday", "time": "18:00", "subject": "flying", "room": "the Quidditch pitch", "years": [1] }
```

`config/places.json` [yerleri](#setting-up-the-classrooms) içerir: `label`, `position` (ya da `null`), `yaw`, metre cinsinden `radius`, `region`, oyunun kendi oda adı, ve odanın şekli olan `volume` (sınıflar ve ortak salonlar ikisiyle birlikte gelir).

## Komutlar

| Komut | Kim |
| --- | --- |
| `/school` | Öğrenciler: sicilin, pratiğe hazır olanlar ve girdiğin dersler. |
| `/timetable` | Hogwarts'taki saat, grubun ve sıradaki derslerin. |
| `/nextclass [off\|on\|<place>]` | Öğrenciler: sıradaki dersine (ya da bir yere) giden altın yol. |
| `/pointme` | Öğrenciler: sıradaki dersin hangi yönde. |
| `/attend [subject]` | Öğrenciler: devam eden bir derste yerini al. |
| `/practice [spell]` | Öğrenciler: teorisini aldığın bir büyünün pratiğini yap. |
| `/study <subject>` | Öğrenciler: kütüphanede bir dersi telafi et. |
| `/leaveschool confirm` | Öğrenciler, 5. sınıftan itibaren: Hogwarts'tan erken ayrıl. |
| `/subjects`, `/enroll <subject>` | Öğrenciler: dersleri gör ve katıl. |
| `/sort <house>` | Öğrenciler, yalnızca `"sorting": "choice"` ile. |
| `/showrecord <id>` | Herkes: Hogwarts sicilini birine ver. |
| `/transcript <id>` | Ekip, meslek patronları ve görevdeki `transcripts.readers`. |
| `/outofbed` | Sınıf başkanları ve `school.teach`: yat saatinden sonra kimin dışarıda olduğu. |
| `/housepoints` | Herkes: puan durumu. |
| `/housecup` | Herkes: bu dönemin puan durumu ve geçmiş kazananlar. |
| `/prefect <id> <+/-n> <reason>` | Sınıf başkanları. |
| `/detention <id> <reason>` | Sınıf başkanları ve `school.teach`. |
| `/detention clear <id>` | `school.teach` |
| `/class start <subject> [lesson]`, `/class end <subject> [pass]`, `/class list` | `school.teach` |
| `/points <id> <+/-n> <reason>` | `school.points` |
| `/passlesson <id> <subject> <lesson>` | `school.teach` |
| `/exam <id> owl\|newt <subject> <grade>` | `school.exam` |
| `/advanceyear <id>`, `/graduate <id>` | `school.teach` |
| `/sortplayer <id> <house>` | `school.teach` |
| `/schoolrole <id> add\|remove <role>` | `school.teach` |
| `/place set <id> [radius]`, `/place clear <id>`, `/place list`, `/place here` | `school.places` |
| `/housecup end` | `school.housecup` |

`<id>` bir oturum numarası (`/id`'den) ya da bir Spell-Box kimliğidir.

## Geliştiriciler için

```ts
import { getSchool } from '@spellbox/sdk';

const school = getSchool();
school?.awardPoints(player, 10, 'won the duelling club');
school?.guide(player, 'next');            // the gold route to their next class
const record = await school?.transcript(citizenId);
```

Ortak olay yolunda `player:sorted`, `player:lessonPassed`, `player:examRecorded`, `player:yearAdvanced`, `player:graduated`, `school:classStarted`, `school:classEnded` ve `school:houseCupWon` olaylarını tetikler.

Okul günü, sıradaki dersler, yollar, yerler ve siciller de API'de, yani üzerine düzgün bir ders programı ekranı, bir Bakanlık sicil ofisi ya da bir ödül odası kurabilirsin. Her şey [okul API'si sayfasında](/api/school).

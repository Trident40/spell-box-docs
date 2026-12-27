---
source: 2a79e5fe18
---

# Sunucundaki ilk saat

Kurulum tamam ve sahip sensin. Ben sırada şunları yapardım, kabaca bu sırayla.

## Binalara ayrılmanın nasıl işleyeceğine karar ver

`sb-school/config/school.json` dosyasını aç. En önemli ayar `sorting`:

| Değer | Ne olur |
| --- | --- |
| `"random"` | Karakter oluşturulurken Şapka karar verir. Varsayılan budur. |
| `"quiz"` | Şapka karakter oluşturulurken birkaç soru sorar ve cevaplara göre bir bina seçer. Şapka açıklayana kadar kimse hangi binaya gireceğini bilmez. |
| `"choice"` | Oyuncular binalarını oluşturucuda kendileri seçer. |
| `"staff"` | Yeni öğrenciler binasız gelir ve bir profesör onları `/sortplayer` ile bizzat binalara ayırır. Gerçek bir tören için harika. |

`"quiz"` seçeneğini kullanırsan soruları `sb-school/config/sorting.json` dosyasında yeniden yazabilirsin. [Seçmen Şapka'nın sorularına](/modules/sb-school#the-sorting-hat-s-questions) göz at.

Hazır oradayken, `allowMatureStudents` yeni karakterlerin okulu atlayıp mezun olarak başlamasına izin verir. Varsayılan olarak kapalı.

Hiç okulu olmayan bir sunucu mu işletiyorsun? `sb-school`'u dışarıda bırak ve `sb-core/config/core.json` içinde `characters.startingStage`'i `"graduate"` yap. Herkes yetişkin olarak başlar.

## Ekibine rollerini ver

Roller `core.json`'da durur. Hazır olarak şunlar gelir:

| Rol | Yapabilir |
| --- | --- |
| `owner` | Her şeyi. |
| `admin` | Her `admin.*` ve `school.*` komutunu. |
| `headmaster` | Okulla ilgili her şeyi, Binalar Kupası'nı bitirmek dahil. |
| `professor` | Ders vermek, puan vermek ve almak, sınav kaydetmek. |
| `prefect` | Puan vermek ve almak. |
| `moderator` | Günlük ekip işleri: ekip menüsü, atma, uyarı, notlar, şikâyetler, izleme, dondurma, ışınlama, iyileştirme ve noclip. Ban, para ya da eşya yok. |

Sunucu konsolundan dağıt. `<who>` bir Spell-Box kimliği, bir hesap adı ya da çevrimiçi birinin oturum numarası olabilir:

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

Her rolün neler yapabileceğini değiştirebilir ya da kendi rollerini icat edebilirsin. Hepsi [izinler sayfasında](/core/permissions).

## Karakter ekranı için bir yer seç

Biri karakter seçerken ya da oluştururken manzaralı bir yerde durur (varsayılan olarak Hogwarts Vadisi'nde, altın saatte). Kendi yerini kullanmak için oyunda oraya yürü, bakmalarını istediğin yöne dön ve yaz:

```
/creatorspot
```

Bitti. `sb-characters/config/creator.json` dosyasına kaydedilir.

## Büyük Salon'u ve Kütüphane'yi işaretle

Hogwarts kendi kendine işler: zil, ders, öğle yemeği ve yat saatiyle geçen bir okul günü her 4 saatte bir tekrarlanır ve öğrencilere her dersin yolu oyunun altın yoluyla gösterilir. Her sınıf ve ortak salon, oyunun kendi oda verileri sayesinde nerede olduğunu zaten bilir, yani burada yapacak çok az şey var.

İki oda bu verilerde yok: Büyük Salon (öğle yemeği) ve Kütüphane (`/study`). İkisine de git (noclip yardımcı olur), ortada dur ve yaz:

```
/place set great_hall 30
/place set library 25
```

Sayı metre cinsinden yarıçap. `/place list` neyin hâlâ eksik olduğunu gösterir, sunucu konsolu da açılışta listeler. Bir dersi başka bir odada mı istiyorsun? `/place use` ve tam liste [sb-school sayfasında](/modules/sb-school#setting-up-the-classrooms).

Büyük Salon ve Kütüphane ayarlanana kadar öğle yemeği ve ders çalışma yine olur. Öğrenciler sadece oraya yönlendirilmez.

## Ekonomiye bir göz at

Oyuncular kazanmaya başlamadan önce bilmeye değer birkaç sayı:

| Ayar | Nerede | Varsayılan |
| --- | --- | --- |
| Başlangıç parası | `core.json` → `characters.startingMoney` | Kesede 20 Galleon |
| Öğrenci harçlığı | `school.json` → `studentAllowance` | Her 15 dakikada 5 Sickle |
| Maaşlar | `sb-core/config/jobs.json`, rütbe başına | Maaş başına 10 ila 100 Galleon |
| Maaş ne sıklıkla ödenir | `sb-jobs/config/jobs.json` → `paycheckMinutes` | 15 |
| Gringotts havale ücreti | `gringotts.json` → `transferFee` | %1 |

Config'in para istediği her yerde düz bir sayı yazabilirsin (Galleon demektir) ya da açık açık yazabilirsin: `"25g"`, `"5s"`, `"2g 8s 14k"`.

## Büyü kilidine karar ver

Varsayılan olarak bir karakter sadece gerçekten öğrendiği büyüleri yapabilir, tıpkı tek oyunculu oyunda büyülerin açılması gibi. Herkesin ilk günden her şeyi yapabilmesini tercih edersen `sb-spells/config/spells.json` içinde `lockSpells`'i `false` yap. Ya da ortada buluş ve `starterSpells` ile her yeni karaktere birkaç tane ver.

## Oyuncu olarak dene

Açıkçası şu an yapabileceğin en iyi şey baştan sona bir kez oynamak:

1. Bir karakter oluştur ve binalara ayrılmadan geç.
2. Grubunu ve sıradaki dersi görmek için `/timetable`, sonra `/nextclass` ve altın yolu takip et.
3. İçeri gir, oturmuş olursun. Ders boyunca kal, alıştırma çıkınca asa hareketini çiz.
4. Kendine profesör rolünü ver ve `/class start charms lumos` ile bir dersi devral, sonra `/class end charms pass`.
5. Kendine `/graduate <id>` uygula, sonra `/jobs`, `/gringotts` ve **I** tuşundaki çantayı dene.

Tüm komutlar [komutlar sayfasında](/reference/commands).

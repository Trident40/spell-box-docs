---
source: e0fb8cf167
---

# sb-jobs

<div class="api-meta"><span class="tag server">Sunucu</span><span class="tag client">İstemci</span></div>

Göreve başlamak ve maaş almak. Birkaç dakikada bir, maaşlı bir mesleği olan herkesin maaşı Gringotts kasasına yatar. `dutyRequired` olan meslekler yalnızca görevdeyken öder.

Mesleklerin kendisi `sb-core`'un `jobs.json` dosyasında durur, böylece her resource aynı listeyi görür. Nasıl tanımlandıklarını [Meslekler ve çeteler](/core/jobs-and-gangs) anlatıyor. Bu modül ise bir meslekle *yaptığın* her şey.

Varsayılan set tam anlamıyla büyücülük dünyasına ait: Seherbaz Ofisi, Sihirli Yasa Uygulama, Aziz Mungo, Bakanlık, Gringotts, bir eczacı, bir asa yapımcısı, Üç Süpürge ve Hogwarts personeli.

Spell-Box tarzındaki yeni sayfaları için [sb-ui](/modules/sb-ui) çalışmalı. Bu modül ondan sonra başlar.

## İşin

`/job` ile İşin sayfasını açarsın. Mesaiye başlayıp bitirebilir, maaşını, sonraki ödemeye kalan süreyi ve iş yerindeki rütbeleri görebilirsin. Mesaideyken HUD takibi de durumunu ve maaşa kalan süreyi gösterir.

`/duty` sohbetten de çalışır. İşin yoksa (varsayılan durum) bir uyarı alırsın ve mesaiye başlayamazsın.

## İş panosu

`jobs.json` içinde `"open": true` olarak işaretlenen işler Bakanlığın iş panosuna (`/jobs`) başlangıç rütbesi ve maaşı yazılı parşömenlerle asılır. Her ilan şartları karşılayıp karşılamadığını ve neyin eksik olduğunu gösterir (S.B.D., F.B.S. veya seviye). Şartları karşılıyorsan ilandan veya `/applyjob` ile en alt rütbede işe başlayabilirsin.

Hazır kurulumda bunlar Devriye, Bakanlık, eczacı, asa yapımcısı ve Üç Süpürge. Seherbaz Ofisi, Aziz Mungo ve Gringotts patronları aracılığıyla işe alır.

## Bir iş yerini yönetmek

`isBoss` işaretli rütbeler ve her zaman en üst rütbe (Seherbaz Ofisi Başkanı, Üç Süpürge’nin Han Sahibi vb.) yöneticidir. Sunucunun `jobs.json` dosyasında işaret unutulsa bile en üst rütbe işe alabilir, işten çıkarabilir ve terfi verebilir. Açılışta konsol bu işleri birer kez bildirir, istersen işareti eklersin.

Patron olarak `/boss` ile çalışanlar sayfasını açarsın. Şehirde olmayanlar dahil tüm ekibi, kimlerin mesaide olduğunu ve diğerlerinin en son ne zaman görüldüğünü görürsün. Astlarını terfi ettirebilir, rütbelerini düşürebilir, iki kez onaylayarak işten çıkarabilir veya şehirdeki birini işe alabilirsin.

Diğer oyuncunun önüne kabul veya ret için teklif çıkar. Göndermeden önce şartlar denetlenir ve patrona eksikler tek tek bildirilir. Seherbaz Ofisi Başkanı bile F.B.S. notları olmayan birini işe alamaz. Kişi başına aynı anda tek açık teklif olabilir.

### Şehir dışında olan çalışanlar

Patronlar şehirde olmayanları da çalışanlar sayfasından veya vatandaş kimliğiyle `/promote` ve `/fire` kullanarak yönetebilir. Değişiklik **çalışan defterinde** bekler ve bir sonraki girişte uygulanır. Bir baykuş kimin yaptığını bildirir. Terfi mesaiyi kesmez.

Çalışan defteri, ilk açılışta oluşturulan `sb_jobs_roster` tablosudur. Ayar gerektirmez.

## Maaşlar

- Her `paycheckMinutes` dakikada bir ödenir (varsayılan 15).
- Tutar, karakterin `jobs.json` içindeki rütbesinin `pay` değeridir.
- Hesap dökümünde bir satırla birlikte Gringotts kasasına yatar.
- `dutyRequired` olan meslekler yalnızca görevdeyken öder. `/duty` bunu açıp kapatır.

Öğrencilere maaş ödenmez. Onun yerine okuldan [harçlık](/modules/sb-school#config) alırlar.

## Config

`config/jobs.json` (`sb-core`'daki meslek listesi değil, `sb-jobs` içindeki) tek bir ayara sahip:

| Ayar | Varsayılan | Ne yapar |
| --- | --- | --- |
| `paycheckMinutes` | `15` | Maaşların ne sıklıkla ödendiği. |

## Komutlar

| Komut | Kim |
| --- | --- |
| `/job` | İş, maaş ve mesai sayfasını açar. |
| `/duty` | İşi olan mezunlar mesaiye başlar veya mesaiyi bitirir. |
| `/jobs` | Bakanlığın iş panosunu açar. |
| `/applyjob <job>` | Mezunlar: panodaki bir işe kaydol. |
| `/quitjob` | İstifanı ver. |
| `/boss` | Patronlar için çalışanlar sayfasını açar. |
| `/hire <id>` | Patronlar şehirdeki birine iş teklif eder. |
| `/promote <id or citizen id> <grade>`, `/fire <id or citizen id>` | Patronlar vatandaş kimliğiyle şehir dışındaki çalışanlara da ulaşır. |
| `/setjob <id> <job> <grade>` | `admin.jobs` |
| `/setgang <id> <gang> <grade>` | `admin.jobs` |

## Geliştiriciler için

```ts
import { getJobs } from '@spellbox/sdk';

const jobs = getJobs();

jobs?.apply(player, 'three_broomsticks');   // a Result
jobs?.quit(player);
await jobs?.hire(boss, target);             // resolves once they've answered the offer
jobs?.setGrade(boss, target, 1);
jobs?.fire(boss, target);
jobs?.payday();                             // run one round of wages right now

// New in 0.2.35 (not on the SDK's type yet, see the API page)
jobs?.isBoss(player);                       // runs their workplace?
await jobs?.manage(boss, 'AB12CD34', { grade: 2 });   // in town or not
await jobs?.open(player, 'board');          // 'job', 'board' or 'staff'
jobs?.nextPayday();                         // ms until the next wages
```

Bir mesleği değiştirmek çekirdeğin `player:jobChanged` olayını, göreve başlamak ya da görevden çıkmak da `player:dutyChanged` olayını tetikler. Daha fazlası [meslekler API sayfasında](/api/jobs).

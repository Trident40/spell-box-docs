---
source: a7c2cd8c71
---

# sb-jobs

<div class="api-meta"><span class="tag server">Sunucu</span></div>

Göreve başlamak ve maaş almak. Birkaç dakikada bir, maaşlı bir mesleği olan herkesin maaşı Gringotts kasasına yatar. `dutyRequired` olan meslekler yalnızca görevdeyken öder.

Mesleklerin kendisi `sb-core`'un `jobs.json` dosyasında durur, böylece her resource aynı listeyi görür. Nasıl tanımlandıklarını [Meslekler ve çeteler](/core/jobs-and-gangs) anlatıyor. Bu modül ise bir meslekle *yaptığın* her şey.

Varsayılan set tam anlamıyla büyücülük dünyasına ait: Seherbaz Ofisi, Sihirli Yasa Uygulama, Aziz Mungo, Bakanlık, Gringotts, bir eczacı, bir asa yapımcısı, Üç Süpürge ve Hogwarts personeli.

## İş panosu

`jobs.json` içinde `"open": true` olarak işaretlenen meslekler Bakanlık İş Panosu'na (`/jobs`) çıkar. Şartları karşılayan herkes `/applyjob` ile en düşük rütbeden kaydolabilir.

Hazır kurulumda bunlar Devriye, Bakanlık, eczacı, asa yapımcısı ve Üç Süpürge. Seherbaz Ofisi, Aziz Mungo ve Gringotts patronları aracılığıyla işe alır.

## Bir iş yerini yönetmek

Her mesleğin `isBoss` olarak işaretli bir en üst rütbesi var: Seherbaz Ofisi Başkanı, Üç Süpürge'nin Han Sahibi ve diğerleri. Bir sunucunun kendi `jobs.json` dosyası birini işaretlemeyi unutursa en üst rütbe yine de patron olur, böylece her iş yerinde her zaman işe alabilecek, kovabilecek ve terfi ettirebilecek biri olur.

Patronlar `/boss` alır: şehirdeki personelini gösteren bir menü. Oradan birini kendi rütbelerinin altındaki herhangi bir rütbeye terfi ettirebilir ya da indirebilir, işten çıkarabilir veya yeni birini işe alabilirler.

Bir iş teklifi diğer oyuncunun önüne kabul ya da reddetmesi için çıkar, yani kimse sürpriz bir şekilde işe alınmaz. Mesleğin şartları da yine geçerlidir: Seherbaz Ofisi Başkanı bile F.B.S. notları olmayan birini işe alamaz.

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
| `/job` | İşin ve maaşın. |
| `/duty` | Mezunlar: göreve başla ya da görevden çık. |
| `/jobs` | Bakanlık İş Panosu. |
| `/applyjob <job>` | Mezunlar: panodaki bir işe kaydol. |
| `/quitjob` | İstifanı ver. |
| `/boss` | Patronlar: personelini yönet. |
| `/hire <id>`, `/promote <id> <grade>`, `/fire <id>` | Patronlar. |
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
```

Bir mesleği değiştirmek çekirdeğin `player:jobChanged` olayını, göreve başlamak ya da görevden çıkmak da `player:dutyChanged` olayını tetikler. Daha fazlası [meslekler API sayfasında](/api/jobs).

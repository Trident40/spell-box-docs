---
source: 61d3f1204f
---

# Meslekler ve çeteler

Meslek ve çete listeleri çekirdekte durur, böylece her resource aynılarını görür. Bir meslekle *ne yaptığın* (maaşlar, görev, işe alım) ise [`sb-jobs`](/modules/sb-jobs).

## Bir meslek

Meslekler `sb-core/config/jobs.json` içinde. İşte Seherbaz Ofisi:

```json
"auror": {
  "label": "Auror Office",
  "dutyRequired": true,
  "requires": {
    "stage": "graduate",
    "newts": { "defence": "E", "charms": "E", "potions": "E", "transfiguration": "E" }
  },
  "grades": {
    "0": { "label": "Trainee Auror", "pay": "30g" },
    "1": { "label": "Auror", "pay": "50g" },
    "2": { "label": "Senior Auror", "pay": "70g" },
    "3": { "label": "Head of the Auror Office", "pay": "100g", "isBoss": true }
  }
}
```

| Alan | Anlamı |
| --- | --- |
| `label` | Oyuncuların gördüğü ad. |
| `grades` | Rütbeler, `0`'dan başlayarak numaralı. Her birinin bir `label`'ı, maaş başına `pay` tutarı ve isteğe bağlı olarak `isBoss` değeri var. |
| `requires` | Bir karakterin bu mesleğe girebilmesi için gerekenler. İsteğe bağlı. |
| `dutyRequired` | Yalnızca görevdeyken maaş alırlar. |
| `open` | Bakanlık İş Panosu'nda listelenir, yani şartları karşılayan herkes 0. rütbeden kaydolabilir. |

::: tip En üst rütbe her zaman patrondur
Her meslek ve çetenin (varsayılan `unemployed` ve `none` hariç) bir patronu vardır, böylece her zaman işe alabilecek, işten çıkarabilecek ve terfi ettirebilecek biri olur. En yüksek rütbe `isBoss` olarak işaretlenmemişse sb-core onu açılışta işaretler ve konsolda bunu söyler. Daha alt rütbeleri de patron yapabilirsin.
:::

## Şartlar

Okulun karşılığını verdiği yer burası. Bir meslek (ya da çete) bunların herhangi bir karışımını isteyebilir:

| Şart | Örnek | Anlamı |
| --- | --- | --- |
| `stage` | `"graduate"` | Öğrenciler başvurmasın. |
| `newts` | `{ "defence": "E" }` | Listelenen her derste en az bu F.B.S. notu. |
| `owls` | `{ "potions": "A" }` | Aynısı, S.B.D. için. |
| `minYear` | `5` | Öğrenci rolleri için: en az bu sınıf. |
| `house` | `["Slytherin"]` | Yalnızca bu binalar. |
| `level` | `20` | [sb-leveling](/modules/sb-leveling)'den gelen en az bu seviye. O olmadan herkes 1. seviye sayılır. |

Notlar en iyiden en kötüye **O, E, A, P, D, T** sırasıyla gider. O, E ve A geçer not. "En az E", O ya da E demektir.

Bir karakter şartları karşılamadığında `setJob` reddeder ve sebebini ona gösterebileceğin sözcüklerle söyler:

```ts
const result = player.setJob('auror', 0);
// { ok: false, reason: 'You need at least E in your Defence Against the Dark Arts N.E.W.T.' }
if (!result.ok) player.notify(result.reason, 'error');
```

Kontrol çekirdekte yaşar, yani kim sorarsa sorsun geçerlidir: iş panosu, işe alan bir patron, bir ekip komutu ya da senin resource'un.

## Bir meslek atamak

```ts
player.setJob('healer', 1);   // a Result
player.setDuty(true);
player.data.job;
// { name: 'healer', label: "St Mungo's Hospital...", grade: 1, gradeLabel: 'Healer',
//   pay: 22185, onDuty: true, isBoss: false }
```

Sunucunun geri kalanı tepki verebilsin diye `player:jobChanged` ve `player:dutyChanged` tetiklenir:

```ts
sb.on('player:jobChanged', (player, job, previous) => {
  if (job.name === 'auror') player.items.add('auror_badge', 1);
  if (previous.name === 'auror') player.items.remove('auror_badge', 1);
});
```

Herkesin her zaman bir mesleği vardır. Varsayılan `unemployed`'dır ve istifa etmek ya da kovulmak seni oraya götürür. Hangi mesleğin varsayılan olacağını `core.json` içindeki `jobs.default` ile değiştirebilirsin.

## Hazır gelen meslekler

| Meslek | Panoda mı? | Gerekenler |
| --- | --- | --- |
| Seherbaz Ofisi | Patron işe alır | Karanlık Sanatlara Karşı Savunma, Tılsım, İksir ve Biçim Değiştirme F.B.S.'lerinde E |
| Sihirli Yasa Uygulama Devriyesi | Evet | Mezun |
| Aziz Mungo | Patron işe alır | İksir ve Bitkibilim F.B.S.'lerinde E |
| Sihir Bakanlığı | Evet | Mezun |
| Gringotts Büyücü Bankası | Patron işe alır | Aritmansi S.B.D.'sinde A |
| Eczacı | Evet | İksir S.B.D.'sinde A |
| Asa Yapımcısı | Evet | Tılsım F.B.S.'sinde A |
| Üç Süpürge | Evet | Mezun |
| Hogwarts Personeli | Patron işe alır | Mezun |

## Çeteler

Çeteler tıpkı meslekler gibi çalışır, sadece maaş yoktur. `gangs.json` içinde dururlar, rütbeleri ve bir patronları vardır ve şartları olabilir. Spell-Box hiç çeteyle gelmez, çünkü bir "çete"nin ne olduğu tamamen sunucuna bağlı: bir düello kulübü, bir safkan cemiyeti, Knockturn Yolu'ndan çalışan bir kaçakçılık şebekesi.

```json
"knockturn_runners": {
  "label": "The Knockturn Runners",
  "requires": { "stage": "graduate" },
  "grades": {
    "0": { "label": "Lookout" },
    "1": { "label": "Runner" },
    "2": { "label": "Fence", "isBoss": true }
  }
}
```

```ts
player.setGang('knockturn_runners', 0);
sb.on('player:gangChanged', (player, gang, previous) => { /* ... */ });
```

Bir karakterin aynı anda bir mesleği ve bir çetesi olabilir.

## Listeleri okumak

```ts
sb.jobs.get('auror');   // the definition
sb.jobs.all();
sb.jobs.default;        // 'unemployed'
sb.gangs.all();
```

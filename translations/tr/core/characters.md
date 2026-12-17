---
source: 28c8d38c4b
---

# Karakterler

Karakter, bir oyuncunun gerçekten oynadığı şeydir. Bir hesabın birkaç karakteri olabilir (varsayılan olarak üç, `characters.maxCharacters` değerini artırırsan ona kadar).

## Vatandaş kimliği

Her karakterin `AB12CD34` gibi sekiz karakterlik kalıcı bir **vatandaş kimliği** vardır. Asla değişmez ve asla yeniden kullanılmaz.

Kendi tablolarına koyacağın kimlik budur. Oturum numarası değil, `source` da değil: ikisi de bir bağlantıya aittir ve sonradan başka biri anlamına gelir.

```ts
const player = sb.getPlayer(source);            // by connection
const same = sb.getPlayerByCitizenId('AB12CD34'); // by character, if they're in play

// Works whether they're online or not
const who = await sb.characters.lookup('AB12CD34');
// -> { citizenId: 'AB12CD34', name: 'Hermione Granger', stage: 'graduate' }
```

## Bir karakter nelerden oluşur

`player.data` onlarla ilgili her şeydir. Salt okunurdur; bir şeyi değiştirmek için oyuncu üzerindeki metotları kullanırsın.

| Alan | İçinde ne var |
| --- | --- |
| `citizenId` | Kalıcı karakter kimliği. |
| `accountId` | Karakterin sahibi olan hesabın Spell-Box kimliği. |
| `source` | Şu anki bağlantısı. |
| `charinfo` | Ad ve soyad, doğum tarihi, cinsiyet, uyruk. |
| `stage` | `'student'` ya da `'graduate'`. Aşağıya bak, çok önemli. |
| `school` | Bina, sınıf, dersler, geçilen dersler, S.B.D. ve F.B.S. sonuçları, bina puanları, okul rolleri. Ömür boyu saklanır. |
| `job` / `gang` | Ad, etiket, rütbe, maaş, görevde mi, patron mu. |
| `money` | `purse` ve `gringotts`, Knut cinsinden. |
| `items` | Çantası, slot slot. |
| `metadata` | Resource'larının hatırlamak istediği her şey için bir torba. |
| `appearance` | Görünüşü: yüz, saç, ten, ses. |

Her birinin tam yapısı [tipler sayfasında](/api/types#playerdata).

## Öğrenci ya da mezun

Bu, tüm framework'ün üzerine kurulu olduğu fikir. Her karakter iki evreden birindedir:

- **`student`**: Hogwarts'ta. Bir binası, bir sınıfı ve dersleri var. Üzerinde bir kese taşır ama henüz kasası yoktur.
- **`graduate`**: okuldan ayrılmış. Meslekler, maaşlar, banka ve iş panosu açılır.

Pek çok şey evreyi senin yerine kontrol eder. Komutlar `studentsOnly` ya da `graduatesOnly` olabilir. Meslekler `stage: 'graduate'` şartı koyabilir. Bir öğrencinin kasasına ödenen para onun yerine kesesine düşer.

```ts
if (player.data.stage === 'student') {
  player.notify(`Shouldn't you be in ${player.data.school.house} tower by now?`);
}
```

Birinden diğerine geçiş mezuniyettir ve onu [`sb-school`](/modules/sb-school) halleder. Okul sicili sonrasında da karakterde kalır; bir mesleğin yıllar sonra F.B.S. notlarını isteyebilmesi bu sayede.

## Bir karakteri değiştirmek

Her değişiklik bir metottan geçer. Her biri istediğin şeyi doğrular, karakteri günceller, istemcisini senkronize eder ve bir olay tetikler.

```ts
player.money.add('purse', coins(5), 'found it down the back of a sofa');
player.items.add('chocolate_frog', 3);
player.setJob('auror', 0);     // { ok: false, reason: 'You need at least E in your Defence...' }
player.setDuty(true);
player.metadata.set('quidditch:position', 'seeker');
player.notify('Welcome to the team!', 'success');
```

Geçerli bir sebeple reddedilebilecek metotlar bir `Result` döndürür: ya `{ ok: true }` ya da `{ ok: false, reason }`. Buradaki `reason` oyuncunun okuyacağı şekilde zaten yazılmıştır. Yani şunu yapabilirsin:

```ts
const result = player.setJob('healer', 0);
if (!result.ok) player.notify(result.reason, 'error');
```

Çağırabileceğin her şey [oyuncu API sayfasında](/api/player).

## Metadata: bir karakter hakkında kendi notların

`metadata`, resource'unun kendi tablosuna ihtiyaç duymadan bir karakter hakkında bir şeyler hatırladığı yerdir. Karakterle birlikte kaydedilir.

```ts
player.metadata.set('ollivanders:wand', 'wand_holly');
const wand = player.metadata.get<string>('ollivanders:wand');
```

Anahtarlarının başına resource'unun adını koy ki iki resource aynı anahtar için asla kavga etmesin. Büyük bir şey ya da çok sayıda karakter üzerinde sorgulaman gereken bir şey için onun yerine [kendi tablonu](/build/database) oluştur.

## Görünüş

Her karakter [aynada](/modules/sb-characters#the-looking-glass) yapılmış kendi yüzünü, saçını, tenini ve sesini saklar. `sb-core`, karakter her oynandığında görünüşü geri yükler.

Kıyafetler görünüşün parçası değildir. Onlar karakterin teçhizatından gelir, böylece bir görünüş kimseye bedava cüppe veremez.

Görünüş kod üzerinden değişir; bir berber, bir ayna ya da etkisi geçen bir Çok Özlü İksir için istediğin de tam olarak budur:

```ts
const look = player.appearance.get();
if (look) {
  player.appearance.set({ ...look, presets: { ...look.presets, hairStyle: 'HairFemale040' } });
}
```

`sb-core` her görünüşü kaydetmeden önce temizler, böylece bir istemciden gelen çöp asla veritabanına ulaşmaz.

::: info Oyunun bildirdiği değişiklikleri korumak
Varsayılan olarak bir görünüş yalnızca `appearance.set` ile değişir. Oyunun kendisinin bildirdiği değişiklikleri korumayı tercih edersen `core.json` içinde `characters.keepGameLookChanges` değerini `true` yap. Kapalı olmasının sebebi, aksi halde kurcalanmış bir istemcinin kendi yüzünü kalıcı olarak yeniden yazabilmesi.
:::

## Yaşam döngüsü ve nerelere bağlanabileceğin

| An | Olay | Ne için iyi |
| --- | --- | --- |
| Giriş yapıldı, henüz karakter yok | `account:connected` | Kendi karakter ekranını göstermek |
| Bir karakter az önce oluşturuldu | `character:created` | Hoş geldin baykuşları, tek seferlik kurulum |
| Bir karakter oyuna girdi | `player:loaded` | Neredeyse her şey: durumu geri yüklemek, onları selamlamak |
| Bir karakter oyundan çıktı | `player:unloaded` | Takip ettiğin her şeyi toparlamak |

Yepyeni bir karakterin neyle başlayacağını değiştirmek ya da bir karakteri reddetmek için bir oluşturma hook'u kullan. Karakter kaydedilmeden önce çalışır:

```ts
sb.characters.onCreate((draft, input) => {
  if (input.lastName.toLowerCase() === 'voldemort') return 'We do not say that name here.';
  draft.items.push({ slot: 1, name: 'chocolate_frog', count: 3, metadata: {} });
  return draft;
});
```

Karakteri o mesajla reddetmek için bir string döndür. Aksi halde taslağı döndür. O `return draft` önemli, çünkü resource'una bir kopya verilir.

Tüm bunların ekranları [`sb-characters`](/modules/sb-characters). Altındaki mantık (`sb.characters.list / create / select / remove / logout`) çekirdekte; kuralları yeniden yazmadan [ekranları değiştirebilmenin](/build/replacing-a-module) sebebi de bu.

---
source: df2e82dcb0
---

# sb-ministry

Cisimlenme, süpürge ve ticaret izinlerini düzenleyin ve denetleyin. sb-ministry kaynağını sb-core ve sb-ui sonrasında başlatın. Bakanlık mesleği ve sb-jobs içindeki /boss korunur. Hızlı menü isteğe bağlıdır, varsayılan tuş yoktur.

## Ruhsatlar

- `/licences` — Durumu ve UTC tarihlerini görün. Süre dolunca yenileyin. Öğrenciler süpürge ruhsatı alabilir, diğerleri mezuniyet gerektirir. Eşyalar belge yerine geçmez.
- `/ministry` — Görevde 1. rütbeden itibaren başka bir başvuru sahibi ve tür seçin. Aynı bölge ve dünyada üç metre içinde kalın. Başvuran görevliyi, ücreti ve süreyi görür, 60 saniyede kabul eder. Kayıt hatasında ücret iade edilir. 2. rütbeden itibaren yazılı gerekçeyle geri alınabilir ve sahibine bildirilir. Müdür tüm rütbe eşiklerini karşılar.
- `/checklicences <sessionId>` — Kayıt yetkili görevli seherbaz yakındaki kişinin tür, durum ve bitiş bilgilerini izinsiz denetleyebilir. Sahibine bildirim gider. sb-auror gerekir ve sb-3rdeye kullanılabilir.

| Ruhsatlar | Öde ve kabul et | gün | graduatesOnly |
| --- | --- | --- | --- |
| Cisimlenme ruhsatı | 1g | 365 | true |
| Süpürge ruhsatı | 5s | 90 | false |
| Ticaret izni | 10s | 90 | true |

## Yazılı cisimlenme sınavı

Hedef, kararlılık ve dikkat üzerine karışık sırada üç soru sorulur. Üçü de doğru olmalıdır. Başarısızlık ücretsizdir. İki dakika sonra tekrar deneyin. Başarı 30 dakika boyunca belge düzenlenene kadar geçerlidir. Yenileme de aynıdır.

## config/ministry.json

```json
{
  "job": "ministry",
  "issueGrade": 1,
  "revokeGrade": 2,
  "requireDuty": true,
  "reachCm": 300,
  "offerSeconds": 60,
  "account": "purse",
  "exam": { "pass": 3, "cooldownSeconds": 120, "validMinutes": 30 },
  "types": {
    "apparition": { "fee": "1g", "days": 365, "graduatesOnly": true },
    "broom": { "fee": "5s", "days": 90, "graduatesOnly": false },
    "trade": { "fee": "10s", "days": 90, "graduatesOnly": true }
  }
}
```

İlk açılış dosya ve tabloları oluşturur, ayarları korur. Rütbe, görev, cm cinsinden uzaklık, saniye cinsinden süre, hesap (purse veya gringotts), negatif olmayan ücretler, pozitif tam günler ve 1–3 arası geçme puanı ayarlanabilir. Geçmiş ve gerekçeler saklanır.

## API

İsteğe bağlı dışa aktarım eşzamanlıdır. Yüklenene kadar has false döndürür ve list boştur. list süresi dolmuş ve geri alınmış belgeleri de içerir. Diğer modüller has ile denetler. Yeni uçuş veya yolculuk denetimi yoktur.

```ts
import { getMinistry, waitForSpellBox } from '@spellbox/sdk';

const sb = await waitForSpellBox();
const ministry = getMinistry();
const allowed = ministry?.has(player, 'broom') ?? false;
const papers = ministry?.list(player) ?? [];
ministry?.open(player);

sb.on('ministry:exam', (citizenId, passed) => {});
sb.on('ministry:issued', (holder, record) => {});
sb.on('ministry:revoked', (citizenId, kind, recordId) => {});
```

- `LicenceKind` → `apparition`, `broom`, `trade`
- `Licence` → `id`, `citizenId`, `kind`, `issuerId`, `issuedAt`, `expiresAt`, `revokedAt` (Unix, ms)
- SQL → `sb_ministry_licences`, `sb_ministry_current`, `sb_ministry_tests`

---
source: df28137f50
---

# sb-mirrors

<div class="api-meta"><span class="tag server">Sunucu</span><span class="tag client">İstemci</span></div>

Öğrenciler ve mezunlar aynayı çantadan, hızlı menüden veya `/mirror` komutuyla açabilir. **Yalnızca yazı. Ses camdan geçmez.**

## Çift yönlü ayna

sb-mirrors kaynağını sb-core ve sb-ui sonrasında, varsa sb-shops öncesinde başlatın. İlk açılışta ayarlar ve tablolar oluşturulur. Mevcut tanımlar önceliklidir. Ayna bir yer kaplar, 250 g ağırlığındadır ve kullanımdan sonra kalır. admin.items yetkisiyle `/giveitem 7 two_way_mirror 1` kullanın. Satış için `catalogues.hogwarts_kitchens.items` (`sb-shops/config/shops.json`) içine şu satırı ekleyip stoğu yenileyin.

```json
"two_way_mirror": "1g"
```

## Kişiler

- `/mirror add <citizenId>` — Camın altındaki adresi özel takma adla kaydedin. İsmi gelen iletiden veya karşılıklı paylaşımdan öğrenirsiniz. Geri okuyla takma adı değiştirin.
- `/mirror exchange <sessionId>` — İki tarafta da ayna olmalı. 30 saniye içinde kabul edildiğinde aynı dünyada ve bölgede en fazla üç metre uzakta olmalısınız.

**Yazışmalar**

Adresi seçip iletiyi mühürleyin. Çevrimdışı alıcıyı da bekler. Yalnızca açılan sayfadaki gelen iletiler okundu sayılır. Sayfa başına 25 satır gösterilir. Yanıtlamak için birini seçin.

Yalnızca sizi kaydetmiş, aynası olan çevrimiçi alıcıda çalar. Denetimler serbest kalır. Kişi başına tek görüşme yapılır. Esc görünümü kapatır. Çıkış veya aynanın kaybı görüşmeyi bitirir.

- `/mirror answer` — Yanıtla
- `/mirror decline` — Reddet
- `/mirror end` — Bitir

Kişiyi silmek engeli kaldırmaz. Engel görüşmeyi sonlandırır ve kaldırılana kadar iki yönde iletişimi keser. Geçersiz adres aynı uyarıyı verir.

Yerel saat. Başlangıçta tuş atanmamıştır. Denetimlerden değiştirmek ve sb-menu içinde görmek için key değerini girin. Hızlı menü her zaman çalışır.

## config/mirrors.json

```json
{
  "item": "two_way_mirror",
  "key": "",
  "reachCm": 300,
  "exchangeSeconds": 30,
  "ringSeconds": 25,
  "callMinutes": 15,
  "messageChars": 240,
  "messagesPerMinute": 12,
  "callsPerMinute": 4,
  "contactLimit": 80,
  "inboxLimit": 200,
  "retentionDays": 30
}
```

Eşya ve tuş için küçük harf, sınırlar için pozitif tam sayı kullanın. Mesafe cm, paylaşım ve zil saniye, görüşme dakika cinsindendir. Satır başına karakter, dakika başına ileti ve arama sınırı vardır. Kişiler ve engeller ortak sınırı kullanır. Yalnızca okunmamış iletiler yer kaplar ve süresiz saklanır. Kutu doluysa gönderen uyarılır. Okunduktan retentionDays gün sonra iki taraftan silinir. Başlangıçta ve her dakika denetlenir.

Görüşmeler sona erer. Kişiler ve iletiler saklanır. `sb_mirrors_contacts` · `sb_mirrors_lines`

## API · Sunucu

İsteğe bağlı dışa aktarım vatandaş kimlikleriyle anlık kopya döndürür. Olaylar ileti metnini içermez.

```ts
import { getMirrors, waitForSpellBox } from '@spellbox/sdk';

const sb = await waitForSpellBox();
const mirrors = getMirrors();
mirrors?.open(player);    // Result
mirrors?.current(player); // MirrorCall | undefined
mirrors?.end(player);     // Result

sb.on('mirrors:ringing', call => {});
sb.on('mirrors:connected', call => {});
sb.on('mirrors:ended', (call, reason) => {});
sb.on('mirrors:delivered', (recipientId, lineId) => {});
```

- `MirrorCall` → `id`, `caller`, `callee`, `phase`, `expiresAt` (Unix, ms)
- `reason` → `decline`, `timeout`, `hangup`, `unavailable`, `stop`

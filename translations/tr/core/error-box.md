---
source: 74ae856ccf
---

# Hata kutusu

Bir betik bozulduğunda kimse tahmin yürütmek zorunda kalmamalı. Spell-Box hatayı oyuncuya hemen, sol üst köşede kırmızı bir kutuda gösterir ve ona her şeyi tek tıkla kopyalayıp sana göndermenin bir yolunu verir.

<img src="/img/error-boxes.jpg" alt="Sol üst köşede kırmızı hata kutuları" loading="lazy">

Her kutu hangi resource'un bozulduğunu, nerede (bir istemci betiği, bir sunucu betiği ya da bir arayüz sayfası), hatayı ve `C-7K2M9Q` gibi kısa bir referansı söyler. Sunucu konsolun aynı hatayı aynı referansla yazdırır, böylece bir oyuncu "C-7K2M9Q" yapıştırabilir ve sen de onu bulabilirsin.

## Bir hatayı kopyalamak

Kutular fareyi asla almaz, yani oyunun önüne geçemezler. Birine tıklamak için oyuncu **F10**'a basar (ya da `/errors` yazar) ve hata kaydı açılır:

<img src="/img/error-log.jpg" alt="Bir hatası kopyalanmış, diğeri stack'ini gösteren hata kaydı" loading="lazy">

Bir hataya tıklamak, panosuna şuna benzer bir rapor kopyalar:

````
```
Spell-Box error report (C-7K2M9Q)
Where:   sb-inventory, client script (satchel)
Error:   TypeError: Cannot read properties of undefined (reading 'slot')
Seen:    4 times, first 2026-12-17 00:58:12, last 2026-12-17 00:59:40
Player:  session 4, SB-7KQ2MX, character CIT10293
Version: Spell-Box 0.2.28, ArcaneMP 1.18.2
Stack:
  at useItem (sb-inventory/dist/client.js:212:18)
  at Object.use (sb-inventory/dist/client.js:240:5)
```
````

Kod bloğu sayesinde Discord'a düzgünce yapıştırabilirsin. **Tümünü kopyala** günlükteki tüm hataları kopyalar, **Ayrıntılar** çağrı yığınını gösterir. **Esc** veya tekrar F10 günlüğü kapatır.

**↑** ve **↓** ile hatalar arasında dolaş, **Home** ve **End** ile ilk veya son hataya git. **Enter** seçili hatayı kopyalar, **→** ve **←** ayrıntıları gösterir veya gizler. Oyuncular tuşu Kontroller altında sunucunun adını taşıyan bölümden değiştirebilir. Günlük açıkken duraklatma menüsü devre dışı kalır, yani Esc yalnızca günlüğü kapatır.

## Neler yakalanır

Her `sb-*` resource'undaki her şey, senin hiçbir şey yapmana gerek kalmadan:

| Nerede | Ne |
| --- | --- |
| İstemci betikleri | `console.error` ile loglanan her şey, hata fırlatan ya da reddeden `Events.on` handler'ları, hata fırlatan zamanlayıcılar. |
| Arayüz sayfaları | `@spellbox/ui-kit` üzerine kurulu herhangi bir sayfadaki betik hataları ve yakalanmamış promise reddleri. |
| Sunucu betikleri | Komutlar, callback'ler, `sb.on` dinleyicileri, `sb.every` zamanlayıcıları, `sb.logger(...).error` ile loglanan her şey ve hiçbir şeyin yakalamadığı hatalar. |

Bir oyuncuya ait sunucu hatası (komutu bozuldu, callback'i başarısız oldu) o oyuncuya gider. Kimseye ait olmayan bir hata, örneğin bir zamanlayıcıdaki, çevrimiçi ekibe gider.

Kendi resource'ların tek satırla katılabilir. Aşağıdaki [kendi hatalarını yakalamak](#your-own-resources) kısmına bak.

## Gürültüyü azaltmak

- Aynı hata tekrar olursa yirmi kutu değil, üzerinde sayaç olan aynı kutu olur (`×20`).
- Kutular `fadeSeconds` sonra (varsayılan 12) solar. Alttaki ince bir çizgi ne kadar kaldığını gösterir.
- Aynı anda yalnızca `maxOnScreen` kutu (3) gösterilir, en yenisi üstte. Eskiler hâlâ kayıtta.
- Konsol bir hatayı en fazla dakikada bir yazdırır, sonra kaç kez daha olduğunu söyler.
- Bir istemci saniyede ancak belli sayıda hata gönderebilir ve aynısını asla dakikada iki kereden fazla göndermez.

## Oyuncuların asla görmedikleri

Hatalar, sunucunun dışındaki kimsenin okumaması gereken şeyler taşıyabilir, bu yüzden iki katman var.

**Sunucu hataları oyuncular için özetlenir.** Varsayılan olarak ekipten olmayan bir oyuncu referansla ve bozulan komutla birlikte "Sunucuda bir şeyler ters gitti" görür, asla hata metnini ya da stack'i değil. Ekip, ve sen, asıl hatayı görürsünüz.

**Bir oyuncunun gördüğü her şey temizlenir.** Sunucu klasör yolları resource'a kadar kısaltılır (`sb-core/dist/server.js:120`); şifreler, token'lar, bağlantı dizeleri (`mysql://user:pass@...`), saklanan hash'ler ve IP adresleri silinir. Bu ekip için de geçerli.

Temizlenmemiş tam hata yalnızca sunucu konsolunda bulunur.

## Ayarlar

`sb-core/config/core.json` içinde `errors` altında:

```json
"errors": {
  "enabled": true,
  "show": "everyone",
  "serverDetail": "staff",
  "serverErrorsToStaff": true,
  "logClientErrors": true,
  "fadeSeconds": 12,
  "maxOnScreen": 3
}
```

| Ayar | Varsayılan | Ne yapar |
| --- | --- | --- |
| `enabled` | `true` | Her şeyi açar ya da kapatır. |
| `show` | `"everyone"` | Kutuları ve kaydı kimin göreceği: `everyone`, `staff` (`admin.errors` iznine sahip oyuncular) ya da `off`. Konsolun yine her hatayı alır. |
| `serverDetail` | `"staff"` | Sunucu hatalarının asıl metnini kimin göreceği. `everyone` bunu temizlenmiş haliyle oyunculara da gösterir. |
| `serverErrorsToStaff` | `true` | Tek bir oyuncuya ait olmayan sunucu hataları çevrimiçi ekibe gider. |
| `logClientErrors` | `true` | Oyuncuların istemci ve sayfa hatalarını, kimde olduğuyla birlikte konsoluna yazdırır. |
| `fadeSeconds` | `12` | Bir kutunun ne kadar kalacağı, en fazla 600. `0` kayıt açılana kadar tutar. |
| `maxOnScreen` | `3` | Aynı anda ekrandaki kutu sayısı, 1 ile 8 arası. |

"Ekip", `admin.errors` izni demektir. Sahiplerde ve varsayılan `admin` rolünde bu izin var.

## Komutlar

| Komut | Kim | Ne yapar |
| --- | --- | --- |
| `/errors` | Herkes | Hata kaydını açar. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | Her şeyin çalıştığını görebilmen için zararsız bir test hatası oluşturur. Argümansız olarak üçünü de yapar. |
| `sberrors` | Sunucu konsolu | Referanslarıyla birlikte son 15 hata. |
| `sberrors <ref>` | Sunucu konsolu | Tek bir hata, stack'iyle birlikte eksiksiz. |

## Kendi resource'ların

**İstemci betikleri:** en üste tek bir satır.

```ts
import { catchErrors } from '@spellbox/sdk';
catchErrors('honeydukes');
```

Hataların artık `honeydukes` etiketiyle görünür. Kodunun nasıl çalıştığına dair hiçbir şeyi değiştirmez: hatalar tam önceki gibi fırlatılmaya devam eder. Yakaladığın ama yine de göstermek istediğin hatalar için bir fonksiyon döndürür:

```ts
const report = catchErrors('honeydukes');
report({ message: 'The shop had no stock list', context: 'shop' });
```

**Sayfalar:** sayfan `@spellbox/ui-kit` kullanıyorsa ve onu [`createManagedView`](/api/views-and-focus) ile açıyorsan, hataları zaten yakalanıyor.

**Sunucu betikleri:** komutlarındaki, callback'lerindeki ve `sb.on` dinleyicilerindeki hatalar senin yerine bildirilir; `sb.logger('honeydukes').error('restock failed', err)` ile logladığın her şey de. Geri kalan her şey için:

```ts
sb.errors.report(err, { source: player.source, context: 'restock' });
```

`source` ile o oyuncu görür. Olmadan ekip görür. Referansı döndürür.

O dosyada Spell-Box'ın API'sini kullanmıyor musun? SDK'daki `reportServerError('honeydukes', err)` aynısını yapar ve `sb-core` çalışmıyorsa hiçbir şey yapmaz.

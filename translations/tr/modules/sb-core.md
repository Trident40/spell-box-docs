---
source: a422737257
---

# sb-core

<div class="api-meta"><span class="tag">Zorunlu</span><span class="tag server">Sunucu</span><span class="tag client">İstemci</span></div>

Spell-Box'ın kalbi. Hesapları, karakterleri, parayı, eşyaları, meslek ve çete listelerini, izinleri ve veritabanını tutar ve diğer tüm `sb-*` resource'larının (ve seninkilerin) üzerine kurulduğu API'yi dağıtır.

Kendi başına yalnızca tek bir şey çizer, [hata kutusunu](/core/error-box), ve çok az oynanış ekler. Bu bilerek böyle: ekranlar, okul, maaşlar ve ekip araçları her biri kendi resource'unda yaşar, böylece istediğini değiştirebilirsin.

Her parçanın [Çekirdek nasıl çalışır](/core/overview) bölümünde kendi sayfası var. Bu sayfa hızlı başvuru.

## Ne yapar

- Her oyuncuya bir [Spell-Box hesabı](/core/accounts) ve bir oturum numarası verir, girişini kontrol eder.
- [Karakterleri](/core/characters) yükler, kaydeder ve oluşturur, onlarla ilgili kuralları uygular.
- [Parayı](/core/money) hareket ettirir ve her bir parayı kaydeder.
- [Eşya listesine](/core/items) ve her karakterin slotlarına sahiptir.
- [Meslek ve çete](/core/jobs-and-gangs) listelerine sahiptir ve şartları kontrol eder.
- [İzinleri](/core/permissions) kontrol eder.
- [Olay veri yolunu, callback'leri ve komutları](/core/events-and-callbacks) çalıştırır.
- [Fare ve klavyenin kimde olacağına](/core/focus-manager) karar verir.
- Her resource'tan gelen betik hatalarını [kopyalanabilir raporlu kırmızı bir kutuda](/core/error-box) gösterir.
- [Veritabanına](/core/database) bağlanır ve migration'ları çalıştırır.

## Config

`sb-core/config/` içinde dört dosya. Tüm ayrıntılar [config başvurusunda](/reference/config#sb-core).

| Dosya | İçinde ne var |
| --- | --- |
| `core.json` | Veritabanı, giriş ekranı, diller, hata kutusu, sunucu sayacı, karakter sınırları, başlangıç parası ve evresi, para hesapları, varsayılan meslek, roller ve sahipler. |
| `items.json` | Her eşya: etiket, ağırlık, üst üste binip binmediği ya da kullanılıp kullanılamadığı. |
| `jobs.json` | Meslekler, rütbeleri ve maaşları ve onlara girmek için gerekenler. |
| `gangs.json` | Mesleklerle aynı fikir, çeteler için. |

`sb-core` bunları, var olduktan sonra asla üzerine yazmaz. Birini bozarsan, sunucu başlarken hangi alanın yanlış olduğunu tam olarak söyler.

## Komutlar

| Komut | Kim | Ne yapar |
| --- | --- | --- |
| `/help` | Herkes | Kullanmana izin verilen her komut, her resource'tan. |
| `/id` | Herkes | Oturum numaran ve Spell-Box kimliğin. |
| `/me` | Karakteri olan herkes | Karakterine kısa bir bakış. |
| `/language [code]` | Herkes | Spell-Box'ın seninle konuşacağı [dili](/core/languages) seç. Giriş ekranında da çalışır. |
| `/sbaccount info\|unlock\|reset\|unlink <who>` | `admin.accounts` | [Hesap araçları](/core/accounts#staff-tools). |
| `/errors` | Herkes | [Hata kaydını](/core/error-box) açar. **F10** da aynısını yapar. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | [Hata kutusunun](/core/error-box) çalıştığını görmek için zararsız bir test hatası. |

### Sunucu konsolu

| Komut | Ne yapar |
| --- | --- |
| `spellbox save` | Kaydedilmemiş değişikliği olan aktif karakterleri hemen kaydeder, sayıyı ve süreyi bildirir. |
| `spellbox stats` | Aktif oyuncular, kayıt ve para günlüğü kuyrukları, tutulan hız sınırı sayaçları ve bellek kullanımı. |
| `spellbox players` | Oyunda kimlerin olduğunu oturum numaralarıyla listeler. |
| `sbaccount info\|unlock\|reset\|unlink <who>` | Oyundakiyle aynı hesap araçları. |
| `sbcheck [session]` | Oyuncuların oyunlarına [fare ve klavyelerinin kimde olduğunu](/core/focus-manager#when-a-cursor-does-get-stuck-sbcheck) sorar. |
| `sberrors [ref]` | Son [hatalar](/core/error-box) ya da tek bir hatanın tamamı. |

## Konsolda neler görürsün?

sb-core hataların yanında sunucu etkinliğini de kısaca kaydeder.

- Kime hangi karakterin yüklendiği, ne zaman çıktığı ve ne kadar oynadığı.
- Dakikalık kayıt yavaşladığında ve [her yavaş sorguda](/core/database#slow-queries) bir uyarı.
- Kapanışta kaç karakter kaydedildiği.
- [MySQL’e erişilemediğinde](/guide/troubleshooting#sb-core-says-it-can-t-log-in-to-mysql) veya bir geçiş başarısız olduğunda sorunun açık nedeni.

Geri çağrı geçersiz girdiyi konsolda kısa bir uyarıyla reddeder. Kırmızı hata kutusu açılmaz.

## Ne export eder

İki şey; SDK yardımcıları bunları senin için getirir:

| Export | Nerede | Nasıl alınır |
| --- | --- | --- |
| `core` | Sunucu | [`waitForSpellBox()` / `getSpellBox()`](/api/server) |
| `client` | İstemci | [`getSpellBoxClient()`](/api/client) |

## Tetiklediği olaylar

`account:connected`, `account:disconnected`, `character:created`, `player:loaded`, `player:unloaded`, `player:moneyChanged`, `player:jobChanged`, `player:gangChanged`, `player:dutyChanged`, `player:stageChanged`, `player:itemUsed`, `player:appearanceChanged` ve `player:languageChanged`. Her birinin argümanları [olaylar başvurusunda](/reference/events).

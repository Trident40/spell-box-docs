---
source: b258fa1f72
---

# Sunucu sayacı

Ana sayfadaki ve README'deki rozet, Spell-Box çalıştıran sunucuları sayar. İşte o sayının tam olarak nasıl oluştuğu ve sayıma nasıl dahil olmayacağın.

## Ne gönderiliyor

Günde yaklaşık iki kez `sb-core` sayaca küçük bir mesaj gönderir:

```json
{ "id": "3f9c0a7e5b1d48c2a6e0f4b9d2c7183a", "v": "0.2.28", "p": "11-50" }
```

| Alan | Nedir |
| --- | --- |
| `id` | `sb-core` ilk başladığında oluşturulan ve `resources/sb-core/data/install-id` içine kaydedilen rastgele bir kimlik. Sunucunla ilgili hiçbir şeye dayanmaz, yani ona kadar izi sürülemez. |
| `v` | Spell-Box sürümün. |
| `p` | Şu an kabaca kaç oyuncu olduğu: `0`, `1-10`, `11-50`, `51-100`, `101-250` ya da `250+`. Asla tam sayı değil, asla kim olduğu değil. |

Hepsi bu. Sunucu adı yok, adres yok, oyuncu adları yok, config yok, veritabanından hiçbir şey yok. Sayaç IP adreslerini de tutmaz. Her kimlik, yaklaşık bir gün sessiz kaldıktan sonra basitçe unutulur, yani sayı "son bir günde görülen sunucular" demektir.

İlk mesaj açılıştan birkaç dakika sonra gider, sonra yaklaşık her 12 saatte bir. Sayaca ulaşılamazsa hiçbir şey olmaz ve debug seviyesinin üstünde hiçbir şey loglanmaz. Sunucun onu asla beklemez.

## Sayıma dahil olmamak

`resources/sb-core/config/core.json` içinde tek bir satır:

```json
"counter": { "enabled": false }
```

`sb-core`'u yeniden başlat, durur. Açıkken konsol bunu açılışta bir kez söyler, yani asla sürpriz olmaz.

`data/install-id` dosyasını istediğin zaman silebilirsin. Bir sonraki sefer yeni bir rastgele kimlik oluşturulur.

## Sayıları görmek

Herkes sürümler ve sunucu boyutlarıyla birlikte [canlı sayım sayfasına](https://spellbox-stats.spellbox.workers.dev/) bakabilir. Kod için:

- [`/count.json`](https://spellbox-stats.spellbox.workers.dev/count.json) sayıyı, ayrıca her sürümde ve her oyuncu aralığında kaç sunucu olduğunu verir.
- [`/badge`](https://spellbox-stats.spellbox.workers.dev/badge), [shields.io](https://shields.io/badges/endpoint-badge)'nun okuduğu biçimde rozettir.

Sürüm dağılımı, eski sürümlerin ne kadar süre desteklenmeye devam edeceğine karar vermeye yardımcı olur.

---
source: 147fec7e56
---

# sb-gringotts

<div class="api-meta"><span class="tag server">Sunucu</span></div>

Banka. Hogwarts'tan ayrıldıktan sonra bir kasan olur ve onu böyle kullanırsın.

Gişe için `/gringotts` yaz (bir menü: yatır, çek, para gönder, hesap dökümü) ya da komutları doğrudan kullan.

Gönderdiğin para, karşı taraf çevrimdışı olsa bile hemen onun kasasına düşer; buralardaysa bununla ilgili bir baykuş da alır. Goblinler havalelerden küçük bir pay alır, çünkü tabii ki alırlar.

## Havaleler nasıl çalışır

Bir **vatandaş kimliğine**, yani bir karakterin kalıcı kimliğine gönderirsin. Herkes kendininkini `/me` ile bulur.

```
/transfer AB12CD34 25g
```

- Ücret, tutarın üstüne, gönderenden alınır.
- İki taraf da hesap dökümünde bir satır görür.
- Karşı karakter yoksa ya da hâlâ kasası olmayan bir öğrenciyse, seninkinden hiçbir şey çıkmaz.

## Config

`config/gringotts.json`:

| Ayar | Varsayılan | Ne yapar |
| --- | --- | --- |
| `transferFee` | `0.01` | Goblinlerin havalelerden aldığı pay. `0.01` %1 demektir ve her zaman en az bir Knut'tur. Ücretsiz havaleler için `0`. |
| `maxTransfer` | `0` | Tek seferde gönderilebilecek en yüksek tutar, örneğin `"5000g"`. `0` sınır yok demektir. |

## Komutlar

Yalnızca mezunlar. Öğrencilerin henüz kasası yok.

| Komut | Ne yapar |
| --- | --- |
| `/gringotts` | Gişe menüsü. |
| `/deposit <amount>` | Keseden kasaya, örneğin `/deposit 5g 3s`. |
| `/withdraw <amount>` | Kasadan keseye. |
| `/transfer <citizen id> <amount>` | Birinin kasasına para gönder. |
| `/statement` | Son birkaç kasa hareketin. |

## Geliştiriciler için

```ts
import { coins, getGringotts } from '@spellbox/sdk';

const bank = getGringotts();

bank?.deposit(player, coins(5));
bank?.withdraw(player, coins(2, 8));
await bank?.transfer(player, 'AB12CD34', coins(25), 'rent for the flat above the Leaky Cauldron');
bank?.fee(coins(100));   // what the goblins would take on 100 Galleons
```

Her biri `{ ok: true, message }` ya da `{ ok: false, reason }` döndürür; ikisi de oyuncuya gösterilmeye hazır.

Çevrimdışı olabilecek birine kasadan kasaya havale *olmadan* ödeme yapmak için (maaşlar, bir dükkân satışı, bir para cezası) onun yerine çekirdeğin [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline) metodunu kullan. Daha fazlası [Gringotts API sayfasında](/api/gringotts).

---
source: 8359cc29a9
---

# sb-gringotts

<div class="api-meta"><span class="tag server">Sunucu</span><span class="tag client">İstemci</span></div>

Banka. Hogwarts'tan ayrıldıktan sonra bir kasan olur ve onu böyle kullanırsın.

Gişeyi açmak için `/gringotts` yaz veya komutları doğrudan kullan.

Gönderdiğin para, karşı taraf çevrimdışı olsa bile hemen onun kasasına düşer; buralardaysa bununla ilgili bir baykuş da alır. Goblinler havalelerden küçük bir pay alır, çünkü tabii ki alırlar.

Spell-Box tarzındaki gişe sayfası [sb-ui](/modules/sb-ui) gerektirir. Bu modülü sb-ui'dan sonra başlat.

## Gişe

`/gringotts` ile kasanı ve keseni yan yana görürsün. Sayfa açıkken maaşın, dükkân satışları ve arkadaşlarından gelen havaleler anında görünür. Üç sekme var.

- **Gişe** ile para yatırabilir veya çekebilirsin. Hazır tutarlar (1G, 10G, 50G, 100G, Tümü) arasından seçebilir, onaylamadan önce girdiğin tutarı kutunun altında okuyabilirsin (“5 Galleon, 3 Sickle”).
- **Havale** için kasa numarasını (vatandaş kimliği), tutarı ve istersen bir not gir. Makbuzda alıcıyı, cincücelerin ücretini ve kalan bakiyeni kontrol et. Sen mühürleyene kadar para gitmez. Son alıcılara tek tıkla ulaşabilirsin.
- **Hesap dökümü** son kasa hareketlerini tarihleri ve her işlemden sonraki bakiyeyle gösterir.

`/gringotts send` (veya `transfer`) ve `/gringotts statement` doğrudan ilgili sekmeyi açar.

## Havaleler nasıl çalışır

Bir **vatandaş kimliğine**, yani bir karakterin kalıcı kimliğine gönderirsin. Herkes kendininkini `/me` ile bulur.

```
/transfer AB12CD34 25g
```

- Ücret, tutarın üstüne, gönderenden alınır.
- İki taraf da hesap dökümünde bir satır görür.
- Karşı karakter yoksa ya da hâlâ kasası olmayan bir öğrenciyse, seninkinden hiçbir şey çıkmaz.
- Havale tek seferde tamamlanır. Diğer kasa kabul etmezse ücret dahil tüm tutar geri gelir.
- İlk işlem sürerken çift tıklamayla gönderilen aynı havale reddedilir.
- Tutarın sonuna eklediğin not iki hesap özetinde de görünür. Örneğin `/transfer AB12CD34 10g rent for May`.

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
| `/gringotts [send\|statement]` | Gişeyi istersen belirli bir sekmede açar. |
| `/deposit <amount>` | Keseden kasaya, örneğin `/deposit 5g 3s`. |
| `/withdraw <amount>` | Kasadan keseye. |
| `/transfer <citizen id> <amount> [note]` | Başkasının kasasına isteğe bağlı bir notla para gönderir. |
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

Her çağrı oyuncuya gösterebileceğin `{ ok: true, message }` veya `{ ok: false, reason }` döndürür. Yalnızca tam sayı cinsinden Knut kabul edilir.

Dışa aktarılan işlevler arasında `quote(player, to, amount)` (para göndermeden alıcı ve masraf), `statement(player, limit)` (en yeni hareketler başta) ve `open(player, tab)` (gişeyi açar) da var. [API sayfasına](/api/gringotts#quote) bak.

Çevrimdışı olabilecek birine kasadan kasaya havale *olmadan* ödeme yapmak için (maaşlar, bir dükkân satışı, bir para cezası) onun yerine çekirdeğin [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline) metodunu kullan. Daha fazlası [Gringotts API sayfasında](/api/gringotts).

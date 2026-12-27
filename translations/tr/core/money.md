---
source: b0177ca0e1
---

# Para

Burada Galleon, Sickle ve Knut var. Dolar yok, ondalık yok.

## Bozuk paralar

| Para | Değeri |
| --- | --- |
| 1 Galleon | 17 Sickle (493 Knut) |
| 1 Sickle | 29 Knut |
| 1 Knut | var olan en küçük para |

Perde arkasında **her tutar tam sayı olarak Knut'tur**. Hiçbir şeyin yuvarlanmamasının sırrı bu: yarım Knut diye bir şey yok, yani 5 Galleon'u üçe bölünce sessizce bir para kaybolamaz.

Bu hesabı asla kendin yapmazsın. SDK'da yardımcılar var:

```ts
import { coins, formatCoins, parseCoins, splitCoins } from '@spellbox/sdk';

const price = coins(2, 8);        // 2 Galleons, 8 Sickles -> 1218 Knuts
formatCoins(price);               // "2 Galleons, 8 Sickles"
formatCoins(price, 'short');      // "2G 8S"
parseCoins('5g 3s');              // 2552
splitCoins(2500);                 // { galleons: 5, sickles: 1, knuts: 6 }
```

Hepsi [para yardımcıları sayfasında](/api/money) anlatılıyor.

## Kese ve kasa

Her karakterin iki hesabı var:

- **`purse`** üzerinde taşıdığı paradır.
- **`gringotts`** bankadaki kasasıdır.

```ts
player.money.get('purse');                                   // balance in Knuts
player.money.add('gringotts', coins(50), 'Ministry bonus');  // true
player.money.remove('purse', coins(0, 3), 'Honeydukes: sweets'); // false if they can't afford it
player.money.set('purse', coins(20), 'staff reset');
```

`remove` bir bakiyenin asla sıfırın altına düşmesine izin vermez. `false` döndürür ve hiçbir şey almaz, yani olağan kalıp basitçe şu:

```ts
if (!player.money.remove('purse', price, 'Honeydukes: sugar quill')) {
  return player.notify(`That's ${formatCoins(price)}. Your purse is a little light.`, 'error');
}
player.items.add('sugar_quill', 1);
```

### Öğrencilerin henüz kasası yok

Bir karakterin Gringotts kasası Hogwarts'tan ayrıldığında açılır. O zamana kadar bir öğrenci için `gringotts`'a ödediğin her şey onun yerine kesesine düşer. Evreyi kendin kontrol etmek zorunda değilsin, kendiliğinden olur.

### Daha fazla hesap

`purse` ve `gringotts` varsayılanlardır. `core.json`'a kendininkileri ekle, hemen her yerde çalışırlar:

```json
"economy": { "accounts": ["purse", "gringotts", "house_cup_winnings"] }
```

## Her zaman sebebini yaz

Her para çağrısının son argümanı bir sebeptir ve isteğe bağlı değildir.

Hareket eden her para, para kaydına (`sb_money_log` tablosu) yazılır: kim, hangi hesap, ne kadar, sonraki bakiye, ne zaman ve senin sebebin. Bir sunucu sahibi gece ikide bir dupe'un peşine düştüğünde, o sebep onu bir dakikada bulmakla hiç bulamamak arasındaki farktır.

Sebepleri bir insanın sonradan okuyabileceği şekilde yaz: `'purchase'` değil, `'Honeydukes: sugar quill'`.

```ts
const recent = await sb.money.history(player.citizenId, 10);
// [{ account: 'purse', delta: -87, balance: 9773, reason: 'Honeydukes: sugar quill', at: '...' }, ...]
```

## Çevrimdışı birine ödeme yapmak

Kira, sahibi uyurken yapılan bir dükkân satışı, bir baykuş postası teslimatı. `addOffline`, karakter oyunda olsa da olmasa da çalışır:

```ts
await sb.money.addOffline(citizenId, 'gringotts', coins(5), 'rent: flat above the Leaky Cauldron');
```

Negatif bir tutar onun yerine para alır. Yapılamıyorsa (böyle bir karakter yok, böyle bir hesap yok ya da içinde yeterli para yok) `false` döndürür.

Karakter yeni çıkmış ve hâlâ kaydediliyorsa `addOffline` yazmadan önce kaydın bitmesini bekler. Böylece ödeme kaybolmaz. Bu genellikle birkaç milisaniye sürer.

Goblinlerin ücreti ve iki hesap dökümünde de bir notla düzgün bir kasadan kasaya havale için onun yerine [`sb-gringotts`](/modules/sb-gringotts) kullan.

## Paraya tepki vermek

```ts
sb.on('player:moneyChanged', (player, account, balance, delta, reason) => {
  if (account === 'gringotts' && balance > coins(10_000)) {
    // somebody's doing well for themselves
  }
});
```

## Config dosyalarında para

Bir config dosyasının tutar istediği her yerde iki şekilde yazabilirsin:

| Sen yazarsın | Anlamı |
| --- | --- |
| `25` | 25 Galleon |
| `"25g"` | 25 Galleon |
| `"5s"` | 5 Sickle |
| `"2g 8s 14k"` | 2 Galleon, 8 Sickle, 14 Knut |

Ekip komutları da tutarları aynı şekilde okur: `/givemoney 3 purse 5g 3s`.

## Hazır kurulumda para nereden gelir

| Kaynak | Kim | Varsayılan |
| --- | --- | --- |
| Başlangıç parası | Yeni karakterler | Kesede 20 Galleon |
| Harçlık | Öğrenciler | Her 15 dakikada 5 Sickle |
| Maaşlar | Maaşlı bir mesleği olan mezunlar | Meslek rütbesine göre, her 15 dakikada kasaya |

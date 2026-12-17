---
source: 230a000723
---

# Olaylar, callback'ler ve push'lar

Spell-Box'ta kodun başka kodla konuşmasının dört yolu var. Her birinin tek bir işi var, o yüzden doğru olanı seçmek kolay.

| Şunu istiyorum... | Kullan | Yön |
| --- | --- | --- |
| Bir şey olduğunda haberim olsun | Bir **olay** | Sunucu ↔ sunucu, resource'lar arasında |
| İstemciden sunucuya bir şey sorayım | Bir **callback** | İstemci → sunucu → istemci |
| Bir oyuncunun istemcisine bir şey söyleyeyim | Bir **push** | Sunucu → istemci |
| Oyuncular ya da ekip bir şey yazabilsin | Bir **komut** | Sohbet ya da konsol → sunucu |

## Olaylar

Ortak olay veri yolu, resource'ların birbirini tanımadan birbirlerinden haberdar olmasını sağlar. Hesaplara ve karakterlere bir şey olduğunda çekirdek olay tetikler, modüller kendi olaylarını tetikler, sen de ikisini de yapabilirsin.

```ts
sb.on('player:loaded', (player) => {
  player.notify(`Good to see you, ${player.data.charinfo.firstName}.`);
});

sb.on('player:moneyChanged', (player, account, balance, delta, reason) => { /* ... */ });
sb.on('player:graduated', (player) => { /* sb-school */ });
sb.on('school:houseCupWon', (winners, standings) => { /* sb-school */ });
```

`sb.on`, dinlemeyi durduran bir fonksiyon döndürür:

```ts
const stop = sb.on('player:loaded', handler);
stop();
```

Hata fırlatan bir dinleyici loglanır ve başka kimsenin dinleyicisini bozmaz. Editörün adları otomatik tamamlar ve argümanların tiplerini senin için bilir. Tam liste [olaylar başvurusunda](/reference/events).

### Kendi olaylarını tetiklemek

Başkalarının *senin* resource'unun üzerine bir şey inşa edebilmesi böyle olur. Olayları aynı veri yolunda tetikle ve başlarına resource'unun adını koy:

```ts
sb.emit('honeydukes:sold', player, 'sugar_quill', price);

// ...and in someone else's resource
sb.on('honeydukes:sold', (player, item, price) => { /* a loyalty card, maybe */ });
```

## Callback'ler

İstemci betiğinin ya da web sayfanın sunucudan bir şeye ihtiyacı olduğunda, bir callback ile sorar ve cevabı bekler.

Sunucuda:

```ts
sb.callbacks.register('honeydukes:stock', (player) => {
  return getStock();
});
```

İstemcide:

```ts
import { getSpellBoxClient } from '@spellbox/sdk';

const stock = await getSpellBoxClient().callbacks.trigger('honeydukes:stock');
```

### Senin yerine korunurlar

İstemciler istedikleri her şeyi, istedikleri hızda gönderebilir. Bu yüzden her callback:

- Oyuncu ve callback başına **hız sınırlıdır**. Aksini söylemedikçe saniyede beş.
- **Yalnızca oyundaki bir karakter için cevaplanır.** Handler'ın her zaman gerçek bir `player` alır.
- Bir `validate` fonksiyonu verirsen **doğrulanır**. Ver. Handler'ından önce çalışır ve ne döndürürse handler'ın onu alır.

```ts
sb.callbacks.register('honeydukes:buy', (player, item) => buy(player, item), {
  perSecond: 2,
  validate: (input) => {
    if (typeof input !== 'string' || input.length > 40) throw new Error('bad item');
    return input;
  },
});
```

Bir handler hata fırlatırsa istemci sade bir "bir şeyler ters gitti" alır ve ayrıntılar, oyuncuların okuyamayacağı sunucu logunda kalır.

::: danger Gelen hiçbir şeye güvenme
Bir callback'in girdisi, istemcinin göndermek istediği her neyse odur. *Ne istediklerini* gönder (`'sugar_quill'`) ve *neye mal olduğunu* sunucuda hesapla. Bir fiyatı, bir miktarı ya da başka bir oyuncunun kimliğini asla gerçek diye kabul etme.
:::

### Bir karakter seçilmeden önce

Bir karakter oyuna girmeden önce var olan ekranlar (örneğin kendi karakter seçimin) `registerPreLogin` kullanır. Handler bir oyuncu yerine `source` alır:

```ts
sb.callbacks.registerPreLogin('mychars:list', (source) => sb.characters.list(source));
```

## Push'lar

Diğer yön. Tek bir oyuncunun istemcisine bir şey göndermek için:

```ts
// server
player.push('honeydukes:restocked', { item: 'sugar_quill' });

// client
getSpellBoxClient().on('honeydukes:restocked', ({ item }) => { /* ... */ });
```

Henüz karakter seçmemiş bir oyuncu için `sb.push(source, event, payload)` var.

İstemcideki başlama sırası önemli değil: bir push, henüz hiçbir şey dinlemiyorken gelirse o olay için en sonuncusu saklanır ve biri abone olur olmaz teslim edilir.

Karakterin kendi verileri için push gerekmez. Otomatik senkronize edilir:

```ts
const client = getSpellBoxClient();
client.getPlayerData();                    // the latest copy, or undefined before one is picked
client.onPlayerData((data) => redraw(data)); // every time it changes
```

## Komutlar

Oyuncular ve ekip için sohbet komutları:

```ts
sb.commands.register('owl', { help: '/owl <message>', graduatesOnly: true }, (player, args, source) => {
  player!.notify(`Your owl flies off with: ${args.join(' ')}`);
});
```

| Seçenek | Ne yapar |
| --- | --- |
| `help` | `/help` içinde gösterilen satır. |
| `permission` | Yalnızca bu izne sahip hesaplar çalıştırabilir. |
| `studentsOnly` / `graduatesOnly` | Karakterin evresini senin yerine kontrol eder. |
| `preLogin` | Bir karakter seçilmeden önce çalışır. O durumda `player` `undefined` olur. |

Kontrolleri Spell-Box yapar ve "bunu yapamazsın" mesajını handler'ın çalışmadan önce gönderir. `/help`, bir oyuncunun kullanmasına izin verilen her komutu, her resource'tan listeler.

Sunucu konsolu için de:

```ts
sb.console.register('honeydukes', (args) => {
  if (args[0] === 'restock') restock();
});
```

## Oyuncuya bir şey sormak

Bir tane daha, çünkü API'nin en güzel kısmı bu. Sunucudan bir oyuncunun ekranında bir menü, bir metin kutusu ya da bir ilerleme çubuğu açabilir ve cevabı düpedüz `await` ile bekleyebilirsin:

```ts
const choice = await player.ui.menu('The Leaky Cauldron', [
  { label: 'A room for the night', description: '1 Galleon', value: 'room' },
  { label: 'Butterbeer', description: '2 Sickles', value: 'butterbeer' },
]);

const name = await player.ui.input('Name your owl', 'Name');
const finished = await player.ui.progress('Brewing...', 5000);
```

Geri gelene güvenebilirsin:

- Bir menü sana yalnızca senin sunduğun bir `value` verir ya da kapattılarsa `null`.
- Cevaplar yalnızca sorduğun oyuncudan geldiğinde sayılır.
- Bağlantıları koparsa her şey `null` ya da `false` olarak sonuçlanır.

Bunları çizen [`sb-ui`](/modules/sb-ui). O olmayan bir sunucuda bir menü iki dakika sonra zaman aşımına uğrayıp `null` döner, yani "cevap yok" durumunu her zaman ele al.

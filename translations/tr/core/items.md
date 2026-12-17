---
source: 1c34a8f97f
---

# Eşyalar

Eşyalar bir karakterin çantasındaki şeylerdir. Liste ve slotlar `sb-core`'a aittir; oyuncuların gördüğü ekran [`sb-inventory`](/modules/sb-inventory).

## Eşya nedir

Her eşyanın bir tanımı vardır:

| Alan | Anlamı |
| --- | --- |
| `label` | Oyuncuların gördüğü ad: `"Chocolate Frog"`. |
| `weight` | Gram cinsinden. |
| `stack` | Birkaç tanesinin tek bir slota sığıp sığmadığı. |
| `usable` | Hiç kullanılıp kullanılamadığı. |
| `consume` | Başarılı bir kullanımdan sonra bir tanesinin tükenip tükenmediği. |
| `description` | İsteğe bağlı. Çantada gösterilir. |
| `image` | İsteğe bağlı. Çanta için bir resim: bir URL ya da [simge CDN'inden](/modules/sb-inventory#item-pictures) bir resim için `cdn:<path>`. |
| `category` | İsteğe bağlı. Çantanın hangi sekmesinde duracağı: `food`, `potion`, `ingredient`, `book`, `document`, `tool`, `clothing`, `wand`, `valuable` ya da `misc`. |
| `gear` | İsteğe bağlı. Eşyayı [giyilebilir](#wearables) yapar: `{ "slot": "head", "id": "Head_015" }`. |

## Eşyalar nereden gelir

İki yerden ve sıra önemli.

**1. `items.json`.** Sunucu sahibinin listesi, `sb-core/config/items.json` içinde:

```json
{
  "chocolate_frog": {
    "label": "Chocolate Frog", "weight": 50, "stack": true,
    "usable": true, "consume": true,
    "description": "Comes with a collectable card."
  }
}
```

**2. Resource'lar.** Resource'un kendi eşyalarını ekleyebilir, böylece onu kurmak için kimsenin bir dosyayı düzenlemesi gerekmez:

```ts
sb.items.define('sugar_quill', {
  label: 'Sugar Quill', weight: 10, stack: true, usable: true, consume: true,
  description: 'Looks like a quill. Tastes much better.',
});
```

Bir sunucu sahibinin `items.json` dosyasında zaten o adda bir eşya varsa **onunki kazanır** ve `define` `false` döndürür. Bu bilerek böyle. Kendi sunucuları hakkında son sözü sahipler söyler ve bu sayede eşyanın adını değiştirebilir ya da dengesini ayarlayabilirler, senin koduna dokunmadan.

## Giyilebilirler

Bir eşyaya `gear` alanı verirsen [çantadan](/modules/sb-inventory) giyilebilir. `slot` şunlardan biridir: `head`, `face`, `neck`, `hands`, `back` (cüppeler ve pelerinler), `outfit` (üniforma ya da kıyafet) ya da `wand` (bir asa stili). `id` ise oyunun o parça için kullandığı GearID'dir:

```json
{
  "hat_first_year": {
    "label": "First-Year Hat", "weight": 300, "stack": false, "category": "clothing",
    "gear": { "slot": "head", "id": "Head_015" }
  }
}
```

Giyilebilirler üst üste binemez, çünkü her biri ayrı bir kıyafet parçasıdır. Çoğu zaman bunları elle yazmazsın: sb-inventory kendi listesini `wardrobe.json` içinde tutar ve `/wardrobe add` onu senin yerine doldurur.

## Vermek ve almak

```ts
player.items.add('butterbeer', 2);       // false if it won't fit
player.items.remove('butterbeer', 1);    // false if they haven't got one
player.items.count('butterbeer');        // 1
player.items.list();                     // every slot: [{ slot, name, count, metadata }]
```

Tam slotlarla çalışman gerekiyorsa (bir üretim tezgâhı, bir dükkânın geri alımı):

```ts
player.items.at(4);                      // what's in slot 4, or null
player.items.take(4, 2);                 // takes 2 out of slot 4 and hands them back to you
player.items.put(item, 9);               // into slot 9 (merges if it's the same thing), or the first free slot
player.items.move(4, 9, 1);              // move, merge or swap, like dragging in the satchel
```

`add` metadata da alabilir; aynı eşyadan iki tanesi aslında aynı olmadığında işe yarar:

```ts
player.items.add('wand_holly', 1, { core: 'phoenix feather', length: '11"' });
```

Birinin parasını almadan önce `add`'in ne döndürdüğünü her zaman kontrol et. Cepleri doluysa parayı geri ver:

```ts
if (!player.items.add('sugar_quill', 1)) {
  player.money.add('purse', price, 'Honeydukes refund: pockets full');
  return player.notify('Your pockets are full.', 'error');
}
```

## Bir eşyaya bir şey yaptırmak

Kullanıldığında ne olacağını kaydet:

```ts
sb.items.useable('sugar_quill', (player, slot) => {
  player.notify('Sweet. Nobody noticed you chewing it in class.');
});
```

`false` döndürürsen kullanım iptal edilir, yani eşya tükenmez:

```ts
sb.items.useable('wiggenweld_potion', (player) => {
  if (isAtFullHealth(player)) {
    player.notify("You're feeling fine already.");
    return false;
  }
  heal(player);
});
```

`consume: true` olan bir eşya kullanıldığında ve handler'ın bunu iptal etmediğinde, bir tanesi senin yerine çıkarılır. Ardından, bilmek isteyen herkes için `player:itemUsed` tetiklenir.

Bir eşyayı oyuncu adına, sanki kendisi yapmış gibi de kullanabilirsin:

```ts
await sb.items.use(player, 4);   // slot 4
```

## Bir şeye bakmak

```ts
sb.items.get('butterbeer');   // the definition, or undefined
sb.items.all();               // everything, from items.json and from resources
```

## Varsayılan olarak neler geliyor

Çikolatalı Kurbağa, Balkabağı Suyu, Kaymakbirası, Wiggenweld İksiri, *Standart Büyü Kitabı*, tüy kalemler, parşömen, bir Hogsmeade İzin Belgesi ve bir Cisimlenme Ehliyeti; çoğunun denizwp'nin [hogwarts-icons](https://github.com/denizwp/hogwarts-icons) setinden bir resmi var. Kıyafetler sb-inventory'nin `wardrobe.json` dosyasından gelir. Bunlar bir başlangıç noktası. Sil, adlarını değiştir, iki yüz tane daha ekle.

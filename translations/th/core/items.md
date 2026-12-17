---
source: 1c34a8f97f
---

# ไอเท็ม

ไอเท็มคือของที่อยู่ในกระเป๋าของตัวละคร `sb-core` เป็นเจ้าของรายการไอเท็มและช่อง ส่วน [`sb-inventory`](/modules/sb-inventory) คือหน้าจอที่ผู้เล่นเห็น

## ไอเท็มคืออะไร

ไอเท็มทุกชิ้นมีคำนิยาม:

| ฟิลด์ | ความหมาย |
| --- | --- |
| `label` | ชื่อที่ผู้เล่นเห็น: `"Chocolate Frog"` |
| `weight` | หน่วยเป็นกรัม |
| `stack` | ใส่หลายชิ้นในช่องเดียวได้หรือไม่ |
| `usable` | ใช้งานได้หรือไม่ |
| `consume` | ใช้แล้วหมดไปหนึ่งชิ้นหรือไม่ หลังใช้สำเร็จ |
| `description` | ไม่บังคับ แสดงในกระเป๋า |
| `image` | ไม่บังคับ รูปสำหรับกระเป๋า: URL หรือ `cdn:<path>` สำหรับรูปจาก [CDN ไอคอน](/modules/sb-inventory#item-pictures) |
| `category` | ไม่บังคับ อยู่ในแท็บไหนของกระเป๋า: `food`, `potion`, `ingredient`, `book`, `document`, `tool`, `clothing`, `wand`, `valuable` หรือ `misc` |
| `gear` | ไม่บังคับ ทำให้ [สวมใส่ได้](#wearables): `{ "slot": "head", "id": "Head_015" }` |

## ไอเท็มมาจากไหน

มาจากสองที่ และลำดับสำคัญ

**1. `items.json`** รายการของเจ้าของเซิร์ฟเวอร์ ใน `sb-core/config/items.json`:

```json
{
  "chocolate_frog": {
    "label": "Chocolate Frog", "weight": 50, "stack": true,
    "usable": true, "consume": true,
    "description": "Comes with a collectable card."
  }
}
```

**2. รีซอร์ส** รีซอร์สของคุณเพิ่มไอเท็มของตัวเองได้ ใครติดตั้งก็ไม่ต้องแก้ไฟล์อะไร:

```ts
sb.items.define('sugar_quill', {
  label: 'Sugar Quill', weight: 10, stack: true, usable: true, consume: true,
  description: 'Looks like a quill. Tastes much better.',
});
```

ถ้าเจ้าของเซิร์ฟเวอร์มีไอเท็มชื่อนั้นใน `items.json` อยู่แล้ว **ของเขาชนะ** และ `define` จะคืน `false` นี่คือความตั้งใจ เจ้าของมีสิทธิ์ตัดสินสุดท้ายบนเซิร์ฟเวอร์ของตัวเอง และแปลว่าเขาเปลี่ยนชื่อหรือปรับสมดุลไอเท็มของคุณได้โดยไม่ต้องแตะโค้ดของคุณ

## ของสวมใส่

ใส่ฟิลด์ `gear` ให้ไอเท็มแล้วมันจะสวมใส่ได้จาก [กระเป๋า](/modules/sb-inventory) `slot` เป็นหนึ่งใน `head`, `face`, `neck`, `hands`, `back` (เสื้อคลุมและผ้าคลุม), `outfit` (ชุดนักเรียนหรือชุดแต่งกาย) หรือ `wand` (แบบไม้กายสิทธิ์) และ `id` คือ GearID ของเกมสำหรับชิ้นนั้น:

```json
{
  "hat_first_year": {
    "label": "First-Year Hat", "weight": 300, "stack": false, "category": "clothing",
    "gear": { "slot": "head", "id": "Head_015" }
  }
}
```

ของสวมใส่ซ้อนกันไม่ได้ เพราะแต่ละชิ้นคือเสื้อผ้าชิ้นของตัวเอง ส่วนใหญ่คุณไม่ต้องเขียนเองด้วยมือ: sb-inventory เก็บรายการของตัวเองไว้ใน `wardrobe.json` และ `/wardrobe add` จะกรอกให้

## ให้และเอาคืน

```ts
player.items.add('butterbeer', 2);       // false if it won't fit
player.items.remove('butterbeer', 1);    // false if they haven't got one
player.items.count('butterbeer');        // 1
player.items.list();                     // every slot: [{ slot, name, count, metadata }]
```

ถ้าต้องทำงานกับช่องที่ระบุแน่นอน (โต๊ะคราฟต์ หรือการรับซื้อคืนของร้าน):

```ts
player.items.at(4);                      // what's in slot 4, or null
player.items.take(4, 2);                 // takes 2 out of slot 4 and hands them back to you
player.items.put(item, 9);               // into slot 9 (merges if it's the same thing), or the first free slot
player.items.move(4, 9, 1);              // move, merge or swap, like dragging in the satchel
```

`add` รับ metadata ได้ด้วย สำหรับตอนที่ไอเท็มชนิดเดียวกันสองชิ้นไม่ได้เหมือนกันจริงๆ:

```ts
player.items.add('wand_holly', 1, { core: 'phoenix feather', length: '11"' });
```

เช็กค่าที่ `add` คืนมาทุกครั้งก่อนหักเงินใคร ถ้ากระเป๋าเขาเต็ม ก็คืนเหรียญให้:

```ts
if (!player.items.add('sugar_quill', 1)) {
  player.money.add('purse', price, 'Honeydukes refund: pockets full');
  return player.notify('Your pockets are full.', 'error');
}
```

## ทำให้ไอเท็มทำอะไรสักอย่าง

ลงทะเบียนว่าจะเกิดอะไรขึ้นเมื่อมันถูกใช้:

```ts
sb.items.useable('sugar_quill', (player, slot) => {
  player.notify('Sweet. Nobody noticed you chewing it in class.');
});
```

คืน `false` แล้วการใช้จะถูกยกเลิก ไอเท็มจึงไม่หมดไป:

```ts
sb.items.useable('wiggenweld_potion', (player) => {
  if (isAtFullHealth(player)) {
    player.notify("You're feeling fine already.");
    return false;
  }
  heal(player);
});
```

เมื่อไอเท็มที่ตั้ง `consume: true` ถูกใช้ และ handler ของคุณไม่ได้ยกเลิก ระบบจะหักออกให้หนึ่งชิ้น จากนั้น `player:itemUsed` จะทำงานสำหรับใครก็ตามที่อยากรู้

คุณยังใช้ไอเท็มแทนผู้เล่นได้ด้วย เหมือนเขาทำเอง:

```ts
await sb.items.use(player, 4);   // slot 4
```

## ค้นหาข้อมูล

```ts
sb.items.get('butterbeer');   // the definition, or undefined
sb.items.all();               // everything, from items.json and from resources
```

## มีอะไรมาให้ตั้งแต่แรก

กบช็อกโกแลต น้ำฟักทอง บัตเตอร์เบียร์ ยาวิกเกนเวลด์ *ตำราคาถามาตรฐาน* ขนนกเขียน กระดาษหนัง ใบอนุญาตไปฮอกส์มี้ด และใบอนุญาตหายตัว ส่วนใหญ่มีรูปจาก [hogwarts-icons](https://github.com/denizwp/hogwarts-icons) โดย denizwp เสื้อผ้ามาจาก `wardrobe.json` ของ sb-inventory ทั้งหมดนี้เป็นแค่จุดเริ่มต้น จะลบ เปลี่ยนชื่อ หรือเพิ่มอีกสองร้อยชิ้นก็ได้

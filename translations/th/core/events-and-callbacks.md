---
source: 230a000723
---

# อีเวนต์ callback และ push

ใน Spell-Box โค้ดคุยกับโค้ดอื่นได้สี่ทาง แต่ละทางมีหน้าที่เดียว เลือกให้ถูกจึงง่าย

| ฉันอยาก... | ใช้ | ทิศทาง |
| --- | --- | --- |
| รู้ว่ามีอะไรเกิดขึ้น | **อีเวนต์** | เซิร์ฟเวอร์ ↔ เซิร์ฟเวอร์ ข้ามรีซอร์ส |
| ถามอะไรสักอย่างจากเซิร์ฟเวอร์ฝั่งไคลเอนต์ | **callback** | ไคลเอนต์ → เซิร์ฟเวอร์ → ไคลเอนต์ |
| บอกอะไรสักอย่างกับไคลเอนต์ของผู้เล่นคนหนึ่ง | **push** | เซิร์ฟเวอร์ → ไคลเอนต์ |
| ให้ผู้เล่นหรือทีมงานพิมพ์สั่งอะไรได้ | **คำสั่ง** | แชตหรือคอนโซล → เซิร์ฟเวอร์ |

## อีเวนต์

อีเวนต์บัสที่ใช้ร่วมกันคือวิธีที่รีซอร์สได้ยินเรื่องของกันและกันโดยไม่ต้องรู้จักกัน แกนหลักยิงอีเวนต์เมื่อมีอะไรเกิดขึ้นกับบัญชีและตัวละคร โมดูลก็ยิงอีเวนต์ของตัวเอง และคุณทำได้ทั้งสองอย่าง

```ts
sb.on('player:loaded', (player) => {
  player.notify(`Good to see you, ${player.data.charinfo.firstName}.`);
});

sb.on('player:moneyChanged', (player, account, balance, delta, reason) => { /* ... */ });
sb.on('player:graduated', (player) => { /* sb-school */ });
sb.on('school:houseCupWon', (winners, standings) => { /* sb-school */ });
```

`sb.on` คืนฟังก์ชันที่ใช้หยุดฟังมาให้:

```ts
const stop = sb.on('player:loaded', handler);
stop();
```

listener ที่ throw จะถูกบันทึกล็อก และไม่ทำให้ของคนอื่นพัง editor ของคุณจะเติมชื่ออีเวนต์อัตโนมัติและใส่ไทป์ให้อาร์กิวเมนต์ รายการทั้งหมดอยู่ใน [ข้อมูลอ้างอิงอีเวนต์](/reference/events)

### ยิงอีเวนต์ของคุณเอง

นี่คือวิธีที่คนอื่นจะสร้างต่อยอดจากรีซอร์ส *ของคุณ* ได้ ยิงอีเวนต์บนบัสเดียวกัน และใส่ชื่อรีซอร์สของคุณนำหน้า:

```ts
sb.emit('honeydukes:sold', player, 'sugar_quill', price);

// ...and in someone else's resource
sb.on('honeydukes:sold', (player, item, price) => { /* a loyalty card, maybe */ });
```

## Callback

เมื่อสคริปต์ฝั่งไคลเอนต์หรือหน้าเว็บของคุณต้องการอะไรจากเซิร์ฟเวอร์ มันจะถามผ่าน callback แล้ว await คำตอบ

ฝั่งเซิร์ฟเวอร์:

```ts
sb.callbacks.register('honeydukes:stock', (player) => {
  return getStock();
});
```

ฝั่งไคลเอนต์:

```ts
import { getSpellBoxClient } from '@spellbox/sdk';

const stock = await getSpellBoxClient().callbacks.trigger('honeydukes:stock');
```

### มีการป้องกันให้แล้ว

ไคลเอนต์ส่งอะไรมาก็ได้ เร็วแค่ไหนก็ได้ ดังนั้นทุก callback จึง:

- **จำกัดอัตรา** ต่อผู้เล่นและต่อ callback ห้าครั้งต่อวินาที ถ้าคุณไม่ได้กำหนดเป็นอย่างอื่น
- **ตอบเฉพาะตัวละครที่อยู่ในการเล่น** handler ของคุณจะได้ `player` ตัวจริงเสมอ
- **ตรวจสอบข้อมูล** ถ้าคุณให้ฟังก์ชัน `validate` ไป ควรให้นะ มันทำงานก่อน handler ของคุณ และอะไรที่มันคืนมาคือสิ่งที่ handler ได้รับ

```ts
sb.callbacks.register('honeydukes:buy', (player, item) => buy(player, item), {
  perSecond: 2,
  validate: (input) => {
    if (typeof input !== 'string' || input.length > 40) throw new Error('bad item');
    return input;
  },
});
```

ถ้า handler throw ไคลเอนต์จะได้แค่ข้อความ "มีบางอย่างผิดพลาด" ธรรมดาๆ ส่วนรายละเอียดจะอยู่ในล็อกของเซิร์ฟเวอร์ ที่ผู้เล่นอ่านไม่ได้

::: danger อย่าไว้ใจสิ่งที่ส่งมา
อินพุตของ callback คืออะไรก็ได้ที่ไคลเอนต์อยากส่งมา ให้ส่ง *สิ่งที่เขาต้องการ* (`'sugar_quill'`) แล้วคำนวณ *ราคา* บนเซิร์ฟเวอร์ อย่ารับราคา จำนวน หรือไอดีของผู้เล่นคนอื่นมาเป็นความจริง
:::

### ก่อนเลือกตัวละคร

หน้าจอที่มีอยู่ก่อนตัวละครจะเข้าสู่การเล่น (เช่นหน้าเลือกตัวละครที่คุณทำเอง) ใช้ `registerPreLogin` handler จะได้ `source` แทนผู้เล่น:

```ts
sb.callbacks.registerPreLogin('mychars:list', (source) => sb.characters.list(source));
```

## Push

ไปอีกทางหนึ่ง ถ้าจะส่งอะไรไปที่ไคลเอนต์ของผู้เล่นคนหนึ่ง:

```ts
// server
player.push('honeydukes:restocked', { item: 'sugar_quill' });

// client
getSpellBoxClient().on('honeydukes:restocked', ({ item }) => { /* ... */ });
```

สำหรับผู้เล่นที่ยังไม่ได้เลือกตัวละคร มี `sb.push(source, event, payload)`

ลำดับการเริ่มทำงานฝั่งไคลเอนต์ไม่สำคัญ: ถ้า push มาถึงก่อนที่จะมีใครฟัง ตัวล่าสุดของอีเวนต์นั้นจะถูกเก็บไว้และส่งให้ทันทีที่มีคน subscribe

ข้อมูลของตัวละครเองไม่ต้องใช้ push มันซิงก์อัตโนมัติ:

```ts
const client = getSpellBoxClient();
client.getPlayerData();                    // the latest copy, or undefined before one is picked
client.onPlayerData((data) => redraw(data)); // every time it changes
```

## คำสั่ง

คำสั่งในแชตสำหรับผู้เล่นและทีมงาน:

```ts
sb.commands.register('owl', { help: '/owl <message>', graduatesOnly: true }, (player, args, source) => {
  player!.notify(`Your owl flies off with: ${args.join(' ')}`);
});
```

| ตัวเลือก | ทำอะไร |
| --- | --- |
| `help` | บรรทัดที่แสดงใน `/help` |
| `permission` | เฉพาะบัญชีที่มีสิทธิ์นี้ถึงจะรันได้ |
| `studentsOnly` / `graduatesOnly` | เช็กช่วงชีวิตของตัวละครให้ |
| `preLogin` | ใช้ได้ก่อนเลือกตัวละคร ตอนนั้น `player` จะเป็น `undefined` |

Spell-Box ทำการเช็กและส่งข้อความ "คุณทำแบบนั้นไม่ได้" ให้ก่อน handler ของคุณจะทำงาน `/help` แสดงทุกคำสั่งที่ผู้เล่นมีสิทธิ์ใช้ จากทุกรีซอร์ส

และสำหรับคอนโซลเซิร์ฟเวอร์:

```ts
sb.console.register('honeydukes', (args) => {
  if (args[0] === 'restock') restock();
});
```

## ถามอะไรสักอย่างกับผู้เล่น

อีกอย่างหนึ่ง เพราะนี่คือส่วนที่ดีที่สุดของ API จากฝั่งเซิร์ฟเวอร์ คุณเปิดเมนู ช่องพิมพ์ข้อความ หรือแถบความคืบหน้าบนจอของผู้เล่นได้ แล้วก็แค่ `await` คำตอบ:

```ts
const choice = await player.ui.menu('The Leaky Cauldron', [
  { label: 'A room for the night', description: '1 Galleon', value: 'room' },
  { label: 'Butterbeer', description: '2 Sickles', value: 'butterbeer' },
]);

const name = await player.ui.input('Name your owl', 'Name');
const finished = await player.ui.progress('Brewing...', 5000);
```

สิ่งที่ได้กลับมาเชื่อถือได้:

- เมนูจะให้แค่ `value` ที่คุณเสนอไว้ หรือ `null` ถ้าเขาปิดไป
- นับเฉพาะคำตอบจากผู้เล่นที่คุณถาม
- ถ้าเขาหลุดการเชื่อมต่อ ทุกอย่างจะได้ผลเป็น `null` หรือ `false`

[`sb-ui`](/modules/sb-ui) คือตัวที่วาดสิ่งเหล่านี้ บนเซิร์ฟเวอร์ที่ไม่มีมัน เมนูจะหมดเวลาเป็น `null` หลังสองนาที จึงควรจัดการกรณี "ไม่มีคำตอบ" เสมอ

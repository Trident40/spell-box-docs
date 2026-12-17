---
source: 0003582e1d
---

# sb-ui

<div class="api-meta"><span class="tag client">ไคลเอนต์</span><span class="tag">เซิร์ฟเวอร์</span></div>

ทุกอย่างที่คุณเห็นระหว่างเล่น: HUD การแจ้งเตือน เมนูด้านข้าง ช่องพิมพ์ข้อความ และแถบความคืบหน้า ทั้งหมดอยู่ในเว็บวิวเดียวในสไตล์สีเที่ยงคืนกับสีทองของ Spell-Box `sb-core` บอกว่าต้องแสดงอะไร แล้วมันก็ส่งคำตอบกลับไป ฝั่งเซิร์ฟเวอร์ของมันแค่อ่าน `config/hud.json` แล้วส่งให้ HUD ของผู้เล่นแต่ละคน

<figure>
  <img src="/img/hud.jpg" alt="HUD ของ Spell-Box บนนักเรียนคนหนึ่ง: ตำแหน่ง นาฬิกา การ์ดชื่อ กระเป๋าเงิน คาบที่กำลังเรียน พลังชีวิต และลมหายใจ" loading="lazy">
  <figcaption>นักเรียนปีสามกำลังไปเรียนวิชาคาถา</figcaption>
</figure>

## HUD

**มุมขวาบน**

- **ที่ไหนและเมื่อไร** ปราสาทฮอกวอตส์ (และชั้นไหน) ฮอกส์มี้ด หรือไฮแลนด์ อ่านมาจากมินิแมปของเกม ข้างๆ คือนาฬิกาปราสาท เมื่อ [`sb-school`](/modules/sb-school#the-school-day) คุมเวลาในเกมอยู่ มีพระอาทิตย์ตอนกลางวันและพระจันทร์ตอนกลางคืน
- **การ์ดชื่อ** ตราบ้าน (ภาพตราของ Spell-Box เอง เปลี่ยนได้ด้วย [`crests`](#config)) ชื่อ หมายเลขเซสชัน (ตัวที่คนพิมพ์ในคำสั่ง) แล้วตามด้วยบ้านและชั้นปี หรือถ้าเป็นผู้ใหญ่ก็เป็นอาชีพและป้าย **กำลังปฏิบัติหน้าที่**
- **กระเป๋าเงิน** เกลเลียน ซิกเกิล และคนุต เงินเข้าจะวิบวับแล้วลอยขึ้นเป็น "+ 3S" เงินออกก็เหมือนกันแต่เป็นสีแดง ผู้ใหญ่จะเห็นห้องนิรภัยที่กริงกอตส์อยู่ข้างล่าง
- **ตัวติดตาม** บรรทัดที่รีซอร์สอื่นปักไว้บนจอพร้อมนับถอยหลัง `sb-school` ใส่คาบที่กำลังเรียนไว้ตรงนี้ แล้วก็มื้อกลางวัน เวลาว่าง และเวลาห้ามออกนอกหอ รีซอร์สของคุณก็ทำได้ ดู [ด้านล่าง](#putting-things-on-the-tracker)

**ตรงกลางด้านล่าง** ไม่ทับมินิแมปของเกม

- **พลังชีวิต** มาจากเกมโดยตรง โดนตีจะเหลือรอยจางๆ ที่ค่อยๆ ลดลงตามมา การรักษาจะเรืองแสง และเมื่อเหลือหนึ่งในสี่หรือน้อยกว่า หัวใจจะเต้นและขอบจอจะกะพริบเป็นสีแดง
- **ลมหายใจ** (สตามินา) เป็นของ Spell-Box เอง วิ่งเร็ว กระโดด และหลบจะใช้มัน และมันจะกลับมาเมื่อคุณหยุด ถ้าใช้จนหมดคุณจะ **หอบเหนื่อย** และวิ่งเร็วไม่ได้จนกว่าจะกลับมาประมาณหนึ่งในสาม เมื่อเต็มมันจะซ่อนตัวเอง
- **ไม้กวาดและสัตว์พาหนะ** แถบบูสต์ของไม้กวาดตอนบิน และพลังชีวิตของฮิปโปกริฟฟ์หรือเธสตรัลตอนขี่
- สัญลักษณ์ Spell-Box เล็กๆ ใต้แถบ หรือชื่อเซิร์ฟเวอร์ของคุณ

<figure>
  <img src="/img/hud-adult.jpg" alt="HUD บนมือปราบมารที่กำลังปฏิบัติหน้าที่และบินไม้กวาดอยู่" loading="lazy">
  <figcaption>มือปราบมารกำลังลาดตระเวนบนไม้กวาด</figcaption>
</figure>

เมื่อล้มลง จอจะมืดลงและแสดง **บาดเจ็บสาหัส** จนกว่าคุณจะลุกขึ้น HUD ทั้งหมดจะจางหายไประหว่างที่เมนูหยุดเกมเปิดอยู่ ระหว่างที่หน้าจอตัวละครแสดงอยู่ และระหว่างที่หน้าจอของรีซอร์สอื่นขึ้นมา (กระเป๋า ร้านค้า อะไรก็ตามที่จองหน้าจอด้วย `createManagedView`) และมันจะปรับขนาดตามความสูงของจอ

<figure>
  <img src="/img/hud-low.jpg" alt="พลังชีวิตต่ำ หอบเหนื่อย ขี่เธสตรัลอยู่" loading="lazy">
  <figcaption>พลังชีวิตเหลือน้อยและหมดลม บนหลังเธสตรัล</figcaption>
</figure>

## Config

`config/hud.json` จะถูกเขียนพร้อมค่าเริ่มต้นตอนเปิดครั้งแรก ทุกการตั้งค่าอยู่ใน [ข้อมูลอ้างอิง config](/reference/config#hud-json)

```json
{
  "health": { "show": true, "numbers": true, "lowAt": 25 },
  "stamina": { "enabled": true, "max": 100, "sprintPerSecond": 12, "jumpCost": 6, "dodgeCost": 10, "regenPerSecond": 18, "regenDelay": 1.2, "windedBelow": 30 },
  "mounts": true,
  "location": true,
  "clock": true,
  "tracker": true,
  "session": true,
  "brand": { "show": true, "text": "" },
  "scale": 1,
  "vitals": "bottom-centre",
  "crests": "crests/{house}.webp",
  "hideGameHud": []
}
```

บางตัวที่ควรรู้:

- `brand.text` คือที่ใส่ชื่อเซิร์ฟเวอร์ของคุณ
- `stamina.enabled: false` เอาแถบลมหายใจออก แล้วคืนการวิ่งเร็วให้เกมจัดการ
- `vitals: "bottom-left"` ย้ายแถบไปไว้ที่มุม ถ้าผู้เล่นของคุณปิดมินิแมป
- `crests` คือที่มาของตราบ้าน โดยมี `{house}` อยู่ในนั้น ค่าเริ่มต้นคือตราสี่อันที่มากับ `dist/ui/crests/` ของ sb-ui (หน้าเลือกและสร้างตัวละครใช้ภาพเดียวกัน) วางไฟล์ของคุณทับลงไป หรือชี้ไปที่ที่อยู่เว็บก็ได้ ถ้าภาพโหลดไม่ขึ้น จะแสดงเป็นรูปโล่ที่วาดไว้แทน
- `hideGameHud` ซ่อนบางส่วนของ HUD ของเกมเองระหว่างเล่น ตอนตัวละครโหลด คอนโซลฝั่งไคลเอนต์จะแสดงรายชื่อที่เกมรู้จัก

## ใช้งานยังไง

ส่วนใหญ่คุณไม่ต้องเรียก `sb-ui` เลย คุณเรียกผู้เล่นจากฝั่งเซิร์ฟเวอร์ แล้ว `sb-ui` เป็นตัววาดให้:

```ts
player.notify('The owl post has arrived.', 'info');

const pick = await player.ui.menu('Honeydukes', [
  { label: 'Sugar Quill', description: '3 Sickles', value: 'sugar_quill' },
  { label: 'Chocolate Frog', description: '5 Sickles', value: 'chocolate_frog' },
], 'Sweets for every occasion');

const name = await player.ui.input('Name your owl', 'Name', 'Hedwig');
const done = await player.ui.progress('Wrapping it up...', 3000);
```

จากโค้ดฝั่งไคลเอนต์ ใช้ export ของมันได้โดยตรง:

```ts
import { getSpellBoxUi } from '@spellbox/sdk';

getSpellBoxUi()?.notify('Sweets!', 'success');
```

ทุกอย่างใน export อยู่ใน [หน้า UI API](/api/ui)

### ใส่ของลงในตัวติดตาม

```ts
player.ui.track('honeydukes:shift', {
  title: 'Shift at Honeydukes',
  detail: 'Restock the shelves',
  icon: 'briefcase',
  endsInMs: 20 * 60_000,
});

player.ui.track('honeydukes:shift', null); // take it off
```

คีย์เดียวกันก็คือบรรทัดเดียวกัน ส่งซ้ำก็คือแทนที่ของเดิม ถ้าใส่ `startsInMs` มันจะนับถอยหลังถึงตอนเริ่ม แล้วนับต่อถึงตอนจบ และจะหายไปหลังจบสักครู่ ไอคอนใช้ [glyph](/build/glyphs) ของ Spell-Box ตัวไหนก็ได้ตามชื่อ (`bell`, `book`, `goblet`, `hourglass`, `case`, `potion`...) ถ้าเป็นชื่อที่มันไม่รู้จักจะแสดงเป็นรูปดาว แสดงพร้อมกันได้สูงสุดสี่บรรทัด

## ส่วนประกอบ

| ส่วน | ใช้ทำอะไร |
| --- | --- |
| HUD | คุณเป็นใคร กระเป๋าเงิน พลังชีวิต ลมหายใจ อยู่ที่ไหน เวลา และตอนนี้มีอะไร อัปเดตเอง |
| การแจ้งเตือน | ป๊อปอัปสามแบบ: `info`, `success` และ `error` |
| เมนู | รายการที่มีหัวข้อ ผู้เล่นเลือกหนึ่งอันหรือปิดไป |
| ช่องพิมพ์ | ข้อความหนึ่งบรรทัดพร้อมป้ายกำกับ |
| แถบความคืบหน้า | แถบจับเวลาที่ผู้เล่นยกเลิกได้ |

## ทำให้เป็นของคุณเอง

คุณจะปรับสไตล์ใหม่ หรือโยนทิ้งแล้วเขียนเองเลยก็ได้ ถ้าจะแทนที่ ให้เก็บ export `ui` ไว้ (`notify`, `menu`, `input`, `progress`, `cancelProgress`, `track`) ทุกอย่างที่เหลือจะได้ทำงานต่อ แล้วฟัง push เหล่านี้จากไคลเอนต์ของ `sb-core`:

| Push | ต้องทำอะไร |
| --- | --- |
| `notify` | แสดงป๊อปอัป: `{ message, kind }` |
| `ui` | เซิร์ฟเวอร์กำลังรอเมนู ช่องพิมพ์ หรือแถบความคืบหน้า ตอบกลับด้วย `getSpellBoxClient().respond(id, value)` |
| `characters` | หน้าเลือกตัวละครเปิดอยู่ ให้ซ่อน HUD ของคุณ |
| `hud:track` | บรรทัดตัวติดตาม: `{ key, title, detail?, icon?, startsInMs?, endsInMs? }` หรือ `{ key, off: true }` |
| `hud:clock` | เวลาในเกม: `{ minute, perSecond }` คือจำนวนนาทีหลังเที่ยงคืน และจำนวนนาทีในเกมต่อหนึ่งวินาทีจริง |
| `sb-ui:hud` | config ของ sb-ui เองและหมายเลขเซสชันของผู้เล่น |

ข้อมูลของผู้เล่นมาทาง `getSpellBoxClient().onPlayerData(...)`

```ts
const client = getSpellBoxClient();

client.on('notify', ({ message, kind }) => showToast(message, kind));
client.on('ui', async (request) => {
  // request is { id, kind: 'menu' | 'input' | 'progress', ...whatever that kind needs }
  const answer = await drawIt(request);
  client.respond(request.id, answer);
});
client.onPlayerData((data) => drawHud(data));
```

สร้างวิวของคุณด้วย [`createManagedView`](/build/client-and-ui) เพื่อให้จัดการอินพุตได้ถูกต้อง

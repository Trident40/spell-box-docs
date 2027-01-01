---
source: 07bf43cde6
---

# sb-sorting

<div class="api-meta"><span class="tag server">เซิร์ฟเวอร์</span><span class="tag client">ไคลเอนต์</span></div>

หมวกคัดสรรเลือกบ้านโดยสุ่ม ถามคำถาม หรือให้นักเรียนเลือกเอง ตั้งให้ซื้ออุปกรณ์ก่อนได้

[sb-school](/modules/sb-school) บันทึกบ้าน ถ้าไม่ติดตั้งโมดูลเสริมนี้ นักเรียนจะมาถึงโดยยังไม่มีบ้าน ทีมงานจัดพิธีเองได้

ต้องมี `sb-core`, `sb-ui` และ `sb-school` วาง `sb-sorting` หลัง `sb-school`

## วิธีคัดสรร

- `"random"` — สุ่มเป็นค่าเริ่มต้น
- `"quiz"` — ใช้คำตอบกำหนดบ้านและประกาศผลตอนจบ
- `"choice"` — นักเรียนเลือกเอง
- `"off"` — ปิดการคัดสรรโดยไม่ต้องลบโฟลเดอร์

- `"creation"` — ขณะ[สร้างตัวละคร](/modules/sb-characters) ตามค่าเริ่มต้น
- `"arrival"` — เมื่อมาถึงจะมีข้อความแจ้ง ให้พิมพ์ `/sort`

เมื่อใช้ `/newchar` หมวกจะตัดสินโดยไม่ถาม และยังจำบ้านเดิมของผู้จบการศึกษาที่สร้างด้วย `allowMatureStudents` ทุกครั้งที่กำหนดบ้านจะผ่าน `sb-school` และส่งเหตุการณ์ `player:sorted`

## คัดสรรในเกม

ผู้ที่ยังไม่มีบ้านใช้ `/sort` ได้เสมอ เซิร์ฟเวอร์เป็นผู้ตัดสิน ถ้าให้เลือกเองก็ใช้ `/sort ravenclaw` ได้

### หน้าจอพิธี

เครื่องหมายถูกแสดงว่ามีครบ ซื้อของที่ขาดแล้วกลับมาด้วย `/sort` สวมหมวกหรือเลือกธง อ่านคุณลักษณะแล้วยืนยัน คลิกคำตอบหรือกด **1–6** ย้อนกลับได้ก่อนตอบข้อสุดท้าย ใช้ **Tab** และ **Enter** เลือกปุ่ม กด **Esc** เพื่อปิดโดยไม่เปลี่ยนผล

<figure>
  <img src="/img/sitting-supplies.webp" alt="อุปกรณ์การเรียน" loading="lazy">
  <figcaption>อุปกรณ์การเรียน</figcaption>
</figure>

<figure>
  <img src="/img/sitting-choice.webp" alt="เลือกบ้านของคุณ" loading="lazy">
  <figcaption>เลือกบ้านของคุณ</figcaption>
</figure>

<figure>
  <img src="/img/sitting-question.webp" alt="ตอบคำถามของหมวกเพื่อดูว่าคุณจะได้อยู่บ้านไหน" loading="lazy">
  <figcaption>ตอบคำถามของหมวกเพื่อดูว่าคุณจะได้อยู่บ้านไหน</figcaption>
</figure>

## คำถามของหมวก

เมื่อเริ่มครั้งแรกจะมีแปดคำถามใน `config/questions.json`

```json
{
  "id": "table",
  "question": "มีของสี่อย่างวางอยู่บนโต๊ะ คุณจะหยิบอะไร",
  "answers": [
    { "text": "ดาบที่คมบิ่น", "houses": { "Gryffindor": 1 } },
    { "text": "ขนมปังอุ่น ๆ พอแบ่งกันได้", "houses": { "Hufflepuff": 1 } },
    { "text": "หนังสือที่ไม่มีชื่อเรื่อง", "houses": { "Ravenclaw": 1 } },
    { "text": "แหวนเงินที่สวมได้พอดี", "houses": { "Slytherin": 1 } }
  ]
}
```

แต่ละ `id` ต้องไม่ซ้ำ ใช้อักษรตัวเล็ก ตัวเลข และขีดล่าง กำหนด 2–6 คำตอบ แต่ละคำตอบให้คะแนนหลายบ้านได้ เช่น `{"Gryffindor":2,"Slytherin":1}` บ้านที่ได้คะแนนสูงสุดชนะ ถ้าเสมอกันจะสุ่มจากบ้านที่เสมอ

เฉพาะเซิร์ฟเวอร์ที่รู้คะแนน ถ้าบ้านใดไม่มีโอกาสได้คะแนน ระบบจะหยุดเริ่มงานพร้อมแจ้งชื่อบ้าน เพิ่มคำถามได้ตามต้องการ คำถามเดิมมีสิบสองภาษา ข้อความที่แก้จะแสดงตามที่เขียน

## เตรียมอุปกรณ์ก่อน

เปิด `supplies.required` เพื่อบังคับให้ซื้อของก่อน

```json
"supplies": {
  "required": true,
  "items": [
    { "item": "quill", "count": 1 },
    { "item": "parchment", "count": 3 },
    { "item": "ink_bottle", "count": 1 }
  ]
}
```

ระบบใช้ `arrival` เสมอและแจ้งในบันทึกเพราะยังไม่มีกระเป๋าตอนสร้างตัวละคร ทุกครั้งที่เข้าเกมโดยไม่มีบ้านจะเห็นของที่ขาด หมวกตรวจเท่านั้น ไม่หักของ

ใช้[ไอเทมที่มีอยู่](/reference/config#items-json) ชื่อที่ไม่รู้จักจะแสดงคำเตือนในบันทึก แค็ตตาล็อกเครื่องเขียนของ [sb-shops](/modules/sb-shops) มีปากกาขนนก กระดาษหนัง และหมึก [วางร้าน](/guide/setting-up-locations) ใกล้จุดเกิดเพราะนักเรียนยังไม่มีห้องนั่งเล่นรวม

## การตั้งค่า

`config/sorting.json` · `config/questions.json`

- `mode = "random"` — สุ่ม ถาม เลือก หรือปิด
- `when = "creation"` — ตอนสร้างหรือมาถึง
- `quiz.questions = 6` — จำนวนคำถามสุ่มต่อครั้ง 0 คือทั้งหมด
- `quiz.shuffle = true` — สลับคำถามและคำตอบ
- `supplies.required = false` — ต้องมีของครบเมื่อมาถึง
- `supplies.items` (`quill`, `parchment`, `ink_bottle`) — ปากกาขนนก กระดาษหนัง และขวดหมึกอย่างละหนึ่ง ไม่ใช้เมื่อปิดข้อกำหนด

## คำสั่ง

- `/sort` — เปิดหน้าจอสำหรับผู้ไม่มีบ้าน ถ้าเลือกเองใช้ `/sort <house>` ได้
- `/supplies` — ทุกคนดูรายการและจำนวนที่มีได้
- `/sortplayer <id> <house>` — ทีมงานกำหนดหรือเปลี่ยนบ้านได้

## อัปเดตจากรุ่น 0.2.38 หรือเก่ากว่า

คัดลอก `sb-sorting` ไปที่ `resources` แล้วเพิ่มหลัง `sb-school` เมื่อเริ่มครั้งแรกจะนำเข้า `sorting` และ `sortingQuiz` จาก `sb-school/config/school.json` และคำถามจาก `sb-school/config/sorting.json` ค่า `staff` จะเปลี่ยนเป็น `off` ตรวจสอบบันทึกได้

จากนั้นใช้เฉพาะสองไฟล์ใหม่ ลบคำถามและค่าเดิมได้ ถ้าไม่มีโมดูล นักเรียนจะมาถึงโดยไม่มีบ้าน ลบค่าเดิมเพื่อหยุดคำเตือนนี้

```
[sb-school] school.json still has "sorting": "random", but the Sorting Hat is its own resource now: sb-sorting. It isn't running, so new students arrive unsorted and staff sort them with /sortplayer <id> <house>. ...
```

## จัดพิธีเอง

ไม่ต้องติดตั้งโมดูลหรือตั้งเป็น `off` ทุกครั้งที่โหลดตัวละครไม่มีบ้านจะส่ง `player:needsSorting` เรียก `getSchool().sort(player, house)` เพื่อกำหนดบ้านในเกมและส่ง `player:sorted`

```ts
import { getSchool, waitForSpellBox } from '@spellbox/sdk';

waitForSpellBox().then((sb) => {
  sb.on('player:needsSorting', (player) => {
    player.notify('นักเรียนปีหนึ่งมารวมกันที่ห้องโถงใหญ่เวลาแปดโมงเพื่อเข้าพิธีคัดสรร', 'info');
  });

  sb.commands.register('sorthat', { help: '/sorthat <id> <house>', permission: 'school.teach' }, (_staff, args, source) => {
    const student = sb.getPlayer(Number(args[0]));
    const house = ['Gryffindor', 'Hufflepuff', 'Ravenclaw', 'Slytherin'].find((h) => h.toLowerCase() === args[1]?.toLowerCase());
    if (!student || !house) return sb.sendChat(source, '/sorthat <id> <house>');
    const result = getSchool()?.sort(student, house as 'Gryffindor');
    if (result && !result.ok) sb.sendChat(source, result.reason);
  });
});
```

หน้าสร้างตัวละครจะแจ้งว่าอาจารย์จะจัดบ้านให้ ใช้ `sb.characters.setOption('sorting', 'arrival')` เพื่อแจ้งว่าหมวกรออยู่แทน

## สำหรับนักพัฒนา

`getSorting()` คืนอินเทอร์เฟซ หรือ `undefined` ถ้าไม่มีโมดูล

```ts
import { getSorting } from '@spellbox/sdk';

const sorting = getSorting();
sorting?.mode();                // 'random' | 'quiz' | 'choice' | 'off'
sorting?.when();                // 'creation' | 'arrival'
sorting?.supplies(player);      // [{ item, label, need, have }] | []
sorting?.hasSupplies(player);   // boolean
sorting?.open(player);          // /sort → Result
```

ใช้ `hasSupplies` ที่ร้านและ `open` ที่เก้าอี้ผ่าน [sb-3rdeye](/modules/sb-3rdeye) โมดูลไม่มีเหตุการณ์ของตัวเอง ให้ฟัง [player:sorted](/reference/events#school)

---
source: df28137f50
---

# sb-mirrors

<div class="api-meta"><span class="tag server">เซิร์ฟเวอร์</span><span class="tag client">ไคลเอนต์</span></div>

นักเรียนและผู้สำเร็จการศึกษาเปิดกระจกจากกระเป๋า เมนูด่วน หรือคำสั่ง `/mirror` ได้ **เขียนได้เท่านั้น เสียงไม่ผ่านกระจก**

## กระจกสองทาง

เริ่ม sb-mirrors หลัง sb-core และ sb-ui และก่อน sb-shops ถ้ามี เมื่อเริ่มครั้งแรกระบบจะสร้างการตั้งค่าและตาราง โดยใช้คำจำกัดความของไอเทมเดิมก่อน กระจกใช้หนึ่งช่อง หนัก 250 กรัม และไม่หายไปเมื่อใช้ ผู้มีสิทธิ์ admin.items ใช้ `/giveitem 7 two_way_mirror 1` หากต้องการขายให้เพิ่มบรรทัดนี้ใน `catalogues.hogwarts_kitchens.items` (`sb-shops/config/shops.json`) แล้วเติมสินค้า

```json
"two_way_mirror": "1g"
```

## รายชื่อ

- `/mirror add <citizenId>` — บันทึกรหัสใต้กระจกพร้อมชื่อเล่นส่วนตัว จะทราบชื่อเมื่อได้รับข้อความหรือแลกชื่อ ใช้ลูกศรย้อนกลับเพื่อแก้ชื่อเล่น
- `/mirror exchange <sessionId>` — ทั้งคู่ต้องมีกระจก เมื่อยอมรับภายใน 30 วินาทีต้องอยู่ในโลกและพื้นที่เดียวกัน ห่างกันไม่เกินสามเมตร

**จดหมาย**

เลือกที่อยู่แล้วผนึกข้อความ ระบบเก็บไว้ให้ผู้ที่ออฟไลน์ เฉพาะข้อความเข้าบนหน้าที่เปิดเท่านั้นที่ถือว่าอ่านแล้ว เปิดดูได้หน้าละ 25 บรรทัด เลือกบรรทัดเพื่อตอบ

กระจกจะดังเมื่อผู้รับบันทึกคุณไว้ ออนไลน์ และมีกระจก การแจ้งเตือนไม่รบกวนการควบคุม สนทนาได้ครั้งละหนึ่งสาย กด Esc เพื่อปิดหน้าจอ การออกจากระบบหรือเสียกระจกจะจบสาย

- `/mirror answer` — รับสาย
- `/mirror decline` — ปฏิเสธ
- `/mirror end` — จบสาย

การลบรายชื่อไม่ยกเลิกการปิดกั้น การปิดกั้นจะจบสายและระงับการติดต่อทั้งสองทางจนกว่าจะยกเลิก ที่อยู่ไม่ถูกต้องจะแสดงคำเตือนเดียวกัน

แสดงเวลาท้องถิ่น เริ่มต้นไม่มีปุ่มลัด กำหนด key เพื่อเปลี่ยนปุ่มในเมนูควบคุมและแสดงใน sb-menu เมนูด่วนยังใช้ได้โดยไม่มีปุ่มลัด

## config/mirrors.json

```json
{
  "item": "two_way_mirror",
  "key": "",
  "reachCm": 300,
  "exchangeSeconds": 30,
  "ringSeconds": 25,
  "callMinutes": 15,
  "messageChars": 240,
  "messagesPerMinute": 12,
  "callsPerMinute": 4,
  "contactLimit": 80,
  "inboxLimit": 200,
  "retentionDays": 30
}
```

ใช้ตัวพิมพ์เล็กสำหรับไอเทมและปุ่ม ใช้จำนวนเต็มบวกสำหรับขีดจำกัด ระยะเป็นเซนติเมตร เวลาแลกชื่อและเสียงเรียกเป็นวินาที เวลาสนทนาเป็นนาที กำหนดจำนวนอักขระต่อบรรทัด ข้อความและการเรียกต่อนาที รายชื่อและการปิดกั้นใช้โควตาร่วมกัน เฉพาะข้อความที่ยังไม่อ่านใช้พื้นที่และไม่มีวันหมดอายุ ถ้าเต็มจะแจ้งผู้ส่ง หลังอ่านครบ retentionDays วันจะลบทั้งสองฝ่าย ตรวจเมื่อเริ่มและทุกนาที

การสนทนาสิ้นสุดลง รายชื่อและข้อความยังอยู่ `sb_mirrors_contacts` · `sb_mirrors_lines`

## API · เซิร์ฟเวอร์

ส่วนส่งออกเสริมส่งคืนสำเนาข้อมูลพร้อมรหัสพลเมือง เหตุการณ์ไม่มีเนื้อหาข้อความ

```ts
import { getMirrors, waitForSpellBox } from '@spellbox/sdk';

const sb = await waitForSpellBox();
const mirrors = getMirrors();
mirrors?.open(player);    // Result
mirrors?.current(player); // MirrorCall | undefined
mirrors?.end(player);     // Result

sb.on('mirrors:ringing', call => {});
sb.on('mirrors:connected', call => {});
sb.on('mirrors:ended', (call, reason) => {});
sb.on('mirrors:delivered', (recipientId, lineId) => {});
```

- `MirrorCall` → `id`, `caller`, `callee`, `phase`, `expiresAt` (Unix, ms)
- `reason` → `decline`, `timeout`, `hangup`, `unavailable`, `stop`

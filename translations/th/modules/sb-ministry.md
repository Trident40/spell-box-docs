---
source: df2e82dcb0
---

# sb-ministry

ออกและตรวจใบอนุญาตหายตัว ขี่ไม้กวาด และการค้า เริ่ม sb-ministry หลัง sb-core และ sb-ui งานกระทรวงเดิมและหน้า /boss ของ sb-jobs ยังใช้ได้ เมนูด่วนเป็นส่วนเสริม ไม่มีปุ่มลัดเริ่มต้น

## ใบอนุญาต

- `/licences` — ดูสถานะและวันที่ตามเวลา UTC ต่ออายุได้หลังหมดอายุ นักเรียนขอใบอนุญาตขี่ไม้กวาดได้ อีกสองประเภทต้องเรียนจบ ไอเทมใช้แทนหลักฐานไม่ได้
- `/ministry` — เข้าเวรตั้งแต่ยศ 1 เลือกผู้สมัครคนอื่นและประเภท อยู่ในพื้นที่และโลกเดียวกันห่างไม่เกินสามเมตร ผู้สมัครเห็นผู้ออก ราคา และระยะเวลา มีเวลา 60 วินาทีเพื่อตอบรับ หากบันทึกไม่สำเร็จจะคืนเงิน ตั้งแต่ยศ 2 เพิกถอนได้โดยเขียนเหตุผลและแจ้งเจ้าของ หัวหน้าผ่านเกณฑ์ยศทุกระดับ
- `/checklicences <sessionId>` — มือปราบมารที่เข้าเวรและมีสิทธิ์ดูประวัติตรวจประเภท สถานะ และวันหมดอายุของคนใกล้ตัวได้โดยไม่ต้องขออนุญาต เจ้าของได้รับแจ้ง ต้องมี sb-auror และใช้กับ sb-3rdeye ได้

| ใบอนุญาต | ชำระเงินและยอมรับ | วัน | graduatesOnly |
| --- | --- | --- | --- |
| ใบอนุญาตหายตัว | 1g | 365 | true |
| ใบอนุญาตขี่ไม้กวาด | 5s | 90 | false |
| ใบอนุญาตการค้า | 10s | 90 | true |

## ข้อสอบข้อเขียนการหายตัว

คำถามสามข้อสลับลำดับเกี่ยวกับจุดหมาย ความตั้งใจ และความรอบคอบ ต้องตอบถูกทั้งสามข้อ สอบตกไม่เสียเงิน ลองใหม่ได้หลังสองนาที ผลสอบผ่านใช้ได้ 30 นาทีจนออกใบอนุญาต การต่ออายุใช้กฎเดียวกัน

## config/ministry.json

```json
{
  "job": "ministry",
  "issueGrade": 1,
  "revokeGrade": 2,
  "requireDuty": true,
  "reachCm": 300,
  "offerSeconds": 60,
  "account": "purse",
  "exam": { "pass": 3, "cooldownSeconds": 120, "validMinutes": 30 },
  "types": {
    "apparition": { "fee": "1g", "days": 365, "graduatesOnly": true },
    "broom": { "fee": "5s", "days": 90, "graduatesOnly": false },
    "trade": { "fee": "10s", "days": 90, "graduatesOnly": true }
  }
}
```

เริ่มครั้งแรกจะสร้างไฟล์และตารางโดยคงค่าที่มีอยู่ ตั้งยศ การเข้าเวร ระยะเป็นเซนติเมตร เวลาเป็นวินาที บัญชี purse หรือ gringotts ค่าธรรมเนียมเหรียญที่ไม่ติดลบ จำนวนวันเต็มบวก และคะแนนผ่าน 1–3 ระบบเก็บประวัติและเหตุผลไว้

## API

ส่วนส่งออกเสริมทำงานแบบซิงโครนัส ก่อนโหลด has คืนค่า false และ list ว่าง list รวมเอกสารหมดอายุและถูกเพิกถอน โมดูลอื่นตรวจสิทธิ์ด้วย has ไม่มีระบบบินหรือเดินทางเพิ่ม

```ts
import { getMinistry, waitForSpellBox } from '@spellbox/sdk';

const sb = await waitForSpellBox();
const ministry = getMinistry();
const allowed = ministry?.has(player, 'broom') ?? false;
const papers = ministry?.list(player) ?? [];
ministry?.open(player);

sb.on('ministry:exam', (citizenId, passed) => {});
sb.on('ministry:issued', (holder, record) => {});
sb.on('ministry:revoked', (citizenId, kind, recordId) => {});
```

- `LicenceKind` → `apparition`, `broom`, `trade`
- `Licence` → `id`, `citizenId`, `kind`, `issuerId`, `issuedAt`, `expiresAt`, `revokedAt` (Unix, ms)
- SQL → `sb_ministry_licences`, `sb_ministry_current`, `sb_ministry_tests`

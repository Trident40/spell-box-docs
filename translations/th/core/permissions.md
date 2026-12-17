---
source: 177fbc0c41
---

# สิทธิ์

ใครทำอะไรได้บ้าง ระบบนี้ใช้บทบาท บทบาทคือรายการสิทธิ์ และบทบาทถูกมอบให้กับบัญชี

## ทุกอย่างประกอบกันยังไง

```
an account (SB-7KQ2MX)  ──holds──▶  roles (professor)  ──grant──▶  permissions (school.teach)
```

สิทธิ์เป็นของ **บัญชี** ไม่ใช่ของตัวละคร ศาสตราจารย์ก็ยังเป็นศาสตราจารย์ไม่ว่าจะเล่นตัวละครไหนอยู่ และคำสั่งของทีมงานก็ใช้ได้จากหน้าเลือกตัวละครด้วย

## สิทธิ์เป็นแค่ชื่อ

สิทธิ์คือชื่อที่คั่นด้วยจุด เช่น `school.teach` หรือ `admin.money` คำสั่งบอกว่าต้องใช้สิทธิ์ไหน แค่นั้นเอง

บทบาทระบุสิทธิ์ที่มันมอบให้ โดยมี wildcard สองแบบ:

| รูปแบบ | ตรงกับ |
| --- | --- |
| `school.teach` | ตัวนั้นตัวเดียวเป๊ะๆ |
| `school.*` | ทุกอย่างที่ขึ้นต้นด้วย `school.` |
| `*` | ทุกอย่าง |

## บทบาทที่มีมาให้

ใน `core.json`:

```json
"permissions": {
  "roles": {
    "owner": ["*"],
    "admin": ["admin.*", "school.*"],
    "headmaster": ["school.*"],
    "professor": ["school.teach", "school.points", "school.exam"],
    "prefect": ["school.points"],
    "moderator": ["admin.panel", "admin.players", "admin.kick", "admin.warn", "admin.dm", "admin.spectate", "admin.teleport", "admin.freeze", "admin.heal", "admin.reports", "admin.notes", "admin.history", "admin.noclip", "admin.ids"]
  },
  "owners": []
}
```

เปลี่ยนได้ตามใจ หรือเพิ่มของคุณเองก็ได้ บรรณารักษ์ที่สั่งกักบริเวณได้อย่างเดียว กรรมการควิดดิช หรือบทบาท "ม็อดฝึกหัด" ที่มีสิทธิ์ครึ่งหนึ่งของแอดมิน:

```json
"groundskeeper": ["school.points", "creatures.feed"]
```

ทุกสิทธิ์ที่โมดูลในตัวตรวจสอบมีรายการอยู่ใน [ข้อมูลอ้างอิงสิทธิ์](/reference/permissions)

## มอบบทบาท

จากคอนโซลเซิร์ฟเวอร์ (ต้องรัน `sb-admin` อยู่):

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

`<who>` คือไอดี Spell-Box ชื่อบัญชี หรือหมายเลขเซสชันของคนที่ออนไลน์อยู่ บทบาทเก็บในฐานข้อมูล จึงอยู่ถาวร

### เจ้าของ

ใครที่อยู่ใน `permissions.owners` จะมีบทบาท `owner` เสมอ ไม่ว่าฐานข้อมูลจะว่ายังไง นี่คือทางกลับเข้ามาถ้าคุณเผลอล็อกตัวเองออกไป:

```json
"owners": ["SB-7KQ2MX"]
```

## บทบาททีมงานกับตำแหน่งในโรงเรียนเป็นคนละเรื่องกัน

เรื่องนี้ทำให้หลายคนสับสน จึงขออธิบายให้ชัด

- **บทบาท** (หน้านี้) เป็นของบัญชี และปลดล็อกคำสั่ง `professor` คือบทบาท
- **ตำแหน่งในโรงเรียน** เป็นของ *ตัวละครนักเรียน* และอยู่ในประวัติการเรียน `prefect`, `head_student` และ `quidditch_captain` คือตำแหน่งในโรงเรียน มอบให้ด้วย `/schoolrole`

พรีเฟ็คคือนักเรียนที่ได้รับอนุญาตให้หักคะแนนได้นิดหน่อย นั่นคือตำแหน่งในโรงเรียน และอธิบายไว้ใน [หน้า `sb-school`](/modules/sb-school#prefects)

## ในโค้ดของคุณ

ป้องกันคำสั่งด้วยการระบุชื่อสิทธิ์ Spell-Box จะเช็กให้ก่อน handler ของคุณจะได้ทำงาน:

```ts
sb.commands.register('feedhippogriff', { help: '/feedhippogriff', permission: 'creatures.feed' }, (player, args, source) => {
  // only accounts with creatures.feed get here
});
```

เช็กเองด้วยมือที่ไหนก็ได้:

```ts
if (!sb.permissions.has(source, 'creatures.feed')) return;
```

และมอบหรือถอนบทบาทจากโค้ด:

```ts
await sb.permissions.grant('SB-7KQ2MX', 'professor', 'the headmaster');  // false if the role doesn't exist
await sb.permissions.revoke('SB-7KQ2MX', 'professor');
```

::: tip ตั้งชื่อสิทธิ์ของคุณเองได้เลย
คุณไม่ต้องลงทะเบียนสิทธิ์ที่ไหน เลือกชื่อที่มีชื่อรีซอร์สของคุณนำหน้า (`creatures.feed`) เช็กในโค้ด แล้วบอกเจ้าของเซิร์ฟเวอร์ให้เพิ่มเข้าไปในบทบาทที่ควรมี ใครที่มี `*` ก็มีอยู่แล้ว
:::

อีกเรื่องเล็กๆ: คำสั่งที่มี `permission` ไม่ต้องมีตัวละครอยู่ในการเล่น `player` ใน handler จึงอาจเป็น `undefined` ให้ใช้อาร์กิวเมนต์ `source` เพื่อดูว่าใครเป็นคนสั่ง

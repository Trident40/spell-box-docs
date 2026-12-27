---
source: b723fe07b2
---

# sb-spells

<div class="api-meta"><span class="tag server">เซิร์ฟเวอร์</span><span class="tag client">ไคลเอนต์</span></div>

คอยติดตามว่าตัวละครแต่ละตัวรู้คาถาอะไรบ้าง นักเรียนเรียนคาถาใน [`sb-school`](/modules/sb-school#learning-spells): เรียนทฤษฎีในห้อง แล้วฝึกด้วยบทเรียนวาดท่าโบกไม้กายสิทธิ์ของตัวเกมเอง ฝึกผ่านเมื่อไหร่ คาถานั้นก็เป็นของเขา คาถาที่ได้มาด้วยวิธีอื่น (`/teachspell` หรือโค้ดของคุณเอง) จะเล่นบทเรียนของเกมตอนที่เรียนรู้ สำหรับคาถาที่ ArcaneMP มีบทเรียนให้

อย่างอื่นก็สอนคาถาได้เหมือนกัน: หนังสือสักเล่ม เควสต์ หรือติวเตอร์หน้าตาน่าสงสัยในฮอกส์มี้ด

```ts
import { getSpells } from '@spellbox/sdk';

getSpells()?.grant(player, 'Accio');
```

## ล็อกคาถา

ค่าเริ่มต้น ตัวละครร่ายได้เฉพาะคาถาที่เรียนมาแล้วจริงๆ `sb-spells` ใช้ระบบล็อกคาถาของตัวเกมเอง คาถาที่คุณไม่รู้จึงไม่มีให้ใช้เลย เหมือนช่วงต้นของเกมเล่นคนเดียว

เมื่อถอนคาถา ระบบจะล็อกอีกครั้ง นำออกจากชุดคาถาของตัวละคร และแจ้งว่า “คาถา Accio เลือนหายไปจากความทรงจำของคุณแล้ว” เมื่อเปลี่ยนตัวละคร คาถาที่รู้เฉพาะตัวเดิมจะถูกล็อก ถ้าเกมยังโหลดอยู่ ระบบจะล็อกทันทีที่พร้อม

เมื่อเรียนคาถาจะเล่นบทเรียนของเกม คาถาสามบทจากหนังสือเล่มเดียวกันจะเล่นเรียงกัน ถ้าเรียนระหว่างฉากคั่นหรือเปิดเมนูอยู่ บทเรียนจะรอจนจบฉากหรือปิดเมนู

นี่คือสิ่งที่ทำให้โรงเรียน *มีความหมาย* นักเรียนปีหนึ่งร่าย Stupefy ไม่ได้จริงๆ จนกว่าจะมีใครสอน

## ชื่อคาถา

คาถาใช้ชื่อตามที่ตัวเกมตั้ง: `Lumos`, `Accio`, `Levioso`, `WingardiumLeviosa`, `Reparo`, `Protego`, `Stupefy`, `Expelliarmus`, `PetrificusTotalus`, `Incendio`, `Evanesco` และอื่นๆ ใช้ชื่อเดียวกันใน `subjects.json`, ใน `starterSpells` และในโค้ด

คำสั่งทีมงานไม่แยกตัวพิมพ์เล็กใหญ่ `/teachspell 3 accio` จึงสอน Accio เดียวกับวิชาคาถา ไม่เกิดคาถาซ้ำ

## Config

`config/spells.json`:

| การตั้งค่า | ค่าเริ่มต้น | ทำอะไร |
| --- | --- | --- |
| `lockSpells` | `true` | ปิดเพื่อให้ทุกคนร่ายได้ทุกคาถา คาถายังถูกติดตามอยู่ |
| `starterSpells` | `[]` | คาถาที่ตัวละครใหม่ทุกตัวรู้อยู่แล้ว เช่น `["Lumos"]` |

## คำสั่ง

| คำสั่ง | ใคร |
| --- | --- |
| `/spells` | ทุกคน: คาถาที่คุณรู้ |
| `/teachspell <id> <spell>` | `school.teach` |
| `/forgetspell <id> <spell>` | `school.teach` |

## สำหรับนักพัฒนา

```ts
const spells = getSpells();

spells?.list(player);               // ['Lumos', 'Levioso']
spells?.has(player, 'Accio');       // false
spells?.grant(player, 'Accio');     // true (false if they already knew it)
spells?.grant(player, 'Accio', { lesson: false });  // skip the game's lesson
spells?.revoke(player, 'Accio');
```

มันยิง `player:spellLearned` และ `player:spellForgotten`:

```ts
sb.on('player:spellLearned', (player, spell) => {
  if (spell === 'Expelliarmus') player.notify('The duelling club would like a word.');
});
```

อ่านเพิ่มได้ใน [หน้า API คาถา](/api/spells)

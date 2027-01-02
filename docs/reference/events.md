# Events

Every event the core and the built-in modules fire on the shared bus. Listen with `sb.on(name, handler)`.

```ts
sb.on('player:graduated', (player) => { /* ... */ });
```

How events work, and how to fire your own: [Events, callbacks & pushes](/core/events-and-callbacks#events).

## Accounts and characters

Fired by `sb-core`.

| Event | Arguments | When |
| --- | --- | --- |
| `account:connected` | `source, accountId` | Signed in, past the login screen. No character yet. |
| `account:disconnected` | `source, accountId` | They've left the server. |
| `character:created` | `source, citizenId` | A new character was just saved. |
| `player:loaded` | `player` | A character came into play. |
| `player:unloaded` | `citizenId, source` | A character left play: disconnect or `/logout`. |

`accountId` is the Spell-Box id.

## Changes to a character

Fired by `sb-core`.

| Event | Arguments | When |
| --- | --- | --- |
| `player:moneyChanged` | `player, account, balance, delta, reason` | Any money moved. `balance` is the new total and `delta` what changed, both in Knuts. |
| `player:jobChanged` | `player, job, previous` | A new job or a new grade. Both are `JobState`. |
| `player:gangChanged` | `player, gang, previous` | Same, for gangs. |
| `player:dutyChanged` | `player, onDuty` | On or off duty. |
| `player:stageChanged` | `player, stage, previous` | Student to graduate, or back. |
| `player:infoChanged` | `player, info, previous` | Name, birthdate, nationality or Witch/Wizard pick changed (`player.setInfo`, or staff on the player card). Both are `CharInfo`. |
| `player:itemUsed` | `player, item` | An item was used and the use wasn't cancelled. |
| `player:appearanceChanged` | `player, look` | The saved look changed. |
| `player:npcLookChanged` | `player, characterId` | Their NPC look was set, changed or taken off (`null`). |
| `player:languageChanged` | `source, language` | A player switched language (picked one, or their system's was detected). Fires with or without a character in play. |

## School

Fired by [`sb-school`](/modules/sb-school).

| Event | Arguments | When |
| --- | --- | --- |
| `player:sorted` | `player, house` | The Sorting (by `sb-sorting`, staff or your own resource), or a staff re-sort. |
| `player:needsSorting` | `player` | An unsorted student's character loaded. Fired every time until they have a house. |
| `player:lessonPassed` | `player, subject, lessonId, practised` | A lesson went on their record. `practised` is true when they just did the game's wand lesson for it. |
| `player:examRecorded` | `player, kind, subject, grade` | `kind` is `'owl'` or `'newt'`. |
| `player:yearAdvanced` | `player, year` | Moved up a year. |
| `player:graduated` | `player` | They've left Hogwarts. |
| `school:classStarted` | `subject, lesson, teacherSource` | A live class opened. `lesson` may be `null`. |
| `school:classEnded` | `subject, lesson, attendees` | `attendees` are citizen ids. |
| `school:houseCupWon` | `winners, standings` | End of term. More than one winner means a tie. |

## Spells

Fired by [`sb-spells`](/modules/sb-spells).

| Event | Arguments | When |
| --- | --- | --- |
| `player:spellLearned` | `player, spell` | A spell was granted. |
| `player:spellForgotten` | `player, spell` | A spell was revoked. |

## Voice casting

Fired by [`sb-voicecast`](/modules/sb-voicecast).

| Event | Arguments | When |
| --- | --- | --- |
| `player:voiceCast` | `player, spell` | They said an incantation and every check passed. `spell` is the name their spellbook uses. |
| `player:voiceCastToggled` | `player, on` | They switched voice casting on or off for themselves. |

## Quick menu

Fired by [`sb-menu`](/modules/sb-menu).

| Event | Arguments | When |
| --- | --- | --- |
| `menu:ready` | none | sb-menu has started (or restarted). Add your entries now. [`onMenu`](/api/menu#onmenu) listens for you. |

## Creatures

Fired by [`sb-creatures`](/modules/sb-creatures).

| Event | Arguments | When |
| --- | --- | --- |
| `creatures:tamed` | `player, { id, species, count }` | A player won the key game against a wild creature. `count` is how many this character has tamed in all. |
| `creatures:calmed` | `player, { id, species }` | A player calmed the creature in pen `id`. |

## Leveling

Fired by [`sb-leveling`](/modules/sb-leveling).

| Event | Arguments | When |
| --- | --- | --- |
| `player:xpGained` | `player, amount, reason, total` | XP landed (active time, or a resource's `addXp`). `amount` is after modifiers. |
| `player:levelChanged` | `player, level, previous` | The level changed. Once per change, not once per level crossed. |
| `player:awayChanged` | `player, away` | They stopped counting as at the keyboard, or came back. |

## 3rd eye

Fired by [`sb-3rdeye`](/modules/sb-3rdeye).

| Event | Arguments | When |
| --- | --- | --- |
| `3rdeye:selected` | `ctx` | Someone picked an option and the server's checks passed, after its `onSelect`. Handy for logs. `ctx` is the same [context](/api/thirdeye#the-context) `onSelect` got. |

An option's own `serverEvent` also fires on this bus, with the same `ctx`.

## Auror

Fired by [`sb-auror`](/modules/sb-auror).

| Event | Arguments | When |
| --- | --- | --- |
| `auror:restrained` | `target, by` | Incarcerous landed. `by` is the officer, or `null` when a resource did it. |
| `auror:released` | `target, by, how` | The ropes came off. `how` is `'released'` (an officer, or someone cutting a rope), `'escaped'` (a struggle worked), `'custody'` (they were locked up), `'expired'` (a rope with a time limit gave out) or `'staff'`. |
| `auror:charged` | `record` | A case file was written. `record` is an [`AurorCase`](/api/auror#cases). |
| `auror:custody` | `custody` | Someone went into a holding cell or Azkaban. |
| `auror:freed` | `citizenId, kind, early` | Someone came out. `kind` is `'cell'` or `'azkaban'`, `early` is true for a pardon or staff. |
| `auror:warrant` | `warrant` | A warrant was issued, or closed (`closedAt` is set). Filing a case that serves a warrant and `/clearrecord` both fire it for each warrant they close. |
| `auror:backup` | `officer, at` | An officer called for backup at `{ x, y, z }`. |
| `auror:reported` | `report` | A crime report was opened. `report` is an [`AurorReport`](/api/auror#reports-and-evidence). |
| `auror:reportClosed` | `report` | A report was closed: charged, gone cold, or closed by an officer. |
| `auror:seized` | `evidence, officer` | Something was seized in a search and put in the evidence locker. |
| `auror:pardoned` | `record` | A case was struck from someone's record, by an officer, the court or a resource. `record.pardonedAt` is set. |

## Wizengamot

Fired by [`sb-wizengamot`](/modules/sb-wizengamot). `courtCase` is a [`CourtCase`](/api/wizengamot#cases).

| Event | Arguments | When |
| --- | --- | --- |
| `wizengamot:filed` | `courtCase` | A case went on the court list: a trial, or an appeal. |
| `wizengamot:session` | `courtCase, what` | A hearing `'opened'`, or was `'adjourned'` without a verdict. |
| `wizengamot:stage` | `courtCase, stage` | The hearing moved on: `opening`, `plea`, `prosecution`, `defence`, `closing` or `deliberation`. |
| `wizengamot:plea` | `courtCase, plea` | The accused answered the charges: `'guilty'` or `'not_guilty'`. |
| `wizengamot:closed` | `courtCase` | A case closed. `courtCase.verdict` says how: `guilty`, `not_guilty`, `dismissed`, `withdrawn`, `upheld` or `overturned`. |

## Crime

Fired by [`sb-crime`](/modules/sb-crime). More on the [crime API page](/api/crime#events).

| Event | Arguments | When |
| --- | --- | --- |
| `crime:robbed` | `robber, victim, taken` | A robbery ended with something taken. `taken` is `{ coin, items: { name, count }[] }`, coin in Knuts. |
| `crime:brewed` | `player, recipe, ok` | A batch of illicit potion finished. `ok` is false when it was ruined. |
| `crime:fenced` | `player, fence, side, item, count, total` | A deal at a fence. `side` is `'sold'` or `'bought'`. |
| `crime:smuggled` | `player, outcome, pay` | A smuggling run ended: `'delivered'`, `'late'` or `'lost'`. |

## St Mungo's

Fired by [`sb-stmungos`](/modules/sb-stmungos). More on the [St Mungo's API page](/api/stmungos#events).

| Event | Arguments | When |
| --- | --- | --- |
| `stmungos:ready` | | sb-stmungos is up, or up again. Resources register their [remedies](/api/stmungos#remedies) here. |
| `stmungos:wounded` | `player, cause` | Someone fell and is waiting for a Healer. `cause` is `'creature'`, `'curse'` or `'accident'`. |
| `stmungos:revived` | `player, by, remedy` | Someone was brought round where they lay. `by` is the Healer, or `null` when a resource or staff did it. `remedy` is the item, `'rennervate'`, or `null`. |
| `stmungos:treated` | `player, by, remedy, healed` | Someone was treated. `healed` is the share of full health they got back. |
| `stmungos:admitted` | `player, bed, why` | Someone woke in the ward. `bed` is the bed's name or `null`. `why` is `'gaveUp'`, `'bledOut'`, `'healer'` or `'returned'`. |
| `stmungos:discharged` | `citizenId, early` | Someone left the ward. `early` is true when a Healer or staff let them go. |

## Admin

Fired by [`sb-admin`](/modules/sb-admin). More on the [admin API page](/api/admin#events).

| Event | Arguments | When |
| --- | --- | --- |
| `admin:action` | `activity` | Staff did something: a ban, a teleport, a weather change. `activity` is `{ at, by, via, code, action, target, detail }`, the same line the staff log shows. `code` names the translated line (`admin.log.ban`), or is `null` for lines other resources add. `via` is `game`, `web` or `console`. |
| `admin:report` | `report` | A player sent a `/report`. `{ ref, reporterId, reporterName, targetId, targetName, message, status, createdAt }`. |

## Billboards

Fired by [`sb-billboards`](/modules/sb-billboards).

| Event | Arguments | When |
| --- | --- | --- |
| `billboards:placed` | `board, by` | A board went up, moved or changed, including staff undoing a change. `by` is the staff member's source, or `0` for a resource. |
| `billboards:removed` | `id, by` | A board came down. |

## Shops

Fired by [`sb-shops`](/modules/sb-shops). More on the [shops API page](/api/shops#events).

| Event | Arguments | When |
| --- | --- | --- |
| `shop:purchased` | `player, shopId, lines, total` | A customer paid at the counter. `lines` is `{ item, count, price }[]`; amounts in Knuts. |
| `shop:sold` | `player, shopId, item, count, total` | A player sold something to a shop's "we buy" list. |
| `shop:deedChanged` | `shopId, owner, previous` | A deed shop changed hands. Citizen ids, `null` for the Ministry. |

## Housing

Fired by [`sb-housing`](/modules/sb-housing). More on the [housing API page](/api/housing#events).

| Event | Arguments | When |
| --- | --- | --- |
| `housing:movedIn` | `homeId, citizenId, tenure` | A character bought, mortgaged or rented a home, or was handed its deed. `tenure` is `'owned'`, `'mortgage'` or `'rent'`. |
| `housing:vacated` | `homeId, citizenId, reason` | A home stands empty again, or changed hands. `reason` is `'sold'`, `'transferred'`, `'ended'`, `'evicted'`, `'repossessed'` or `'staff'`. |
| `housing:paidOff` | `homeId, citizenId` | The last of a mortgage was paid. |
| `housing:payment` | `homeId, citizenId, amount, ok` | A rent or mortgage payment came due. `ok` false is a missed one. Knuts. |
| `housing:keyChanged` | `homeId, citizenId, given` | A key was handed out (`given` true) or taken back. |
| `housing:locked` | `homeId, locked, by, how` | The front door was locked or unlocked. `by` is `null` for a resource; `how` is `'key'`, `'forced'` (Alohomora or the Ministry) or `'system'`. |
| `housing:entered` | `player, homeId` | Someone walked in through "Go inside". |
| `housing:left` | `player, homeId` | Someone stepped back outside. |

## Potions

Fired by [`sb-potions`](/modules/sb-potions). More on the [potions API page](/api/potions#events).

| Event | Arguments | When |
| --- | --- | --- |
| `potions:ready` | none | sb-potions has started (or restarted). Define your potions and recipes now. [`onPotions`](/api/potions#adding-your-own) listens for you. |
| `potions:brewed` | `player, recipe, item, count` | A batch was bottled at a cauldron. |
| `potions:harvested` | `player, plant, item, count` | A plant was picked. |
| `potions:drunk` | `player, item, by` | A potion took hold on `player`. `by` is who gave it, or `null` when they drank it themselves. |
| `potions:cured` | `player, tags, item, by` | The potion treats something (`wounds`, `bones`, `poison`...). This is the one a hospital resource listens for. |

## The Daily Prophet

Fired by [`sb-prophet`](/modules/sb-prophet). More on the [Daily Prophet API page](/api/prophet#events).

| Event | Arguments | When |
| --- | --- | --- |
| `prophet:submitted` | `article` | A reporter handed a story in, or a resource filed one. |
| `prophet:published` | `edition` | An edition went to press. |
| `prophet:pulled` | `edition, articleRef, reason` | A printed story was withdrawn. `articleRef` is `null` for a whole edition. |
| `prophet:bought` | `player, edition, price, standId` | Someone bought a copy. `standId` is `null` for a delivery by owl. Price in Knuts. |

## Jobs

Fired by [`sb-jobs`](/modules/sb-jobs#rounds-of-work). `round` is a [`JobRoundInfo`](/api/jobs#tasks-active).

| Event | Arguments | When |
| --- | --- | --- |
| `jobs:roundStarted` | `player, round` | A worker set off on a round. |
| `jobs:pointDone` | `player, round, done` | A stop was done. `done` counts from 1. |
| `jobs:roundFinished` | `player, round, pay` | The last stop was done and the piece work paid. `pay` is what landed, in Knuts, after the hourly cap. |
| `jobs:roundAbandoned` | `player, round` | A round ended unpaid: dropped, off duty, timed out, restrained. |

## A few things worth knowing

- **Handlers are isolated.** One that throws is logged, and the others still run.
- **`player` is live.** You can call methods on it straight away.
- **Don't do slow work in the busy ones.** `player:moneyChanged` fires a lot. If you need to write to a database, do it without holding things up.
- **Events tell you what happened; they don't let you stop it.** To refuse a new character, use a [creation hook](/core/characters#the-lifecycle-and-where-you-can-hook-in). To cancel an item use, return `false` from its `useable` handler.

## Your own

```ts
sb.emit('honeydukes:sold', player, 'sugar_quill', price);
```

Prefix them with your resource's name, and write down their arguments in your readme so others can build on you.

# Changelog

Every release, newest first. Downloads are on [GitHub Releases](https://github.com/Trident40/spell-box/releases). How to move between versions is in [Updating](/guide/updating).

## Next release

### New

- **NPC looks: play as one of the game's own characters.** 🎭 A character can now wear the body of a game character (a goblin, a ghost, Professor Fig) instead of the one from the creator. It's off by default: turn it on with `characters.npcLooks` in `core.json` and list the characters you want. Staff give one from the player card (the new **NPC look** dropdown) or with `/npclook`, and you can open a few to everyone as a **Play as** choice in the creator. It's saved with the character and everyone sees it. [More](/core/characters).
- **For developers:** `player.npcLook` (`get`, `set`, `clear`), `sb.npcLooks` and the `player:npcLookChanged` event.
- **[sb-voicecast](/modules/sb-voicecast): cast by voice.** 🪄 A new optional resource. Switch it on with `/voicecast` or **N**, say "Stupefy" into voice chat and your wand casts it, gesture and all. The hearing is done by the player's own game and no audio leaves their PC. The server still decides: only spells the character has learned, none on your `blocked` list, not while tied up or gravely wounded, and never faster than `cooldownSeconds`. `mode: "hold"` makes the wand listen only while the key is held. It needs ArcaneMP 1.21 or newer. It's in the main download and also comes as a [zip of its own](/modules/sb-voicecast#standalone-download).
- **For developers:** `getVoiceCast()` (`isOn`, `setOn`, `canCast` for rules of your own), the `player:voiceCast` and `player:voiceCastToggled` events, and `getSpells().locked()`.
- **Staff can unlock the game's doors.** Players join without a story save, so doors the story would have opened (the Hogwarts kitchens, for one) stay locked for everybody. Stand at the door, type `/doors` for a numbered list of what's near, then `/door unlock 1`. It's unlocked for everyone and stays that way after restarts. `/door lock`, `/door reset` and `/door held` do what they say, and `/door area` handles the few places the game shuts with an area lock. New permission: `admin.doors`. [More](/modules/sb-admin#doors).
- **Housing** staff can list paused payments and apply or discard a recorded change with `/homeadmin` after checking the ledger.

### Fixed

- **Shops** checks that goods are returned when a seller's payout fails. It retries payment only for missing goods and logs a reference if staff need to check the balance.
- **[sb-sorting](/modules/sb-sorting)** no longer replaces an old `school.json` or `sorting.json` it can't read with the shipped defaults on its first start. It stops and names the file, so your own Sorting Hat setting and questions are taken over once the file is fixed. A supplies list that names the same item twice is refused with a clear message: give the item one line with the total count.

## 0.2.39

The New Years Update. Eight new optional modules: St Mungo's Healers, homes in Hogsmeade, Herbology and Potions, the Daily Prophet, trials before the Wizengamot, two-way mirrors, Ministry licences, and the Sorting Hat as a resource of its own. Each one is its own folder. Run the ones you want and leave the rest out.

::: warning The new places ship unplaced
Ward beds, homes, herb plots, cauldrons, foraging spots, the courtroom and newsstands are yours to put down, because every server lays its world out differently. Walk to the spot and run one command (`/mungoplace`, `/homeadmin create`, `/potionplace`, `/courtplace`, `/prophetadmin stand`). [Setting up locations](/guide/setting-up-locations) has the whole list. Ministry licences, two-way mirrors and the Sorting Hat need no placing.
:::

### New

- **[sb-prophet](/modules/sb-prophet): the Daily Prophet.** 📰 A new optional resource. Reporters write stories in a newsroom (bold, italics, crossheads, pulled quotes, photographs by link that move like proper Prophet ones), editors approve them and send editions to press, and everyone buys the paper at a newsstand or has it brought by owl. A new job with five ranks from Cub Reporter to Editor-in-Chief, who hires, promotes and dismisses, sets the cover price and keeps the till. Staff get `/prophetadmin` to place newsstands, withdraw printed stories and bar writers.
- **For developers:** `getProphet()` (`file`, `latest`, `edition`, `editions`, `open`, `give`, `isStaff`, `powers`, `stands`, `price`) and the `prophet:submitted`, `prophet:published`, `prophet:pulled` and `prophet:bought` events.
- **[Ministry licences](/modules/sb-ministry)** add written Apparition exams, broom licences and trade permits. Clerks issue papers to nearby applicants and officers with records access can check them.
- **[sb-stmungos](/modules/sb-stmungos): St Mungo's Healers.** A new optional resource. Go down and you lie gravely wounded while every Healer on duty gets the call and a marker on their map. They bring you round with Rennervate or a potion, patch you up with Episkey, and keep notes on everyone they treat. Nobody comes? You wake in a ward bed, a few Galleons lighter.
- **The Healer's Office (K).** The wounded, the ward and its beds, patient notes, the hospital stores, and a Staff page where the Healer-in-Charge takes people on, sets grades and dismisses.
- **Hospital wing for students**, first aid with a phial of dittany when no Healer is on duty, and curse wounds reported to the Auror Office. Nobody gets out of ropes or a cell by fainting.
- **For developers:** [`getStMungos()`](/api/stmungos) (`remedies.register`, `revive`, `treat`, `admit`, `discharge`, `isWounded`, `exempt`) and the `stmungos:*` events. A potions resource can teach the hospital new remedies in one line.
- **[sb-sorting](/modules/sb-sorting): the Sorting Hat is its own resource.** Run it and the Hat sorts as before. Leave it out and the Sorting is yours: new students arrive unsorted, staff sort them with `/sortplayer`, or your own resource runs a ceremony with `player:needsSorting` and `getSchool().sort(player, house)`.
- **Sorting in game.** `"when": "arrival"` in `sorting.json` has new students arrive unsorted and sit under the Hat with `/sort`, on a screen of its own: random, the Hat's questions, or their own choice.
- **School supplies first.** `supplies.required` holds the Sorting until a student carries everything on your list. `/supplies` shows what's missing.
- **For developers:** `getSorting()` (`mode`, `when`, `supplies`, `hasSupplies`, `open`) and the `player:needsSorting` event.
- **[sb-potions](/modules/sb-potions): Herbology and Potions.** A new optional resource. Staff put down herb plots, cauldrons and foraging spots with `/potionplace`. Players grow eleven plants (water them, feed them, pick them before they wither), gather the wild ingredients and brew sixteen potions in batches. The potions do something: Wiggenweld heals, Edurus halves the harm, Invisibility hides you, a Sleeping Draught drops you on the floor, Felix Felicis makes your XP count for more. Two ranks to climb, Potions and Herbology, from Novice to Master.
- **Potions in the shops.** With sb-potions running, the apothecary's price list gains the ingredients and a shelf of potions, and there's a new ready-made shop, Dogweed and Deathcap, for seeds and fertiliser.
- **For developers:** [`getPotions()`](/api/potions) and `onPotions()` (`treats`, `apply`, `administer`, `definePotion`, `defineRecipe`, `definePlant`, `registerEffect` and more), the events `potions:brewed`, `potions:harvested`, `potions:drunk` and `potions:cured`, and [`addCatalogue`](/api/shops#addcatalogue) on the shops API.
- **[sb-wizengamot](/modules/sb-wizengamot): trials before the Wizengamot.** A new optional resource that picks up where the Auror Office leaves off. Officers send a case up for trial instead of sentencing on the spot. An Interrogator prosecutes, an advocate defends, both put exhibits before the court, and a presiding member runs the hearing in Courtroom Ten: the plea, objections, binding the accused in the chair, calling for order. The verdict comes from the bench, or from a vote of the members in court, and the sentence is carried out by the Auror Office. Two new whitelist jobs come with it, the Wizengamot (Court Scribe up to Chief Warlock) and the Advocates' Chambers, each with a boss who hires and promotes.
- **Appeals.** Anyone convicted can appeal once, within a week, for a fee. The Chief Warlock hears it, and an overturned conviction is struck from the record, frees them and pays the fine back.
- **Setting it up:** copy the `sb-wizengamot` folder in, list it after `sb-auror`, and have staff with `admin.court` place the courtroom with `/courtplace`. The court screen is **U** or `/court`. Settings are in the new [`court.json`](/reference/config#court-json); no other config changes.
- **For developers:** [`getWizengamot()`](/api/wizengamot) and the `wizengamot:*` events. [`getAuror()`](/api/auror) gains `charges()`, `pardon()`, a `fine` and `as` on `charge()` for trusted callers, and the `auror:pardoned` event.
- **[sb-housing](/modules/sb-housing): homes in Hogsmeade.** A new optional resource. Staff put a notice on a front door with `/homeadmin create 400g 12g <name>`, and players buy the place outright, take a Gringotts mortgage (a fifth down and eight weekly instalments by default) or rent it by the week.
  - **Three kinds of home.** One of the game's own doors, locked and unlocked for real. A "Go inside" spot that takes you indoors. Or a private inside in its own virtual world, so a whole street can share one set of rooms.
  - **Payments come out of the vault on their own**, whether the resident is in play or not. Two missed payments bring warnings by owl, and the third loses the home: tenants are evicted and Gringotts repossesses a mortgaged house. Arrears can be paid at the door or with `/myhome`, and a mortgage can be cleared early.
  - **Keys, locks and a chest.** Hand keys to friends, take them back or change the locks. Visitors can knock. Each home has a storage chest (with sb-inventory), and whoever loses a home has seven days to collect what was in it.
  - **Moving on.** Sell back to the Ministry for half of what you paid in, or hand the deed to another character for a price you agree.
  - **Breaking in.** Aurors on duty can force a locked door, and the resident is told. Alohomora on a home's real door is there too, off by default.
  - For developers: [`getHousing()`](/api/housing) with `canBuy` to stop a sale, and eight [`housing:*` events](/reference/events#housing).
- **[Two-way mirrors](/modules/sb-mirrors)** let students and graduates exchange names nearby, leave written messages for friends who are away and answer written calls. Use a mirror or type `/mirror`.

### Changed

**[sb-characters](/modules/sb-characters#waking-up)**

- **A "Waking up" screen covers the trip.** After you pick a character and where to wake up, the game has to bring that part of the map in. That used to leave you standing on the character screen scene until it was done. Now a loading screen covers it from the pick until you're standing on the spot.
- **A move that doesn't land is made again.** If the game can't finish the move across the map, the open world is loaded with you standing on your spot instead of leaving you where you were.
- The server console says how long each wake-up took, and warns about any over 20 seconds.

**[sb-school](/modules/sb-school)**

- The school no longer sorts anybody itself. `sorting` and `sortingQuiz` in `school.json` and `config/sorting.json` aren't read any more; `/sort` moved to `sb-sorting`.
- The quiz callbacks the character creator calls are now `sb-sorting:quiz` and `sb-sorting:answer`. Creators that read the names from `sb.characters.options().sortingQuiz` need no change.

### Fixed

- **The Daily Prophet** tracks writer pay and till withdrawals, refunds failed deliveries to the original account and respects Cancel in newsroom dialogs.
- **Wizengamot** prevents duplicate appeal fees and overlapping hearings in one room, checks attendance at the bench and keeps private drafts inside the current court screen.
- **Potions** protects crops and batches against duplicate collection after interrupted saves, asks before discarding and refreshes first-pick access when the timer ends.
- **Housing** caps mortgage arrears at the unpaid balance, protects deed payments and keeps each former resident’s chest collection window open independently.
- **When a payment's outcome is uncertain**, Homes, Potions, the Wizengamot and the Prophet pause that home or operation and write a reference to the server log, so nothing is paid or handed out twice. The module pages say how to check it. A staff command to clear a paused home follows in 0.2.40.
- **[Satchel hotbar](/modules/sb-inventory)** keys **5–8** no longer switch spell sets as you use items. Switch sets with **F1–F4** or the wheel. Custom spell-set keys are inactive while the hotbar holds the game’s set keys. Set `blockLoadoutKeys` to `false` in `inventory.json` to keep the previous behaviour.
- **[Spellbook](/modules/sb-spells)** no longer opens when you press **B** to dismount a broom. The `/spells` command still works while mounted.
- **Clothes bought at a clothier could get stuck on you** ([sb-inventory](/modules/sb-inventory), [sb-shops](/modules/sb-shops)). After a server restart, a piece from a shop's price list that isn't in `wardrobe.json` wasn't an item again until somebody opened that shop. Anyone already wearing one couldn't take it off or drop it, and was told their satchel was full when it wasn't. Shops now make every piece on their price lists an item as they start, and the satchel knows the game's clothing by itself, so a worn piece can always come off. "Your satchel is full" is only said when it is.
- **The Healer's Office** ([sb-stmungos](/modules/sb-stmungos)): Cancel really cancels, and the Office copes with being closed and reopened quickly.
- **The quick menu's Keys list** ([sb-menu](/modules/sb-menu), **F6**) shows every module's real keys.
- The start-up module list knows every shipped module, and the staff panel names every permission in all 12 languages.

### Do I need to change my config?

No. Nothing has to be edited and your configs are never overwritten. Every 0.2.38 config loads as it is, each new module writes its own config the first time it starts, and new database tables make themselves.

What you do need to do is **add folders**:

- **`sb-sorting`, if you want the Hat to keep sorting.** Copy it from the release into your `resources` folder and list it after `sb-school`. On its first start it takes over your old sorting setting and questions by itself. If you skip it, new students arrive unsorted and the log tells you why. Details: [Updating from 0.2.38 or older](/modules/sb-sorting#updating-from-0-2-38-or-older).
- **Any of the other new modules you want:** [`sb-stmungos`](/modules/sb-stmungos), [`sb-housing`](/modules/sb-housing), [`sb-potions`](/modules/sb-potions) (start it after `sb-ui`), [`sb-prophet`](/modules/sb-prophet), [`sb-wizengamot`](/modules/sb-wizengamot) (list it after `sb-auror`), [`sb-mirrors`](/modules/sb-mirrors) and [`sb-ministry`](/modules/sb-ministry). All optional. Leave one out and nothing else changes.

Then place your locations (see the box at the top).

Worth a look, only if you want different behaviour:

- Already have an apothecary open? Run `/shopadmin restock <shop> apothecary` once so the new potion ingredients show up on its shelves.
- The new "Waking up" loading screen is on by default. `"loadingScreen": false` in `spawns.json` turns it off.
- `"when": "arrival"` in `sorting.json` gives you a Sorting in game, and `supplies.required` asks for school supplies first.

## 0.2.38

The creatures update. Pens were a place to do chores. Now there's a reason to roll your sleeves up.

### New

- **The key game** ([sb-creatures](/modules/sb-creatures#the-key-game)). A ring closes around W, A, S or D and you press that key before it shuts. It plays on an engraved brass dial with a trust bar and a streak. The order is new every time, your character stands still while it's up, and the server marks the run again from your key presses before anything is handed out.
- **Wild creatures to tame.** Staff mark a wild ground with `/creatureplace wild <species>` and a wild creature roams there (needs ArcaneMP 1.20.0). Get close, `/creature tame` (or the 3rd eye), and win the key game: it walks with you for ten minutes. Lose and it bolts.
- **Calm a restless creature.** Pens have a third meter, calm, beside food and grooming. `/creature calm` is the key game too.
- **A level for every species.** A Puffskein is gentle, a Hippogriff wary, a Graphorn fierce. Owners set the levels, the keys (arrow keys if you like) and which species plays at which level in `creatures.json`, or switch the game off for a plain progress bar.
- **For developers:** `getCreatures().play(player, { title, species })` runs the key game for your own resource, `wilds()` lists the wild grounds, and `creatures:tamed` and `creatures:calmed` fire on the shared bus.
- **sb-creatures is also available as its own download** (`sb-creatures-0.2.38.zip` on the release) for servers that left it out.

### Changed

**[sb-creatures](/modules/sb-creatures)**

- The module has a screen of its own now, so it ships a client script and a page as well as the server script. Nothing to set up: replace the folder as usual.
- `/creature` shows calm beside food and grooming, and `/creatureplace list` lists wild grounds too.

### Do I need to change my config?

No. An existing `creatures.json` keeps working and the new settings take their defaults. Wild grounds ship unplaced, like pens: see [Setting up locations](/guide/setting-up-locations).

## 0.2.37

The biggest update yet, and most of it came straight from community ideas: far fewer chat commands, a HUD that's all ours, real work to do in seven new jobs, clothes and food to buy, and a whole wrong side of the law.

::: warning You set most of the new places yourself
Shops, job routes in Hogsmeade, job desks, fences, cauldrons, Gringotts tellers, Owl Post Offices and creature pens ship **unplaced**, because every server lays its world out differently. Walk to the spot and run one command. [Setting up locations](/guide/setting-up-locations) has the whole list.
:::

### New

- **[sb-menu](/modules/sb-menu): the quick menu.** F6 lists everything your character can open right now (satchel, school planner, spellbook, Gringotts, job, level, Auror Office, report to staff, language...) and every Spell-Box key. Arrow keys, Enter, type to filter. Other resources add their own entries.
- **[sb-crime](/modules/sb-crime): the wrong side of the Ministry.** Contraband in three Ministry classes, gathering and brewing illicit potions at hidden cauldrons, fences that take turns and pay less the more you flood them, binding ropes, robbery of a bound character (with firm anti-grief limits), and smuggling runs that can tip off the Aurors. Adults only by default.
- **[sb-owlpost](/modules/sb-owlpost): Owl Post.** Letters from anywhere, parcels from staff-placed offices, with its own inbox and writing screen on **P**. Optionally a [real owl](/modules/sb-owlpost#real-owls-optional) flies to the recipient (off by default, needs ArcaneMP 1.20.0).
- **[sb-creatures](/modules/sb-creatures): magical creature pens.** Staff place a pen with `/creatureplace pen <species>` and an animal appears when someone is nearby (needs ArcaneMP 1.20.0). Feed, groom and muck out from the 3rd eye or with `/creature`. Pens join the creature keeper's rounds and care earns a little XP.
- **The school planner** ([sb-school](/modules/sb-school#the-school-planner)), on **O**: timetable with countdowns and "show me the way", the House Cup as hourglasses with recent awards, your record, and a staff page where professors start classes, mark students present and award points from drop-downs. `/timetable`, `/housecup`, `/points` and friends open it on the right page.
- **A school run by staff, in one setting.** `"school": "staff"` in `school.json` hands lessons, years, exams and graduation to professors. `"auto"` (the default) keeps the school running itself. See [A school run by staff](/modules/sb-school#a-school-run-by-staff).
- **The Sorting Hat can ask first.** `"sorting": "quiz"` has the Hat put a few questions to new characters before it calls a house.
- **The spellbook** ([sb-spells](/modules/sb-spells#the-spellbook)), on **B**: every spell by subject and year, what you know, and which lesson teaches the rest.
- **Seven working jobs** ([sb-jobs](/modules/sb-jobs)): Hogwarts caretaker's staff, Hogsmeade street sweepers, window cleaners, greenhouse hands, Owl Post runners, shop assistants and creature keepers. Each has **rounds of work**: a few stops picked at random, a bar to fill at each, piece work paid on top of the wage. Three grades each, and the top one runs the place. Students can do caretaker and greenhouse chores after class for half pay.
- **Clothing shops** ([sb-shops](/modules/sb-shops)): browse by slot, **try pieces on** in a looking glass, buy and wear. Gladrags Wizardwear, Madam Malkin's and Second-Hand Robes come ready to place.
- **Food and drink**: the Three Broomsticks, the Hog's Head, Honeydukes and the Hogwarts Kitchens, with 17 new things to eat and drink. Food gives a little health back. Firewhisky is of-age only.
- **Run a clothier or a pub.** Trade and deed shops can order stock from a supplier, paid from the till.
- **Investigations** ([sb-auror](/modules/sb-auror)): crimes file a report on their own (what, where, when and a vague description, never a name). Officers link suspects, keep seized goods in an evidence locker, and turn a report into a case, a warrant or nothing. Searches list contraband first, and seizing it pays a bounty.

### Changed

**[sb-ui](/modules/sb-ui)**

- The game's own health bar and spell diamond are hidden by default, on new and existing servers. Our HUD has its own **spell row**: the four slotted spells, the spell set and cooldowns.
- The HUD shows when you're speaking, your voice range and who is speaking nearby. See [Voice chat](/modules/sb-ui#voice-chat).
- The house is one quiet line now, "Ravenclaw · Year 3", in place of the big crest. `house.style` takes `"text"`, `"crest"` (a small one) or `"off"`.
- Toasts step aside for an open menu, the progress bar no longer slides in from the side, and the menu highlight stays put under a still mouse.

**[sb-3rdeye](/modules/sb-3rdeye)**

- Sub-menus, questions before an option runs (an amount, text, a choice, a nearby player, yes or no), cooldowns that count down on the option, and headings when several resources add options.
- 1 to 9 pick straight from the list. Tap the eye key twice to keep it open.

**[sb-gringotts](/modules/sb-gringotts)**

- Transfers: pick who to pay from people next to you and people you paid lately, with quick amounts. Sums of 500 Galleons or more ask twice.
- Statements: search, filters for wages, fines, transfers and counter visits, and totals in and out.
- Tellers in the world on the 3rd eye, once you place them.

**[sb-leveling](/modules/sb-leveling)**

- **L** opens your level page. A client that only *says* it's active is believed for 30 minutes unless the server sees something itself.
- Other resources can grant XP with a per-source hourly cap.

**[sb-inventory](/modules/sb-inventory)**

- Shift-click moves an item to the open trunk and back, double-click uses or wears.
- Tooltips say what an item does. Contraband gets a red corner.
- Refusals say why (too heavy, too far, pockets full), and Give opens a picker of nearby players.
- Things dropped on the ground survive a restart. Trunks, chests and piles open from the 3rd eye.
- Staff: **Keeper's tools** in the satchel places trunks and manages the wardrobe list, so `/stash`, `/wardrobe` and `/gearids` are no longer needed.

**[sb-admin](/modules/sb-admin)** and **[sb-billboards](/modules/sb-billboards)**

- Both are in all 12 languages now, the web panel included (it has a language picker).
- The player list is paged and searched on the server, and finds offline players so they can be noted, warned or banned.
- A saved, searchable log of staff actions. Bans can be changed without lifting them and carry an appeal note. **Return** takes you back after a Go to.
- Web panel sessions end after 2 hours idle. IPs and device ids are only shown to roles that may ban.
- Board headings shrink to fit in every language, and moving a board no longer fails when its content type was switched off.

**[sb-core](/modules/sb-core)**, **[sb-login](/modules/sb-login)**, **[sb-characters](/modules/sb-characters)**

- Saves ride out a database that hiccups or drops: they retry, and anything that still can't be written is kept in `unsaved-characters.json` and put back at the next start.
- Several new players joining at the same moment could hit a database deadlock. Fixed.
- A slow server says so on the login and character screens, with a Try again button, instead of looking frozen.
- One tidy start-up summary of which modules started, and `sbmodules` prints it again.
- Optional pruning of the money log: `economy.moneyLogDays`.
- Wrong-PIN counting can't be beaten by parallel guesses.

### Fixes

- **[sb-gringotts](/modules/sb-gringotts)**: a vault statement could come back short or empty for a character with a busy purse. It now picks out vault lines first.
- **[sb-core](/modules/sb-core)**: paying into the vault of someone who's away could be refunded to the sender while the other vault kept the coin, if only the log line failed to write.
- **[sb-shops](/modules/sb-shops)**: a refused purchase no longer shows up as a script error in the error log.

**[sb-characters](/modules/sb-characters)**

- Waking up where you left off inside the castle (a dormitory, a common room or a tower) no longer drops you into the lake. The game used to look up to 500 m down for a floor and found the ground under the castle before the room itself had loaded. It now only looks just under the spot and waits for the room. A character who already woke up in the water once can pick their common room or another spot to get back.

### For resource authors

- New: `sb.characters.findByName`, `sb.jobs.define`, an `account` filter on `sb.money.history`, `getMenu()` / `onMenu()`, `getCrime()`, `getJobs().tasks` (register your own rounds of work), `getLeveling().addXp` with a source and hourly cap, and the new [3rd eye option fields](/api/thirdeye).
- `pnpm check-rules` is part of `pnpm verify`.
- Built against the ArcaneMP 1.20.0 types.

### Updating from 0.2.36

1. Copy `dist/` and `package.json` into every `sb-*` folder, and add the four new folders: `sb-menu`, `sb-crime`, `sb-owlpost` and `sb-creatures`.
2. **No config needs changing.** Every 0.2.36 config file loads as it is, every new setting has a default and your files are left as they are. New database tables are made on the first start. `sb-school` has a screen now, so it needs `sb-ui` running.
   - Edited the Honeydukes or Three Broomsticks price lists in `shops.json`? Yours are kept. `/shopadmin restock <id>` adds the new food and drink to a shop that's already open.
3. Existing servers get the seven jobs by themselves. To leave one out, list it in `hideJobs` in `sb-jobs/config/jobs.json`.
4. The game's health bar and spell diamond are now hidden. To keep them: `"hideGameHud": { "health": false, "spells": false }` in `sb-ui/config/hud.json`.
5. **Place your locations.** Shops, Hogsmeade job routes, job desks, fences, tellers, post offices and creature pens are yours to set: [Setting up locations](/guide/setting-up-locations).
6. New default keys: **F6** quick menu, **O** school planner, **P** Owl Post, **B** spellbook, **J** job page, **H** work at a stop, **L** level page, **Y** hands up. Players can move them in Controls.

## 0.2.36

Two fixes: text boxes that froze the player, and the satchel's close-up views.

### Fixes

**[sb-ui](/modules/sb-ui)**

- Typing in a text box (giving coin through the 3rd Eye, an item amount, a house points reason, naming a shop or setting a deed price) no longer freezes the player. Before, every key press quietly opened a fresh, empty box over the one being typed in, so nothing appeared, Enter and Esc answered the wrong box, and the mouse cursor stayed on screen with no way to move until the game was closed.
- A menu or text box that ends up answered without knowing which question it was now just closes and gives the mouse and keyboard back, instead of waiting forever.
- A text box lets go of the keyboard before its screen gives input back to the game, not after.

**[sb-inventory](/modules/sb-inventory)**

- The satchel's Waist and Face close-ups stay inside the Looking Glass. Before, the closer views spilled past the glass and over the room behind the satchel. Full length is unchanged.

**For resource authors**

- `on()` from `@spellbox/ui-kit` now ignores the browser's own events that share a name with a message from the client (`input`, `reset`, `error` and so on). If you wrote your own `on()` for a page, see [Client and UI](/build/client-and-ui#the-page) for the one-line check to add.

### Updating from 0.2.35

1. Copy `dist/` and `package.json` into every `sb-*` folder.
2. No config or database changes.

## 0.2.35

Every module, faster, nicer to look at and easier to use. Gringotts and jobs get proper pages.

This one touched all fifteen modules, so it's a long list. The short version: fewer database writes everywhere, lighter screens, keyboard shortcuts on nearly every page, and a pile of small things that used to trip people up.

### Do I need to change my config?

**No.** Every new setting has a default and picks it up on its own. Your `config/` folders stay exactly as they are. If you want to tune something new, the settings are `database.slowQueryMs` in `core.json`, `fadeWhenIdle` in `hud.json`, `idleTraceMs` in `3rdeye.json`, and `clientBudget`, `maxLivePages` and `undoSteps` in `billboards.json`. All of them are on the [config reference](/reference/config).

### Changes to existing modules

**[sb-core](/modules/sb-core)**

*Performance*

- Character saves are batched: up to 50 characters to a transaction, three transactions at a time. Each character only sends the columns that changed, and one with nothing new costs no query at all.
- Money log lines that land close together go in as one multi-row insert.
- Joining loads the PC and the account in one query, and account search asks the database far fewer times.
- The rate limiter sweeps out idle buckets every 60 seconds, so it doesn't grow over a long uptime.

*How it works*

- New console command `spellbox stats`: characters in play, the save and money-log queues, rate-limit buckets held, and memory.
- `spellbox save` now says how many characters it wrote and how long it took.
- New setting `database.slowQueryMs` (default `1000`, `0` turns it off) warns about slow queries, at most once every 10 seconds.
- Clearer MySQL errors: a wrong password, a missing database, nothing listening, or a bad host name each get their own line on what to check. A failed migration names the database's own error.
- The console notes which character each player loads, when they leave and how long they played, warns if the minute save runs slow, and says how many characters it saved on shutdown.
- A callback that gets input it doesn't accept is turned away with a short warning in the console, not a red error box.
- Picking a character and `money.addOffline` wait for that character's save if one is still going. It's usually a few milliseconds, and it's what makes the fixes below work.
- The error log (**F10**) works from the keyboard: ↑ ↓ Home End move, Enter copies, → ← show or hide details.
- Going back to character select closes any screen left open from play.
- Toasts have a fourth kind, `warning` (or `warn`), in amber with its own glyph.

*Looks*

- Lighter pages all round: cheaper floating motes, cached glyphs, fonts that start loading straight away, and no background blur on see-through pages.

*Fixes*

- A quick logout and rejoin could lose money or items.
- `addOffline` landing during a logout could be overwritten by the logout save.
- Stopping the server now waits for writes that are still going.
- Role grants are applied in one go, so two at once can't trip over each other.

**SDK and ui-kit**

- `createManagedView` keeps only the latest copy of `replay` events while a page loads, caps its queue at 500, and cleans up its listeners on `destroy()`.
- ui-kit's `on()` returns a function that stops listening, and `<html>` gets an `sb-fonts` class once the fonts are in.
- `EyeOption` has the new `disabled` field (see sb-3rdeye).

**[sb-ui](/modules/sb-ui)**

*Performance*

- The HUD reads the game ten times a second only while something is moving, five times a second otherwise, and less again with the pause menu up. Breath now drains and fills at the same speed whatever the frame rate.
- Nothing is sent to the page unless it changed, and the page updates what's drawn instead of rebuilding it.

*Looks*

- New setting `fadeWhenIdle` (seconds, default `12`, `0` to `600`, `0` never fades): after a calm spell the meters and the name card fade back, and come straight back the moment anything changes.
- The purse counts coins up and down, with a label for the difference. Tracker lines slide in and out. The clock swaps between sun and moon.
- The same toast again shows ×2, ×3 instead of stacking copies.
- A side menu slides the name card out of its way. When you go down the card steps back and the breath, broom and mount bars tuck away.
- Menus take Home and End.

*Fixes*

- The pause menu fade.
- The progress bar overlapping the mount meters.
- A second progress bar leaving the first one waiting.

**[sb-login](/modules/sb-login)**

*How it works*

- The PIN pad's number keys actually work now. Escape goes back a step, Delete clears the PIN, and pasting a PIN types it in.
- Mistakes show under the box they belong to, and going back keeps everything you'd typed. There's a Caps Lock warning on the confirm box.
- After a few wrong guesses the pad counts down to the next try. For anyone building their own page: `spellbox:authr` may carry `retryAfter` (seconds), and the page's `auth` may carry a `rid` that comes back on `authResult`.

*Performance*

- The page's script went from 220 KB to 96 KB, and the crest pictures no longer ship with the login, so the gate comes up faster.

**[sb-characters](/modules/sb-characters)**

*How it works*

- *Accept & begin* goes straight on to the wake-up step.
- The character you played last is picked for you, and so is each character's last wake-up spot.
- Keys: number keys, Home/End, Delete arms a deletion (with a 4 second fuse), Backspace or Esc back from the wake-up screen.
- The looking glass has **Undo** (the button or Ctrl+Z, 40 steps) and **Start over**.
- For custom pages: new page messages `creatorUndo`, `creatorReset` and `creatorHistory { undo, changed }`.

*Performance*

- A player's character list is kept for 30 seconds while they're on the screen, and wake-up spots are looked up once, instead of the same rows being read three times per pick.

**[sb-inventory](/modules/sb-inventory)**

*How it works*

- New buttons: **Tidy** (joins stacks and sorts, hotbar slots stay put), **Take all**, and **Stow matching** for trunks and chests.
- With the satchel open, a hotbar key puts the item under the mouse on that slot. `/` or Ctrl+F jumps to search; Esc clears it.
- Shared chests and things on the ground update live for everyone looking at them.
- New exports `refresh(player)` and `flush()`. New callbacks `sb-inventory:sort`, `takeAll`, `stow` and `close`. `sb-inventory:open` takes `{ diff: true }` to get only what changed (`delta`), with a new `inventory:delta` push.

*Looks*

- While you drag, the weight bar says "Room for 2 kg more" or "Too heavy by 300 g", and sockets that won't take it light up red.
- The how-many dialog has 1, Half and All.

*Performance*

- Trunk saves are gathered: the first write goes straight away, quick changes after it go as one write about 750 ms later.

*Fixes*

- Ctrl-click could get round the weight limit.
- `/give` accepted a count that wasn't a whole number.

**[sb-school](/modules/sb-school)**

*How it works*

- The HUD card says "Head to the Charms Classroom" until you're seated, then "In your seat" with the lesson. In free time it says what's next and when.
- "2 of 4 classes done in year 3" after each class, and in `/school`. `/timetable` marks the slot that's on with ».
- After the night class, students get the curfew grace and a route home before they count as out of bed.

*Performance*

- House points are written once per house per burst, not once per student. The timetable and room checks are cheaper.

*Fixes*

- `/timetable` and `/nextclass` read the computer's clock instead of the school clock.

**[sb-leveling](/modules/sb-leveling) and [sb-spells](/modules/sb-spells)**

*Performance*

- Time XP goes onto the character every 5 minutes. Level changes, `addXp` and staff changes are still instant, and nothing is lost on logout. Leaderboard rows are upserts, and the Hall of Fame is cached for 30 seconds.

*Looks*

- `/level`: keys 1 2 3 and the arrows switch tabs. The Hall of Fame shows titles, crowns the top three, and shows your own place if you're outside the top ten. The recent list says "2m ago". A "Welcome back" note when you return from being away, and repeated XP notes merge into one.

*How it works*

- An open mic that talks nonstop with nothing else going on stops counting after `afk.proofMinutes`. Normal chatting is never affected.
- More things count as really playing: typing or clicking in any Spell-Box screen, doors, chests, emotes, brewing, herb plots and letters.
- Spell lessons wait their turn instead of playing over each other. Locks are retried while the game is still loading. Staff commands take spell names in any case. A player is told when a spell is taken away ("Accio has slipped from your memory.").

*Fixes*

- Switching characters could leave the last character's spells unlocked.

**[sb-3rdeye](/modules/sb-3rdeye)**

*Performance*

- The eye only traces while the camera moves. With it still, it looks again every `idleTraceMs` (new setting, default `250`). The client only asks the server about kinds of things that have options registered.

*How it works*

- Options can be greyed out with a reason instead of hidden: the new `disabled` field takes `true`, a reason, or a function (sync or async). The server refuses a greyed-out pick. Cooldowns on the built-in options use it.
- A "Draw nearer" state when you're too far, and a caption of what you're looking at.
- Tab, Shift+Tab, Home and End in the menu. The arrows wrap and skip greyed-out rows.
- New push `sb-3rdeye:interest`; `hello` and `config` carry `interest` too. Options keep their registration order between looks.
- Everything a resource added is cleaned up when it stops.

**[sb-admin](/modules/sb-admin)**

*How it works (in game, F7)*

- Keys 1 to 6 switch tabs, `/` finds a player, and Esc leaves a text box before it closes the menu.
- The Main tab shows **Waiting reports** (the newest three, each with *Take it*). Players are told when staff take their report.
- Closing a report that's already closed returns an error. `sb-admin:open` and `refresh` include `latestReports`.

*Performance*

- The ban check on join is indexed in memory, and open reports are cached.

*Looks*

- The menu scales properly at 1440p and 4K.

*Web panel: security*

- Requests from other websites are refused (`Origin` and `Sec-Fetch-Site` checks).
- Changes must be JSON (`415` otherwise), bodies over 64 KB get `413`, and each session can make 120 changes a minute (`429` with `Retry-After`).
- Stricter headers, a `Secure` cookie and HSTS when `web.publicUrl` is `https://`. `X-Forwarded-For` is only trusted with `publicUrl` set and the request coming from the same machine.
- Live streams close as soon as someone loses access or signs out.

*Web panel: performance and looks*

- The panel's files are cached with an ETag and sent with brotli or gzip. Log lines go out in batches, and dashboard numbers are pushed every 10 seconds instead of polled.
- The console filters by level and text, has Tab completion, keeps your command history across a reload, and shows a "new lines" button when you've scrolled up. Shortcuts: `/` and Alt+1 to Alt+8.
- New routes `/api/counts` and `/api/dashboard?points=N`. Stream events `hello`, `logs` (a batch, replaces `log`), `stats` and `counts`.

**[sb-auror](/modules/sb-auror)**

*How it works*

- Records search finds anyone on file by name, citizen id or case and warrant reference, in town or not.
- A sentence sheet before filing, with running totals for the fine, cell time and Azkaban time.
- Suspects who aren't in town can be cautioned or fined. Locking them up is blocked, with an **Issue a warrant instead** button. Their fines are split across purse and vault.
- A **Personnel** page for the head of each force: set ranks, dismiss, recruit (through sb-jobs). `/boss` still works too.
- Keys: 1 to 5 switch pages, `/` searches, Enter and Esc in dialogs.
- Someone released while they're away is walked to the release point, with their wand back, the next time they arrive.
- New callbacks `sb-auror:search`, `promote`, `dismiss` and `recruit`. A record now includes `online` and `totals`. `/clearrecord` fires `auror:warrant` for each warrant it closes.

*Performance*

- New indexes for record lookups (migration `006_lookups`) and a small table for people let out while away (`007_pending`). Both run on their own.

**[sb-shops](/modules/sb-shops)**

*Looks*

- Prices show as Galleon, Sickle and Knut coins, and price boxes read back what you typed.
- The basket has − and + per line. Click adds 1, shift-click adds 5, right-click takes one back, and it shows what you'll have left or how short you are. "We buy" has a quantity picker and an **All** button.

*How it works*

- Live counters: when someone else buys or sells, your view refreshes. Keys 1 to 6 switch tabs, `/` searches, Esc closes.
- Trade shop bosses get a **Staff** tab (hire, promote, demote, let go). Assistants see the staff list read-only, with their hand-in-notice button.
- New push `shops:refresh`.

*Performance*

- Saves are batched, and the ledger and the shop's state are written together in one transaction.

*Fixes*

- A double deed offer could charge twice.
- Selling up, `setowner` and `evict` could pay out twice.

**[sb-gringotts](/modules/sb-gringotts)**

*Looks*

- A proper counter page: vault and purse tiles that stay live, a **Counter** tab with quick amounts, a **Transfer** tab with recent payees and a sealed slip to confirm, and a **Statement** tab.

*How it works*

- `/gringotts send` and `/gringotts statement` open it on that tab. `/transfer <id> <amount> [note]` takes a note.
- New exports `quote`, `statement` and `open`. New client events `gringotts:open` and `gringotts:balance`.
- It now ships a client script and a page, and depends on sb-ui.

*Fixes*

- A half-finished deposit could leave money in limbo.
- A refunded transfer now gives back the fee too.

**[sb-jobs](/modules/sb-jobs)**

*Looks*

- `/job` opens your post: duty, wages with a countdown, and the ranks. `/jobs` is the job board as parchment notices, each saying what you're missing. `/boss` opens the staff page.

*How it works*

- Every job's top grade (and any `isBoss` grade) gets the boss page.
- The staff book (table `sb_jobs_roster`): bosses can promote, demote or fire staff who are away, and it's applied, with an owl, the next time they play. `/promote` and `/fire` take a citizen id for that.
- Job offers are checked against the requirements before they're sent, and the boss hears what's missing. One open offer per person.
- `/duty` is refused without a post. Going on duty shows a wages countdown on the HUD.
- New exports `isBoss`, `manage`, `open` and `nextPayday`. New client events `jobs:open` and `jobs:update`.
- It now ships a client script and a page, and depends on sb-ui.

*Fixes*

- Some messages named the old grade after a promotion.

**[sb-billboards](/modules/sb-billboards)**

*Performance*

- Boards stream in by distance, nearest first, a few at a time. New settings `clientBudget` (`200`) and `maxLivePages` (`24`) cap what one player's game paints and runs. Moving a board slides the mesh instead of respawning it.

*How it works*

- **Undo** per staff member (the button or Ctrl+Z, `undoSteps` deep, default `20`), **Copy**, and adjusting a board in place: turn ±15°, turn round, raise or lower 10 cm.
- A search box on the Boards list (press `/`), checks as you type, and a picture link preview with its size and shape that picks the matching shape for you.
- New callback `sb-billboards:undo`, and `sb-billboards:edit` takes `turn` and `lift`.

*Looks*

- The placing outline is gold on a good spot, red when there's nothing to stick to, and violet with snapping off. Moving a board draws a faint line back to where it hangs.

**Languages**

- Everything new is in all 12 languages.

### Updating from 0.2.34

1. Stop the server and take a database backup.
2. Replace `dist/` **and** `package.json` in **every** `sb-*` folder. Every module changed in this release, and the versions have to match: sb-core warns at start-up about any folder still on 0.2.34. Don't skip `package.json` for sb-gringotts and sb-jobs in particular: it's what tells the server about their new client script and page.
3. **No config changes are needed.** Keep your `config/` folders.
4. Keep `sb-ui` running. sb-gringotts, sb-jobs and sb-shops won't start without it.
5. Start the server. Two new auror migrations and the jobs staff book table (`sb_jobs_roster`) are created on their own. Nothing to run by hand.
6. Restart the whole server rather than single resources, so everyone's game picks up the new pages.

## 0.2.34

Choose where you wake up.

### Changes to existing modules

**[sb-characters](/modules/sb-characters)**

- After picking a character, players choose where they wake up: where they left off, their common room (for Sorted students), or any spot the server sets up. Hogsmeade and the Great Hall come ready.
- Characters remember where they were in the open world. Their spot is noted every few seconds and written down every minute and when they leave. Dungeons and other maps aren't remembered.
- `/spawnspot add <id> <name>`, `/spawnspot list` and `/spawnspot remove <id>` set up spots where staff stand. Spots can be a Floo Flame or an exact place, and can be limited to students, graduates, certain jobs or a permission.
- `/play <slot> [where]` picks a character and a spot from chat.
- With only one choice the screen is skipped. Anyone held in a cell or Azkaban skips it too and goes back to their cell.
- New config file `config/spawns.json` and new permission `admin.spawns`.

### Updating from 0.2.33

1. Copy `dist/` and `package.json` into every `sb-*` folder.
2. **No config changes are needed.** `config/spawns.json` writes itself on first start with Hogsmeade, the Great Hall and the four common rooms.
3. If you made your own staff roles in `core.json`, add `admin.spawns` to the ones that should set up spots. Roles with `admin.*` already have it.
4. A new table, `sb_character_spawns`, is created on start. Nothing to run by hand.

## 0.2.33

Two new modules, staff character editing, and Hogwarts that's ready to go out of the box.

### New modules

**[sb-shops](/modules/sb-shops)**: counters players walk up to and spend their Galleons at.

- Ministry-stocked shops, filled from a price list. Stock never runs out. Honeydukes, the Three Broomsticks, Scrivenshaft's and J. Pippin's Potions price lists come ready.
- Trade shops run by a job from `jobs.json`. Anyone in the job stocks the shelves, higher grades set prices, the boss takes the takings.
- Deed shops: empty premises with a deed for sale. The Proprietor stocks it, sets prices, hires their own staff and keeps the till, and can hand the deed on or sell it back.
- "We buy" lists so players can sell brewed and crafted goods to a shop.
- A till with a ledger, and a Ministry trading levy (5% by default).
- `/shop`, `/myshops` and `/shopadmin`. New permission `admin.shops`.
- Adds a few sweets, drinks and potions to the item list. An item of the same name in your `items.json` always wins.

**[sb-auror](/modules/sb-auror)**: Aurors and the Magical Law Enforcement Patrol.

- Incarcerous and Relashio, leading someone by the arm, searches, seizing contraband, taking and returning wands, all from the 3rd Eye or by command.
- The Auror Office (**F5** or `/auror`, rebindable under Controls): case files with charges, cautions, fines, holding cells and Azkaban.
- Warrants that show up as wanted posters on sb-billboards boards with "wanted" in their name.
- Criminal records with pardons, and a custody list.
- Sentences only count down while the prisoner is in town. Fines come from the purse, then the vault.
- `/backup` sends a Patronus to every officer on duty.
- New permission `admin.auror` for `/aurorplace`, `/release` and `/clearrecord`.

### Changes to existing modules

**sb-admin**

- The player card can now edit a character: name and details, school year, house, student or graduate, O.W.L.s and N.E.W.T.s, house points, school roles, spells, level, any job at any grade, remove job, duty, group, money (give, take or set) and items (give or take).
- Every edit goes in the Log tab and on the player's record as an `E-` edit with the before and after.
- New commands: `/setyear`, `/sethouse`, `/setstage`, `/setexam`, `/removejob`, `/setname`, `/charselect`, `/setmoney`, `/takeitem`.
- New permissions: `admin.character`, `admin.school`, `admin.spells`, `admin.level`. The `moderator` role doesn't get them.
- Other resources can write to the staff log with `getAdmin().log()`.

**sb-school**

- Every classroom and all four common rooms come placed, using the game's own room data, including each room's real shape. Being "in class" means being inside the walls.
- `/place use <id> <game room>` points a subject at another of the game's rooms, `/place rooms` lists them, and `/place clear <id>` puts one back.
- Existing `places.json` files keep everything staff set and pick up the game's rooms for the rest.

**sb-core and sb-jobs**

- The top grade of every job and gang is always a boss, even if `jobs.json` doesn't say `"isBoss": true`.
- `player.setInfo()` changes name, birthdate, nationality and Witch/Wizard pick. `setJob` and `setGang` take a `force` option that skips requirements.
- New event `player:infoChanged`.

**sb-inventory**

- Players tied up by an Auror can look in their satchel but can't use, move, give or drop anything.
- `icons(name)` export, so other screens can show item pictures.

**SDK**

- `getShops()` and `getAuror()`, with full types.

**Languages**

- Everything new is in all 12 languages.

### Updating from 0.2.28

1. Copy `dist/` and `package.json` into every `sb-*` folder, and copy the new `sb-shops` and `sb-auror` folders in whole.
2. **No config changes are needed.** Keep your `config/` folders. New settings use their defaults, and the two new modules write their own config the first time they start.
3. If you made your own roles in `core.json`, add `admin.shops`, `admin.auror`, `admin.character`, `admin.school`, `admin.spells` and `admin.level` to the ones that should have them. Roles with `admin.*` already have them.
4. One-time setup in game:
   - `/place set great_hall` and `/place set library`, if you haven't already.
   - `/aurorplace azkaban`, `/aurorplace release` and at least one `/aurorplace cell <name>`.
   - `/shopadmin create` wherever you want shops.

### Thanks

Huge thanks to **FrozenIceZ** for providing the in-game Hogwarts coordinates.

## 0.2.28

The first public beta. Accounts and login, characters, Hogwarts years 1 to 7, jobs and Gringotts, the satchel, the HUD and levels, the 3rd Eye, billboards, staff tools and 12 languages.

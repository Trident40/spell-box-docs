# sb-shops

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Counters players walk up to and spend their Galleons at. Three kinds:

- **Ministry-stocked shops.** Staff put them up and fill the shelves from a price list. Stock never runs out and the coin leaves the economy, so they're good for basics: sweets, parchment, a Wiggenweld or two.
- **Trade shops.** Run by a job from `jobs.json` (the Apothecary, the Three Broomsticks, the Wandmaker). Anyone in that job stocks the shelves from their satchel, the higher grades set prices, and the boss takes the takings. The boss hires, promotes, demotes and lets people go from the counter's **Staff** tab, with the same rules as the job's own `/boss` page in sb-jobs.
- **Deed shops.** Empty premises with a deed for sale. Whoever buys it becomes the **Proprietor**: they stock it, set the prices, take on their own staff and keep the till. They can hand the deed on to someone else for a price, or sell it back to the Ministry.

Every sale in a trade or deed shop goes into the shop's own till, less the Ministry's trading levy (5% by default). The till has a ledger, so the owner can see who sold what and who took money out.

## At the counter

Hold Left Alt and look at the counter (sb-3rdeye), or stand there and type `/shop`.

| Option | Who sees it |
| --- | --- |
| Browse the shelves | Everyone (not on empty premises) |
| Sell to the shop | Everyone, when the shop is buying something |
| Back room | The shop's staff, and staff with `admin.shops` |
| Read the deed | Everyone, on premises that are for sale |

The counter page has tabs for whatever you're allowed to do: **Shelves** (a basket, paying from your purse or your Gringotts vault), **We buy**, **Back room** (stock from your satchel, prices, the "we buy" list, the Open/Closed sign), **Till**, **Staff** and **Deed**.

Prices show as gold Galleon, silver Sickle and bronze Knut coins, and a price box reads back what you typed ("5 Galleons, 3 Sickles") so there's no doubt before you save it.

On the shelves, click a ware to put one in the basket, shift-click for five, and right-click to take one back. Each basket line has its own **−** / **+** and quantity box, and the basket says what you'll have left afterwards, or how much you're short. The **We buy** tab has the same quantity picker with an **All** button, and the sell button shows what you'll be paid.

Keys: `1` to `6` switch tabs, `/` searches the shelves, and `Esc` closes the counter. When someone else buys, sells or restocks, everyone with that counter open sees the shelves change straight away.

<figure>
  <img src="/img/shop-shelves.jpg" alt="The counter: shelves and a basket" loading="lazy">
  <figcaption>The counter. Fill a basket, then pay from your purse or your vault.</figcaption>
</figure>

<figure>
  <img src="/img/shop-stock.jpg" alt="The back room: stock from your satchel" loading="lazy">
  <figcaption>The back room. Put things out from your satchel and set the prices.</figcaption>
</figure>

## Who can do what

| | Shop Assistant | Shopkeeper | Manager | Proprietor / boss |
| --- | --- | --- | --- | --- |
| Put stock on the shelves, take it back | ✓ | ✓ | ✓ | ✓ |
| Set prices and the "we buy" list, turn the sign | | ✓ | ✓ | ✓ |
| See the till and its ledger, pay money in | | | ✓ | ✓ |
| Take someone on, promote, demote, let go (below their own grade) | | | ✓ | ✓ (trade bosses: through sb-jobs) |
| Take money out of the till, hand on or sell the deed | | | | ✓ |

In trade shops the grades come from the job: grade 0 is an assistant, higher grades are shopkeepers, and the job's `isBoss` grade is the boss. Staff with `admin.shops` can run any shop's shelves and staff, but can't empty anyone's till.

New staff always start as Shop Assistant and have to accept the offer. Anyone can hand in their notice from the Staff tab. In a trade shop, assistants see the staff list read-only, with their own hand-in-notice button.

Every sale, payout and deed change is written to the database together with its ledger line, in one transaction, so the till and its history always agree. A deed can only have one offer out at a time.

<figure>
  <img src="/img/shop-till.jpg" alt="The till and its ledger" loading="lazy">
  <figcaption>The till. Every sale, the levy, and who took money out.</figcaption>
</figure>

## Selling to a shop

The "we buy" list is how crafting and brewing plug in: someone brews ten Edurus Potions, sells them to the Apothecary at the price it's offering, and the Apothecary puts them on sale. The shop pays out of its till (Ministry shops pay out of thin air), and a line can have a limit ("wants 10") or take any amount.

<figure>
  <img src="/img/shop-deed.jpg" alt="A shop deed for sale" loading="lazy">
  <figcaption>Empty premises. Read the deed and it's yours for the price on it.</figcaption>
</figure>

## Commands

| Command | Who |
| --- | --- |
| `/shop` | Opens the counter you're standing at |
| `/myshops` | The shops you work in. Managers and up get the till and staff from anywhere |
| `/shopadmin create` | Puts up a shop where you stand (asks the kind, the price list, job or deed price, and the name) |
| `/shopadmin list`, `open <id>` | Every shop; open any shop's back room from anywhere |
| `/shopadmin move <id>`, `rename <id> <name>`, `reach <id> <cm>`, `price <id> <amount>` | Change a shop put up in game |
| `/shopadmin setowner <id> <player>`, `evict <id>` | Give a deed to someone, or take it back (they get the till and the full deed price, the shelves are cleared) |
| `/shopadmin remove <id>` | Take a shop down (evict its Proprietor first) |

All `/shopadmin` commands need the `admin.shops` permission.

## Config

`config/shops.json`. Every field is on the [config reference](/reference/config#shops-json).

| Setting | Default | What it does |
| --- | --- | --- |
| `levy` | `0.05` | The Ministry's cut of every sale in trade and deed shops (0 to 0.5). `0` turns it off. |
| `deedRefund` | `0.5` | How much of the deed price the Ministry pays back when a Proprietor sells up. |
| `maxDeeds` | `1` | How many deeds one character can hold. |
| `reach` | `300` | How close to the counter you have to stand, in cm. |
| `maxPrice` | `"10000g"` | The most anything can cost. |
| `maxListings` | `40` | Lines on a shop's shelves (and on its "we buy" list). |
| `defaultDeedPrice` | `"500g"` | What a new deed costs when staff don't say. |
| `catalogues` | Honeydukes, the Three Broomsticks, Scrivenshaft's, J. Pippin's Potions | Price lists for Ministry shops: `{ "label": "...", "items": { "chocolate_frog": "7s" } }`. |
| `shops` | `[]` | Shops written into config instead of put up in game: `{ "id", "label", "kind", "spot": { "area", "x", "y", "z" }, "catalogue" \| "job" \| "deedPrice", "reach" }`. Use `/getloc` at the counter for the spot. |

Prices take Galleons, Sickles and Knuts: `"1g 2s 10k"`, `"7s"`, or a plain number of Galleons.

The starter price lists sell a few things sb-core's `items.json` doesn't have, so sb-shops adds them: Bertie Bott's Every Flavour Beans, Pepper Imps, Acid Pops, Gillywater, a Bottle of Ink, and Edurus and Maxima Potions. An item of the same name in your `items.json` always wins.

## For developers

Other resources can fill shelves, pay into tills, stop a sale or change a price. See the [shops API](/api/shops) for the `shops` export, and the [events reference](/reference/events#shops) for `shop:purchased`, `shop:sold` and `shop:deedChanged`.

If you write your own counter page, the server pushes `shops:refresh` with the fresh view to everyone who has that shop open whenever its shelves, till or staff change.

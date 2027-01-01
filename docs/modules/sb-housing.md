# sb-housing

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Homes in Hogsmeade. Staff put a notice on a front door, and players buy the place outright, buy it on a Gringotts mortgage, or rent it. A home has a lock, keys for friends, a storage chest and a name plate. Rent and mortgage instalments come out of the vault on their own, even while the resident is away. Miss too many and the home goes back on the market.

It's optional, and it does nothing until staff put up the first home. It needs [sb-core](/modules/sb-core) and [sb-ui](/modules/sb-ui), and won't start without a resource called `sb-ui`. Everything else is a nice extra:

| With | You get |
| --- | --- |
| [sb-3rdeye](/modules/sb-3rdeye) | Look at a front door and pick what to do. Without it, `/home` at the door opens the same page. |
| [sb-inventory](/modules/sb-inventory) | The storage chest. Without it homes have no chest. |
| [sb-owlpost](/modules/sb-owlpost) | Letters from Gringotts about missed payments, repossession and a forced lock. Without it the resident only gets a notice on screen, and only if they're in play. |
| [sb-menu](/modules/sb-menu) | A **Home** entry in the quick menu for anyone who has a home or a key. It runs `/myhome`. |

To install it, drop the `sb-housing` folder into `resources` next to the others and add it to your server's resource list. It starts after `sb-core` and `sb-ui` on its own, makes its two database tables, and writes `config/housing.json` the first time it runs.

::: tip Graduates only
Out of the box only characters who've left Hogwarts can buy or rent. Set `graduatesOnly` to `false` if students should be able to take a home too.
:::

## Putting up a home

Nothing is placed by default. You need the `admin.housing` permission.

1. Stand at the front door and type `/homeadmin create <price> <rent> <name>`:

   ```
   /homeadmin create 400g 12g Number Four, High Street
   ```

   `0` for the price means it's not for sale, and `0` for the rent means it's not to let. A home needs at least one of the two. The id is made from the name (`number_four_high_street`), and `/homeadmin list` shows them all.

2. Decide how people get in. There are three ways, and they're described under [Three kinds of home](#three-kinds-of-home):

   ```
   /homeadmin door <id>              pick one of the game's own doors near you
   /homeadmin inside <id>            "Go inside" arrives where you stand now
   /homeadmin inside <id> private    the same, in a world of its own
   ```

3. If you want the chest somewhere in particular, stand there and type `/homeadmin chest <id>`. Skip this and the chest is opened from just inside the door (or at the front door, when the home has no "Go inside").

That's it. The notice is on the door and anyone can read it.

Changing things later:

| Command | Does |
| --- | --- |
| `/homeadmin settlements` | List paused payments |
| `/homeadmin settle <id> <reference> paid` or `unpaid` | Apply or discard the paused change after checking the ledger |
| `/homeadmin list`, `info <id>` | Every home on one line each, or one home in detail: spots, door, keys, next payment, what's owed |
| `/homeadmin move <id>` | Moves the front door to where you stand |
| `/homeadmin inside <id> [private\|shared\|none]` | Where "Go inside" arrives. `shared` is the default. `none` takes it away |
| `/homeadmin chest <id> [none]`, `chest <id> slots <1-200>` | Where the chest stands, and how much it holds |
| `/homeadmin door <id> [none\|<door>]` | Which of the game's doors it locks. With nothing after the id you get a list of the doors within a few metres |
| `/homeadmin price <id> <amount>`, `rent <id> <amount>` | New terms, like `400g` or `"12g 8s"`. Whoever lives there keeps the terms they moved in on |
| `/homeadmin rename <id> <name>`, `reach <id> <cm>` | The name on the notice, and how close you have to stand (50 to 5000) |
| `/homeadmin setowner <id> <player>` | Gives the deed to someone in play as a gift. Anyone living there is put out first. Nothing was paid for it, so selling it back to the Ministry pays nothing |
| `/homeadmin evict <id>` | Puts the resident out. The home goes back on the market |
| `/homeadmin collect <id>` | Takes the next payment now instead of waiting for it to come due |
| `/homeadmin goto <id>` | Takes you to the front door |
| `/homeadmin remove <id>` | Takes a home down. Evict the resident first |

Homes can also be written into `config/housing.json` under [`homes`](#config). Those can't be moved, changed or taken down in game, only in the file. `setowner`, `evict`, `collect`, `goto`, `info` and `list` work on them all the same.

## Three kinds of home

**A real door.** `/homeadmin door <id>` ties the home to one of the game's own doors. When the resident locks up, that door is pulled shut and locked for everyone, for real. Unlock it and it swings like any other door. A keyholder who tries the locked door in the ordinary way unlocks it, and everyone else is told the lock holds fast. This is the one to use for houses whose inside is already there in the game.

**A "Go inside" spot.** `/homeadmin inside <id>` marks where you arrive indoors. At the front door you pick **Go inside**, and indoors you pick **Step outside**. The inside can be anywhere, even on another map. Whether you get in depends on the lock: the resident, keyholders and staff always can, everyone else only while it's unlocked.

**A private inside.** `/homeadmin inside <id> private` does the same and gives the home a virtual world of its own. That's how ten cottages can share one set of rooms: everyone walks into the same place, and each household only meets its own people. Worlds are numbered up from `worldBase`.

You can mix them. A home can have a real front door and a "Go inside" spot at once.

Walking in is remembered on the character, so someone who logs off indoors comes back indoors, in the right world.

::: tip Viewings
A home nobody lives in stands open, so buyers can have a look round. Set `viewings` to `false` and empty homes stay shut until somebody takes them.
:::

## At the door

Hold Left Alt and look at the front door (sb-3rdeye), or stand there and type `/home`.

| Option | Who sees it |
| --- | --- |
| Read the notice on the door | Everyone |
| Go inside | Everyone, at a home with a "Go inside" spot. A locked door turns away anyone without a key |
| Unlock the door / Lock the door | The resident, keyholders, and staff with `admin.housing` |
| Open the chest | The resident and keyholders, at a home whose chest is at the front door |
| Knock | Anyone without a key, when somebody lives there |
| Collect what you left here | Someone who lost or left the home, while their things are still kept |
| Force the door (Ministry) | Aurors on duty, at a locked door. See [Breaking in](#breaking-in) |

Indoors the eye has the notice, **Step outside**, the lock and the chest. A chest with its own spot has **Open the chest** there.

The notice is one page. For a passer-by it shows the price, the rent and what a mortgage would come to. For the resident it's also the home's papers, on four tabs: **Papers** (what's paid and what's owed, and when the next payment is due), **Keys**, **Payment book** and **The deed** (the name plate, selling up or handing the deed on). Anything you can't undo asks you to press twice.

The resident can put a name on the door (2 to 40 letters, "Rose Cottage"). It shows in place of the home's own name on the lock messages, the chest and the knock. With `showResident` on, the notice also says who lives there.

## Buying, mortgages and renting

All three are on the notice. The first payment is taken from your Gringotts vault, or from your purse when the vault doesn't hold enough. You get the key on the spot and the door locks behind you.

**Outright.** Pay the full price and it's yours. Nothing more to pay, ever.

**On a Gringotts mortgage.** Pay a deposit today and the rest in instalments, with a bit on top for the goblins. With the numbers a fresh server has, a 400g home works out like this:

| | |
| --- | --- |
| Deposit on the day (`mortgage.deposit`, a fifth) | 80g |
| Left to pay | 320g |
| What the goblins add (`mortgage.interest`, 10%) | 32g |
| Owed to Gringotts | 352g |
| Instalments (`mortgage.instalments`) | 8 of 44g |
| One instalment every (`paymentHours`) | 168 hours, so a week |
| What it costs in the end | 432g |

When the last instalment is paid the deed is yours outright, and Gringotts sends a letter to say so. You can also clear the whole mortgage in one go from the home's page whenever you like. It costs what's still owed, no more and no less.

**Renting.** Pay one period's rent to move in (12g by default) and the same again every `paymentHours`. You never own it, and you get nothing back when you leave. Your rent is fixed on the day you move in, so staff changing the price later doesn't touch you. The same goes for a mortgage.

One character can hold `maxHomes` homes at once (1 by default), counting bought, mortgaged and rented together.

## Payments

Mortgage arrears are part of the remaining balance. Paying the final arrears clears the mortgage. The papers show whether either account can cover the payment.

If the server loses a wallet reply, it pauses that home. A staff member with `admin.housing` can resolve it without restarting or editing the database.

1. Run `/homeadmin settlements`. Each entry shows the home, reference, action, payer, account and amount. A transfer also shows the recipient.
2. Check the wallet ledger. For a transfer, verify the buyer's debit and the seller's credit together. For a sale back to the Ministry, verify the former resident's credit. Leave the home paused if either side is unclear.
3. Run `/homeadmin settle <id> <reference> paid` to apply the recorded housing change, or use `unpaid` to discard it if the payment never happened or was fully reversed. Neither option moves money. Normal collection resumes after resolution, so an unpaid instalment can still fall due.

The server logs each command. A stale reference cannot clear a later pause. Older records may lack the original terms. If the server cannot reconstruct them, the home stays paused.

Payments come out of the **vault**, never the purse, and they're taken whether the resident is in play or not. The server checks once a minute for payments that have come due.

When the vault is short, the payment is missed. What happens next depends on `warnings` (2 by default):

1. **First miss.** A letter from Gringotts: what you owe now, and that one more miss is allowed.
2. **Second miss.** Final notice.
3. **Third miss.** The home is lost. A tenant is evicted, and a mortgaged home is repossessed by Gringotts. Nothing is paid back.

Missed payments add up as arrears. Pay them from the home's page (at the door or with `/myhome`) and the warnings are wiped too. On a mortgage, paying arrears counts towards what you owe like any instalment. A later payment that goes through doesn't clear the count, so pay what's owed.

A few things worth knowing:

- Only one payment is taken at a time. If the server was off for a month, nobody comes back to a street of evictions: each home gets one payment, and the next is due a full period later.
- `warnings` set to `0` means the first miss loses the home.
- Letters come as an owl from `letterFrom` ("Gringotts Wizarding Bank") when sb-owlpost is running, and as a notice on screen if the resident is in play.
- Every payment, miss and deposit goes into the home's payment book, which the resident can read on the home's page.

## Keys and the lock

The resident can hand a key to anyone standing close by, from the home's page at the home. Up to `maxKeys` keys can be out at once (6 by default).

A keyholder can lock and unlock the door, walk in, and open the chest (turn that last one off with `chest.keysOpen`). They can't pay, sell or hand out more keys. Keyholders see the home under `/myhome` too, and can hand their key back from there.

The resident can take one key back, or **change the locks**, which makes every key that's out useless at once. Whoever lost a key is told.

Locking and unlocking happens at the home: at the door, indoors, or by the chest. Keys and payments can be seen to from anywhere with `/myhome`.

**Knock** tells everyone inside the home, and any resident or keyholder within 30 metres of the door, who's at the door. The knocker hears whether anyone heard.

## The chest

With [sb-inventory](/modules/sb-inventory) running, every home has a storage chest with `chest.slots` slots (40 by default, or what staff set for that home). The resident and keyholders can open it.

Where it opens:

- at the chest's own spot, when staff set one with `/homeadmin chest`,
- otherwise just inside the door, at a home with a "Go inside" spot,
- otherwise at the front door.

A new resident always starts with an empty chest. Whoever lived there before has `chest.keepDays` days (7 by default) to come back to the front door and pick **Collect what you left here**. That covers everyone who leaves: sold up, ended a tenancy, handed the deed on, evicted or repossessed. After that their things can't be reached any more. Set `keepDays` to `0` and there's no grace at all.

## Moving out

Check the name and price or gift before confirming a transfer. Editing either cancels confirmation. Each departing resident keeps their own collection window even if someone else moves out before it ends.

**Selling back.** An owner can sell the home back to the Ministry from its page. They get `sellBack` (half, by default) of what they've paid towards it, into the vault. For a home bought outright at 400g that's 200g. On a mortgage it's half of the deposit and instalments paid so far, never more than half the price, and the rest of the debt is gone with the house.

**Ending a tenancy.** A tenant can give the home up at any time. Nothing is paid back.

**Handing on the deed.** An owner whose home is paid for in full can sell it to another character for a price the two of them agree. Both stand at the home, the owner names the price, and the buyer gets an Accept / Decline offer. The coin goes from the buyer to the seller's vault. The buyer has to be allowed a home (left Hogwarts, under `maxHomes`). Old keys stop working and the name plate comes off. Turn this off with `allowTransfer`.

Whichever way a home changes hands, the keys that were out stop working and their holders are told.

## Breaking in

**Alohomora.** Off by default. With `alohomora` set to `true`, Alohomora and the game's own lockpicking work on a home's real door. If someone gets it open, the door stays unlocked until it's locked again, and the resident gets a letter saying the lock was forced. With it off, the lock simply holds. This only applies to homes tied to a real door.

**The Ministry.** Characters in a job listed under `forceEntry.jobs` (`auror` out of the box), on duty and at `forceEntry.minGrade` or above, get **Force the door (Ministry)** on the 3rd eye at a locked home. It asks them to confirm, unlocks the door, and the resident is told it was opened by order of the Ministry. An empty `jobs` list turns it off.

## Commands

| Command | Who |
| --- | --- |
| `/home` | Opens the notice of the front door you're standing at |
| `/myhome` | Your home from anywhere: payments, keys and what's owed. With more than one home or key you pick from a list |
| `/homeadmin create\|list\|info\|move\|inside\|chest\|door\|price\|rent\|rename\|reach\|setowner\|evict\|collect\|goto\|remove` | Staff. See [Putting up a home](#putting-up-a-home) |

All `/homeadmin` commands need the `admin.housing` permission. It also lets staff walk into any home, read its papers, and lock or unlock the door of a home somebody lives in while standing at it.

## Config

`config/housing.json`. Every field is on the [config reference](/reference/config#housing-json) too.

| Setting | Default | What it does |
| --- | --- | --- |
| `reach` | `300` | How close to the door you have to stand, in cm (50 to 5000), unless a home says otherwise. |
| `maxHomes` | `1` | How many homes one character may hold at once: bought, mortgaged or rented (0 to 20). |
| `maxKeys` | `6` | How many keys a home can have out at once (0 to 30). |
| `graduatesOnly` | `true` | Only those who've left Hogwarts may buy or rent. |
| `paymentHours` | `168` | Hours of real time between payments, for rent and instalments alike. 168 is a week. |
| `warnings` | `2` | Missed payments that only bring a warning. The one after that loses the home (0 to 20). |
| `mortgage.enabled` | `true` | Whether the goblins lend on houses at all. |
| `mortgage.deposit` | `0.2` | The share of the price paid on the day, 0 to 0.9. |
| `mortgage.interest` | `0.1` | What the goblins add to the rest, 0 to 2. `0.1` is 10% on top. |
| `mortgage.instalments` | `8` | How many instalments the rest is paid in (1 to 520). |
| `sellBack` | `0.5` | How much of what was paid towards a home the Ministry gives back when its owner sells up, 0 to 1. |
| `allowTransfer` | `true` | Owners can hand the deed on to another character for a price they agree. |
| `viewings` | `true` | A home nobody lives in can be walked into, so buyers can look around. |
| `showResident` | `true` | The notice on the door says who lives there. |
| `alohomora` | `false` | Alohomora and the game's lockpicking work on a home's real door. The resident hears about it. |
| `forceEntry.jobs` | `["auror"]` | Jobs that may force a locked door while on duty. An empty list turns it off. |
| `forceEntry.minGrade` | `0` | The lowest grade in those jobs that may do it. |
| `chest.enabled` | `true` | Homes have a storage chest (needs sb-inventory). |
| `chest.slots` | `40` | How many slots a chest has (1 to 200), unless staff set it for that home. |
| `chest.maxWeight` | `0` | The most a chest can hold, in grams. `0` is no limit. |
| `chest.keysOpen` | `true` | Keyholders can open the chest too, not just the resident. |
| `chest.keepDays` | `7` | Days of real time someone who lost a home can still collect what was in its chest (0 to 365). |
| `worldBase` | `5200` | Virtual worlds for homes with a private inside are numbered up from here. Change it if another resource of yours uses the same numbers. |
| `letterFrom` | `"Gringotts Wizarding Bank"` | Who the owls about rent and mortgages come from. |
| `defaultPrice` | `"400g"` | The price of a home in `homes` that doesn't give one. |
| `defaultRent` | `"12g"` | The rent of a home in `homes` that doesn't give one. |
| `homes` | `[]` | Homes written into config instead of put up in game. See below. |

Prices take Galleons, Sickles and Knuts: `"400g"`, `"12g 8s"`, or a plain number of Galleons.

A home in `homes` looks like this. Only `id`, `label` and `spot` are required. Use `/getloc` at the door for the spots.

```json
{
  "homes": [
    {
      "id": "rose_cottage",
      "label": "Rose Cottage",
      "spot": { "area": "Overland", "x": 0, "y": 0, "z": 0 },
      "price": "650g",
      "rent": 0,
      "inside": { "area": "Overland", "x": 0, "y": 0, "z": 0, "yaw": 90 },
      "world": 5301,
      "chest": { "area": "Overland", "x": 0, "y": 0, "z": 0 },
      "chestSlots": 60
    }
  ]
}
```

`door` is the game's door to lock (its id, actor name or asset path, as `/homeadmin door` lists them), `reach` overrides the reach for this home, and `world` only works together with `inside`. An `id` is lower-case letters, digits, `_` and `-`, up to 32. If the same id is in the file and was also put up in game, the one in the file wins.

## For developers

Other resources can read who lives where, open a home's page, lock a door for a story, or stop a sale. See the [housing API](/api/housing) for the `housing` export, and the [events reference](/reference/events#housing) for `housing:movedIn`, `housing:vacated`, `housing:payment` and the rest.

Two tables come with it, made by a migration when the resource starts:

- `sb_homes`: the homes put up in game with `/homeadmin`. Homes from `housing.json` aren't stored here.
- `sb_home_state`: one row per home with everything that changes: who lives there, how it's held, keys, the lock, what's owed and the payment book.

Chests are sb-inventory stashes named `home-<id>-<n>`, where `n` goes up each time the home changes hands. Taking a home down with `/homeadmin remove` leaves its chest in the database. The home a character is inside is kept on the character under the `housing.inside` metadata key.

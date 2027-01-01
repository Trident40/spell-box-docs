# sb-prophet

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

The Daily Prophet 📰 Reporters write the news in game, editors decide what runs, and everybody else buys a copy at a newsstand (or has an owl bring it) and reads a proper broadsheet: blackletter masthead, big headlines, columns, and photographs that never quite sit still.

It's optional. Leave it out and nothing else in Spell-Box minds.

<figure>
  <img src="/img/prophet-front-page.jpg" alt="The front page of the Daily Prophet" loading="lazy">
  <figcaption>The front page. The lead story gets the big headline and the photograph.</figcaption>
</figure>

## How an edition happens

1. A reporter opens the newsroom (`/newsroom`, or **Newsroom** in the quick menu) and writes a story: headline, a line under it, a section, the text, and up to three photographs by link.
2. They **hand it in**. It lands on the editors' desk.
3. An editor reads the proof and **approves** it, **sends it back** with a note, **edits** it, or **spikes** it.
4. On **Next edition** an editor puts the approved stories in order (the first one is the front page) and **sends it to press**.
5. Everyone in play hears that the new issue is out. Writers are paid into their vault. Subscribers get their copy by owl. Newsstands start selling it.

A printed edition can't be changed, only withdrawn (see [Moderation](#moderation)).

## The staff

sb-prophet adds a `prophet` job when your `jobs.json` doesn't have one. Paste it into `jobs.json` to change wages or titles, and yours wins.

| Grade | Title | Weekly wage | Can |
| --- | --- | --- | --- |
| 0 | Cub Reporter | 12 Galleons | write and hand in |
| 1 | Reporter | 20 Galleons | write and hand in |
| 2 | Special Correspondent | 30 Galleons | write and hand in |
| 3 | Sub-Editor | 42 Galleons | review, edit, approve, send to press |
| 4 | Editor-in-Chief | 60 Galleons | all of that, plus the cover price, withdrawing stories, the till, and **hiring, promoting and dismissing** from the Staff page |

Which grade can do what is `grades` in [`prophet.json`](/reference/config#prophet-json). The top grade can always do everything. It's an open job for graduates, so anyone can sign on as a Cub Reporter at the job board. Set `"open": false` on the job in `jobs.json` if you'd rather the Editor-in-Chief picks their own people.

Writers are also paid per story when it's printed: 2 Galleons each, and 1 more for the front page (`pay`).

<figure>
  <img src="/img/prophet-staff.jpg" alt="The Staff page of the newsroom" loading="lazy">
  <figcaption>The Editor-in-Chief's Staff page. Offer a job to someone standing nearby, move people between grades, or let them go.</figcaption>
</figure>

## The newsroom

`/newsroom` opens it for anyone on the paper. Set `newsroom.key` for a key as well. It's empty by default so it can't clash with anything you already run. The pages you get depend on your grade:

| Page | Who | What's there |
| --- | --- | --- |
| **My stories** | Everyone on the paper | Your drafts, what's on the desk, what came back with a note, and what's been printed |
| **The desk** | Sub-Editors and up | Stories handed in and waiting for a verdict |
| **Next edition** | Sub-Editors and up | The approved stories, in the order they'll run, and the button that sends them to press |
| **Back issues** | Sub-Editors and up | Every edition that's gone to press, with how many copies it sold |
| **Staff** | Editor-in-Chief | Hire, promote, dismiss |
| **Front office** | Editor-in-Chief | The cover price, the till, how many readers take it by owl |

Keys: `1` to `6` switch pages and `Esc` closes.

### Writing

The write page is a real editor: select text and press **B** or **I**, turn a line into a **crosshead** or a **pulled quote**. **See it in print** shows the story exactly as it will look in the paper.

<figure>
  <img src="/img/prophet-write.jpg" alt="Writing a story in the newsroom" loading="lazy">
  <figcaption>Writing a story. Photographs go in by link, with a caption each.</figcaption>
</figure>

What gets saved is never HTML. A story is a list of paragraphs, crossheads and quotes made of plain text, checked on the server, so nothing a reporter types or pastes can turn into markup on someone else's screen.

A reporter can have 12 stories on the go at once (`article.maxOpen`) and a story can be 6,000 characters long (`article.maxChars`). `bannedWords` is a list of words a story can't be handed in with.

### Photographs

Photographs are links, `https://` only. An Imgur page link is turned into the picture itself, and a GIF makes the photograph move like a proper Prophet one. Still pictures get a slow drift and a flicker so they don't look like Muggle photos.

If you'd rather pictures only come from sites you trust, list them in `pictures.hosts`. `"pictures": { "enabled": false }` turns them off.

### The desk and the press

<figure>
  <img src="/img/prophet-proof.jpg" alt="An editor reading a proof" loading="lazy">
  <figcaption>The proof an editor reads, with the four things they can do with it.</figcaption>
</figure>

A story that's sent back goes to its writer with the editor's note, and they can fix it and hand it in again. A spiked one is done for.

<figure>
  <img src="/img/prophet-press.jpg" alt="Putting the next edition in order" loading="lazy">
  <figcaption>Next edition. Move stories up and down, hold some for a later issue, then send it to press.</figcaption>
</figure>

An edition needs at least one story and holds up to twelve (`edition`). `edition.cooldownMinutes` makes the presses rest between editions if you don't want six a night.

## Reading the paper

Staff put newsstands up where they like with `/prophetadmin stand`. Hold Left Alt and look at one ([sb-3rdeye](/modules/sb-3rdeye)), or stand there and type `/prophet`.

<figure>
  <img src="/img/prophet-newsstand.jpg" alt="The Daily Prophet at a newsstand" loading="lazy">
  <figcaption>At a newsstand. You can see the front page for free, and buy the edition to read on.</figcaption>
</figure>

- Anyone can look at the **front page**: the headlines and the opening of each story.
- **Buying a copy** (5 Knuts by default, from the purse, or the vault when the purse is short) puts The Daily Prophet in your satchel. Use it anywhere to read the whole thing, or type `/prophet`. Arrow keys or `A` / `D` turn the pages.
- A stand also sells the last few **back issues** (`stands.backIssues`).
- **Have it brought by owl**: each new edition is delivered by [sb-owlpost](/modules/sb-owlpost) (or straight into the satchel when owl post isn't running) and the cover price comes out of the vault. For readers in play, the purse is the fallback if the vault is short. If neither account can cover the price, that issue is skipped. A failed delivery is refunded to the account used.

<figure>
  <img src="/img/prophet-story.jpg" alt="A story inside the paper" loading="lazy">
  <figcaption>Inside. Every story gets its own page.</figcaption>
</figure>

Sales go into the paper's till. The Editor-in-Chief moves it to their vault from the **Front office** page, where they also set the cover price (up to `maxPrice`). Editions already printed keep the price on their cover.

## Interrupted payments

The paper records writer pay, purchases, refunds and till withdrawals with a reference. A writer gets a payment notice only after a confirmed credit. On startup the server checks outstanding operations and retries confirmed debts. If the result of a payment or delivery is unknown, use the logged reference to check the money and delivery records before taking action.

## Moderation

Staff with `admin.prophet` (owners and admins have it through `admin.*`) can open `/newsroom` with an editor's powers without being on the paper, and get `/prophetadmin`. They can't touch the till or the paper's staff.

| Command | Does |
| --- | --- |
| `/prophetadmin stand [name]` | Puts a newsstand where you're standing |
| `/prophetadmin stands` | Lists them |
| `/prophetadmin movestand <id>` | Moves one to where you're standing |
| `/prophetadmin removestand <id>` | Takes one down |
| `/prophetadmin pull <issue> [story ref] [reason]` | Withdraws a printed story, or the whole edition. It vanishes from every copy |
| `/prophetadmin restore <issue> [story ref]` | Puts it back |
| `/prophetadmin ban <player> [reason]` | Bars someone from writing for the paper |
| `/prophetadmin unban <player or citizen id>` | Lets them write again |
| `/prophetadmin bans` | Who's barred |
| `/prophetadmin price <amount>` | Sets the cover price |
| `/prophetadmin till` | What's in the till, and how many readers take it by owl |

Every story has a short reference like `P-7KQ2M`, shown in the newsroom, so you can name it in a command.

Spiked and withdrawn stories, new editions, bans and stands all go to the [sb-admin](/modules/sb-admin) activity log when it's running.

## Config

`config/prophet.json` is written the first time the resource starts. Every key is in the [config reference](/reference/config#prophet-json).

```json
{
  "job": "prophet",
  "defineJob": true,
  "grades": { "write": 0, "review": 3, "publish": 3, "manage": 4 },
  "dutyRequired": false,
  "price": "5k",
  "maxPrice": "1g",
  "edition": { "minArticles": 1, "maxArticles": 12, "cooldownMinutes": 0, "announce": true },
  "article": { "headline": 90, "strap": 160, "maxChars": 6000, "maxOpen": 12 },
  "pictures": { "enabled": true, "hosts": [], "max": 3 },
  "pay": { "perArticle": "2g", "leadBonus": "1g" },
  "stands": { "reach": 350, "backIssues": 3 },
  "subscriptions": true,
  "bannedWords": [],
  "newsroom": { "key": "" }
}
```

## Works with

- **[sb-jobs](/modules/sb-jobs)**: the job board signs reporters on, and hiring and promoting from the Staff page goes through it.
- **[sb-3rdeye](/modules/sb-3rdeye)**: puts "Read the Daily Prophet" on every newsstand. Without it, `/prophet` at a stand does the same.
- **[sb-owlpost](/modules/sb-owlpost)**: carries subscribers' copies. Without it they land in the satchel.
- **[sb-inventory](/modules/sb-inventory)**: the paper is an item (`daily_prophet`) you use from the satchel.
- **[sb-menu](/modules/sb-menu)**: adds **Newsroom** and **Daily Prophet** to the quick menu.
- **[sb-admin](/modules/sb-admin)**: the activity log.

## For developers

`getProphet()` files stories from your own resource (a wanted notice from the Auror Office, match results, a shop opening), reads editions and hands out copies. It's all on the [Daily Prophet API page](/api/prophet).

## Fonts

The masthead is [UnifrakturMaguntia](https://fonts.google.com/specimen/UnifrakturMaguntia) and the headlines are [Playfair Display](https://fonts.google.com/specimen/Playfair+Display), both under the SIL Open Font License. The licence files are in the resource's `ui/type` folder.

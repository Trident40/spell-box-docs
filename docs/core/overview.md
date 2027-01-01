# The big picture

Before the details, here's the whole thing on one page. If you only read one page in this section, make it this one.

## A core and a ring of modules

```
                    ┌───────────────────────────────────────────────┐
                    │                    sb-core                    │
                    │  accounts · characters · money · items        │
                    │  jobs & gangs data · permissions · database   │
                    │  events · callbacks · commands · focus        │
                    └───────────────────────┬───────────────────────┘
                                            │  the public API
      ┌──────────┬───────────┬──────────┬───┴──────┬───────────┬──────────┬──────────┐
   sb-ui    sb-login   sb-characters  sb-school  sb-spells   sb-jobs  sb-gringotts  ...
                                                                              your resources
```

`sb-core` owns the data and the rules. Apart from the [error box](/core/error-box) it doesn't draw anything, and it barely adds gameplay on its own. The screens, the school, wages, the bank and the staff tools each live in their own resource, and each of those is built on the same API that's handed to you.

That's not a slogan, it's enforced: there's a test in the repo that fails if any module imports another module's code. The only way they can talk is the way you can.

## What the core is responsible for

| Thing | The short version | Read more |
| --- | --- | --- |
| Accounts | Every player gets a permanent Spell-Box id, a session number for this visit, and (optionally) a login with a password and PIN. | [Accounts & ids](/core/accounts) |
| Characters | Several per account. Each one is a `citizenId`, a life stage, a school record, a job, money, items and a look. | [Characters](/core/characters) |
| Money | Galleons, Sickles and Knuts, stored as whole Knuts, with a log of every movement. | [Money](/core/money) |
| Items | The item list, slots, stacking, and what happens when one is used. | [Items](/core/items) |
| Jobs & gangs | The lists and their grades, and the rules for who's allowed which. | [Jobs & gangs](/core/jobs-and-gangs) |
| Permissions | Roles made of permission patterns, granted to accounts. | [Permissions](/core/permissions) |
| Talking | A shared event bus, client → server callbacks, server → client pushes, chat and console commands. | [Events & callbacks](/core/events-and-callbacks) |
| Input | One manager decides which screen has the mouse and keyboard. | [The focus manager](/core/focus-manager) |
| Storage | MySQL with a pool, batched saves and per-resource migrations. | [The database](/core/database) |

## A player's trip through the system

Following one player from joining to playing shows how the pieces hand over to each other:

1. **They connect.** `sb-core` gives them a session number and looks up (or makes) their Spell-Box account.
2. **The gate.** If the login is on, `sb-login` shows the full-screen sign-in. All the checking happens in `sb-core`; the module is only the page.
3. **`account:connected` fires.** They're signed in. `sb-characters` hears it and shows character select.
4. **They pick or make a character.** `sb-characters` calls `sb.characters.select(...)` or `create(...)`. On a new character, creation hooks run first, and that's where `sb-school` enrols them in their first-year classes and `sb-sorting` sorts them.
5. **`player:loaded` fires.** The character is in play. `sb-ui` draws the HUD, `sb-spells` applies their spell locks, and your resources get their turn.
6. **They play.** Every change goes through a method on the player (`player.money.add`, `player.setJob`, ...), which validates it, syncs it to their client and fires an event.
7. **They leave, or `/logout`.** The character is saved and `player:unloaded` fires.

Characters in play are also saved every minute in one batch, so a crash costs you a minute at worst.

## Server and client

Each resource can have a server script (runs in the server's Node.js), a client script (runs in the player's game) and web pages (the UI). Spell-Box keeps the traffic between them deliberately narrow:

- **Server → client** goes over one channel. You call `player.push('my:event', data)` and listen on the client with `getSpellBoxClient().on('my:event', ...)`.
- **Client → server** goes through callbacks, which are rate limited and validated: `callbacks.trigger('my:thing', input)`.
- **The character's data** is synced to its own client automatically, so client code can just read `getPlayerData()`.

The rule behind all of it: **the server decides, the client shows.** Prices, amounts and permissions are always worked out on the server.

## One gotcha worth knowing early

ArcaneMP *copies* values when they pass between resources. Only an object's own properties make the trip, so class methods and getters are gone on the other side, and changing your copy doesn't change the original.

Spell-Box is built around that so you mostly never notice. But it's why a couple of API calls ask you to **return** the thing you changed:

```ts
player.updateSchool((school) => { school.year = 3; return school; });
```

And it's why `sb.database.db` is a query builder that lives inside *your* resource. More on that in [The database](/core/database).

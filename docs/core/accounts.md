# Accounts & Spell-Box ids

There are three ids in Spell-Box and it's worth getting them straight, because using the wrong one is the classic mistake.

| Id | Looks like | Belongs to | Lasts |
| --- | --- | --- | --- |
| **Spell-Box id** | `SB-7KQ2MX` | The player's account | Forever |
| **Session number** | `3` | A player who's online right now | Until they leave |
| **Citizen id** | `AB12CD34` | One character | Forever |

One account has several characters. One connected player has one session number. Simple as that.

## The Spell-Box id

Every player has a Spell-Box account with a permanent id like `SB-7KQ2MX`. Characters, roles and everything else hang off that id.

It's what staff use to talk about a player who isn't online, and it's what your own resources should use for anything that belongs to the *person* and not to one of their characters:

```ts
const account = sb.accounts.get(source);
account?.spellboxId;   // "SB-7KQ2MX"
account?.username;     // "nimbus2000", when the login screen is on
account?.sessionId;    // 3
account?.signedIn;     // true once they're past the login screen

player.data.accountId; // the same Spell-Box id, straight off a character
```

## Session numbers

Everyone online also gets a short number: 1 for the first player on, 2 for the next, and so on. When someone leaves, their number is freed up and reused.

That's the number staff type in commands, because nobody wants to type `SB-7KQ2MX` in the middle of a scene:

```
/givemoney 3 purse 5g
/points 12 +5 lovely wand work
```

Any player can see their own with `/id`. Commands that take a player accept either the session number or a Spell-Box id, and in your own code `sb.findPlayer(...)` does that lookup for you (it takes a citizen id too):

```ts
const target = sb.findPlayer(args[0]);     // "3", "SB-7KQ2MX" or a citizen id -> their character
if (!target) return say('Nobody in play matches that.');
```

If you need the connection rather than the character (someone still on the login screen, say), `sb.accounts.resolve(...)` gives you their `source`.

::: warning Never store a session number
It means somebody else ten minutes later. Store the citizen id for a character, or the Spell-Box id for an account.
:::

## The login screen

ArcaneMP already proves which key file a player joined with, and that can't be faked over the network. But it's still a file on their PC. Copy it and you're them. Lose it and your characters are gone.

So with `accounts.login` on (it's on by default), players go through a full-screen login before character select. That screen is the [`sb-login`](/modules/sb-login) module.

- **First visit:** pick an account name, a password and a PIN.
- **Every visit after that:** just the PIN. The server already knows the PC.
- **A new PC, or a lost key file:** sign in with name and password, and that PC is remembered from then on.
- **Forgot the PIN:** the password sets a new one.

<figure>
  <img src="/img/login-pin.jpg" alt="The PIN screen" loading="lazy">
  <figcaption>Coming back on a PC the server knows: just the PIN.</figcaption>
</figure>

### How it's kept safe

- Passwords and PINs are stored as salted scrypt hashes, never as text. Nobody with database access can read them, including you.
- Wrong PINs (and wrong passwords typed on a PC the account already knows) lock the account for `lockMinutes`. Each lockout after that doubles, up to a day, until there's a good login.
- Wrong passwords typed on any other PC only lock password sign-in for that name from other PCs, with the same doubling. So someone who knows your account name can't lock you out: on your own PC your PIN keeps working. The answers are the same for a name that doesn't exist, so nobody can use the login screen to find out which names are real.
- Every wrong guess is counted in the database itself, so guessing from several connections at once doesn't buy extra tries.
- One PC guessing at lots of different names gets locked out too.
- The screen shows the time left on a lock counting down, so nobody sits there retrying.
- Anyone who keeps at it is kicked.
- Easy PINs like `1234` and `0000` are refused.
- One connection per account at a time.
- Until they're signed in, the player sees nothing of the game: no world, no HUD, no nametags, no voice.

All the numbers (PIN length, attempts, lock time) are in [`core.json` under `accounts`](/reference/config#accounts).

### Turning it off

Set `accounts.login` to `false` and players go straight to character select. They still get a Spell-Box id, tied to their ArcaneMP account, so nothing else changes.

You can switch it on later without losing anything. Existing players just pick a name, password and PIN the next time they join.

## Staff tools

From the server console, or in game as `/sbaccount ...` with the `admin.accounts` permission:

| Command | What it does |
| --- | --- |
| `sbaccount info <who>` | Online or not, locked or not, and how many PCs are linked. |
| `sbaccount unlock <who>` | Clears a lockout, including the one on password sign-in from other PCs. |
| `sbaccount reset <who>` | Wipes the password and PIN. Next time they join from a PC already linked to the account, they choose new ones. |
| `sbaccount unlink <who>` | Forgets every PC linked to the account, for when someone else got hold of their key file. They sign in with name and password next time. |

`<who>` can be a Spell-Box id, an account name, an ArcaneMP account id, or a session number.

## In your own code

```ts
// Everyone signed in, with or without a character yet
for (const source of sb.getConnected()) { /* ... */ }

// Find an account from whatever staff typed, online or not
const id = await sb.accounts.find('nimbus2000');   // -> "SB-7KQ2MX" or undefined

// React to people arriving and leaving
sb.on('account:connected', (source, accountId) => { /* signed in, no character yet */ });
sb.on('account:disconnected', (source, accountId) => { /* gone */ });

// Is the login screen on for this server?
sb.accounts.loginEnabled;
```

The full list is on the [server API page](/api/server#accounts).

# sb-login

<div class="api-meta"><span class="tag client">Client</span></div>

The castle gate. A full-screen sign-in page that sits over the game until the player is into their Spell-Box account, then hands over to character select. It's completely opaque on purpose: no world, no HUD, no nametags and no voice chat until you're in.

<figure>
  <img src="/img/login-welcome.jpg" alt="The Spell-Box welcome screen" loading="lazy">
  <figcaption>The first thing a new player sees.</figcaption>
</figure>

## What players see

- **First visit:** "The Book of Admittance". Pick an account name and a password, then a PIN (typed twice).
- **Coming back on the same PC:** their name and a PIN pad. Mouse or number keys, both work, and pasting a PIN types it in.
- **On a new PC:** sign in with name and password. That PC gets remembered.
- **Forgot the PIN:** password, then a new PIN.
- **Staff reset their account, or you've just switched the login on:** they keep their account and characters and just choose a password and PIN.
- **Language:** a language picker (the little globe) switches the whole screen (and the rest of Spell-Box) to another language. Their pick is saved on the account. See [Languages](/core/languages).

Wrong answers shake the card and say how many tries are left before the account locks. Mistakes show up under the box they belong to (a name that breaks the rules, a short password, passwords that don't match), and there's a Caps Lock warning on the confirm box. Nothing typed is lost when sb-core turns a name down at the PIN step: they go back to step one with it all still filled in.

On the keyboard: number keys, Backspace and Delete work the PIN pad (Delete clears it), Enter submits, Tab moves between the boxes and links, and Escape goes back a step. After a few wrong guesses the pad waits a moment between tries, with a countdown, so an honest player never runs into the server's "slow down". Their session number and Spell-Box id sit in the bottom corner, and there's a *Leave the server* link.

When the server is busy the screen says so and doesn't just spin: the first card changes to "The gatekeeper is taking a while" if looking the account up takes more than a few seconds, and a sign-in that's slow to come back gets a quiet "Still checking" line under the boxes. A locked account or PC shows the time left counting down (the server sends it), and the message clears by itself when the wait is over. If the server can't look an account up at all, the player is asked to join again in a minute.

The page is light, too: less than half the size it was, and the crest pictures no longer ship with it, so the gate is up quickly while the game loads.

<figure>
  <img src="/img/login-register.jpg" alt="The Book of Admittance" loading="lazy">
  <figcaption>The Book of Admittance.</figcaption>
</figure>

## Config

There's no config in this module. The rules (PIN length, lockouts, whether new players can register at all) live in `sb-core`'s [`core.json` under `accounts`](/reference/config#accounts), and so does the switch to turn the whole thing off.

With `accounts.login` off, players see the gate for a moment while they join and then go straight in.

How accounts work, and how they're kept safe, is on the [accounts page](/core/accounts).

## Building on it

`sb-login` is only the page. All the checking happens in `sb-core`, so you can swap this resource for your own look without touching anything that matters for security.

`sb-core` pushes `login` to the client:

```ts
{
  screen: 'welcome' | 'pin' | 'setup' | 'done',
  username, spellboxId, sessionId,
  pin: { min, max }, passwordMin, allowRegistration,
}
```

Your page answers by sending `spellbox:auth` to the server:

```ts
{ id, action: 'register' | 'signin' | 'pin' | 'forgot' | 'setup', username?, password?, pin? }
```

And `sb-core` replies on `spellbox:authr`:

```ts
{ id, ok, error?, field?, retryAfter? }
```

`error` is already written for the player, and `field` says which box it's about. `retryAfter` (seconds, optional) asks the page to count down before the next try is allowed.

Between the page and its own client script, the page may number each `auth` request with `rid`. The matching `authResult` carries the same `rid` back, so a late answer is never taken for a newer one. The client script sends one request at a time; a second one while the first is still out is answered with an empty error.

::: tip Look at a screen without starting the game
Open `dist/ui/index.html?screen=pin` in a normal browser. The screens are `welcome`, `register`, `signin`, `pin`, `forgot`, `setup`, `choosepin` and `opening`.
:::

If you write your own, make its view a `'gate'` with [`createManagedView`](/build/client-and-ui), so it loses input the moment a character loads.

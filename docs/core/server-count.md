# The server count

The badge on the home page and in the README counts the servers running Spell-Box. Here's exactly how that number is made, and how to leave it out.

## What gets sent

About twice a day `sb-core` sends one small message to the counter:

```json
{ "id": "3f9c0a7e5b1d48c2a6e0f4b9d2c7183a", "v": "0.2.28", "p": "11-50" }
```

| Field | What it is |
| --- | --- |
| `id` | A random id made the first time `sb-core` starts, saved in `resources/sb-core/data/install-id`. It isn't based on anything about your server, so it can't be traced back to it. |
| `v` | Your Spell-Box version. |
| `p` | Roughly how many players are on right now: `0`, `1-10`, `11-50`, `51-100`, `101-250` or `250+`. Never the exact number, never who. |

That's all of it. No server name, no address, no player names, no config, nothing from the database. The counter doesn't keep IP addresses either. Each id is simply forgotten once it's been quiet for about a day, so the number means "servers seen in the last day".

The first message goes out a couple of minutes after start-up, then every 12 hours or so. If the counter can't be reached, nothing happens and nothing is logged above debug level. Your server never waits on it.

## Opting out

One line in `resources/sb-core/config/core.json`:

```json
"counter": { "enabled": false }
```

Restart `sb-core` and it stops. While it's on, the console says so once at start-up, so it's never a surprise.

You can delete `data/install-id` at any time. A new random id is made next time.

## Seeing the numbers

Anyone can look at the [live count page](https://spellbox-stats.spellbox.workers.dev/), with the versions and server sizes. For code:

- [`/count.json`](https://spellbox-stats.spellbox.workers.dev/count.json) gives the count, plus how many servers are on each version and in each player range.
- [`/badge`](https://spellbox-stats.spellbox.workers.dev/badge) is the badge, in the format [shields.io](https://shields.io/badges/endpoint-badge) reads.

The version split helps decide how long to keep supporting older releases.

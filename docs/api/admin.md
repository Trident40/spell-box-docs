# Admin

<div class="api-meta"><span class="tag server">Server</span><span class="tag">SpellBoxAdminApi</span></div>

The `admin` export of [`sb-admin`](/modules/sb-admin). For resources that need staff powers without a staff member: an anticheat that bans, a Discord bot that warns, a whitelist script that reads someone's history.

```ts
import { getAdmin } from '@spellbox/sdk';

const admin = getAdmin();   // undefined when the server doesn't run sb-admin
```

These skip permission checks, because your resource is trusted. Everything still goes in the history and the staff log like a normal staff action. `by` is the name the history shows, and it defaults to `Server`.

`target` is anything staff could type: a session number, a Spell-Box id (`SB-7KQ2MX`), an account name or a citizen id. Offline players work for `ban`, `warn` and `note` when you pass their Spell-Box id.

Methods that can be refused hand back `{ ok: true, message }` or `{ ok: false, error }`.

## `ban`

```ts
ban(target: string | number, duration: string, reason: string, by?: string): Promise<AdminResult>
```

`duration` is `30m`, `6h`, `3d`, `2w`, `1mo` or `perm`. If they're online they're kicked with the ban screen.

```ts
const r = await admin.ban(player.source, '3d', 'Speed hacking (auto-detected)', 'AntiCheat');
if (!r.ok) sb.logger('anticheat').warn(r.error);
```

## `unban`

```ts
unban(ref: string, reason?: string, by?: string): Promise<AdminResult>
```

`ref` is the ban's id, like `B-7KQ2MX`.

## `kick`, `warn`, `note`

```ts
kick(target: string | number, reason: string, by?: string): Promise<AdminResult>
warn(target: string | number, reason: string, by?: string): Promise<AdminResult>
note(target: string | number, text: string, by?: string): Promise<AdminResult>
```

A warning shows the player the warning screen now, or the next time they join. Notes are staff only.

## `announce`

```ts
announce(text: string, by?: string): Promise<AdminResult>
```

On everyone's screen and in chat.

## `banOf`

```ts
banOf(spellboxId: string): AdminRecord | null
```

The ban in force on an account right now, or `null`. It's read from memory, so it's cheap to call.

## `history`

```ts
history(spellboxId: string): Promise<AdminRecord[]>
```

Bans, warns, kicks, notes and character edits on an account, newest first. Edits are staff changing a character from the player card (school year, house, job, name and so on); their `reason` says what changed, like `year 2 → 6`.

```ts
interface AdminRecord {
  ref: string;                 // B-7KQ2MX, or E-... for an edit
  kind: 'ban' | 'warn' | 'kick' | 'note' | 'edit';
  accountId: string | null;    // their Spell-Box id
  targetName: string;
  reason: string;
  authorName: string;
  createdAt: string;           // ISO
  expiresAt: string | null;    // bans: null is permanent
  revokedAt: string | null;    // unbanned, or a warning taken back
}
```

## `restart`

```ts
restart(minutes: number, reason?: string): Promise<AdminResult>
```

Schedules a restart, with the same on-screen warnings `/restartin` gives.

## `log`

```ts
log(action: string, target: string | null, detail: string, by?: string): void
```

Adds a line to the staff activity log (the **Log** tab in the staff menu and the web panel) and fires `admin:action`, for things done outside the staff menu that staff should still see. [sb-auror](/modules/sb-auror) logs every arrest, fine and pardon this way.

```ts
getAdmin()?.log('arrest', 'Sebastian Sallow', 'C-7KQ2MX: theft, 40g', 'Auror Ominis Gaunt');
```

`action` is cut to 32 characters, `target` to 80 and `detail` to 300.

## Events

Listen with [`sb.on`](/api/server#sb-on):

```ts
sb.on('admin:action', (a) => {
  // a = { at, by, via: 'game' | 'web' | 'console', code, action, target, detail }
  postToDiscord(`${a.by} ${a.action} ${a.target ?? ''} ${a.detail}`);
});

sb.on('admin:report', (r) => {
  // r = { ref, reporterId, reporterName, targetId, targetName, message, status, createdAt }
});
```

# Permissions

Who's allowed to do what. It's roles, roles are lists of permissions, and roles are given to accounts.

## How it fits together

```
an account (SB-7KQ2MX)  ──holds──▶  roles (professor)  ──grant──▶  permissions (school.teach)
```

Permissions belong to the **account**, not to a character. A professor is a professor whichever character they're on, and staff commands work from the character screen too.

## Permissions are just names

A permission is a dotted name like `school.teach` or `admin.money`. A command says which one it needs, and that's all there is to it.

Roles list the permissions they grant, with two wildcards:

| Pattern | Matches |
| --- | --- |
| `school.teach` | Exactly that one. |
| `school.*` | Everything that starts with `school.` |
| `*` | Everything. |

## The roles that ship

In `core.json`:

```json
"permissions": {
  "roles": {
    "owner": ["*"],
    "admin": ["admin.*", "school.*"],
    "headmaster": ["school.*"],
    "professor": ["school.teach", "school.points", "school.exam"],
    "prefect": ["school.points"],
    "moderator": ["admin.panel", "admin.players", "admin.kick", "admin.warn", "admin.dm", "admin.spectate", "admin.teleport", "admin.freeze", "admin.heal", "admin.reports", "admin.notes", "admin.history", "admin.noclip", "admin.ids"]
  },
  "owners": []
}
```

Change them however you like, or add your own. A librarian who can only hand out detention, a Quidditch referee, a "trial moderator" role with half of what admin has:

```json
"groundskeeper": ["school.points", "creatures.feed"]
```

Every permission the built-in modules check is listed on the [permissions reference](/reference/permissions).

## Giving out roles

From the server console (this needs `sb-admin` running):

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

`<who>` is a Spell-Box id, an account name, or the session number of someone online. Roles are stored in the database, so they stick.

### Owners

Anything in `permissions.owners` always holds the `owner` role, whatever the database says. That's your way back in if you ever lock yourself out:

```json
"owners": ["SB-7KQ2MX"]
```

## Staff roles and school roles are different things

This one trips people up, so it's worth being clear.

- A **role** (this page) belongs to an account and unlocks commands. `professor` is a role.
- A **school role** belongs to a *student character* and lives on their school record. `prefect`, `head_student` and `quidditch_captain` are school roles, given with `/schoolrole`.

A prefect is a student who's allowed to take a few points. That's a school role, and it's explained on the [`sb-school` page](/modules/sb-school#prefects).

## In your own code

Guard a command by naming a permission. Spell-Box checks it before your handler ever runs:

```ts
sb.commands.register('feedhippogriff', { help: '/feedhippogriff', permission: 'creatures.feed' }, (player, args, source) => {
  // only accounts with creatures.feed get here
});
```

Check one by hand anywhere else:

```ts
if (!sb.permissions.has(source, 'creatures.feed')) return;
```

And grant or take away roles from code:

```ts
await sb.permissions.grant('SB-7KQ2MX', 'professor', 'the headmaster');  // false if the role doesn't exist
await sb.permissions.revoke('SB-7KQ2MX', 'professor');
```

::: tip Make up your own permission names
You don't register permissions anywhere. Pick a name with your resource as the prefix (`creatures.feed`), check it in your code, and tell server owners to add it to whichever roles should have it. Anyone with `*` already does.
:::

One small thing: commands with a `permission` don't need a character in play, so `player` can be `undefined` in the handler. Use the `source` argument to find out who's asking.

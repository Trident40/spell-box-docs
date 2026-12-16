# sb-admin

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span><span class="tag staff">Staff</span></div>

Staff tools. The everyday ones for running a server.

## Commands

| Command | Permission |
| --- | --- |
| `/givemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/takemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/giveitem <id> <item> [count]` | `admin.items` |
| `/getloc [note]` | `admin.getloc` |
| `/noclip` | `admin.noclip` |

`<id>` is the player's session number (they can see it with `/id`) or their Spell-Box id. Amounts are written like `5g 3s`.

```
/givemoney 3 purse 5g 3s
/takemoney SB-7KQ2MX gringotts 100g
/giveitem 3 butterbeer 2
```

Money given or taken this way goes in the money log marked as an admin grant or removal, so it's easy to tell apart from what players earned.

## `/getloc`

Prints where you stand and which way you face, written the way Spell-Box configs take a spot:

```json
"position": { "x": 1200, "y": -340, "z": 85 }, "yaw": 90
```

It's on your clipboard straight away, and it goes in the server console too, with your note if you gave one. So you can walk round marking spots (`/getloc owlery door`, `/getloc three broomsticks bar`) and copy them out of the log later.

Paste it into `creator.json`'s `scene`, or anywhere else that wants a position.

## `/noclip`

Lets you fly through walls. Once you've used it, **F8** toggles it too (rebindable in Controls).

| Key | Does |
| --- | --- |
| W A S D | Move along where the camera looks |
| Space | Up |
| Ctrl | Down |
| Shift | Fast |
| Alt | Slow |

While it's on, nobody else can see you, nobody bumps into you and nothing hurts you. Turn it off and you're put down on the ground under where you are.

## Server console

```
sbadmin role add <who> <role>
sbadmin role remove <who> <role>
```

`<who>` is a Spell-Box id, an account name, or a session number. The roles themselves are set up in `sb-core`'s `core.json`. See [Permissions](/core/permissions).

## Where the other staff commands live

Staff commands sit with the module they belong to, so you only get the ones for what you're running:

| For | Look in |
| --- | --- |
| Accounts: unlock, reset, unlink | [sb-core](/modules/sb-core#commands) |
| School: classes, points, exams, sorting | [sb-school](/modules/sb-school#commands) |
| Spells: teach and forget | [sb-spells](/modules/sb-spells#commands) |
| Jobs and gangs: `/setjob`, `/setgang` | [sb-jobs](/modules/sb-jobs#commands) |
| The character screen: `/creatorspot` | [sb-characters](/modules/sb-characters#commands) |

Or see all of them on one page: [Commands](/reference/commands).

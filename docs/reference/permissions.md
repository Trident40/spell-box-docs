# Permissions

Every permission the built-in modules check, and which roles have it out of the box. How the system works is on [the permissions page](/core/permissions).

## The list

| Permission | Unlocks | Module |
| --- | --- | --- |
| `admin.accounts` | `/sbaccount info`, `unlock`, `reset`, `unlink` | sb-core |
| `admin.errors` | `/testerror`, the full text of server errors in the [error box](/core/error-box), and the boxes themselves when `errors.show` is `staff` | sb-core |
| `admin.creator` | `/creatorspot` | sb-characters |
| `admin.money` | `/givemoney`, `/takemoney` | sb-admin |
| `admin.items` | `/giveitem` (sb-admin), `/gearids`, `/wardrobe` (sb-inventory) | sb-admin, sb-inventory |
| `admin.stashes` | `/stash` | sb-inventory |
| `admin.getloc` | `/getloc` | sb-admin |
| `admin.noclip` | `/noclip` | sb-admin |
| `admin.jobs` | `/setjob`, `/setgang` | sb-jobs |
| `admin.leveling` | `/givexp`, `/setlevel`, `/levelfx` | sb-leveling |
| `admin.billboards` | `/billboard`: put up, move, change and take down boards, and manage board models | sb-billboards |
| `admin.3rdeye` | `/3rdeye list`, `/3rdeye debug` | sb-3rdeye |
| `admin.lookup` | **Who is this? (staff)** on the 3rd eye: session number, ids, job and purse of the player you're looking at | sb-3rdeye |
| `school.teach` | `/class`, `/passlesson`, `/transcript`, `/outofbed`, `/advanceyear`, `/graduate`, `/sortplayer`, `/schoolrole`, `/detention`, `/teachspell`, `/forgetspell` | sb-school, sb-spells |
| `school.points` | `/points` (sb-school), and **Award / Take house points** on the 3rd eye up to `interactions.staffMaxPoints` (sb-3rdeye) | sb-school, sb-3rdeye |
| `school.exam` | `/exam` | sb-school |
| `school.housecup` | `/housecup end` | sb-school |
| `school.places` | `/place`: set where the classrooms are | sb-school |

## The default roles

| Role | Patterns | In plain words |
| --- | --- | --- |
| `owner` | `*` | Everything, including permissions from resources you add later. |
| `admin` | `admin.*`, `school.*` | Every staff command above. |
| `headmaster` | `school.*` | The whole school, including ending the House Cup. |
| `professor` | `school.teach`, `school.points`, `school.exam` | Run classes, give points, record exams, teach spells. |
| `prefect` | `school.points` | Give and take points with `/points`. |

::: info Two kinds of prefect
The `prefect` *role* above is a staff role on an account. Most servers will want the `prefect` *school role* instead, which goes on a student character with `/schoolrole` and gives them the limited `/prefect` command. See [sb-school](/modules/sb-school#prefects).
:::

## Changing them

Roles live in `sb-core/config/core.json`:

```json
"permissions": {
  "roles": {
    "owner": ["*"],
    "admin": ["admin.*", "school.*"],
    "headmaster": ["school.*"],
    "professor": ["school.teach", "school.points", "school.exam"],
    "prefect": ["school.points"],
    "moderator": ["admin.noclip", "admin.getloc", "admin.accounts"]
  },
  "owners": ["SB-7KQ2MX"]
}
```

Then give them out from the server console:

```
sbadmin role add <who> moderator
```

## Permissions from other resources

Resources you install can check permissions of their own. They should tell you the names in their readme. Add them to whichever roles should have them. Anyone with `*` has them already.

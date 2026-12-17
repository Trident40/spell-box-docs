---
source: 177fbc0c41
---

# Jogosultságok

Ki mit tehet meg. Szerepekről van szó: a szerepek jogosultságok listái, és a szerepeket fiókokhoz rendeljük.

## Hogyan áll össze

```
an account (SB-7KQ2MX)  ──holds──▶  roles (professor)  ──grant──▶  permissions (school.teach)
```

A jogosultságok a **fiókhoz** tartoznak, nem a karakterhez. Egy professzor professzor marad, bármelyik karakterével is van fent, és a stábparancsok a karakterképernyőről is működnek.

## A jogosultságok csak nevek

A jogosultság egy pontokkal tagolt név, például `school.teach` vagy `admin.money`. Egy parancs megmondja, melyik kell neki, és ennyi.

A szerepek felsorolják, milyen jogosultságokat adnak, két helyettesítő karakterrel:

| Minta | Mire illik |
| --- | --- |
| `school.teach` | Pontosan erre az egyre. |
| `school.*` | Mindenre, ami `school.`-lal kezdődik. |
| `*` | Mindenre. |

## A beépített szerepek

A `core.json`-ban:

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

Változtasd meg őket, ahogy tetszik, vagy adj hozzá sajátokat. Egy könyvtáros, aki csak büntetőmunkát oszthat, egy kviddicsbíró, vagy egy „próbaidős moderátor” szerep az admin jogainak felével:

```json
"groundskeeper": ["school.points", "creatures.feed"]
```

Minden jogosultság, amit a beépített modulok ellenőriznek, megtalálható a [jogosultságok kézikönyvében](/reference/permissions).

## Szerepek kiosztása

A szerverkonzolból (ehhez futnia kell a `sb-admin`-nak):

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

A `<who>` lehet Spell-Box azonosító, fióknév, vagy egy online játékos munkamenet-száma. A szerepek az adatbázisban tárolódnak, így megmaradnak.

### Tulajdonosok

Bárki, aki a `permissions.owners` listában szerepel, mindig megkapja az `owner` szerepet, bármit mondjon is az adatbázis. Ez a visszautad, ha valaha kizárnád magad:

```json
"owners": ["SB-7KQ2MX"]
```

## A stábszerepek és az iskolai szerepek két külön dolog

Ezen sokan elcsúsznak, úgyhogy érdemes tisztázni.

- Egy **szerep** (erről szól ez az oldal) egy fiókhoz tartozik, és parancsokat nyit meg. A `professor` egy szerep.
- Egy **iskolai szerep** egy *diákkarakterhez* tartozik, és az iskolai nyilvántartásában él. A `prefect`, a `head_student` és a `quidditch_captain` iskolai szerepek, a `/schoolrole` paranccsal adhatók.

A prefektus egy diák, aki levonhat néhány pontot. Ez iskolai szerep, és az [`sb-school` oldalán](/modules/sb-school#prefects) van elmagyarázva.

## A saját kódodban

Egy parancsot úgy védesz le, hogy megnevezel egy jogosultságot. A Spell-Box ellenőrzi, mielőtt a kezelőd egyáltalán lefutna:

```ts
sb.commands.register('feedhippogriff', { help: '/feedhippogriff', permission: 'creatures.feed' }, (player, args, source) => {
  // only accounts with creatures.feed get here
});
```

Bárhol máshol kézzel is ellenőrizheted:

```ts
if (!sb.permissions.has(source, 'creatures.feed')) return;
```

És kódból adhatsz vagy vehetsz el szerepeket:

```ts
await sb.permissions.grant('SB-7KQ2MX', 'professor', 'the headmaster');  // false if the role doesn't exist
await sb.permissions.revoke('SB-7KQ2MX', 'professor');
```

::: tip Találj ki saját jogosultságneveket
A jogosultságokat sehol nem kell regisztrálni. Válassz egy nevet az erőforrásod nevével mint előtaggal (`creatures.feed`), ellenőrizd a kódodban, és szólj a szervertulajdonosoknak, hogy adják hozzá azokhoz a szerepekhez, amelyeknek kell. Akinek `*` jogosultsága van, annak már megvan.
:::

Még egy apróság: a `permission` beállítással rendelkező parancsokhoz nem kell játékban lévő karakter, így a `player` lehet `undefined` a kezelőben. A `source` paraméterből tudod meg, ki kérdez.

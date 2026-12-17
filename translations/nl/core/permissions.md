---
source: 177fbc0c41
---

# Rechten

Wie wat mag doen. Het draait om rollen: rollen zijn lijsten met rechten, en rollen worden aan accounts gegeven.

## Hoe het in elkaar zit

```
an account (SB-7KQ2MX)  ──holds──▶  roles (professor)  ──grant──▶  permissions (school.teach)
```

Rechten horen bij het **account**, niet bij een personage. Een professor is professor met welk personage hij ook speelt, en teamcommando's werken ook vanuit het personagescherm.

## Rechten zijn gewoon namen

Een recht is een naam met punten erin, zoals `school.teach` of `admin.money`. Een commando zegt welk recht het nodig heeft, en meer is het niet.

Rollen sommen de rechten op die ze geven, met twee jokertekens:

| Patroon | Komt overeen met |
| --- | --- |
| `school.teach` | Precies dat ene. |
| `school.*` | Alles wat begint met `school.` |
| `*` | Alles. |

## De rollen die erbij zitten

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

Pas ze aan zoals je wilt, of voeg je eigen toe. Een bibliothecaris die alleen strafwerk mag uitdelen, een Zwerkbalscheidsrechter, een rol "proefmoderator" met de helft van wat een admin heeft:

```json
"groundskeeper": ["school.points", "creatures.feed"]
```

Elk recht dat de ingebouwde modules controleren, staat in het [rechtenoverzicht](/reference/permissions).

## Rollen uitdelen

Vanuit de serverconsole (hiervoor moet `sb-admin` draaien):

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

`<who>` is een Spell-Box-id, een accountnaam of het sessienummer van iemand die online is. Rollen worden in de database opgeslagen, dus ze blijven staan.

### Eigenaren

Alles in `permissions.owners` heeft altijd de rol `owner`, wat de database ook zegt. Zo kom je er altijd weer in als je jezelf ooit buitensluit:

```json
"owners": ["SB-7KQ2MX"]
```

## Teamrollen en schoolrollen zijn twee verschillende dingen

Hier gaan mensen vaak de mist in, dus het is goed om het helder te hebben.

- Een **rol** (deze pagina) hoort bij een account en ontgrendelt commando's. `professor` is een rol.
- Een **schoolrol** hoort bij een *leerlingpersonage* en staat in zijn schooldossier. `prefect`, `head_student` en `quidditch_captain` zijn schoolrollen, gegeven met `/schoolrole`.

Een klassenoudste is een leerling die een paar punten mag aftrekken. Dat is een schoolrol, en die wordt uitgelegd op de [pagina over `sb-school`](/modules/sb-school#prefects).

## In je eigen code

Bescherm een commando door een recht te noemen. Spell-Box controleert het voordat je handler ook maar draait:

```ts
sb.commands.register('feedhippogriff', { help: '/feedhippogriff', permission: 'creatures.feed' }, (player, args, source) => {
  // only accounts with creatures.feed get here
});
```

Ergens anders controleer je er een met de hand:

```ts
if (!sb.permissions.has(source, 'creatures.feed')) return;
```

En je kunt rollen vanuit code geven of afpakken:

```ts
await sb.permissions.grant('SB-7KQ2MX', 'professor', 'the headmaster');  // false if the role doesn't exist
await sb.permissions.revoke('SB-7KQ2MX', 'professor');
```

::: tip Verzin je eigen rechtennamen
Je hoeft rechten nergens te registreren. Kies een naam met je resource als voorvoegsel (`creatures.feed`), controleer hem in je code en vertel servereigenaren dat ze hem aan de rollen moeten toevoegen die hem horen te hebben. Wie `*` heeft, heeft hem al.
:::

Nog één klein ding: commando's met een `permission` hebben geen personage in het spel nodig, dus `player` kan `undefined` zijn in de handler. Gebruik het argument `source` om uit te vinden wie het vraagt.

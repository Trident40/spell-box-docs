---
source: 177fbc0c41
---

# Tillatelser

Hvem som får gjøre hva. Det er roller, roller er lister med tillatelser, og roller gis til kontoer.

## Slik henger det sammen

```
an account (SB-7KQ2MX)  ──holds──▶  roles (professor)  ──grant──▶  permissions (school.teach)
```

Tillatelser hører til **kontoen**, ikke til en karakter. En professor er professor uansett hvilken karakter de spiller, og stabskommandoer virker fra karakterskjermen også.

## Tillatelser er bare navn

En tillatelse er et navn med punktum, som `school.teach` eller `admin.money`. En kommando sier hvilken den trenger, og det er egentlig alt.

Roller lister tillatelsene de gir, med to jokertegn:

| Mønster | Treffer |
| --- | --- |
| `school.teach` | Akkurat den ene. |
| `school.*` | Alt som begynner med `school.` |
| `*` | Alt. |

## Rollene som følger med

I `core.json`:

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

Endre dem akkurat som du vil, eller legg til dine egne. En bibliotekar som bare kan dele ut gjensittinger, en rumpeldunkdommer, en "prøvemoderator" med halvparten av det admin har:

```json
"groundskeeper": ["school.points", "creatures.feed"]
```

Hver tillatelse de innebygde modulene sjekker, står i [tillatelsesoppslaget](/reference/permissions).

## Dele ut roller

Fra serverkonsollen (dette krever at `sb-admin` kjører):

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

`<who>` er en Spell-Box-ID, et kontonavn eller øktnummeret til noen som er pålogget. Roller lagres i databasen, så de blir værende.

### Eiere

Alt som står i `permissions.owners` har alltid rollen `owner`, uansett hva databasen sier. Det er veien tilbake inn hvis du noen gang låser deg selv ute:

```json
"owners": ["SB-7KQ2MX"]
```

## Stabsroller og skoleroller er to forskjellige ting

Denne snubler folk i, så det er verdt å være tydelig.

- En **rolle** (denne siden) hører til en konto og låser opp kommandoer. `professor` er en rolle.
- En **skolerolle** hører til en *elevkarakter* og ligger i skolemappen deres. `prefect`, `head_student` og `quidditch_captain` er skoleroller, og de gis med `/schoolrole`.

En prefekt er en elev som har lov til å trekke noen poeng. Det er en skolerolle, og den er forklart på [`sb-school`-siden](/modules/sb-school#prefects).

## I din egen kode

Beskytt en kommando ved å oppgi en tillatelse. Spell-Box sjekker den før handleren din i det hele tatt kjører:

```ts
sb.commands.register('feedhippogriff', { help: '/feedhippogriff', permission: 'creatures.feed' }, (player, args, source) => {
  // only accounts with creatures.feed get here
});
```

Sjekk en for hånd hvor som helst ellers:

```ts
if (!sb.permissions.has(source, 'creatures.feed')) return;
```

Og gi eller ta bort roller fra kode:

```ts
await sb.permissions.grant('SB-7KQ2MX', 'professor', 'the headmaster');  // false if the role doesn't exist
await sb.permissions.revoke('SB-7KQ2MX', 'professor');
```

::: tip Finn på dine egne tillatelsesnavn
Du registrerer ikke tillatelser noe sted. Velg et navn med ressursen din som prefiks (`creatures.feed`), sjekk det i koden din, og be servereiere legge det til i de rollene som skal ha det. Alle med `*` har det allerede.
:::

En liten ting: kommandoer med en `permission` trenger ikke en karakter i spill, så `player` kan være `undefined` i handleren. Bruk argumentet `source` for å finne ut hvem som spør.

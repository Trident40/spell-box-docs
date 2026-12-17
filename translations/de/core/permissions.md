---
source: 177fbc0c41
---

# Berechtigungen

Wer was darf. Es gibt Rollen, Rollen sind Listen von Berechtigungen, und Rollen werden an Konten vergeben.

## Wie das zusammenhängt

```
an account (SB-7KQ2MX)  ──holds──▶  roles (professor)  ──grant──▶  permissions (school.teach)
```

Berechtigungen gehören zum **Konto**, nicht zu einem Charakter. Ein Professor ist ein Professor, egal mit welchem Charakter er spielt, und Team-Befehle funktionieren auch schon auf dem Charakterbildschirm.

## Berechtigungen sind einfach Namen

Eine Berechtigung ist ein Name mit Punkten wie `school.teach` oder `admin.money`. Ein Befehl sagt, welche er braucht, und mehr ist da nicht dran.

Rollen listen die Berechtigungen auf, die sie vergeben, mit zwei Platzhaltern:

| Muster | Passt auf |
| --- | --- |
| `school.teach` | Genau diese eine. |
| `school.*` | Alles, was mit `school.` anfängt. |
| `*` | Alles. |

## Die mitgelieferten Rollen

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

Ändere sie, wie du willst, oder füg eigene hinzu. Eine Bibliothekarin, die nur Nachsitzen verteilen darf, ein Quidditch-Schiedsrichter, eine Rolle „Moderator auf Probe“ mit der Hälfte dessen, was Admins dürfen:

```json
"groundskeeper": ["school.points", "creatures.feed"]
```

Jede Berechtigung, die die eingebauten Module prüfen, steht in der [Berechtigungs-Referenz](/reference/permissions).

## Rollen vergeben

Aus der Serverkonsole (dafür muss `sb-admin` laufen):

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

`<who>` ist eine Spell-Box-ID, ein Kontoname oder die Sitzungsnummer von jemandem, der online ist. Rollen werden in der Datenbank gespeichert, sie bleiben also.

### Besitzer

Alles in `permissions.owners` hat immer die Rolle `owner`, egal was in der Datenbank steht. Das ist dein Weg zurück, falls du dich je selbst aussperrst:

```json
"owners": ["SB-7KQ2MX"]
```

## Team-Rollen und Schulrollen sind zwei verschiedene Dinge

Darüber stolpern viele, deshalb hier ganz klar:

- Eine **Rolle** (diese Seite) gehört zu einem Konto und schaltet Befehle frei. `professor` ist eine Rolle.
- Eine **Schulrolle** gehört zu einem *Schülercharakter* und steht in seiner Schulakte. `prefect`, `head_student` und `quidditch_captain` sind Schulrollen, vergeben mit `/schoolrole`.

Ein Vertrauensschüler ist ein Schüler, der ein paar Punkte abziehen darf. Das ist eine Schulrolle, und sie wird auf der [`sb-school`-Seite](/modules/sb-school#prefects) erklärt.

## In deinem eigenen Code

Schütz einen Befehl, indem du eine Berechtigung nennst. Spell-Box prüft sie, bevor dein Handler überhaupt läuft:

```ts
sb.commands.register('feedhippogriff', { help: '/feedhippogriff', permission: 'creatures.feed' }, (player, args, source) => {
  // only accounts with creatures.feed get here
});
```

Überall sonst prüfst du sie von Hand:

```ts
if (!sb.permissions.has(source, 'creatures.feed')) return;
```

Und aus dem Code Rollen vergeben oder wegnehmen:

```ts
await sb.permissions.grant('SB-7KQ2MX', 'professor', 'the headmaster');  // false if the role doesn't exist
await sb.permissions.revoke('SB-7KQ2MX', 'professor');
```

::: tip Denk dir eigene Berechtigungsnamen aus
Berechtigungen registrierst du nirgendwo. Such dir einen Namen mit deiner Ressource als Präfix aus (`creatures.feed`), prüf ihn in deinem Code und sag Serverbetreibern, dass sie ihn den passenden Rollen geben sollen. Wer `*` hat, hat ihn schon.
:::

Eine Kleinigkeit noch: Befehle mit einer `permission` brauchen keinen Charakter im Spiel, `player` kann im Handler also `undefined` sein. Nimm das Argument `source`, um herauszufinden, wer fragt.

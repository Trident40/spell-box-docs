---
source: 177fbc0c41
---

# Permessi

Chi può fare cosa. Ci sono i ruoli, i ruoli sono elenchi di permessi, e i ruoli vengono dati agli account.

## Come si incastra

```
an account (SB-7KQ2MX)  ──holds──▶  roles (professor)  ──grant──▶  permissions (school.teach)
```

I permessi appartengono all’**account**, non a un personaggio. Un professore è un professore con qualsiasi personaggio, e i comandi dello staff funzionano anche dalla schermata dei personaggi.

## I permessi sono solo nomi

Un permesso è un nome con i punti tipo `school.teach` o `admin.money`. Un comando dice quale gli serve, e non c’è altro.

I ruoli elencano i permessi che danno, con due caratteri jolly:

| Schema | Corrisponde a |
| --- | --- |
| `school.teach` | Esattamente quello. |
| `school.*` | Tutto ciò che inizia con `school.` |
| `*` | Tutto. |

## I ruoli inclusi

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

Cambiali come vuoi, o aggiungine di tuoi. Un bibliotecario che può solo dare punizioni, un arbitro di Quidditch, un ruolo da "moderatore in prova" con metà di quello che ha un admin:

```json
"groundskeeper": ["school.points", "creatures.feed"]
```

Ogni permesso controllato dai moduli inclusi è elencato nel [riferimento dei permessi](/reference/permissions).

## Assegnare i ruoli

Dalla console del server (serve che `sb-admin` sia in esecuzione):

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

`<who>` è un id Spell-Box, un nome account o il numero di sessione di qualcuno online. I ruoli vengono salvati nel database, quindi restano.

### Proprietari

Chiunque sia in `permissions.owners` ha sempre il ruolo `owner`, qualunque cosa dica il database. È la tua via per rientrare se mai ti chiudi fuori da solo:

```json
"owners": ["SB-7KQ2MX"]
```

## Ruoli dello staff e ruoli scolastici sono cose diverse

Su questo la gente inciampa, quindi meglio essere chiari.

- Un **ruolo** (questa pagina) appartiene a un account e sblocca comandi. `professor` è un ruolo.
- Un **ruolo scolastico** appartiene a un *personaggio studente* e sta nel suo fascicolo scolastico. `prefect`, `head_student` e `quidditch_captain` sono ruoli scolastici, assegnati con `/schoolrole`.

Un prefetto è uno studente che può togliere qualche punto. Quello è un ruolo scolastico, ed è spiegato nella [pagina di `sb-school`](/modules/sb-school#prefects).

## Nel tuo codice

Proteggi un comando indicando un permesso. Spell-Box lo controlla prima ancora che giri il tuo handler:

```ts
sb.commands.register('feedhippogriff', { help: '/feedhippogriff', permission: 'creatures.feed' }, (player, args, source) => {
  // only accounts with creatures.feed get here
});
```

Controllane uno a mano in qualsiasi altro punto:

```ts
if (!sb.permissions.has(source, 'creatures.feed')) return;
```

E dai o togli ruoli dal codice:

```ts
await sb.permissions.grant('SB-7KQ2MX', 'professor', 'the headmaster');  // false if the role doesn't exist
await sb.permissions.revoke('SB-7KQ2MX', 'professor');
```

::: tip Inventati i tuoi nomi di permesso
I permessi non si registrano da nessuna parte. Scegli un nome con la tua risorsa come prefisso (`creatures.feed`), controllalo nel tuo codice e di’ ai proprietari dei server di aggiungerlo ai ruoli che devono averlo. Chi ha `*` ce l’ha già.
:::

Una piccola cosa: i comandi con un `permission` non hanno bisogno di un personaggio in gioco, quindi nell’handler `player` può essere `undefined`. Usa l’argomento `source` per sapere chi sta chiedendo.

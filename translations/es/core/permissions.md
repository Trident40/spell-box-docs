---
source: 177fbc0c41
---

# Permisos

Quién puede hacer qué. Hay roles, los roles son listas de permisos, y los roles se asignan a cuentas.

## Cómo encaja todo

```
an account (SB-7KQ2MX)  ──holds──▶  roles (professor)  ──grant──▶  permissions (school.teach)
```

Los permisos pertenecen a la **cuenta**, no a un personaje. Un profesor es profesor con cualquiera de sus personajes, y los comandos de staff también funcionan desde la pantalla de personajes.

## Los permisos son solo nombres

Un permiso es un nombre con puntos como `school.teach` o `admin.money`. Un comando dice cuál necesita, y no hay más.

Los roles enumeran los permisos que conceden, con dos comodines:

| Patrón | Coincide con |
| --- | --- |
| `school.teach` | Exactamente ese. |
| `school.*` | Todo lo que empieza por `school.` |
| `*` | Todo. |

## Los roles que vienen de serie

En `core.json`:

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

Cámbialos como quieras, o añade los tuyos. Un bibliotecario que solo puede castigar, un árbitro de quidditch, un rol de "moderador en prueba" con la mitad de lo que tiene un admin:

```json
"groundskeeper": ["school.points", "creatures.feed"]
```

Todos los permisos que comprueban los módulos incluidos están en la [referencia de permisos](/reference/permissions).

## Repartir roles

Desde la consola del servidor (necesita `sb-admin` en marcha):

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

`<who>` es un id de Spell-Box, un nombre de cuenta o el número de sesión de alguien conectado. Los roles se guardan en la base de datos, así que se quedan.

### Dueños

Cualquier cuenta en `permissions.owners` tiene siempre el rol `owner`, diga lo que diga la base de datos. Es tu forma de volver a entrar si alguna vez te quedas fuera:

```json
"owners": ["SB-7KQ2MX"]
```

## Los roles de staff y los cargos escolares son cosas distintas

Esto confunde a mucha gente, así que vale la pena dejarlo claro.

- Un **rol** (esta página) pertenece a una cuenta y desbloquea comandos. `professor` es un rol.
- Un **cargo escolar** pertenece a un *personaje alumno* y vive en su expediente escolar. `prefect`, `head_student` y `quidditch_captain` son cargos escolares, y se dan con `/schoolrole`.

Un prefecto es un alumno al que se le permite quitar algunos puntos. Eso es un cargo escolar, y se explica en la [página de `sb-school`](/modules/sb-school#prefects).

## En tu propio código

Protege un comando nombrando un permiso. Spell-Box lo comprueba antes de que tu handler llegue a ejecutarse:

```ts
sb.commands.register('feedhippogriff', { help: '/feedhippogriff', permission: 'creatures.feed' }, (player, args, source) => {
  // only accounts with creatures.feed get here
});
```

Comprueba uno a mano en cualquier otro sitio:

```ts
if (!sb.permissions.has(source, 'creatures.feed')) return;
```

Y da o quita roles desde el código:

```ts
await sb.permissions.grant('SB-7KQ2MX', 'professor', 'the headmaster');  // false if the role doesn't exist
await sb.permissions.revoke('SB-7KQ2MX', 'professor');
```

::: tip Inventa tus propios nombres de permiso
No tienes que registrar los permisos en ningún sitio. Elige un nombre con tu recurso como prefijo (`creatures.feed`), compruébalo en tu código y diles a los dueños de servidor que lo añadan a los roles que deban tenerlo. Quien tenga `*` ya lo tiene.
:::

Un detalle: los comandos con `permission` no necesitan un personaje en juego, así que `player` puede ser `undefined` en el handler. Usa el argumento `source` para saber quién lo pide.

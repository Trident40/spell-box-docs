---
source: 45305927e7
---

# La base de datos

Spell-Box guarda en MySQL o MariaDB. Le das una base de datos vacía y se encarga del resto.

## MySQL para servidores, SQLite para trastear

| Driver | Úsalo para |
| --- | --- |
| `mysql` | Servidores en marcha. MySQL 8+ o MariaDB 10.6+. El de por defecto. |
| `sqlite` | Curiosear en tu propio PC y desarrollar recursos. Un solo archivo, sin servidor de base de datos. |

MySQL funciona con un pool de conexiones. Las 20 conexiones por defecto dan de sobra para unos cientos de jugadores; sube `database.mysql.connectionLimit` si vas bastante por encima.

La puesta en marcha está en la [guía de instalación](/guide/installation#_2-make-a-database), y los ajustes en la [referencia de configuración](/reference/config#database).

## Cuándo se guardan las cosas

- **Cada minuto**, todos los personajes en juego que han cambiado se guardan en un solo lote.
- **Cuando un personaje sale del juego** (se desconecta o usa `/logout`), se guarda en ese momento.
- **Cuando el servidor se para**, se guarda a todo el mundo.
- **El dinero se registra en cuanto se mueve**, aparte del guardado del personaje.

Los lotes son lo que lo hace rápido: 300 personajes se guardan en bastante menos de una décima de segundo en un MariaDB sin tocar.

Puedes forzar un guardado desde la consola con `spellbox save`, y desde el código con `await player.save()`.

## Migraciones

Nunca ejecutas SQL a mano para instalar o actualizar Spell-Box. El núcleo y cada módulo traen sus propias migraciones, que son pequeños pasos numerados que se ejecutan exactamente una vez cada uno.

Las migraciones de cada dueño se controlan por separado en la base de datos, así que `sb-school` puede añadir una tabla sin que `sb-core` lo sepa ni le importe, y tu recurso también.

## Las tablas

Para los curiosos, y para quien escriba informes sobre la base de datos:

| Tabla | Es de | Guarda |
| --- | --- | --- |
| `sb_users` | sb-core | Las cuentas de Spell-Box: id, nombre de cuenta, hashes de contraseña y PIN, bloqueos. |
| `sb_user_devices` | sb-core | Qué PC están vinculados a qué cuenta. |
| `sb_characters` | sb-core | Todos los personajes: nombres, etapa, expediente escolar, trabajo, dinero, objetos, metadatos, aspecto. |
| `sb_money_log` | sb-core | Cada moneda que se ha movido alguna vez, con un motivo. |
| `sb_account_roles` | sb-core | Qué cuenta tiene qué rol de staff. |
| `sb_character_spawns` | sb-characters | Dónde estuvo cada personaje por última vez en el mundo abierto, para [despertarse](/modules/sb-characters#waking-up). |
| `sb_house_points` | sb-school | Los puntos de casa de este trimestre. |
| `sb_house_cup` | sb-school | Resultados de Copas de las Casas anteriores. |
| `sb_migrations_*` | todos | Qué migraciones se han ejecutado, por dueño. |

::: warning Lee, no escribas
Consulta estas tablas todo lo que quieras para paneles e informes. Pero cambia los personajes a través de la API, no con `UPDATE`. Un personaje en juego vive en memoria, y el siguiente guardado sobrescribirá lo que hayas escrito.
:::

## Usar la base de datos desde tu recurso

Tu recurso recibe la misma base de datos, a través de `sb.database`. `db` es un constructor de consultas de [Kysely](https://kysely.dev), así que las consultas tienen tipos y funcionan igual en MySQL y en SQLite.

Crea tus tablas con una migración:

```ts
await sb.database.migrate('honeydukes', {
  '0001_stock': {
    async up(db) {
      await db.schema.createTable('honeydukes_stock')
        .addColumn('item', 'varchar(48)', (c) => c.primaryKey())
        .addColumn('count', 'integer', (c) => c.notNull())
        .execute();
    },
  },
});
```

Y a consultar:

```ts
const rows = await sb.database.db
  .selectFrom('honeydukes_stock')
  .selectAll()
  .where('count', '>', 0)
  .execute();
```

Hay una guía en condiciones con las reglas básicas en [Tus propias tablas](/build/database).

### Por qué `db` pertenece a tu recurso

Recuerda que ArcaneMP copia los valores entre recursos, y que los métodos de clase no sobreviven al viaje. Una instancia de Kysely es todo métodos, así que la del propio núcleo llegaría a tu recurso como una cáscara vacía.

Por eso el SDK crea una instancia de Kysely *dentro de tu recurso* cuando llamas a `waitForSpellBox()`, y esa instancia envía su SQL a `sb-core` para que se ejecute en el pool compartido. Tienes un constructor de consultas normal, un solo pool de conexiones para todo el servidor, y no tienes que volver a pensar en nada de esto.

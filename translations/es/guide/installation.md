---
source: 6ec718063b
---

# Instalación

Esto lleva unos diez minutos, y casi todo es crear una base de datos. No hay nada que compilar en el servidor ni ningún `npm install` que ejecutar: cada recurso viene ya construido, con el driver de MySQL integrado en `sb-core`.

## Lo que necesitas

- **Un servidor de ArcaneMP**, versión 1.18.2 o más nueva (comprobado con la 1.20.0).
- **Node 22.5 o más nuevo** en lo que ejecute los scripts del servidor. (Node 22 es el mínimo; 22.5+ si quieres la opción de SQLite, que usa el `node:sqlite` integrado en Node.)
- **MySQL 8+ o MariaDB 10.6+.**

## 1. Mete los recursos

Descarga el último `spell-box-x.y.z.zip` de [GitHub Releases](https://github.com/Trident40/spell-box/releases) (las nuevas versiones también se anuncian en el [Discord de Spell-Box](https://discord.gg/tkCjNeGZY6)). Ábrelo y copia cada carpeta `sb-*` de su carpeta `resources` a la carpeta `resources` de tu servidor, para que te quede `resources/sb-core`, `resources/sb-ui` y demás, junto a lo que ya tengas.

```
resources/
  sb-core/          required, everything else needs it
  sb-ui/
  sb-login/
  sb-characters/
  sb-school/
  sb-spells/
  sb-jobs/
  sb-gringotts/
  sb-inventory/
  sb-leveling/
  sb-billboards/
  sb-shops/
  sb-3rdeye/
  sb-auror/
  sb-admin/
```

::: warning No cambies el nombre de las carpetas
Los módulos buscan `sb-core` por nombre y este arranca primero. Si le cambias el nombre, nada lo encontrará. Lo mismo pasa con `sb-ui`. `sb-jobs`, `sb-gringotts` y `sb-shops` arrancan después y no funcionan sin él.
:::

No tienes por qué usar los quince. Solo `sb-core` es obligatorio. En [los módulos](/modules/) verás qué pasa si dejas fuera cada uno.

El zip también trae una carpeta `sdk` y una carpeta `examples`. Son para crear tus propios recursos (mira [Tu primer recurso](/build/your-first-resource)); el servidor no las necesita.

Si ya tienes algo más que dibuja una pantalla de personajes o un HUD, quítalo primero para que no se peleen por la pantalla.

## 2. Crea una base de datos

Entra en MySQL como root y ejecuta:

```sql
CREATE DATABASE spellbox CHARACTER SET utf8mb4;
CREATE USER 'spellbox'@'localhost' IDENTIFIED BY 'something-long-and-random';
GRANT ALL ON spellbox.* TO 'spellbox'@'localhost';
```

Si MySQL está en otra máquina, cambia `localhost` por la IP del servidor de juego (o `%`) en las dos líneas.

Y ya. No creas ninguna tabla: `sb-core` las crea y las mantiene al día por su cuenta.

## 3. Arranca una vez (se va a quejar, es normal)

Arranca el servidor. La primera vez que se ejecuta cada recurso escribe su propia carpeta `config/` llena de valores por defecto. Entonces `sb-core` te dirá que no puede entrar en MySQL, porque la contraseña de la config recién creada sigue siendo `change-me`. Es lo esperado. Para el servidor.

## 4. Rellena los datos de la base de datos

Abre `resources/sb-core/config/core.json` y pon tus datos en el bloque `database.mysql`:

```json
{
  "database": {
    "driver": "mysql",
    "mysql": {
      "host": "127.0.0.1",
      "port": 3306,
      "user": "spellbox",
      "password": "something-long-and-random",
      "database": "spellbox",
      "connectionLimit": 20
    }
  }
}
```

Deja todo lo demás como está por ahora. Hay un repaso completo de este archivo en la [referencia de config](/reference/config#core-json).

## 5. Ahora sí, arranca

Arranca el servidor otra vez. En la consola verás a `sb-core` conectarse, ejecutar sus migraciones y a los demás recursos `sb-*` arrancar detrás. Prueba estos dos en la consola del servidor para comprobar que está vivo:

```
spellbox players
spellbox save
```

## 6. Hazte dueño

Entra en el servidor y crea tu cuenta en la pantalla de inicio de sesión. Luego escribe esto en el chat:

```
/id
```

Te muestra tu número de sesión y tu id de Spell-Box (algo como `SB-7KQ2MX`). Ahora, en la **consola del servidor**:

```
sbadmin role add SB-7KQ2MX owner
```

Si te resulta más fácil, puedes usar ahí tu nombre de cuenta en vez del id. O, si prefieres que viva en la config, pon el id en `core.json` y reinicia:

```json
"permissions": { "owners": ["SB-7KQ2MX"] }
```

Escribe `/help` en el chat y verás todos los comandos que tienes ahora. Pulsa **F7** para el menú de staff.

### El panel web

sb-admin también tiene un panel de staff que abres en el navegador. Escribe `/panel` en el juego para un enlace de acceso de un solo uso. Para llegar desde otro PC, abre el puerto TCP **40125** en tu máquina (o cambia `web.port` en `sb-admin/config/admin.json`). Más en la [página de sb-admin](/modules/sb-admin#the-web-panel).

Ya lo tienes instalado. Pasa a [La primera hora en tu servidor](/guide/first-hour) para ver qué configurar después.

## ¿Solo quieres echar un vistazo? Usa SQLite

Si solo quieres trastear en tu propio equipo, puedes saltarte MySQL del todo. Después del primer arranque, pon esto en `core.json`:

```json
"database": { "driver": "sqlite" }
```

Los datos van a `resources/sb-core/spellbox.db`. Es genial para probar cosas y para desarrollar recursos. Eso sí, no pongas jugadores encima, MySQL es lo que aguanta a unos cientos de personas a la vez.

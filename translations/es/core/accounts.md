---
source: 8f4b31fad1
---

# Cuentas e ids de Spell-Box

En Spell-Box hay tres ids y merece la pena tenerlos claros, porque usar el equivocado es el error clásico.

| Id | Se parece a | Pertenece a | Dura |
| --- | --- | --- | --- |
| **Id de Spell-Box** | `SB-7KQ2MX` | La cuenta del jugador | Para siempre |
| **Número de sesión** | `3` | Un jugador conectado ahora mismo | Hasta que se va |
| **Citizen id** | `AB12CD34` | Un personaje | Para siempre |

Una cuenta tiene varios personajes. Un jugador conectado tiene un número de sesión. Así de simple.

## El id de Spell-Box

Cada jugador tiene una cuenta de Spell-Box con un id permanente como `SB-7KQ2MX`. Los personajes, los roles y todo lo demás cuelgan de ese id.

Es lo que usa el staff para hablar de un jugador que no está conectado, y es lo que tus recursos deberían usar para todo lo que pertenece a la *persona* y no a uno de sus personajes:

```ts
const account = sb.accounts.get(source);
account?.spellboxId;   // "SB-7KQ2MX"
account?.username;     // "nimbus2000", when the login screen is on
account?.sessionId;    // 3
account?.signedIn;     // true once they're past the login screen

player.data.accountId; // the same Spell-Box id, straight off a character
```

## Números de sesión

Todos los que están conectados reciben también un número corto: 1 para el primer jugador, 2 para el siguiente, y así. Cuando alguien se va, su número queda libre y se reutiliza.

Ese es el número que escribe el staff en los comandos, porque nadie quiere teclear `SB-7KQ2MX` en mitad de una escena:

```
/givemoney 3 purse 5g
/points 12 +5 lovely wand work
```

Cualquier jugador puede ver el suyo con `/id`. Los comandos que piden un jugador aceptan el número de sesión o un id de Spell-Box, y en tu código `sb.findPlayer(...)` hace esa búsqueda por ti (también acepta un citizen id):

```ts
const target = sb.findPlayer(args[0]);     // "3", "SB-7KQ2MX" or a citizen id -> their character
if (!target) return say('Nobody in play matches that.');
```

Si necesitas la conexión en vez del personaje (alguien que sigue en la pantalla de inicio de sesión, por ejemplo), `sb.accounts.resolve(...)` te da su `source`.

::: warning Nunca guardes un número de sesión
Diez minutos después es otra persona. Guarda el citizen id para un personaje, o el id de Spell-Box para una cuenta.
:::

## La pantalla de inicio de sesión

ArcaneMP ya demuestra con qué archivo de clave entró un jugador, y eso no se puede falsificar por la red. Pero sigue siendo un archivo en su PC. Quien lo copia, es él. Si lo pierde, pierde sus personajes.

Por eso, con `accounts.login` activado (lo está por defecto), los jugadores pasan por un inicio de sesión a pantalla completa antes de elegir personaje. Esa pantalla es el módulo [`sb-login`](/modules/sb-login).

- **Primera visita:** elige un nombre de cuenta, una contraseña y un PIN.
- **Cada visita después:** solo el PIN. El servidor ya conoce el PC.
- **Un PC nuevo, o un archivo de clave perdido:** inicia sesión con nombre y contraseña, y ese PC se recuerda a partir de entonces.
- **Olvidó el PIN:** la contraseña pone uno nuevo.

<figure>
  <img src="/img/login-pin.jpg" alt="La pantalla del PIN" loading="lazy">
  <figcaption>Volviendo desde un PC que el servidor conoce: solo el PIN.</figcaption>
</figure>

### Cómo se mantiene seguro

- Las contraseñas y los PIN se guardan como hashes scrypt con sal, nunca como texto. Nadie con acceso a la base de datos puede leerlos, ni siquiera tú.
- Los intentos fallidos bloquean la cuenta durante `lockMinutes`. Cada bloqueo siguiente dura el doble, hasta un día, hasta que haya un inicio de sesión correcto.
- Un PC que va probando muchos nombres distintos también queda bloqueado.
- Al que insiste se le expulsa.
- Los PIN fáciles como `1234` y `0000` se rechazan.
- Una conexión por cuenta a la vez.
- Hasta que inicia sesión, el jugador no ve nada del juego: ni mundo, ni HUD, ni nombres, ni voz.

Todos los números (longitud del PIN, intentos, tiempo de bloqueo) están en [`core.json` bajo `accounts`](/reference/config#accounts).

### Desactivarlo

Pon `accounts.login` a `false` y los jugadores van directos a la selección de personaje. Siguen teniendo un id de Spell-Box, ligado a su cuenta de ArcaneMP, así que nada más cambia.

Puedes activarlo más tarde sin perder nada. Los jugadores que ya existen solo eligen nombre, contraseña y PIN la próxima vez que entren.

## Herramientas de staff

Desde la consola del servidor, o en el juego como `/sbaccount ...` con el permiso `admin.accounts`:

| Comando | Qué hace |
| --- | --- |
| `sbaccount info <who>` | Si está conectado o no, si está bloqueado o no, y cuántos PC tiene vinculados. |
| `sbaccount unlock <who>` | Quita un bloqueo. |
| `sbaccount reset <who>` | Borra la contraseña y el PIN. La próxima vez que entre desde un PC ya vinculado a la cuenta, elegirá unos nuevos. |
| `sbaccount unlink <who>` | Olvida todos los PC vinculados a la cuenta, para cuando alguien más se ha hecho con su archivo de clave. La próxima vez inicia sesión con nombre y contraseña. |

`<who>` puede ser un id de Spell-Box, un nombre de cuenta, un id de cuenta de ArcaneMP o un número de sesión.

## En tu propio código

```ts
// Everyone signed in, with or without a character yet
for (const source of sb.getConnected()) { /* ... */ }

// Find an account from whatever staff typed, online or not
const id = await sb.accounts.find('nimbus2000');   // -> "SB-7KQ2MX" or undefined

// React to people arriving and leaving
sb.on('account:connected', (source, accountId) => { /* signed in, no character yet */ });
sb.on('account:disconnected', (source, accountId) => { /* gone */ });

// Is the login screen on for this server?
sb.accounts.loginEnabled;
```

La lista completa está en la [página de la API del servidor](/api/server#accounts).

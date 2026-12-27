---
source: de94a3c320
---

# Algo se ha roto

Los sospechosos habituales, y qué hacer con cada uno.

## sb-core dice que no puede entrar en MySQL

Es normal en una instalación nueva, como explica el [paso 3 de la instalación](/guide/installation#_3-start-once-it-s-meant-to-complain). Verás el código de MySQL y una línea con su significado habitual.

| Código | Causa habitual |
| --- | --- |
| `ER_ACCESS_DENIED_ERROR` | Usuario o contraseña incorrectos, o el usuario no puede conectarse desde este equipo. |
| `ER_BAD_DB_ERROR` | La base de datos aún no existe. Créala primero. |
| `ER_DBACCESS_DENIED_ERROR` | El usuario existe, pero no tiene acceso a esa base de datos. Dale `GRANT ALL` sobre ella. |
| `ECONNREFUSED` | Nada escucha en esa dirección y puerto. ¿Está en marcha MySQL? |
| `ENOTFOUND` | No se puede resolver el nombre del servidor. Comprueba si hay una errata en `host`. |
| `ETIMEDOUT` | Se agotó el tiempo de conexión. Puede ser el cortafuegos o un servidor equivocado. |

Los errores persistentes, como una contraseña incorrecta, una base de datos inexistente o un nombre de servidor erróneo, detienen el proceso sin reintentos. En los demás casos revisa el bloque `database.mysql` de `sb-core/config/core.json`.

- ¿Es correcta la contraseña? El `change-me` por defecto es solo un relleno.
- ¿MySQL está en otra máquina? Entonces el usuario tiene que estar permitido desde la dirección del servidor de juego, no solo desde `localhost`.
- ¿Puedes conectarte con los mismos datos desde la línea de comandos? `mysql -u spellbox -p spellbox`

## "config/whatever.json is invalid"

Spell-Box revisa cada archivo de config al arrancar y se niega a iniciar con uno roto. Es a propósito: mejor un mensaje claro al arrancar que un bug raro tres horas después. El mensaje dice el archivo y el campo exacto:

```
config/core.json is invalid:
  - characters.maxCharacters: Too big: expected number to be <=10
```

Arregla ese campo y vuelve a arrancar. Si dice que el archivo "is not valid JSON", lo más probable es que sobre una coma al final o falten unas comillas.

## Otro recurso dice que sb-core no está en marcha

Tres cosas que revisar:

1. La carpeta se llama exactamente `sb-core`.
2. El propio `sb-core` ha arrancado. Sube en la consola, su error estará encima de este.
3. Si es *tu* recurso, `sb-core` está en sus `resourceDependencies`. Mira [Tu primer recurso](/build/your-first-resource#_1-set-up).

## "These resources aren't Spell-Box x.y.z"

`sb-core` ha encontrado una carpeta `sb-*` de otra versión. Mezclar versiones puede dar bugs raros, porque los recursos esperan las novedades de los demás. Sustituye el `dist/` y el `package.json` de ese recurso por los de la versión en la que está `sb-core` y reinicia. Mira [Actualizar](/guide/updating#versions).

## A un jugador le sale una caja roja en la esquina

Esa es la [caja de errores](/core/error-box): un script ha fallado y Spell-Box se lo está diciendo. Pídele que pulse **F10**, haga clic en el error y te lo pegue. El informe lleva una referencia como `S-Q4XH2P` o `C-7K2M9Q`; escribe `sberrors S-Q4XH2P` en la consola del servidor para ver el error completo y su stack.

¿Quieres ver una sin que haya nada roto? `/testerror`.

## El cursor de un jugador se queda pegado en pantalla

Escribe esto en la **consola del servidor**:

```
sbcheck
```

O `sbcheck 3` solo para el jugador con número de sesión 3. Le pregunta a su juego quién tiene el ratón y el teclado y te da la respuesta en palabras normales: qué pantalla está abierta, si una página cerrada aún tiene un cuadro de texto con el foco y si algún recurso mantiene un bloqueo de controles. Los jugadores pueden escribir `/sbcheck` en el chat para ver el mismo informe.

Todas las pantallas de Spell-Box pasan por [el gestor de foco](/core/focus-manager), que siempre devuelve el control. Si el informe dice que hay un bloqueo de controles, es otro recurso de tu servidor, porque Spell-Box nunca lo usa.

## Un jugador ha olvidado su PIN o su contraseña

Si olvidó el PIN, lo puede arreglar él solo. En la pantalla del PIN hay un enlace *¿Olvidaste tu PIN?*, y con su contraseña pone uno nuevo.

Si olvidó las dos cosas o se ha quedado bloqueado:

```
sbaccount unlock <who>
sbaccount reset <who>
```

`unlock` quita un bloqueo. `reset` borra la contraseña y el PIN, y la próxima vez que entre desde un PC ya vinculado a la cuenta elegirá unos nuevos. Más en la [página de cuentas](/core/accounts#staff-tools).

## Un comando de staff dice que no tengo permiso

Escribe `/id` y comprueba que el id de Spell-Box coincide con lo que hay en `permissions.owners`, o que el rol que te dieron incluye de verdad el permiso que pide el comando. La [referencia de permisos](/reference/permissions) dice qué necesita cada comando.

## Un comando dice "Pick a character first"

La mayoría de comandos necesitan un personaje en juego. Los que funcionan en la pantalla de personajes están marcados en la [página de comandos](/reference/commands).

## ¿Sigues atascado?

Escribe `sberrors` en la consola para ver los últimos errores. Luego pon `"logLevel": "debug"` en `core.json`, reinicia y lee lo que imprime `sb-core` mientras pasa el problema. Después abre un issue con ese log, tu versión de ArcaneMP y lo que estabas haciendo, o tráelo al [Discord de Spell-Box](https://discord.gg/tkCjNeGZY6).

---
source: 5e14fec721
---

# sb-login

<div class="api-meta"><span class="tag client">Cliente</span></div>

La puerta del castillo. Una página de inicio de sesión a pantalla completa que tapa el juego hasta que el jugador entra en su cuenta de Spell-Box, y luego le pasa el testigo a la selección de personaje. Es totalmente opaca a propósito: ni mundo, ni HUD, ni nombres sobre las cabezas, ni chat de voz hasta que estás dentro.

<figure>
  <img src="/img/login-welcome.jpg" alt="La pantalla de bienvenida de Spell-Box" loading="lazy">
  <figcaption>Lo primero que ve un jugador nuevo.</figcaption>
</figure>

## Lo que ven los jugadores

- **Primera visita:** "El Libro de Admisión". Elige un nombre de cuenta y una contraseña, y luego un PIN (escrito dos veces).
- **Al volver desde el mismo PC.** Aparecen tu nombre y un teclado para el PIN. Usa el ratón, las teclas numéricas o pega el PIN.
- **Desde un PC nuevo:** inicia sesión con nombre y contraseña. Ese PC queda recordado.
- **Olvidó el PIN:** la contraseña, y luego un PIN nuevo.
- **El staff restableció su cuenta, o acabas de activar el inicio de sesión:** conservan su cuenta y sus personajes y solo eligen una contraseña y un PIN.
- **Idioma:** un selector de idioma (el pequeño globo) cambia toda la pantalla (y el resto de Spell-Box) a otro idioma. Su elección se guarda en la cuenta. Mira [Idiomas](/core/languages).

Si fallas, la tarjeta tiembla y muestra cuántos intentos quedan antes del bloqueo. Cada aviso aparece bajo su campo (nombre no permitido, contraseña corta o contraseñas distintas). La confirmación avisa de Bloq Mayús. Si sb-core rechaza el nombre al introducir el PIN, vuelves al primer paso con todo rellenado.

Usa los números, Retroceso y Supr (borra todo el PIN). Intro envía, Tab recorre campos y enlaces y Esc retrocede un paso. Tras varios fallos, una breve cuenta atrás separa los intentos para evitar el aviso de exceso de solicitudes del servidor durante el uso normal. En la esquina inferior ves el número de sesión y el ID de Spell-Box. También tienes el enlace *Salir del servidor*.

La página ocupa menos de la mitad que antes y ya no incluye imágenes de escudos. Así aparece pronto mientras carga el juego.

<figure>
  <img src="/img/login-register.jpg" alt="El Libro de Admisión" loading="lazy">
  <figcaption>El Libro de Admisión.</figcaption>
</figure>

## Configuración

Este módulo no tiene configuración. Las reglas (longitud del PIN, bloqueos, si los jugadores nuevos pueden registrarse) viven en el [`core.json` de `sb-core`, bajo `accounts`](/reference/config#accounts), igual que el interruptor para desactivarlo todo.

Con `accounts.login` desactivado, los jugadores ven la puerta un momento mientras entran y luego pasan directamente.

Cómo funcionan las cuentas, y cómo se mantienen seguras, está en la [página de cuentas](/core/accounts).

## Construir sobre él

`sb-login` es solo la página. Toda la comprobación ocurre en `sb-core`, así que puedes cambiar este recurso por uno con tu propio estilo sin tocar nada que importe para la seguridad.

`sb-core` envía `login` al cliente:

```ts
{
  screen: 'welcome' | 'pin' | 'setup' | 'done',
  username, spellboxId, sessionId,
  pin: { min, max }, passwordMin, allowRegistration,
}
```

Tu página responde enviando `spellbox:auth` al servidor:

```ts
{ id, action: 'register' | 'signin' | 'pin' | 'forgot' | 'setup', username?, password?, pin? }
```

Y `sb-core` contesta en `spellbox:authr`:

```ts
{ id, ok, error?, field?, retryAfter? }
```

`error` contiene el mensaje para el jugador y `field` identifica el campo. `retryAfter` (segundos, opcional) activa la cuenta atrás hasta el próximo intento.

La página puede numerar con `rid` cada petición `auth` a su script de cliente. El `authResult` devuelve el mismo `rid` para distinguir respuestas tardías. El script envía una petición a la vez. Si llega otra mientras espera, responde con un error vacío.

::: tip Mira una pantalla sin arrancar el juego
Abre `dist/ui/index.html?screen=pin` en un navegador normal. Las pantallas son `welcome`, `register`, `signin`, `pin`, `forgot`, `setup`, `choosepin` y `opening`.
:::

Si escribes la tuya, haz que su vista sea una `'gate'` con [`createManagedView`](/build/client-and-ui), para que pierda la entrada en cuanto se cargue un personaje.

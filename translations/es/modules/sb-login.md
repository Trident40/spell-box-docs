---
source: 949093c7b4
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
- **Volviendo desde el mismo PC:** su nombre y un teclado numérico para el PIN. Ratón o teclas numéricas, funcionan las dos cosas.
- **Desde un PC nuevo:** inicia sesión con nombre y contraseña. Ese PC queda recordado.
- **Olvidó el PIN:** la contraseña, y luego un PIN nuevo.
- **El staff restableció su cuenta, o acabas de activar el inicio de sesión:** conservan su cuenta y sus personajes y solo eligen una contraseña y un PIN.
- **Idioma:** un selector de idioma (el pequeño globo) cambia toda la pantalla (y el resto de Spell-Box) a otro idioma. Su elección se guarda en la cuenta. Mira [Idiomas](/core/languages).

Las respuestas incorrectas hacen temblar la tarjeta y dicen cuántos intentos quedan antes de que se bloquee la cuenta. Su número de sesión y su id de Spell-Box aparecen en la esquina de abajo, y hay un enlace para *Salir del servidor*.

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
{ id, ok, error?, field? }
```

`error` ya viene escrito para el jugador, y `field` dice a qué cuadro se refiere.

::: tip Mira una pantalla sin arrancar el juego
Abre `dist/ui/index.html?screen=pin` en un navegador normal. Las pantallas son `welcome`, `register`, `signin`, `pin`, `forgot`, `setup`, `choosepin` y `opening`.
:::

Si escribes la tuya, haz que su vista sea una `'gate'` con [`createManagedView`](/build/client-and-ui), para que pierda la entrada en cuanto se cargue un personaje.

---
source: d53a0e2bbe
---

# Idiomas

Spell-Box habla 12 idiomas de serie:

| Código | Idioma | | Código | Idioma |
| --- | --- | --- | --- | --- |
| `en` | English | | `hu` | Magyar |
| `de` | Deutsch | | `pl` | Polski |
| `nl` | Nederlands | | `pt` | Português (Brasil) |
| `es` | Español | | `th` | ภาษาไทย |
| `fr` | Français | | `tr` | Türkçe |
| `it` | Italiano | | `no` | Norsk (bokmål) |

Cada jugador ve Spell-Box en su propio idioma: los mensajes del chat, los menús, la pantalla de inicio de sesión, el morral, el HUD, el tercer ojo, todo. Dos personas una al lado de la otra pueden estar leyendo idiomas distintos y no pasa nada.

::: tip Las traducciones son borradores de la comunidad
El inglés es el original. Los otros once son primeros borradores que hablantes nativos están puliendo en el [Discord](https://discord.gg/tkCjNeGZY6). Si algo suena raro en tu idioma, dínoslo allí, o arréglalo tú mismo (mira [Ayudar a traducir](#helping-translate)).
:::

## Cómo se elige el idioma de un jugador

En este orden:

1. **El que ha elegido.** En la pantalla de inicio de sesión hay un botón de idioma, y en el juego está `/language`. Su elección se guarda en su cuenta de Spell-Box, así que le sigue a cualquier PC.
2. **El que usa su sistema.** Un jugador nuevo recibe el idioma de su sistema, si el servidor lo ofrece (`language.detect`).
3. **El idioma por defecto del servidor** (`language.default`).

Cuando un jugador cambia de idioma, nada de su personaje cambia. Solo cambia lo que ve.

## Configurarlo

Todo vive en `core.json`, bajo `language`:

```json
"language": {
  "default": "en",
  "available": ["en", "de", "nl", "es", "fr", "it", "hu", "pl", "pt", "th", "tr", "no"],
  "detect": true,
  "choose": true
}
```

| Ajuste | Por defecto | Qué hace |
| --- | --- | --- |
| `language.default` | `"en"` | El idioma del servidor. Todo el mundo lo ve hasta que elige el suyo, y es el que usa el texto que sale de la consola. |
| `language.available` | los doce | Los idiomas entre los que pueden elegir los jugadores. Déjalo solo con los que tu comunidad usa de verdad. Una lista vacía significa todos los idiomas que trae Spell-Box. |
| `language.detect` | `true` | Los jugadores nuevos empiezan en el idioma de su sistema cuando está en la lista. |
| `language.choose` | `true` | Deja que los jugadores elijan (el selector del inicio de sesión y `/language`). Si lo desactivas, todo el mundo ve `language.default`. |

Un servidor solo en alemán, por ejemplo:

```json
"language": { "default": "de", "available": ["de"], "choose": false }
```

## Cambiar cualquier línea

Nunca tienes que editar un recurso para cambiar sus textos. Crea un archivo en `sb-core/config/locales/` con el nombre del idioma y pon solo las líneas que quieres distintas:

```
sb-core/config/locales/en.json
```

```json
{
  "jobs.payday": "Payday! {amount} just landed in your vault. Don't spend it all at Honeydukes.",
  "school.bell.curfew": "Curfew! Back to {place} before Filch finds you."
}
```

Tus líneas ganan a las que vienen de serie y sobreviven a las actualizaciones. Mantén los `{placeholders}` de la línea original, porque se rellenan con valores reales. Las claves están en el `locales/en.json` de cada recurso (`sb-jobs/locales/en.json` y demás).

### Un idioma que no traemos

El mismo truco: añade `config/locales/cy.json` con todas las líneas en galés (copia los archivos en inglés como punto de partida), pon `"cy"` en `language.available` e incluye `"core.language.name": "Cymraeg"` para que el selector muestre su nombre.

### Nombres de tu configuración

Los objetos, trabajos, rangos, asignaturas y lugares salen de tus archivos de configuración. Los que trae Spell-Box están traducidos, **siempre que no les hayas cambiado el nombre**. Cambia el nombre de la Oficina de Aurores a "Cazadores de Magos Oscuros" y todos los idiomas mostrarán tu nombre, tal cual lo escribiste. Si quieres que algo renombrado también se traduzca, añade su clave a tu `config/locales/<code>.json` (por ejemplo `"core.job.auror": "Dunkelzauberer-Jäger"` en `de.json`).

## Lo que se queda en inglés

Las herramientas de staff y de consola (el menú de staff y el panel web de `sb-admin`, los comandos de consola, las consultas solo para staff) se quedan en inglés. Son para el staff del servidor y así el soporte es más sencillo. Todo lo que lee un jugador está traducido, incluidas las notificaciones que le llegan por una acción de staff.

Los nombres de los comandos también son iguales en todos los idiomas (`/timetable` es `/timetable` en todas partes), así que las guías y la ayuda de otros servidores siguen sirviendo.

## Ayudar a traducir

Los traductores trabajan en la carpeta `locales/` de cada recurso, un archivo JSON por idioma. El repo tiene una guía, `TRANSLATING.md`, con las reglas (placeholders, plurales, términos del mundo mágico) y dos comandos de ayuda:

```sh
pnpm i18n check        # every language against English: missing, extra or broken lines
pnpm i18n todo de      # what's left to translate in one language
```

Para tus propios recursos, mira [Traducciones en la API](/api/i18n).

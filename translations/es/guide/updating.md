---
source: a242a9b1f7
---

# Actualizar

Actualizar Spell-Box es casi siempre "cambia los archivos construidos y reinicia".

## La versión corta

Las nuevas versiones se publican en [GitHub Releases](https://github.com/Trident40/spell-box/releases) y se anuncian en el [Discord de Spell-Box](https://discord.gg/tkCjNeGZY6).

1. Para el servidor.
2. Haz una copia de seguridad de tu base de datos. (Deberías hacerlo de todas formas. `mysqldump spellbox > backup.sql` tarda segundos.)
3. En cada carpeta `sb-*`, sustituye la carpeta `dist/` y el archivo `package.json` por los de la carpeta `resources` de la nueva versión. Sustituye ambos siempre y en todas las carpetas, porque en `package.json` cada recurso también indica al servidor qué scripts y páginas tiene.
4. **Conserva tus carpetas `config/`.** No las sobrescribas.
5. Arranca el servidor.

## Versiones

Spell-Box tiene un único número de versión, y cada recurso `sb-*` de una versión lo lleva en su `package.json`. Cuando arranca `sb-core`, lo primero que imprime es esa versión:

```
[sb-core] Spell-Box 0.2.28 starting on ArcaneMP 1.18.2
```

Si alguna carpeta `sb-*` junto a `sb-core` tiene otra versión, lo dice justo después:

```
[sb-core] these resources aren't Spell-Box 0.2.28: sb-school (0.2.27). Update every sb-* folder from the same release (dist/ and package.json) so they match.
```

Es un aviso, no un error, y el servidor sigue adelante. Casi siempre significa que se te pasó una carpeta al actualizar. Copia el `dist/` y el `package.json` de ese recurso desde la versión nueva y reinicia.

## ¿Qué pasa con mi config?

Nada. Spell-Box nunca sobrescribe un archivo de config una vez que existe, así que tus ajustes sobreviven a cada actualización.

Los ajustes nuevos reciben su valor por defecto automáticamente aunque todavía no estén en tu archivo. Si quieres cambiar alguno, añádelo a mano a tu archivo. La [referencia de config](/reference/config) siempre lista todos los campos.

## ¿Qué pasa con mi base de datos?

`sb-core` y los módulos ejecutan sus propias migraciones al arrancar. Cada migración se ejecuta exactamente una vez y queda anotada en la base de datos, así que una versión nueva solo aplica lo que le falta y sigue. No hay reinicios de datos ni nada que ejecutar a mano.

## Reinicia el servidor, no solo el recurso

Después de actualizar, reinicia el servidor entero y haz que los jugadores vuelvan a entrar. Reiniciar recursos sueltos con gente conectada puede dejar su cliente ejecutando los scripts viejos.

## Cuando un módulo incorpora una página

A veces un módulo que solo se ejecutaba en el servidor recibe un script de cliente y una página propia. En la versión 0.2.35 les toca a sb-gringotts y sb-jobs. No hay pasos extra. Los archivos nuevos ya están en `dist/` y figuran en el nuevo `package.json`. Si solo copias `dist/` y conservas el antiguo `package.json`, el servidor nunca carga la página y `/gringotts` o `/job` no muestran nada ni avisan.

Estas páginas necesitan `sb-ui`, así que déjalo en marcha.

## Recursos nuevos en una versión

Si una versión trae una carpeta `sb-*` nueva, cópiala entera. Escribe su propia `config/` la primera vez que se ejecuta, igual que en una instalación limpia.

---
source: df28137f50
---

# sb-mirrors

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Estudiantes y graduados pueden llevar el espejo y abrirlo desde la bolsa, el menú rápido o `/mirror`. **Solo escritura. El cristal no transmite voces.**

## Espejo de dos caras

Inicia sb-mirrors después de sb-core y sb-ui y antes de sb-shops si lo usas. Se crean las tablas y la configuración al inicio. Se respetan las definiciones existentes. El espejo ocupa un espacio, pesa 250 g y se conserva. Con admin.items usa `/giveitem 7 two_way_mirror 1`. Para venderlo añade esta línea en `catalogues.hogwarts_kitchens.items` (`sb-shops/config/shops.json`) y repón las existencias.

```json
"two_way_mirror": "1g"
```

## Contactos

- `/mirror add <citizenId>` — Guarda la dirección que aparece bajo el cristal y un alias privado. El nombre se conoce al recibir un mensaje o intercambiar nombres. Usa la flecha para editar el alias.
- `/mirror exchange <sessionId>` — Ambos necesitan espejo y deben estar a tres metros como máximo en la misma zona y mundo al aceptar en 30 segundos.

**Cartas**

Elige una dirección y sella el mensaje. También llega sin conexión. Solo se marcan como leídos los mensajes entrantes de la página abierta. Hay 25 líneas por página. Elige una para responder.

Solo suena si el destinatario te tiene guardado y está conectado con espejo. El aviso deja libres los controles. Una llamada por persona. Esc cierra la vista. Desconectarse o perder el espejo termina la llamada.

- `/mirror answer` — Contestar
- `/mirror decline` — Rechazar
- `/mirror end` — Colgar

Quitar un contacto conserva el bloqueo hasta que lo levantes. Bloquear corta la llamada e impide escribir y llamar en ambos sentidos. Las direcciones bloqueadas e inválidas dan el mismo aviso.

Hora local. No hay tecla inicial. Define key para reasignarla en Controles y verla en sb-menu. El menú rápido funciona sin tecla.

## config/mirrors.json

```json
{
  "item": "two_way_mirror",
  "key": "",
  "reachCm": 300,
  "exchangeSeconds": 30,
  "ringSeconds": 25,
  "callMinutes": 15,
  "messageChars": 240,
  "messagesPerMinute": 12,
  "callsPerMinute": 4,
  "contactLimit": 80,
  "inboxLimit": 200,
  "retentionDays": 30
}
```

Usa minúsculas para el objeto y la tecla y enteros positivos para los límites. Alcance en cm, intercambio y timbre en segundos, llamada en minutos. Se limitan caracteres por línea, mensajes y llamadas por minuto. Contactos y bloqueos comparten cupo. Solo cuentan los mensajes sin leer y nunca caducan. Si no hay espacio se avisa al remitente. Los leídos desaparecen para ambos tras retentionDays días desde su apertura. Se comprueba al iniciar y cada minuto.

Las llamadas terminan. Los contactos y mensajes se conservan. `sb_mirrors_contacts` · `sb_mirrors_lines`

## API · Servidor

La exportación opcional devuelve una copia con identificadores de ciudadano. Los eventos omiten el texto.

```ts
import { getMirrors, waitForSpellBox } from '@spellbox/sdk';

const sb = await waitForSpellBox();
const mirrors = getMirrors();
mirrors?.open(player);    // Result
mirrors?.current(player); // MirrorCall | undefined
mirrors?.end(player);     // Result

sb.on('mirrors:ringing', call => {});
sb.on('mirrors:connected', call => {});
sb.on('mirrors:ended', (call, reason) => {});
sb.on('mirrors:delivered', (recipientId, lineId) => {});
```

- `MirrorCall` → `id`, `caller`, `callee`, `phase`, `expiresAt` (Unix, ms)
- `reason` → `decline`, `timeout`, `hangup`, `unavailable`, `stop`

---
source: 0a48a7521c
---

# sb-owlpost

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Las lechuzas llevan cartas y paquetes de un personaje a otro, aunque el destinatario no esté conectado.

Para que funcione el correo por lechuza, necesitas `sb-core` y `sb-ui` en marcha. Añade `sb-inventory` para los paquetes y `sb-3rdeye` para tener un acceso directo en cada oficina.

Pulsa **O** o usa `/owl` o `/letters` para abrir **Correo por lechuza**. Tanto los alumnos como los graduados pueden leer y escribir desde cualquier lugar. Puedes cambiar la tecla en Controles.

Usa `/me` para consultar tu id de ciudadano. En las sugerencias solo aparecen personas con las que ya has intercambiado cartas.

Con el id de ciudadano puedes enviar una carta aunque el otro personaje no esté conectado. También puedes escribir el nombre completo de alguien que esté jugando o de alguien con quien te hayas escrito y cuyas cartas conserves. El nombre debe coincidir exactamente, sin distinguir mayúsculas de minúsculas. Si hay dos coincidencias, usa el id de ciudadano que figura en los papeles del destinatario. Con *Responder*, la carta se dirige al remitente por su id.

Enviar una carta cuesta 3 sickles de tu monedero. En una oficina de correos por lechuza puedes adjuntar hasta cuatro pilas de objetos de tu morral. En ese caso pagas 12 sickles por el paquete en lugar del franqueo de la carta. Para recogerlo, abre la carta desde cualquier lugar y elige **Recoger el paquete**. Antes, haz sitio para el paquete entero. Recógelo antes de eliminar la carta.

Mientras juegas, una lechuza anuncia cada entrega. Cuando vuelves, recibes un único aviso con el número de cartas sin leer en tu lechucería. Al llegar a 50 cartas, la carta leída más antigua sin paquete deja sitio al correo nuevo. Si no hay ninguna que cumpla esos requisitos, el remitente conserva el dinero del franqueo y los objetos.

## Comandos

| Comando | Permiso | Qué hace |
| --- | --- | --- |
| `/owl` | Todos los que estén jugando | Abre el correo por lechuza. |
| `/letters` | Todos los que estén jugando | Igual que `/owl`. |
| `/owlpost add <label>` | `admin.owlpost` | Coloca una oficina donde estás. |
| `/owlpost remove <id>` | `admin.owlpost` | Elimina una oficina colocada por el equipo. |
| `/owlpost list` | `admin.owlpost` | Muestra todas las oficinas y sus identificadores. |

## Cómo crear una oficina

**No hay oficinas por defecto.** Otorga el permiso `admin.owlpost` a los miembros del equipo que vayan a gestionarlas.

- Ponte en el mostrador y ejecuta `/owlpost add West Tower`.
- Ejecuta `/owlpost list` para ver los nombres y los identificadores.
- Ejecuta `/owlpost remove <id>` para eliminar una oficina colocada por el equipo.

Las oficinas que coloca el equipo se guardan en la base de datos. Aparecen junto con las que definas en `config/owlpost.json`. Para eliminar una oficina configurada en ese archivo, edítalo directamente. Los comandos del equipo no lo modifican.

## Ajustes

| Opción | Valor por defecto | Qué hace |
| --- | --- | --- |
| `postage.letter` | `"3s"` | Franqueo de una carta sin paquete. |
| `postage.parcel` | `"12s"` | Franqueo de una carta con paquete. |
| `limits.subject` | 60 | Número máximo de caracteres del asunto. |
| `limits.body` | 1200 | Número máximo de caracteres de una carta. |
| `limits.inbox` | 50 | Cartas que se conservan por personaje antes de hacer sitio. |
| `limits.perMinute` | 4 | Cartas que puede enviar un personaje en un minuto. |
| `office.radius` | 250 | Distancia al mostrador en centímetros. |
| `parcel.maxStacks` | 4 | Número máximo de pilas de objetos del morral que puede llevar una lechuza. |
| `offices` | `[]` | Oficinas definidas por el dueño del servidor. |

```json
{
  "postage": { "letter": "3s", "parcel": "12s" },
  "limits": { "subject": 60, "body": 1200, "inbox": 50, "perMinute": 4 },
  "office": { "radius": 250 },
  "parcel": { "maxStacks": 4 },
  "offices": []
}
```

Usa `0` para que el envío sea gratuito. El radio se expresa en centímetros. Cada oficina necesita un identificador único, un nombre, una zona y unas coordenadas. Por ejemplo, sustituye la lista vacía por un array que contenga `{ "id": "west", "label": "West Tower", "area": "Overland", "x": 100, "y": 200, "z": 300 }` con tus propias coordenadas.

## API del servidor

```ts
import { getOwlPost } from '@spellbox/sdk';

const post = getOwlPost();
if (post) {
  const result = await post.send({
    from: { name: 'Ministry' }, to: player.citizenId,
    subject: 'Your licence', body: 'Your licence is ready for collection.'
  });
  if (!result.ok) console.warn(result.reason);
  const unread = await post.unread(player.citizenId);
}
```

La exportación `owlPost` acepta el id del destinatario y el texto de la carta. El asunto y el remitente (id de ciudadano o `{ name }`) son opcionales. Si omites el remitente, la carta se envía a nombre de la oficina de correos por lechuza. Solo un personaje puede recibir respuestas. El campo opcional `items` permite conceder objetos con el formato `{ name, count, metadata? }`. Usa únicamente datos fiables del servidor. El correo del sistema no paga franqueo ni requiere estar en una oficina, y queda exento del límite de envíos por minuto de los jugadores. Los límites de texto y de pilas de objetos siguen vigentes. Si no se puede eliminar ninguna carta leída, una carta del sistema puede superar el límite del buzón.

El bus de eventos compartido emite `owlpost:sent(fromIdOrNull, toId, letterId)` después de guardar la carta y `owlpost:delivered(toId, unreadCount)` cuando la carta llega durante la partida o se envía el aviso al cargar el personaje.

## Persistencia

Antes de guardar un paquete, el correo por lechuza retira los objetos y solicita que se guarde el personaje. Al recogerlo, primero reserva la fila en la base de datos, después añade los objetos y guarda el personaje una vez confirmada la transacción. Si la entrega falla, se revierten los cambios parciales. El guardado del personaje y la transacción de la carta son operaciones independientes. Si el servidor se bloquea entre ambas, pueden perderse objetos. Si falla el guardado del personaje y el núcleo vuelve a intentarlo más tarde, puede quedar en disco una versión anterior del morral. Haz una copia de seguridad conjunta de las tablas de personajes y del correo por lechuza.

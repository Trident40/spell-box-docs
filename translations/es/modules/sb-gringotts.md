---
source: 8359cc29a9
---

# sb-gringotts

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

El banco. Cuando dejas Hogwarts tienes una cámara, y así es como la usas.

Escribe `/gringotts` para ir al mostrador o usa los comandos directamente.

El dinero que envías llega a la cámara de la otra persona al momento, aunque no esté conectada, y le llega una lechuza avisándole si anda por ahí. Los duendes se quedan una pequeña comisión en las transferencias, cómo no.

Necesita [sb-ui](/modules/sb-ui) para mostrar la página con el estilo de Spell-Box. Inícialo después de sb-ui.

## El mostrador

`/gringotts` abre una página con tu cámara y tu monedero juntos. Mientras esté abierta verás al instante salarios, ventas y transferencias de amigos. Tiene tres pestañas.

- **Ventanilla** permite ingresar o retirar importes rápidos (1G, 10G, 50G, 100G, Todo). Debajo del campo verás lo escrito en palabras («5 galeones, 3 sickles») antes de confirmar.
- **Transferencia** pide el número de cámara (ID de ciudadano), el importe y una nota opcional. Revisa el destinatario, la comisión de los duendes y el saldo restante en el comprobante. El dinero solo se mueve al sellarlo. Elige destinatarios recientes con un clic.
- **Extracto** muestra los últimos movimientos con fecha y saldo tras cada uno.

`/gringotts send` (o `transfer`) y `/gringotts statement` abren la pestaña correspondiente.

## Cómo funcionan las transferencias

Envías a un **citizen id**, el id permanente de un personaje. Cada uno encuentra el suyo con `/me`.

```
/transfer AB12CD34 25g
```

- La comisión se le cobra a quien envía, además de la cantidad.
- Las dos partes reciben una línea en su extracto.
- Si el otro personaje no existe, o todavía es un alumno sin cámara, no sale nada de la tuya.
- Cada transferencia se completa íntegramente o se anula. Si la otra cámara no puede recibirla, recuperas todo, incluida la comisión.
- Mientras se procesa la primera, se rechaza una transferencia idéntica por doble clic.
- Añade una nota tras el importe para verla en ambos extractos, por ejemplo `/transfer AB12CD34 10g rent for May`.

## Configuración

`config/gringotts.json`:

| Ajuste | Por defecto | Qué hace |
| --- | --- | --- |
| `transferFee` | `0.01` | La comisión de los duendes en las transferencias. `0.01` es un 1 %, y siempre es al menos un knut. `0` para transferencias gratis. |
| `maxTransfer` | `0` | Lo máximo que se puede enviar de una vez, como `"5000g"`. `0` significa sin límite. |

## Comandos

Solo para graduados. Los alumnos todavía no tienen cámara.

| Comando | Hace |
| --- | --- |
| `/gringotts [send\|statement]` | Abre el mostrador, si quieres en una pestaña concreta. |
| `/deposit <amount>` | Del monedero a la cámara, como `/deposit 5g 3s`. |
| `/withdraw <amount>` | De la cámara al monedero. |
| `/transfer <citizen id> <amount> [note]` | Envía dinero a otra cámara con una nota opcional. |
| `/statement` | Tus últimos movimientos de la cámara. |

## Para desarrolladores

```ts
import { coins, getGringotts } from '@spellbox/sdk';

const bank = getGringotts();

bank?.deposit(player, coins(5));
bank?.withdraw(player, coins(2, 8));
await bank?.transfer(player, 'AB12CD34', coins(25), 'rent for the flat above the Leaky Cauldron');
bank?.fee(coins(100));   // what the goblins would take on 100 Galleons
```

Cada llamada devuelve `{ ok: true, message }` o `{ ok: false, reason }`, listos para mostrar. Solo admite cantidades enteras de knuts.

La exportación también incluye `quote(player, to, amount)` (destino y coste sin mover dinero), `statement(player, limit)` (movimientos del más reciente al más antiguo) y `open(player, tab)` (abre el mostrador). Consulta [la API](/api/gringotts#quote).

Para pagar a alguien que puede no estar conectado *sin* que sea una transferencia de cámara a cámara (sueldos, una venta en una tienda, una multa), usa el [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline) del núcleo. Más en la [página de la API de Gringotts](/api/gringotts).

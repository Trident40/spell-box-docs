---
source: 147fec7e56
---

# sb-gringotts

<div class="api-meta"><span class="tag server">Servidor</span></div>

El banco. Cuando dejas Hogwarts tienes una cámara, y así es como la usas.

Escribe `/gringotts` para ir al mostrador (un menú: ingresar, retirar, enviar dinero, extracto), o usa los comandos directamente.

El dinero que envías llega a la cámara de la otra persona al momento, aunque no esté conectada, y le llega una lechuza avisándole si anda por ahí. Los duendes se quedan una pequeña comisión en las transferencias, cómo no.

## Cómo funcionan las transferencias

Envías a un **citizen id**, el id permanente de un personaje. Cada uno encuentra el suyo con `/me`.

```
/transfer AB12CD34 25g
```

- La comisión se le cobra a quien envía, además de la cantidad.
- Las dos partes reciben una línea en su extracto.
- Si el otro personaje no existe, o todavía es un alumno sin cámara, no sale nada de la tuya.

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
| `/gringotts` | El menú del mostrador. |
| `/deposit <amount>` | Del monedero a la cámara, como `/deposit 5g 3s`. |
| `/withdraw <amount>` | De la cámara al monedero. |
| `/transfer <citizen id> <amount>` | Envía dinero a la cámara de alguien. |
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

Cada uno devuelve `{ ok: true, message }` o `{ ok: false, reason }`, los dos listos para enseñárselos al jugador.

Para pagar a alguien que puede no estar conectado *sin* que sea una transferencia de cámara a cámara (sueldos, una venta en una tienda, una multa), usa el [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline) del núcleo. Más en la [página de la API de Gringotts](/api/gringotts).

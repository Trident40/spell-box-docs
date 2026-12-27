---
source: b0177ca0e1
---

# Dinero

Aquí se paga con galeones, sickles y knuts. Nada de dólares ni de decimales.

## Las monedas

| Moneda | Vale |
| --- | --- |
| 1 galeón | 17 sickles (493 knuts) |
| 1 sickle | 29 knuts |
| 1 knut | la moneda más pequeña que existe |

Por dentro, **cada cantidad es un número entero de knuts**. Ese es el truco para que nada se redondee nunca: no existe medio knut, así que repartir 5 galeones entre tres no puede perder una moneda por el camino.

Nunca tienes que hacer esas cuentas tú. El SDK trae funciones de ayuda:

```ts
import { coins, formatCoins, parseCoins, splitCoins } from '@spellbox/sdk';

const price = coins(2, 8);        // 2 Galleons, 8 Sickles -> 1218 Knuts
formatCoins(price);               // "2 Galleons, 8 Sickles"
formatCoins(price, 'short');      // "2G 8S"
parseCoins('5g 3s');              // 2552
splitCoins(2500);                 // { galleons: 5, sickles: 1, knuts: 6 }
```

Todas están explicadas en la [página de funciones de dinero](/api/money).

## Monedero y cámara

Cada personaje tiene dos cuentas:

- **`purse`** es el monedero, lo que lleva encima.
- **`gringotts`** es su cámara en el banco.

```ts
player.money.get('purse');                                   // balance in Knuts
player.money.add('gringotts', coins(50), 'Ministry bonus');  // true
player.money.remove('purse', coins(0, 3), 'Honeydukes: sweets'); // false if they can't afford it
player.money.set('purse', coins(20), 'staff reset');
```

`remove` nunca deja un saldo por debajo de cero. Devuelve `false` y no quita nada, así que lo normal es simplemente esto:

```ts
if (!player.money.remove('purse', price, 'Honeydukes: sugar quill')) {
  return player.notify(`That's ${formatCoins(price)}. Your purse is a little light.`, 'error');
}
player.items.add('sugar_quill', 1);
```

### Los alumnos todavía no tienen cámara

La cámara de Gringotts de un personaje se abre cuando deja Hogwarts. Hasta entonces, todo lo que ingreses en `gringotts` para un alumno acaba en su monedero. No tienes que comprobar la etapa tú, pasa solo.

### Más cuentas

`purse` y `gringotts` son las de serie. Añade las tuyas en `core.json` y funcionan en todas partes al momento:

```json
"economy": { "accounts": ["purse", "gringotts", "house_cup_winnings"] }
```

## Di siempre por qué

El último argumento de cada llamada de dinero es un motivo, y no es opcional.

Cada moneda que se mueve queda escrita en el registro de dinero (la tabla `sb_money_log`): quién, qué cuenta, cuánto, el saldo después, cuándo y tu motivo. Cuando el dueño de un servidor está persiguiendo un duplicado a las dos de la mañana, ese motivo marca la diferencia entre encontrarlo en un minuto y no encontrarlo nunca.

Escribe motivos que una persona pueda leer más tarde: `'Honeydukes: sugar quill'`, no `'purchase'`.

```ts
const recent = await sb.money.history(player.citizenId, 10);
// [{ account: 'purse', delta: -87, balance: 9773, reason: 'Honeydukes: sugar quill', at: '...' }, ...]
```

## Pagar a alguien que no está conectado

Un alquiler, una venta en una tienda mientras el dueño duerme, una entrega por lechuza. `addOffline` funciona tanto si el personaje está en juego como si no:

```ts
await sb.money.addOffline(citizenId, 'gringotts', coins(5), 'rent: flat above the Leaky Cauldron');
```

Una cantidad negativa quita dinero en vez de darlo. Devuelve `false` si no se puede hacer (no existe el personaje, no existe la cuenta o no hay suficiente dentro).

Si el personaje acaba de salir y aún se está guardando, `addOffline` espera a que termine antes de escribir para que no se pierda el pago. Suelen ser unos milisegundos.

Para una transferencia de cámara a cámara en condiciones, con la comisión de los duendes y una nota en los dos extractos, usa [`sb-gringotts`](/modules/sb-gringotts).

## Reaccionar al dinero

```ts
sb.on('player:moneyChanged', (player, account, balance, delta, reason) => {
  if (account === 'gringotts' && balance > coins(10_000)) {
    // somebody's doing well for themselves
  }
});
```

## Dinero en los archivos de configuración

Donde un archivo de configuración pida una cantidad, puedes escribirla de dos formas:

| Escribes | Significa |
| --- | --- |
| `25` | 25 galeones |
| `"25g"` | 25 galeones |
| `"5s"` | 5 sickles |
| `"2g 8s 14k"` | 2 galeones, 8 sickles, 14 knuts |

Los comandos de staff leen las cantidades igual: `/givemoney 3 purse 5g 3s`.

## De dónde sale el dinero de serie

| Fuente | Quién | Por defecto |
| --- | --- | --- |
| Dinero inicial | Personajes nuevos | 20 galeones en el monedero |
| Dinero de bolsillo | Alumnos | 5 sickles cada 15 minutos |
| Sueldos | Graduados con un trabajo pagado | Según el rango del trabajo, a la cámara cada 15 minutos |

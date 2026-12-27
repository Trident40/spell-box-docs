---
source: 6314a3453a
---

# sb-creatures

<div class="api-meta"><span class="tag server">Servidor</span></div>

Cuida de una criatura en su corral. Ponte a tres metros o menos y usa `/creature` para comprobar cuánta comida le queda y cómo lleva el cepillado. Ambos indicadores empiezan al 100 %. La comida se agota en cuatro horas y el indicador de cepillado baja a cero en ocho horas, incluso cuando el corral está vacío.

## Cuidados

Con `sb-3rdeye`, mira el corral y elige una acción. Los comandos también funcionan sin este módulo.

| Command | What happens |
| Comando | Qué hace |
| `/creature feed` | Consume un saco de `creature_feed` y llena el indicador de comida. |
| `/creature groom` | Llena el indicador de cepillado. |
| `/creature muck` | Limpia el corral. |

Quédate junto al corral los cuatro segundos que dura la tarea. Solo puede trabajar una persona a la vez en cada corral. Espera un minuto antes de repetir la misma tarea allí. Con `sb-leveling`, cada tarea te da 2 XP, hasta un máximo de 20 XP por personaje y hora antes de aplicar los modificadores.

## Cómo colocar un corral

Inicia `sb-creatures` después de `sb-core` y `sb-ui`. Da a tu equipo el permiso `admin.creatures`.

1. Ponte donde quieras que aparezca el animal. Prueba `/creatureplace pen Puffskein`. Si indicas una especie desconocida, verás la lista de especies del juego.
2. Usa `/creatureplace list` para ver los ID y las ubicaciones de los corrales.
3. Usa `/creatureplace remove <id>` para retirar un corral.

Pon la comida a la venta en una tienda o pide a un administrador con el permiso `admin.items` que use `/giveitem 7 creature_feed 3` para darle tres sacos al jugador 7. Por defecto, cada saco pesa 250 g.

Cuando un jugador de la misma zona y el mismo mundo virtual se acerca a 50 metros o menos del corral, aparece un animal. Desaparece cuando se va el último visitante. Los jugadores no pueden capturarlo. El corral y las horas a las que se realizaron los cuidados se conservan en `sb_creatures_pens` incluso después de reiniciar el servidor.

## Ajustes del servidor

La primera vez que inicias el módulo, se crea `config/creatures.json`. Los ajustes que falten toman estos valores predeterminados. Tu archivo se conserva tal como lo escribiste.

```json
{
  "spawnRadius": 5000,
  "reach": 300,
  "hungerHours": 4,
  "groomingHours": 8,
  "careSeconds": 4,
  "cooldownSeconds": 60,
  "xp": { "amount": 2, "hourlyCap": 20 },
  "feedItem": "creature_feed"
}
```

Las distancias se indican en centímetros. El valor de `reach` no debe superar el de `spawnRadius`. Pon `xp.amount` en `0` para desactivar la XP por cuidados. Si cambias `feedItem`, usa el ID de un objeto existente.

Para vender comida por un sickle, añade `"creature_feed": "1s"` a `catalogues.hogwarts_kitchens.items` en `sb-shops/config/shops.json`. Inicia los corrales antes que las tiendas. Vuelve a cargar las tiendas y usa `/shopadmin restock <id> hogwarts_kitchens` en una tienda existente con licencia del Ministerio de Magia.

Para colocar corrales y mostrar animales necesitas ArcaneMP 1.20.0 o una versión posterior. En servidores anteriores puedes seguir atendiendo los corrales guardados, consultar los indicadores y hacer rondas. Los animales son mansos y en reposo se mantienen en un radio de 150 cm del corral. Los comandos de movimiento pueden llevarlos fuera de esa zona. La API del juego no permite activar ni desactivar la invulnerabilidad o la agresividad.

## Rondas de los cuidadores

Con `sb-jobs`, cada corral añade una parada al grupo `pens` del oficio `creature_keeper`. Las paradas existentes se mantienen. Si el oficio existe pero no tiene ruta, el módulo añade una ronda de revisión de una sola parada que vale un galeón. Las rondas del oficio y el cuidado directo de las criaturas son independientes. Completar una ronda no consume comida ni rellena los indicadores.

Los scripts del servidor pueden consultar los corrales actuales y sus indicadores con `getCreatures()?.pens()` de `@spellbox/sdk`.

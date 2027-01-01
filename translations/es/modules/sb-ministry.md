---
source: df2e82dcb0
---

# sb-ministry

Expide y comprueba licencias de aparición y escoba y permisos comerciales. Inicia sb-ministry después de sb-core y sb-ui. Conserva el trabajo del Ministerio y /boss de sb-jobs. Menú rápido opcional sin tecla predeterminada.

## Licencias

- `/licences` — Consulta estado y fechas en UTC. Renueva al caducar. Los alumnos pueden obtener la licencia de escoba. Las demás requieren graduación. Los objetos no acreditan licencias.
- `/ministry` — En servicio desde rango 1, elige solicitante y tipo. No puedes expedirte documentos. Permaneced a tres metros como máximo en la misma zona y mundo. El solicitante ve emisor, precio y plazo y dispone de 60 segundos. Si falla el registro se devuelve el dinero. Desde rango 2 se revoca con motivo escrito y se avisa al titular. El jefe cumple cualquier rango.
- `/checklicences <sessionId>` — Un auror de servicio con acceso a expedientes puede ver tipo, estado y vencimiento de alguien cercano sin permiso. El titular recibe aviso. Requiere sb-auror y puede usarse con sb-3rdeye.

| Licencias | Pagar y aceptar | días | graduatesOnly |
| --- | --- | --- | --- |
| Licencia de aparición | 1g | 365 | true |
| Licencia de escoba | 5s | 90 | false |
| Permiso comercial | 10s | 90 | true |

## Examen escrito de aparición

Tres preguntas aleatorias sobre destino, determinación y deliberación. Se exigen tres aciertos. Suspender no cuesta nada. Reintenta tras dos minutos. El aprobado vale 30 minutos y se consume al expedir. Igual para renovar.

## config/ministry.json

```json
{
  "job": "ministry",
  "issueGrade": 1,
  "revokeGrade": 2,
  "requireDuty": true,
  "reachCm": 300,
  "offerSeconds": 60,
  "account": "purse",
  "exam": { "pass": 3, "cooldownSeconds": 120, "validMinutes": 30 },
  "types": {
    "apparition": { "fee": "1g", "days": 365, "graduatesOnly": true },
    "broom": { "fee": "5s", "days": 90, "graduatesOnly": false },
    "trade": { "fee": "10s", "days": 90, "graduatesOnly": true }
  }
}
```

Al iniciar se crean archivo y tablas respetando los ajustes existentes. Configura rangos, servicio, distancia en cm, plazo en segundos, cuenta (purse o gringotts), tarifas no negativas en monedas, días enteros positivos y nota mínima de 1 a 3. Se conserva el historial y los motivos.

## API

La exportación opcional es síncrona. Antes de cargar el personaje has devuelve false y list queda vacía. list incluye documentos caducados y revocados. Otros módulos aplican las restricciones con has. No añade controles de vuelo ni viaje.

```ts
import { getMinistry, waitForSpellBox } from '@spellbox/sdk';

const sb = await waitForSpellBox();
const ministry = getMinistry();
const allowed = ministry?.has(player, 'broom') ?? false;
const papers = ministry?.list(player) ?? [];
ministry?.open(player);

sb.on('ministry:exam', (citizenId, passed) => {});
sb.on('ministry:issued', (holder, record) => {});
sb.on('ministry:revoked', (citizenId, kind, recordId) => {});
```

- `LicenceKind` → `apparition`, `broom`, `trade`
- `Licence` → `id`, `citizenId`, `kind`, `issuerId`, `issuedAt`, `expiresAt`, `revokedAt` (Unix, ms)
- SQL → `sb_ministry_licences`, `sb_ministry_current`, `sb_ministry_tests`

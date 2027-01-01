---
source: df2e82dcb0
---

# sb-ministry

Emita e verifique licenças de aparatação, vassoura e comércio. Inicie sb-ministry após sb-core e sb-ui. O emprego do Ministério e /boss de sb-jobs continuam disponíveis. Menu rápido opcional sem tecla padrão.

## Licenças

- `/licences` — Consulte estado e datas UTC. Renove após o vencimento. Alunos podem obter licença de vassoura. As demais exigem formação. Itens não comprovam licenças.
- `/ministry` — Em serviço a partir do nível 1 escolha outro solicitante e o tipo. Fiquem a até três metros na mesma área e mundo. O solicitante vê emissor, preço e prazo e tem 60 segundos. Falha na gravação gera reembolso. A partir do nível 2 revogue por escrito com motivo e aviso ao titular. O chefe atende a qualquer requisito de nível.
- `/checklicences <sessionId>` — Um auror em serviço com acesso aos registros pode verificar tipo, estado e validade de alguém próximo sem consentimento. O titular é avisado. Requer sb-auror e funciona com sb-3rdeye.

| Licenças | Pagar e aceitar | dias | graduatesOnly |
| --- | --- | --- | --- |
| Licença de aparatação | 1g | 365 | true |
| Licença de vassoura | 5s | 90 | false |
| Permissão comercial | 10s | 90 | true |

## Prova escrita de aparatação

Três perguntas em ordem aleatória sobre destino, determinação e deliberação. São necessários três acertos. Reprovar não custa nada. Tente novamente após dois minutos. A aprovação vale 30 minutos até a emissão. Mesmas regras na renovação.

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

O primeiro início cria arquivo e tabelas preservando ajustes existentes. Configure níveis, serviço, distância em cm, prazo em segundos, conta (purse ou gringotts), taxas não negativas em moedas, dias inteiros positivos e nota mínima de 1 a 3. Histórico e motivos são mantidos.

## API

A exportação opcional é síncrona. Até o carregamento has retorna false e list fica vazia. list inclui documentos vencidos e revogados. Outros módulos verificam com has. Sem novos controles de voo ou viagem.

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

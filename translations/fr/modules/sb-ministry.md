---
source: df2e82dcb0
---

# sb-ministry

Délivrez et vérifiez les permis de transplanage, de balai et de commerce. Lancez sb-ministry après sb-core et sb-ui. Le métier existant et /boss de sb-jobs restent en place. Menu rapide facultatif, sans touche par défaut.

## Licences

- `/licences` — Consultez les statuts et dates en UTC. Renouvelez après expiration. Le balai est accessible aux élèves, les autres permis exigent un diplôme. Les objets ne font pas foi.
- `/ministry` — En service dès le grade 1, choisissez une autre personne et le permis. Restez à trois mètres au plus dans la même zone et le même monde. Le demandeur voit le nom de l’agent, le prix et la durée et dispose de 60 secondes. Remboursement en cas d’échec de sauvegarde. Dès le grade 2, révocation motivée par écrit et avis au titulaire. Le chef satisfait à tout seuil de grade.
- `/checklicences <sessionId>` — Un Auror en service ayant accès aux dossiers peut vérifier à proximité le type, le statut et l’expiration sans consentement. Le titulaire est averti. Nécessite sb-auror, également accessible avec sb-3rdeye.

| Licences | Payer et accepter | jours | graduatesOnly |
| --- | --- | --- | --- |
| Permis de transplanage | 1g | 365 | true |
| Permis de balai | 5s | 90 | false |
| Autorisation de commerce | 10s | 90 | true |

## Examen écrit de transplanage

Trois questions mélangées sur la destination, la détermination et la délibération. Trois bonnes réponses requises. Échec gratuit, nouvel essai après deux minutes. La réussite vaut 30 minutes et sert une fois à la délivrance. Même règle au renouvellement.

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

Le premier lancement crée fichier et tables sans écraser vos réglages. Réglez grades, service, distance en cm, délai en secondes, compte (purse ou gringotts), tarifs en pièces positifs ou nuls, jours entiers positifs et seuil de 1 à 3. Historique et motifs sont conservés.

## API

L’export facultatif est synchrone. Avant le chargement, has renvoie false et list est vide. list inclut les permis expirés et révoqués. Les autres modules contrôlent l’accès avec has. Aucun déplacement ajouté.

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

---
source: df28137f50
---

# sb-mirrors

<div class="api-meta"><span class="tag server">Serveur</span><span class="tag client">Client</span></div>

Élèves et diplômés ouvrent le miroir depuis leur sac, le menu rapide ou avec `/mirror`. **Écriture seule. Aucune voix ne traverse le verre.**

## Miroir à double sens

Lancez sb-mirrors après sb-core et sb-ui et avant sb-shops si présent. Le premier lancement crée les tables et la configuration. Vos définitions priment. Le miroir occupe une place, pèse 250 g et reste dans le sac. Avec admin.items, utilisez `/giveitem 7 two_way_mirror 1`. Pour le vendre, ajoutez cette ligne dans `catalogues.hogwarts_kitchens.items` (`sb-shops/config/shops.json`) puis refaites le stock.

```json
"two_way_mirror": "1g"
```

## Contacts

- `/mirror add <citizenId>` — Enregistrez l’adresse sous le verre avec un surnom privé. Un mot reçu ou un échange révèle le nom. La flèche permet de modifier le surnom.
- `/mirror exchange <sessionId>` — Les deux personnes doivent avoir un miroir et rester à trois mètres au plus dans la même zone et le même monde au moment de l’accord sous 30 secondes.

**Courrier**

Choisissez une adresse et scellez votre mot. Il attendra en cas d’absence. Seuls les mots reçus sur la page ouverte sont marqués comme lus. Parcourez les pages de 25 lignes et sélectionnez un mot pour répondre.

Le destinataire doit vous avoir enregistré et être en ligne avec un miroir. La sonnerie laisse les commandes libres. Un appel par personne. Échap ferme la vue. La déconnexion ou la perte du miroir coupe l’appel.

- `/mirror answer` — Répondre
- `/mirror decline` — Refuser
- `/mirror end` — Fin

Retirer un contact conserve le blocage jusqu’au déblocage. Bloquer coupe l’appel et interdit les échanges dans les deux sens. Une adresse invalide produit le même avis.

Heure locale. Aucune touche par défaut. Renseignez key pour modifier la touche dans les commandes et la voir dans sb-menu. Le menu rapide fonctionne sans touche.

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

Objet et touche en minuscules, limites entières positives. Portée en cm, échange et sonnerie en secondes, appel en minutes. Limites de caractères par ligne, de mots et d’appels par minute. Contacts et blocages partagent un quota. Seuls les mots non lus occupent la boîte et ils n’expirent jamais. Si elle est pleine, l’expéditeur est averti. Après lecture, suppression des deux côtés au bout de retentionDays jours. Vérification au démarrage et chaque minute.

Les appels prennent fin. Les contacts et les mots restent enregistrés. `sb_mirrors_contacts` · `sb_mirrors_lines`

## API · Serveur

L’export facultatif fournit une copie avec les identifiants citoyens. Les événements omettent le texte.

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

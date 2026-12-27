---
source: c57516f714
---

# sb-owlpost

<div class="api-meta"><span class="tag server">Serveur</span><span class="tag client">Client</span></div>

Les hiboux transportent les lettres et les colis d’un personnage à l’autre, même si le destinataire est hors ligne.

La poste par hibou nécessite `sb-core` et `sb-ui` en cours d’exécution. Ajoute `sb-inventory` pour les colis et `sb-3rdeye` pour accéder directement à la poste au guichet de chaque bureau.

Appuie sur **P** ou utilise `/owl` ou `/letters` pour ouvrir **Poste par hibou**. Les élèves et les diplômés peuvent lire et écrire de partout. Tu peux changer la touche dans les commandes du jeu.

Utilise `/me` pour connaître ton identifiant de citoyen. Seules les personnes avec qui tu as déjà échangé des lettres apparaissent dans les suggestions.

Avec l’identifiant de citoyen, tu peux adresser une lettre à un personnage même en son absence. Tu peux aussi saisir le nom complet d’un personnage en jeu ou d’un correspondant qui figure dans les lettres que tu as conservées. L’orthographe doit être exacte, mais les majuscules et les minuscules n’ont pas d’importance. Si deux personnes portent le même nom, utilise l’identifiant qui figure sur les papiers du destinataire. Avec *Répondre*, ta lettre est adressée à l’expéditeur grâce à son identifiant.

Une lettre coûte 3 Mornilles prélevées dans ta bourse. Dans un bureau de poste par hibou, tu peux joindre jusqu’à quatre piles d’objets de ta besace. Tu paies alors 12 Mornilles pour le colis à la place des frais de port de la lettre. Ouvre la lettre où tu veux et choisis **Récupérer le colis**. Fais d’abord de la place pour tout le colis. Récupère-le avant de supprimer la lettre.

Pendant que tu joues, un hibou annonce chaque livraison. À ton retour, un seul message indique le nombre de lettres non lues dans ta volière. À partir de 50 lettres, la plus ancienne lettre lue sans colis fait de la place au nouveau courrier. Si aucune lettre ne remplit ces conditions, l’expéditeur garde son argent et ses objets.

## Commandes

| Commande | Permission | Effet |
| --- | --- | --- |
| `/owl` | Tout le monde en jeu | Ouvre la poste par hibou. |
| `/letters` | Tout le monde en jeu | Même effet que `/owl`. |
| `/owlpost add <label>` | `admin.owlpost` | Place un bureau à l’endroit où tu te trouves. |
| `/owlpost remove <id>` | `admin.owlpost` | Retire un bureau placé par l’équipe. |
| `/owlpost list` | `admin.owlpost` | Affiche tous les bureaux et leurs identifiants. |

## Installer un bureau

**Il n’y a aucun bureau par défaut.** Donne la permission `admin.owlpost` aux membres de ton équipe pour qu’ils puissent les gérer.

- Place-toi au guichet et tape `/owlpost add West Tower`.
- Tape `/owlpost list` pour voir les noms et les identifiants.
- Tape `/owlpost remove <id>` pour retirer un bureau placé par l’équipe.

Les bureaux placés par l’équipe sont enregistrés dans la base de données. Ils apparaissent aux côtés de ceux que tu définis dans `config/owlpost.json`. Pour supprimer un bureau défini dans ce fichier, modifie le fichier directement. Les commandes de l’équipe n’y touchent pas.

## Réglages

| Option | Par défaut | Effet |
| --- | --- | --- |
| `postage.letter` | `"3s"` | Frais de port pour une lettre sans colis. |
| `postage.parcel` | `"12s"` | Frais de port pour une lettre avec colis. |
| `limits.subject` | 60 | Nombre maximal de caractères dans l’objet. |
| `limits.body` | 1200 | Nombre maximal de caractères dans le texte de la lettre. |
| `limits.inbox` | 50 | Nombre de lettres conservées par personnage avant de faire de la place. |
| `limits.perMinute` | 4 | Nombre de lettres qu’un personnage peut envoyer en une minute. |
| `office.radius` | 250 | Distance au guichet en centimètres. |
| `parcel.maxStacks` | 4 | Nombre maximal de piles d’objets de ta besace qu’un hibou peut transporter. |
| `offices` | `[]` | Bureaux définis par le propriétaire du serveur. |

```json
{
  "key": "p",
  "postage": { "letter": "3s", "parcel": "12s" },
  "limits": { "subject": 60, "body": 1200, "inbox": 50, "perMinute": 4 },
  "office": { "radius": 250 },
  "parcel": { "maxStacks": 4 },
  "delivery": {
    "enabled": false,
    "areas": ["Overland"],
    "maxOwls": 8,
    "lifetimeSeconds": 12,
    "cooldownSeconds": 30
  },
  "offices": []
}
```

`key` est la touche par défaut qui ouvre Poste par hibou. C’est P, car O ouvre l’Agenda scolaire. Une touche choisie par un joueur dans les commandes du jeu passe avant ce réglage. Utilise `0` pour rendre l’envoi gratuit. Le rayon est exprimé en centimètres. Chaque bureau doit avoir un identifiant unique, un nom, une zone et des coordonnées. Par exemple, remplace la liste vide par un tableau contenant `{ "id": "west", "label": "West Tower", "area": "Overland", "x": 100, "y": 200, "z": 300 }` avec tes propres coordonnées.

## De vrais hiboux (facultatif)

**Nécessite ArcaneMP 1.20.0 ou une version ultérieure. Cette fonctionnalité n’a pas encore été testée en conditions réelles de jeu.** Elle est désactivée par défaut. Pour l’essayer, copie la section `delivery` de l’exemple ci-dessus dans `config/owlpost.json`, règle `enabled` sur `true` et redémarre la ressource. Les fichiers existants conservent leurs réglages.

Si une nouvelle lettre arrive pendant que le destinataire joue, un hibou peut descendre en vol et se poser à ses côtés. Le destinataire peut ouvrir la lettre immédiatement, même si le hibou ne se pose jamais. Il n’a pas besoin de se rendre dans un bureau de poste. Les personnes à proximité peuvent voir arriver le hibou, mais l’oiseau ne révèle ni qui a écrit la lettre ni ce qu’il transporte. Les joueurs ne peuvent pas le capturer. Si des lettres sont encore à lire à la connexion, seul l’avis habituel s’affiche.

| Réglage sous `delivery` | Effet |
| --- | --- |
| `areas` | Identifiants exacts des cartes où les hiboux peuvent apparaître. Commence par `Overland`. Vérifie les trajectoires de vol près des murs, des plafonds et des pentes avant d’ajouter d’autres zones. Une liste vide désactive les vols partout. |
| `maxOwls` | Nombre maximal de hiboux qui peuvent arriver en même temps sur l’ensemble du serveur, y compris ceux qui sont sur le point d’apparaître. La valeur par défaut est de 8. |
| `lifetimeSeconds` | Par défaut, chaque hibou disparaît au bout de 12 secondes au maximum ou environ trois secondes après s’être posé, selon ce qui arrive en premier. |
| `cooldownSeconds` | Délai minimal entre deux visites au même personnage, normalement 30 secondes. Mets cette valeur à 0 pour supprimer le délai. |

Un personnage ne peut recevoir la visite que d’un seul hibou à la fois. Les autres lettres arrivent normalement sans que d’autres hiboux soient mis en file d’attente. Le hibou repart si le destinataire s’éloigne trop, change de contexte de localisation ou se déconnecte. Sur les anciens serveurs et ceux qui ne prennent pas en charge les hiboux en vol, la poste fonctionne comme d’habitude.

## API du serveur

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

L’export `owlPost` accepte l’identifiant du destinataire, le texte de la lettre et, si tu le souhaites, un objet et un expéditeur (identifiant de citoyen ou `{ name }`). Si tu ne précises pas l’expéditeur, le bureau de poste par hibou envoie la lettre en son nom. Seul un personnage peut recevoir des réponses. Le champ facultatif `items` permet d’attribuer des objets au format `{ name, count, metadata? }`. Utilise uniquement des données fiables du serveur. Le courrier système est gratuit et n’est soumis ni au contrôle de présence au bureau ni à la limite d’envois par minute des joueurs. Les limites de longueur du texte et de nombre de piles restent en vigueur. Une lettre système peut dépasser la capacité de la boîte si aucune lettre lue ne peut être supprimée.

Le bus d’événements partagé émet `owlpost:sent(fromIdOrNull, toId, letterId)` après l’enregistrement, puis `owlpost:delivered(toId, unreadCount)` à la livraison en jeu ou lors de la notification au chargement du personnage.

## Persistance des données

Avant d’enregistrer un colis, la poste par hibou retire les objets et demande la sauvegarde du personnage. Lors du retrait, elle réserve la ligne dans la base avant d’ajouter les objets, puis sauvegarde le personnage une fois la transaction validée. Si la remise échoue, les modifications partielles sont annulées. La sauvegarde du personnage et la transaction liée à la lettre sont deux opérations distinctes. Une panne entre les deux peut entraîner la perte d’objets. Si la sauvegarde du personnage échoue et que le cœur réessaie plus tard, une version antérieure de la besace peut rester sur le disque. Sauvegarde ensemble les tables des personnages et celles de la poste par hibou.

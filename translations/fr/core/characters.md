---
source: 28c8d38c4b
---

# Personnages

Un personnage, c’est ce qu’un joueur joue vraiment. Un compte peut en avoir plusieurs (trois par défaut, jusqu’à dix si tu augmentes `characters.maxCharacters`).

## Le citizen id

Chaque personnage a un **citizen id** permanent de huit caractères, comme `AB12CD34`. Il ne change jamais et n’est jamais réutilisé.

C’est l’identifiant à mettre dans tes propres tables. Pas le numéro de session, ni `source` : les deux appartiennent à une connexion et désignent quelqu’un d’autre plus tard.

```ts
const player = sb.getPlayer(source);            // by connection
const same = sb.getPlayerByCitizenId('AB12CD34'); // by character, if they're in play

// Works whether they're online or not
const who = await sb.characters.lookup('AB12CD34');
// -> { citizenId: 'AB12CD34', name: 'Hermione Granger', stage: 'graduate' }
```

## De quoi est fait un personnage

`player.data`, c’est tout sur lui. C’est en lecture seule ; pour changer quoi que ce soit, tu passes par les méthodes du joueur.

| Champ | Ce qu’il contient |
| --- | --- |
| `citizenId` | L’identifiant permanent du personnage. |
| `accountId` | L’identifiant Spell-Box du compte auquel il appartient. |
| `source` | Sa connexion en ce moment. |
| `charinfo` | Prénom et nom, date de naissance, genre, nationalité. |
| `stage` | `'student'` ou `'graduate'`. Voir plus bas, c’est très important. |
| `school` | Maison, année, cours, leçons réussies, résultats aux BUSE et aux ASPIC, points de maison, fonctions à l’école. Gardé à vie. |
| `job` / `gang` | Nom, libellé, grade, salaire, en service, patron. |
| `money` | `purse` et `gringotts`, en Noises. |
| `items` | Sa besace, emplacement par emplacement. |
| `metadata` | Un sac pour tout ce que tes ressources veulent retenir. |
| `appearance` | Son apparence : visage, cheveux, peau, voix. |

La forme exacte de chacun est sur la [page des types](/api/types#playerdata).

## Élève ou diplômé

C’est l’idée sur laquelle repose tout le framework. Chaque personnage est dans l’une de deux étapes :

- **`student`** : à Poudlard. Il a une maison, une année et des cours. Il a une bourse mais pas encore de coffre.
- **`graduate`** : il est parti. Les métiers, les salaires, la banque et le tableau des offres s’ouvrent.

Plein de choses vérifient l’étape pour toi. Les commandes peuvent être `studentsOnly` ou `graduatesOnly`. Les métiers peuvent exiger `stage: 'graduate'`. L’argent versé sur le coffre d’un élève atterrit dans sa bourse à la place.

```ts
if (player.data.stage === 'student') {
  player.notify(`Shouldn't you be in ${player.data.school.house} tower by now?`);
}
```

Le passage de l’une à l’autre, c’est le diplôme, géré par [`sb-school`](/modules/sb-school). Le dossier scolaire reste sur le personnage après, c’est comme ça qu’un métier peut demander des ASPIC des années plus tard.

## Modifier un personnage

Chaque changement passe par une méthode. Chacune valide ce que tu as demandé, met à jour le personnage, synchronise son client et déclenche un événement.

```ts
player.money.add('purse', coins(5), 'found it down the back of a sofa');
player.items.add('chocolate_frog', 3);
player.setJob('auror', 0);     // { ok: false, reason: 'You need at least E in your Defence...' }
player.setDuty(true);
player.metadata.set('quidditch:position', 'seeker');
player.notify('Welcome to the team!', 'success');
```

Les méthodes qui peuvent être refusées pour une vraie raison renvoient un `Result` : soit `{ ok: true }`, soit `{ ok: false, reason }`, où `reason` est déjà rédigé pour être lu par le joueur. Tu peux donc faire ceci :

```ts
const result = player.setJob('healer', 0);
if (!result.ok) player.notify(result.reason, 'error');
```

Tout ce que tu peux appeler est sur la [page de l’API du joueur](/api/player).

## Les métadonnées : tes propres notes sur un personnage

`metadata`, c’est là que ta ressource retient des choses sur un personnage sans avoir besoin de sa propre table. C’est sauvegardé avec le personnage.

```ts
player.metadata.set('ollivanders:wand', 'wand_holly');
const wand = player.metadata.get<string>('ollivanders:wand');
```

Préfixe tes clés avec le nom de ta ressource pour que deux ressources ne se disputent jamais la même. Pour tout ce qui est gros, ou que tu dois interroger sur beaucoup de personnages, fais plutôt [ta propre table](/build/database).

## L’apparence

Chaque personnage garde son propre visage, ses cheveux, sa peau et sa voix, créés dans le [miroir](/modules/sb-characters#the-looking-glass). `sb-core` remet l’apparence à chaque fois que le personnage est joué.

Les vêtements ne font pas partie de l’apparence. Ils viennent de l’équipement du personnage, donc une apparence ne peut jamais offrir de robes gratuites à qui que ce soit.

L’apparence change par le code, et c’est ce que tu veux pour un barbier, un miroir ou un Polynectar qui s’estompe :

```ts
const look = player.appearance.get();
if (look) {
  player.appearance.set({ ...look, presets: { ...look.presets, hairStyle: 'HairFemale040' } });
}
```

`sb-core` nettoie chaque apparence avant de la sauvegarder, donc les déchets envoyés par un client n’atteignent jamais ta base de données.

::: info Garder les changements signalés par le jeu
Par défaut, une apparence ne change que via `appearance.set`. Si tu préfères garder les changements que le jeu lui-même signale, mets `characters.keepGameLookChanges` à `true` dans `core.json`. C’est désactivé parce qu’un client trafiqué pourrait sinon réécrire son propre visage pour de bon.
:::

## Le cycle de vie, et où tu peux te brancher

| Moment | Événement | Utile pour |
| --- | --- | --- |
| Connecté, pas encore de personnage | `account:connected` | Afficher ton propre écran de personnages |
| Un personnage vient d’être créé | `character:created` | Hiboux de bienvenue, préparation unique |
| Un personnage entre en jeu | `player:loaded` | Presque tout : restaurer un état, l’accueillir |
| Un personnage quitte le jeu | `player:unloaded` | Ranger ce que tu suivais |

Pour changer ce avec quoi un tout nouveau personnage commence, ou pour en refuser un, utilise un hook de création. Il passe avant que le personnage soit sauvegardé :

```ts
sb.characters.onCreate((draft, input) => {
  if (input.lastName.toLowerCase() === 'voldemort') return 'We do not say that name here.';
  draft.items.push({ slot: 1, name: 'chocolate_frog', count: 3, metadata: {} });
  return draft;
});
```

Renvoie une chaîne pour refuser le personnage avec ce message. Sinon, renvoie le brouillon. Ce `return draft` compte, parce que ta ressource reçoit une copie.

Les écrans pour tout ça, c’est [`sb-characters`](/modules/sb-characters). La logique en dessous (`sb.characters.list / create / select / remove / logout`) est dans le cœur, c’est pour ça que tu peux [remplacer les écrans](/build/replacing-a-module) sans réécrire les règles.

---
source: 29f588f251
---

# Le gestionnaire de focus

C’est la partie du cœur qui décide quel écran a la souris et le clavier. Si tu ne crées jamais ta propre vue web, tu peux sauter cette page. Si tu le fais, lis-la d’abord. Elle t’évitera un après-midi atroce.

## Le problème qu’il résout

ArcaneMP permet à n’importe quelle ressource de donner le focus à une vue web, ce qui donne le curseur et le clavier à cette page. Le focus est facile à prendre et très facile à oublier de rendre. Un seul « unfocus » oublié dans un seul chemin du code, et le joueur se retrouve planté dans le château avec un curseur à l’écran et un personnage qui ne bouge plus.

Avec quinze ressources qui ouvrent toutes des écrans, « merci à tous de penser à rendre le focus », ce n’est pas un plan. Donc dans Spell-Box, personne ne prend le focus soi-même. Chaque écran demande à un seul gestionnaire, et le gestionnaire reprend toujours la main sur la saisie.

## Les règles

**Une seule vue a la saisie à la fois.** Si deux écrans sont ouverts, c’est celui avec le `zIndex` le plus élevé qui l’a. Quand il se ferme, l’autre la récupère.

**La saisie revient toujours au jeu.** Quand le dernier écran se ferme, toutes les vues Spell-Box perdent le focus, puis encore quelques fois dans les secondes qui suivent, au cas où le jeu l’aurait raté.

**Un personnage en jeu passe avant un écran d’avant-jeu.** La connexion et le choix du personnage sont des « portes ». Dès qu’un personnage se charge, toutes les portes perdent la saisie, même une qui aurait oublié de se fermer.

**Une page qui reçoit encore la saisie après sa fermeture est repérée.** Les pages signalent les touches et les clics qu’elles reçoivent. Si une page fermée en reçoit encore, elle perd à nouveau le focus. Si ça continue, la vue est jetée et recréée à neuf.

**Pas de verrouillage des contrôles.** Spell-Box n’appelle jamais `Game.lockControls`. Une vue qui a le focus a déjà la saisie, et un verrou, c’est une chose de plus qui peut rester en place par oubli.

## Portes et écrans

Chaque demande de saisie est de l’un de ces deux types :

| Type | Pour | Ce qui est spécial |
| --- | --- | --- |
| `'gate'` | Ce qui n’existe qu’avant qu’un personnage soit en jeu : une connexion, un choix de personnage. | Retirée automatiquement quand un personnage se charge. |
| `'screen'` | Tout ce qu’un joueur ouvre en jouant : un menu, la besace, ta boutique. | Gardée jusqu’à ce que tu la rendes. |

## L’utiliser : `createManagedView`

Tu ne parles pas directement au gestionnaire. Tu crées ta vue avec `createManagedView` du SDK, à la place de `Web.createView`, et elle s’occupe de la conversation pour toi.

```ts
import { createManagedView, getSpellBoxClient } from '@spellbox/sdk';

const view = createManagedView(getSpellBoxClient(), {
  resource: 'honeydukes',
  name: 'shop',
  zIndex: 30,
  url: 'fw://resources/honeydukes/dist/ui/index.html',
  onRevoked: () => view.emit('close'),   // the manager took input back, so close your screen
});

view.on('buy', ({ item }) => { /* from the page, payload already parsed */ });
view.emit('stock', stock);               // to the page, held until the page says 'ready'

view.take('screen', 'sweet shop');       // the mouse and keyboard are yours
view.give();                             // ...and back to the game. Calling it twice is fine.
```

C’est toute la chorégraphie : `take` quand tu ouvres, `give` quand tu fermes.

::: danger Deux choses à ne pas faire
N’appelle pas `Web.focusView` toi-même, et n’appelle pas `Game.lockControls`. Les deux contournent le gestionnaire, et c’est exactement comme ça que les curseurs restent bloqués.
:::

Il y a un tutoriel complet, côté page compris, dans [Scripts client et vues web](/build/client-and-ui).

## Ce que ta page doit faire

Deux petites choses :

1. Envoyer `ready` une fois chargée. D’ici là, tout ce que tu envoies avec `emit` est mis en file d’attente.
2. Utiliser `send` et `on` de `@spellbox/ui-kit`. Le kit s’occupe discrètement des signalements dont le gestionnaire a besoin : il dit quand la page reçoit une touche ou un clic, et il lâche toute zone de texte active quand on lui dit que l’écran s’est fermé.

```ts
import { on, send } from '@spellbox/ui-kit';

on('stock', (stock) => render(stock));
send('ready');
```

## Quand un curseur reste quand même bloqué : `sbcheck`

Tape `sbcheck` dans la console du serveur (ou `sbcheck 3` pour le joueur avec le numéro de session 3). Ça interroge le jeu du joueur et affiche ce que ça trouve, en clair :

```
Input: HELD. honeydukes/shop holds the mouse and keyboard (screen: sweet shop).
Movement keys last reached the game: 42s ago | Control lock: no | Chat open: no
  sb-ui/hud (view 1): closed, visible, last key/click never
  honeydukes/shop (view 4): HAS INPUT, visible, last key/click 3s ago
```

Ça te dit tout de suite quelle ressource a la saisie et pourquoi. Les joueurs peuvent taper `/sbcheck` dans le chat pour le même rapport, ce qui est pratique pour les rapports de bug.

Quand tout va bien, il le dit :

```
Input: Spell-Box holds nothing. No screen is open, no page has the keyboard, no control lock.
```

S’il signale un verrouillage des contrôles, il appartient à une ressource extérieure à Spell-Box.

Les clients se surveillent aussi eux-mêmes. Si un personnage se charge et que quelque chose tient encore la saisie quelques secondes plus tard, le client prévient le serveur et un avertissement apparaît dans ta console sans que personne n’ait rien demandé.

## L’API bas niveau

Si tu écris quelque chose d’inhabituel et que `createManagedView` ne convient pas, le gestionnaire lui-même est dans `getSpellBoxClient().focus` : `register`, `claim`, `release`, `stray`, `unregister` et `report`. Il est documenté sur la page [vues gérées et focus](/api/views-and-focus#the-focus-manager). Neuf fois sur dix, c’est la vue gérée que tu veux.

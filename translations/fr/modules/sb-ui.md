---
source: 0003582e1d
---

# sb-ui

<div class="api-meta"><span class="tag client">Client</span><span class="tag">Serveur</span></div>

Tout ce que tu vois en jouant : le HUD, les notifications, le menu latéral, la saisie de texte et la barre de progression. Une seule vue web, avec le style minuit et or de Spell-Box. `sb-core` lui dit quoi afficher et elle lui renvoie les réponses. Sa partie serveur se contente de lire `config/hud.json` et de le transmettre au HUD de chaque joueur.

<figure>
  <img src="/img/hud.jpg" alt="Le HUD de Spell-Box sur une élève : lieu, horloge, carte de nom, bourse, le cours en cours, santé et souffle" loading="lazy">
  <figcaption>Une troisième année en route pour le cours de Sortilèges.</figcaption>
</figure>

## Le HUD

**En haut à droite**

- **Où et quand.** Le château de Poudlard (et à quel étage), Pré-au-Lard ou les Highlands, lu sur la minicarte du jeu. À côté, l’horloge du château, quand [`sb-school`](/modules/sb-school#the-school-day) gère l’heure du jeu, avec un soleil le jour et une lune la nuit.
- **La carte de nom.** Le blason de la maison (les blasons dessinés pour Spell-Box, remplaçables avec [`crests`](#config)), le nom, le numéro de session (celui qu’on tape dans les commandes), puis la maison et l’année, ou pour les adultes leur métier et une étiquette **En service**.
- **La bourse.** Gallions, Mornilles et Noises. L’argent qui arrive scintille et s’envole en « + 3S » ; l’argent qui part fait pareil, en rouge. Les adultes ont leur coffre à Gringotts juste en dessous.
- **Le suivi.** Des lignes que d’autres ressources gardent à l’écran avec un compte à rebours. `sb-school` y met le cours en cours, puis le déjeuner, le temps libre et le couvre-feu. Les tiennes aussi peuvent le faire, voir [plus bas](#putting-things-on-the-tracker).

**En bas au milieu**, à l’écart de la minicarte du jeu

- **La santé**, directement depuis le jeu. Un coup laisse une traînée pâle qui se vide après un instant, les soins brillent, et à un quart ou moins le cœur bat et les bords de l’écran pulsent en rouge.
- **Le souffle** (l’endurance). Propre à Spell-Box : sprinter, sauter et esquiver en consomment, et il revient dès que tu t’arrêtes. Vide-le complètement et tu es **essoufflé**, sans sprint jusqu’à ce qu’environ un tiers soit revenu. Il se range tout seul quand il est plein.
- **Balai et monture.** La jauge de boost du balai quand tu voles, et la santé de ton Hippogriffe ou de ton Sombral quand tu le montes.
- Un petit logo Spell-Box sous les jauges, ou le nom de ton serveur.

<figure>
  <img src="/img/hud-adult.jpg" alt="Le HUD d’un Auror en service, sur un balai" loading="lazy">
  <figcaption>Un Auror en patrouille, sur un balai.</figcaption>
</figure>

Quand tu tombes à terre, l’écran s’assombrit et affiche **Gravement blessé** jusqu’à ce que tu te relèves. Tout le HUD s’efface quand le menu pause du jeu est ouvert, quand l’écran des personnages est affiché et quand l’écran d’une autre ressource est ouvert (la besace, une boutique : tout ce qui prend l’écran avec `createManagedView`), et il s’adapte à la hauteur de l’écran.

<figure>
  <img src="/img/hud-low.jpg" alt="Peu de santé, essoufflé, sur un Sombral" loading="lazy">
  <figcaption>Presque plus de santé et à bout de souffle, sur un Sombral.</figcaption>
</figure>

## Config

`config/hud.json`, écrit avec les valeurs par défaut au premier démarrage. Chaque réglage est dans la [référence de config](/reference/config#hud-json).

```json
{
  "health": { "show": true, "numbers": true, "lowAt": 25 },
  "stamina": { "enabled": true, "max": 100, "sprintPerSecond": 12, "jumpCost": 6, "dodgeCost": 10, "regenPerSecond": 18, "regenDelay": 1.2, "windedBelow": 30 },
  "mounts": true,
  "location": true,
  "clock": true,
  "tracker": true,
  "session": true,
  "brand": { "show": true, "text": "" },
  "scale": 1,
  "vitals": "bottom-centre",
  "crests": "crests/{house}.webp",
  "hideGameHud": []
}
```

Quelques-uns à connaître :

- `brand.text`, c’est là que va le nom de ton serveur.
- `stamina.enabled: false` retire la jauge de souffle et rend le sprint au jeu.
- `vitals: "bottom-left"` déplace les jauges dans le coin, si tes joueurs désactivent la minicarte.
- `crests` indique d’où viennent les blasons des maisons, avec `{house}` dedans. Par défaut, ce sont les quatre blasons livrés dans le `dist/ui/crests/` de sb-ui (le choix et la création du personnage utilisent les mêmes images). Remplace-les par tes propres fichiers, ou mets une adresse. Si une image ne se charge pas, un bouclier dessiné s’affiche.
- `hideGameHud` masque des morceaux du HUD du jeu pendant que tu joues. Quand un personnage se charge, la console du client liste les noms que le jeu connaît.

## Comment t’en servir

La plupart du temps, tu n’appelles pas `sb-ui` du tout. Tu appelles le joueur depuis le serveur, et c’est `sb-ui` qui dessine :

```ts
player.notify('The owl post has arrived.', 'info');

const pick = await player.ui.menu('Honeydukes', [
  { label: 'Sugar Quill', description: '3 Sickles', value: 'sugar_quill' },
  { label: 'Chocolate Frog', description: '5 Sickles', value: 'chocolate_frog' },
], 'Sweets for every occasion');

const name = await player.ui.input('Name your owl', 'Name', 'Hedwig');
const done = await player.ui.progress('Wrapping it up...', 3000);
```

Depuis du code client, utilise directement son export :

```ts
import { getSpellBoxUi } from '@spellbox/sdk';

getSpellBoxUi()?.notify('Sweets!', 'success');
```

Tout ce que contient l’export est sur la [page de l’API UI](/api/ui).

### Mettre des choses dans le suivi

```ts
player.ui.track('honeydukes:shift', {
  title: 'Shift at Honeydukes',
  detail: 'Restock the shelves',
  icon: 'briefcase',
  endsInMs: 20 * 60_000,
});

player.ui.track('honeydukes:shift', null); // take it off
```

Même clé, même ligne : si tu l’envoies à nouveau, elle remplace l’ancienne. Avec `startsInMs`, elle fait un compte à rebours jusqu’au début, puis jusqu’à la fin, et elle disparaît un instant après la fin. L’icône peut être n’importe lequel des [glyphes](/build/glyphs) de Spell-Box, par son nom (`bell`, `book`, `goblet`, `hourglass`, `case`, `potion`...) ; un nom inconnu affiche l’étoile. Jusqu’à quatre lignes s’affichent en même temps.

## Les éléments

| Élément | À quoi il sert |
| --- | --- |
| HUD | Qui tu es, ta bourse, ta santé, ton souffle, où tu es, l’heure et ce qui est en cours. Se met à jour tout seul. |
| Notifications | Des toasts en trois saveurs : `info`, `success` et `error`. |
| Menu | Une liste avec un titre. Le joueur choisit une option ou la ferme. |
| Saisie | Une ligne de texte avec un libellé. |
| Barre de progression | Une barre minutée que le joueur peut annuler. |

## La personnaliser

Tu peux changer son style, ou la jeter et écrire la tienne. Si tu la remplaces, garde l’export `ui` (`notify`, `menu`, `input`, `progress`, `cancelProgress`, `track`) pour que tout le reste continue de marcher, et écoute ces pushes du client de `sb-core` :

| Push | Quoi faire |
| --- | --- |
| `notify` | Afficher un toast : `{ message, kind }`. |
| `ui` | Le serveur attend un menu, une saisie ou une barre de progression. Réponds avec `getSpellBoxClient().respond(id, value)`. |
| `characters` | Le choix du personnage est ouvert, donc cache ton HUD. |
| `hud:track` | Une ligne de suivi : `{ key, title, detail?, icon?, startsInMs?, endsInMs? }`, ou `{ key, off: true }`. |
| `hud:clock` | L’heure du jeu : `{ minute, perSecond }`, les minutes depuis minuit et les minutes de jeu par seconde réelle. |
| `sb-ui:hud` | La config de sb-ui et le numéro de session du joueur. |

Les données du joueur arrivent par `getSpellBoxClient().onPlayerData(...)`.

```ts
const client = getSpellBoxClient();

client.on('notify', ({ message, kind }) => showToast(message, kind));
client.on('ui', async (request) => {
  // request is { id, kind: 'menu' | 'input' | 'progress', ...whatever that kind needs }
  const answer = await drawIt(request);
  client.respond(request.id, answer);
});
client.onPlayerData((data) => drawHud(data));
```

Crée ta vue avec [`createManagedView`](/build/client-and-ui) pour que la saisie soit gérée correctement.

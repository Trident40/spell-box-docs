---
source: 10e220210e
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

- **Lieu et heure.** La minicarte indique le château de Poudlard et l’étage, Pré-au-Lard ou les Highlands. Si [`sb-school`](/modules/sb-school#the-school-day) gère le temps, l’horloge du château apparaît à côté, avec un soleil ou une lune selon l’heure du lever et du coucher du soleil.
- **La carte de nom.** Le blason de la maison (les blasons dessinés pour Spell-Box, remplaçables avec [`crests`](#config)), le nom, le numéro de session (celui qu’on tape dans les commandes), puis la maison et l’année, ou pour les adultes leur métier et une étiquette **En service**.
- **La bourse.** Gallions, Mornilles et Noises. Les pièces défilent à la hausse quand tu encaisses et la différence flotte (« + 3S »). Les dépenses défilent en sens inverse, en rouge. Les adultes voient dessous leur coffre de Gringotts.
- **Le suivi.** Les ressources affichent des lignes avec compte à rebours. `sb-school` indique le cours, le déjeuner, le temps libre et le couvre-feu. Les lignes glissent à leur arrivée et à leur départ. Ajoute les tiennes comme expliqué [plus bas](#putting-things-on-the-tracker).

**En bas au milieu**, à l’écart de la minicarte du jeu

- **La santé**, directement depuis le jeu. Un coup laisse une traînée pâle qui se vide après un instant, les soins brillent, et à un quart ou moins le cœur bat et les bords de l’écran pulsent en rouge.
- **Le souffle** (l’endurance). Propre à Spell-Box : sprinter, sauter et esquiver en consomment, et il revient dès que tu t’arrêtes. Vide-le complètement et tu es **essoufflé**, sans sprint jusqu’à ce qu’environ un tiers soit revenu. Il se range tout seul quand il est plein.
- **Balai et monture.** La jauge de boost du balai quand tu voles, et la santé de ton Hippogriffe ou de ton Sombral quand tu le montes.
- Un petit logo Spell-Box sous les jauges, ou le nom de ton serveur.

<figure>
  <img src="/img/hud-adult.jpg" alt="Le HUD d’un Auror en service, sur un balai" loading="lazy">
  <figcaption>Un Auror en patrouille, sur un balai.</figcaption>
</figure>

À terre, l’écran s’assombrit et affiche **Gravement blessé** jusqu’à ton rétablissement. La fiche s’estompe, seule la santé reste visible. Souffle, balai et monture disparaissent. Le HUD s’efface en pause, à la sélection du personnage ou quand une autre page (besace, boutique) utilise `createManagedView`. Un menu latéral déplace la fiche et un champ de saisie atténue le HUD. Sa taille suit la hauteur et, sur écran étroit, la largeur.

À pied, santé et souffle au maximum, sans nouveauté dans la bourse ou le suivi, les jauges et la fiche s’estompent après `fadeWhenIdle` secondes et reviennent au moindre changement.

La barre de progression monte avec les jauges en selle pour rester au-dessus. Une notification identique encore visible affiche un compteur (×3).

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
  "hideGameHud": [],
  "fadeWhenIdle": 12
}
```

Quelques-uns à connaître :

- `brand.text`, c’est là que va le nom de ton serveur.
- `stamina.enabled: false` retire la jauge de souffle et rend le sprint au jeu.
- `vitals: "bottom-left"` déplace les jauges dans le coin, si tes joueurs désactivent la minicarte.
- `crests` indique d’où viennent les blasons des maisons, avec `{house}` dedans. Par défaut, ce sont les quatre blasons livrés dans le `dist/ui/crests/` de sb-ui (le choix et la création du personnage utilisent les mêmes images). Remplace-les par tes propres fichiers, ou mets une adresse. Si une image ne se charge pas, un bouclier dessiné s’affiche.
- `hideGameHud` masque des morceaux du HUD du jeu pendant que tu joues. Quand un personnage se charge, la console du client liste les noms que le jeu connaît.
- `fadeWhenIdle` règle le délai d’atténuation de la fiche et des jauges (0 à 600 secondes). Avec `0`, elles restent bien visibles.

### Préserver les performances

Le HUD interroge le jeu dix fois par seconde en sprint, en reprenant ton souffle, en selle ou juste après un coup. Sinon, cinq fois, et encore moins en pause. Le souffle suit le temps réel écoulé entre les mesures, quelle que soit la fréquence d’affichage.

La page ne reçoit que les changements et actualise les éléments existants. Les animations jouent sur la position et l’opacité, sans flou derrière la fiche. Si la page est recréée, elle récupère aussitôt jauges, réglages et suivi.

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
| Notifications | Quatre types, `info`, `success`, `warning` (ou `warn`) et `error`. Les répétitions avant disparition affichent ×2, ×3. |
| Menu | Liste avec titre. Choisis avec la souris, les flèches, Début/Fin ou Entrée, ou ferme la liste. |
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

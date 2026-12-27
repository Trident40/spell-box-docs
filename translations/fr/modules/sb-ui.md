---
source: 124a6b6adf
---

# sb-ui

<div class="api-meta"><span class="tag client">Client</span><span class="tag">Serveur</span></div>

Tout ce que tu vois en jouant : le HUD, les notifications, le menu latéral, la saisie de texte et la barre de progression. Une seule vue web, avec le style minuit et or de Spell-Box. `sb-core` lui dit quoi afficher et elle lui renvoie les réponses. Le serveur envoie à chaque joueur ses réglages du HUD et filtre la liste des personnes qui parlent à proximité.

<figure>
  <img src="/img/hud.jpg" alt="Le HUD de Spell-Box sur une élève : lieu, horloge, carte de nom, bourse, le cours en cours, santé et souffle" loading="lazy">
  <figcaption>Une troisième année en route pour le cours de Sortilèges.</figcaption>
</figure>

## Le HUD

**En haut à droite**

- **Lieu et heure.** La minicarte indique le château de Poudlard et l’étage, Pré-au-Lard ou les Highlands. Si [`sb-school`](/modules/sb-school#the-school-day) gère le temps, l’horloge du château apparaît à côté, avec un soleil ou une lune selon l’heure du lever et du coucher du soleil.
- **La carte de nom.** Sous le nom et le numéro de session (celui que tu tapes dans les commandes), une ligne discrète indique la maison et l’année des élèves (« Serdaigle · 3e année ») ou le métier des adultes avec la mention **En service**. Tu veux retrouver le blason ? Avec [`house.style`](#the-house-line), un petit blason apparaît à côté de cette ligne.
- **La bourse.** Gallions, Mornilles et Noises. Les pièces défilent à la hausse quand tu encaisses et la différence flotte (« + 3S »). Les dépenses défilent en sens inverse, en rouge. Les adultes voient dessous leur coffre de Gringotts.
- **Le suivi.** Les ressources affichent des lignes avec compte à rebours. `sb-school` indique le cours, le déjeuner, le temps libre et le couvre-feu. Les lignes glissent à leur arrivée et à leur départ. Ajoute les tiennes comme expliqué [plus bas](#putting-things-on-the-tracker).

**En bas au milieu**, à l’écart de la minicarte du jeu

- **Tes sorts.** Les quatre sorts équipés s’alignent au-dessus de la barre de santé, avec le jeu de sorts (de I à IV) à côté. Pendant sa recharge, le sort s’assombrit et une fine barre se remplit en dessous. Cette rangée remplace le losange des sorts du jeu, [masqué par défaut](#the-game-s-own-hud).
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

## Chat vocal

Quand tu parles, une onde sonore dorée apparaît sous ta carte de nom. Si le jeu indique la portée de ta voix, tu vois aussi « Chuchotement », « Voix normale » ou « Cri ». La liste en dessous affiche jusqu’à quatre personnes qui parlent près de toi, en commençant par la plus proche. Seuls les personnages de ta zone et de ton monde virtuel qui sont à portée de voix et que tu peux entendre y figurent. Les personnes mises en sourdine n’y apparaissent pas.

Les deux options sont activées par défaut, même avec une ancienne version de `config/hud.json`. Règle `voice.nearby` sur `false` pour masquer les noms ou `voice.show` sur `false` pour masquer tout l’indicateur. Ces réglages ne concernent que le HUD.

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
  "house": { "style": "text" },
  "spells": "auto",
  "voice": { "show": true, "nearby": true },
  "hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false },
  "fadeWhenIdle": 12
}
```

Quelques-uns à connaître :

- `brand.text`, c’est là que va le nom de ton serveur.
- `stamina.enabled: false` retire la jauge de souffle et rend le sprint au jeu.
- `vitals: "bottom-left"` déplace les jauges dans le coin, si tes joueurs désactivent la minicarte.
- `house.style` détermine comment s’affiche la maison d’un élève. Tu as le choix entre `"text"`, `"crest"` et `"off"`. Consulte [la ligne de la maison](#the-house-line).
- `crests` indique le chemin des blasons des maisons pour `house.style: "crest"`. Ce chemin contient `{house}`. Par défaut, sb-ui utilise les quatre blasons fournis dans `dist/ui/crests/`. Tu retrouves les mêmes images lors du choix et de la création du personnage. Remplace-les par tes propres fichiers ou indique une adresse web. Si une image ne se charge pas, un bouclier dessiné s’affiche.
- `hideGameHud` masque la barre de santé et le losange des sorts du jeu puisque nos indicateurs les remplacent. Consulte [le HUD du jeu](#the-game-s-own-hud).
- `spells` contrôle notre rangée de sorts équipés. Avec `"auto"`, elle apparaît dès que le jeu n’affiche plus ses sorts. Avec `true`, elle reste toujours visible et avec `false`, elle reste masquée.
- `fadeWhenIdle` règle le délai d’atténuation de la fiche et des jauges (0 à 600 secondes). Avec `0`, elles restent bien visibles.

### La ligne de la maison

Lors des essais, les joueurs ont trouvé que le grand blason attirait un peu trop le regard sur la carte de nom. La maison tient donc désormais sur une ligne sous le nom.

| `house.style` | Ce que voit un élève |
| --- | --- |
| `"text"` (par défaut) | `Ravenclaw · Year 3` et un fin liseré aux couleurs de la maison le long de la carte. |
| `"crest"` | La même ligne avec un petit blason à côté. |
| `"off"` | Seulement `Year 3`, sans mention de la maison. |

Avant la Répartition, la ligne indique `Year 1 · awaiting the Sorting`. Les adultes ont terminé leurs études. Quel que soit le style choisi, cette ligne indique leur métier (ou « Entre deux emplois »), jamais leur maison.

<figure>
  <img src="/img/hud-house.png" alt="La carte de nom avec la maison sur une ligne de texte, seule ou accompagnée d’un petit blason" loading="lazy">
  <figcaption>« text » à gauche, « crest » à droite.</figcaption>
</figure>

### Le HUD du jeu

Nos jauges et notre rangée de sorts remplacent la barre de santé et le losange des sorts du jeu. Ces deux éléments du jeu sont donc masqués par défaut.

```json
"hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false }
```

- `health` et `spells` se règlent séparément. Si tu désactives `spells`, le losange du jeu revient. Avec `"spells": "auto"`, notre rangée disparaît alors pour que tu ne voies pas tes sorts en double.
- Avec `groups`, tu peux masquer d’autres éléments en indiquant le nom exact que leur donne le jeu.
- `useGameSettings` est une solution de secours désactivée par défaut. Tu trouveras les détails plus bas.

Le jeu affiche son HUD par groupes nommés et détermine lui-même quels groupes existent. sb-ui demande la liste au jeu et masque les groupes dont le nom évoque la barre de santé ou le losange des sorts. Il laisse intacts ceux dont le nom évoque la barre d’un ennemi, le cours de sorts, la roue des outils ou la minicarte. sb-ui masque les groupes temporairement, sans modifier les options du HUD du joueur. Le jeu annule cet effet à la déconnexion du joueur.

Au chargement d’un personnage, la console du client indique les groupes que sb-ui a trouvés et ceux qu’il a masqués.

```
[sb-ui] the game's HUD groups: Minimap, PlayerHealth, SpellLoadout, ... Hidden: PlayerHealth, SpellLoadout.
```

Si aucun nom de la liste ne semble correspondre à la barre de santé ou aux sorts, la même ligne le signale. Choisis les bons noms dans la liste et ajoute-les à `groups`. Si le jeu n’a vraiment aucun groupe pour ces éléments, `"useGameSettings": true` les désactive via les options du HUD du joueur, puis rétablit ces options au départ du personnage. Ce réglage est désactivé par défaut, car le jeu risque d’enregistrer les options pendant qu’elles sont modifiées.

::: tip Mise à jour depuis la version 0.2.36 ou une version antérieure
Ton fichier `hud.json` contient `"hideGameHud": []`. Cette liste vide correspondait à l’ancien réglage par défaut. Elle applique maintenant le nouveau réglage et masque donc la barre de santé et les sorts du jeu. Si tu avais ajouté des noms de groupes à la liste, seuls ces groupes restent masqués. Pour conserver le HUD du jeu tel quel, utilise `"hideGameHud": { "health": false, "spells": false }`.
:::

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

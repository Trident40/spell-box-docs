---
source: 07bf43cde6
---

# sb-sorting

<div class="api-meta"><span class="tag server">Serveur</span><span class="tag client">Client</span></div>

Le Choixpeau répartit les élèves au hasard, par questionnaire ou selon leur choix. Tu peux exiger des fournitures.

[sb-school](/modules/sb-school) conserve la maison. Sans ce module facultatif, les élèves arrivent sans maison et le personnel peut organiser sa propre cérémonie.

Ajoute `sb-sorting` après `sb-school`. Il faut `sb-core`, `sb-ui` et `sb-school`.

## La Répartition

- `"random"` — Au hasard par défaut.
- `"quiz"` — Les réponses déterminent la maison, révélée à la fin.
- `"choice"` — L’élève choisit.
- `"off"` — Désactive la Répartition sans supprimer le dossier.

- `"creation"` — À la [création du personnage](/modules/sb-characters) par défaut.
- `"arrival"` — À l’arrivée, après un message, avec `/sort`.

Avec `/newchar`, le Choixpeau décide sans poser de questions. Il retrouve aussi la maison des diplômés créés avec `allowMatureStudents`. Chaque affectation passe par `sb-school` et déclenche `player:sorted`.

## Répartition en jeu

Tout personnage sans maison peut taper `/sort`. Le serveur décide. Si le choix est libre, `/sort ravenclaw` marche aussi.

### À l’écran

Une coche indique une quantité suffisante. Achète le reste et reviens avec `/sort`. Mets le Choixpeau ou sélectionne une bannière, lis les qualités et confirme. Réponds par clic ou avec **1–6**. Reviens en arrière avant la dernière réponse. Utilise **Tab** et **Entrée**. **Échap** ferme sans annuler le verdict.

<figure>
  <img src="/img/sitting-supplies.webp" alt="Fournitures scolaires" loading="lazy">
  <figcaption>Fournitures scolaires</figcaption>
</figure>

<figure>
  <img src="/img/sitting-choice.webp" alt="Choisis ta maison" loading="lazy">
  <figcaption>Choisis ta maison</figcaption>
</figure>

<figure>
  <img src="/img/sitting-question.webp" alt="Réponds aux questions du Choixpeau pour découvrir ta maison." loading="lazy">
  <figcaption>Réponds aux questions du Choixpeau pour découvrir ta maison.</figcaption>
</figure>

## Questions du Choixpeau

Le premier démarrage crée huit questions dans `config/questions.json`.

```json
{
  "id": "table",
  "question": "Quatre objets sont posés sur une table. Lequel prends-tu ?",
  "answers": [
    { "text": "Une épée à la lame ébréchée", "houses": { "Gryffindor": 1 } },
    { "text": "Une miche encore chaude, assez pour partager", "houses": { "Hufflepuff": 1 } },
    { "text": "Un livre sans titre", "houses": { "Ravenclaw": 1 } },
    { "text": "Un anneau d'argent qui te va parfaitement", "houses": { "Slytherin": 1 } }
  ]
}
```

Chaque `id` est unique (minuscules, chiffres et tiret bas). Prévois 2 à 6 réponses. Chacune peut favoriser plusieurs maisons, par exemple `{"Gryffindor":2,"Slytherin":1}`. Le meilleur score gagne, avec tirage au sort en cas d’égalité.

Seul le serveur connaît les points. Si une maison ne marque jamais, le démarrage échoue et la nomme. Ajoute autant de questions que tu veux. Les huit premières existent en douze langues. Tes textes restent tels quels.

## Les fournitures d’abord

Active `supplies.required` pour imposer les achats.

```json
"supplies": {
  "required": true,
  "items": [
    { "item": "quill", "count": 1 },
    { "item": "parchment", "count": 3 },
    { "item": "ink_bottle", "count": 1 }
  ]
}
```

Le journal annonce le passage à `arrival` car la besace est indisponible à la création. Chaque arrivée sans maison rappelle les achats manquants. Le Choixpeau ne prélève rien.

Choisis des [objets enregistrés](/reference/config#items-json). Le journal signale les noms inconnus. La papeterie de [sb-shops](/modules/sb-shops) propose plume, parchemin et encre. [Place](/guide/setting-up-locations) la boutique près d’un point d’apparition, faute de salle commune.

## Configuration

`config/sorting.json` · `config/questions.json`

- `mode = "random"` — Hasard, questions, choix ou arrêt.
- `when = "creation"` — Création ou arrivée.
- `quiz.questions = 6` — Questions tirées au sort par séance, 0 pour toutes.
- `quiz.shuffle = true` — Mélange questions et réponses.
- `supplies.required = false` — Exige les fournitures à l’arrivée.
- `supplies.items` (`quill`, `parchment`, `ink_bottle`) — Une plume, un parchemin et un encrier. Ignoré si facultatif.

## Commandes

- `/sort` — Ouvre la Répartition sans maison. En choix libre, accepte `/sort <house>`.
- `/supplies` — Tout le monde peut consulter la liste et ses quantités.
- `/sortplayer <id> <house>` — Le personnel attribue ou change la maison.

## Mise à jour depuis 0.2.38 ou avant

Copie `sb-sorting` dans `resources` et inscris-le après `sb-school`. Au premier lancement, il reprend `sorting` et `sortingQuiz` de `sb-school/config/school.json` et les questions de `sb-school/config/sorting.json`. Le mode `staff` devient `off`. Vérifie le journal.

Seuls les deux nouveaux fichiers comptent ensuite. Supprime les anciennes questions et options. Sans module, les élèves arrivent sans maison. Retirer les anciennes options supprime cet avertissement.

```
[sb-school] school.json still has "sorting": "random", but the Sorting Hat is its own resource now: sb-sorting. It isn't running, so new students arrive unsorted and staff sort them with /sortplayer <id> <house>. ...
```

## Ta propre cérémonie

Omets le module ou choisis `off`. Chaque chargement sans maison déclenche `player:needsSorting`. `getSchool().sort(player, house)` règle aussi la maison du jeu et déclenche `player:sorted`.

```ts
import { getSchool, waitForSpellBox } from '@spellbox/sdk';

waitForSpellBox().then((sb) => {
  sb.on('player:needsSorting', (player) => {
    player.notify('Première année, rendez-vous à huit heures dans la Grande Salle pour la Répartition.', 'info');
  });

  sb.commands.register('sorthat', { help: '/sorthat <id> <house>', permission: 'school.teach' }, (_staff, args, source) => {
    const student = sb.getPlayer(Number(args[0]));
    const house = ['Gryffindor', 'Hufflepuff', 'Ravenclaw', 'Slytherin'].find((h) => h.toLowerCase() === args[1]?.toLowerCase());
    if (!student || !house) return sb.sendChat(source, '/sorthat <id> <house>');
    const result = getSchool()?.sort(student, house as 'Gryffindor');
    if (result && !result.ok) sb.sendChat(source, result.reason);
  });
});
```

Le créateur annonce un professeur. Utilise `sb.characters.setOption('sorting', 'arrival')` pour annoncer le Choixpeau.

## Pour les développeurs

`getSorting()` renvoie l’interface ou `undefined` sans le module.

```ts
import { getSorting } from '@spellbox/sdk';

const sorting = getSorting();
sorting?.mode();                // 'random' | 'quiz' | 'choice' | 'off'
sorting?.when();                // 'creation' | 'arrival'
sorting?.supplies(player);      // [{ item, label, need, have }] | []
sorting?.hasSupplies(player);   // boolean
sorting?.open(player);          // /sort → Result
```

Utilise `hasSupplies` en boutique et `open` sur un tabouret via [sb-3rdeye](/modules/sb-3rdeye). Aucun événement propre. Écoute [player:sorted](/reference/events#school).

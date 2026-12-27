---
source: 2ce8184ddc
---

# sb-school

<div class="api-meta"><span class="tag server">Serveur</span><span class="tag client">Client</span></div>

Poudlard. Chaque nouveau personnage arrive en première année et passe la Répartition. À partir de là, c’est une vraie journée d’école qui vit toute seule : des cloches, des cours dans de vraies salles de classe, le déjeuner dans la Grande Salle, le couvre-feu dans ta salle commune. En chemin, les élèves récoltent des sorts, des points de maison, des BUSE et des ASPIC, puis ils obtiennent leur diplôme et entrent dans la vie d’adulte.

L’école, c’est le premier chapitre, pas tout le livre. D’origine, un élève fait ses sept années en 8 à 10 heures de jeu environ, soit un jour ou deux pour la plupart des gens. Tout ce rythme se règle dans la config.

Les résultats d’examen restent avec le personnage dans son [dossier de Poudlard](#hogwarts-records), donc les [métiers](/core/jobs-and-gangs#requirements) peuvent les exiger et les employeurs peuvent les consulter. Le Bureau des Aurors veut des ASPIC corrects.

::: tip Pas d’école sur ton serveur ?
Laisse cette ressource de côté et mets `characters.startingStage` à `"graduate"` dans le `core.json` de `sb-core`. Tout le monde commence adulte.
:::

## Les questions du Choixpeau

Par défaut, le Choixpeau décide seul (`"sorting": "random"`). Mets `"sorting": "quiz"` dans `school.json` pour qu’il pose d’abord quelques questions dans l’éditeur de personnage. Il annonce ensuite la maison qui correspond le mieux aux réponses. C’est seulement à ce moment que les joueurs découvrent leur maison.

Les questions se trouvent dans `config/sorting.json`. Au premier démarrage, le jeu crée ce fichier avec huit questions pour commencer. En voici une.

```json
{
  "id": "table",
  "question": "Four things sit on a table. Which do you reach for?",
  "answers": [
    { "text": "A sword with a nicked blade", "houses": { "Gryffindor": 1 } },
    { "text": "A warm loaf, enough to share", "houses": { "Hufflepuff": 1 } },
    { "text": "A book with no title", "houses": { "Ravenclaw": 1 } },
    { "text": "A silver ring that fits perfectly", "houses": { "Slytherin": 1 } }
  ]
}
```

- `id` est un nom court et unique que tu choisis. Tu peux utiliser des lettres minuscules, des chiffres et `_`.
- `answers` accepte de 2 à 6 réponses. Dans `houses`, tu indiques combien de points la réponse rapporte à chaque maison. Une réponse peut favoriser deux maisons, par exemple `{ "Gryffindor": 2, "Slytherin": 1 }`.
- La maison qui a le plus de points à la fin l’emporte. Si deux maisons arrivent à égalité en tête, le Choixpeau les départage.

Le réglage `sortingQuiz.questions` dans `school.json` indique combien de questions reçoit chaque nouveau personnage (6 par défaut). Le Choixpeau les tire au hasard dans le fichier, donc deux joueurs ont rarement le même questionnaire. Écris autant de questions que tu veux.

Quelques détails à garder en tête.

- Le serveur compte les points. La page reçoit uniquement les questions et les réponses, sans savoir quelle maison chaque réponse favorise. Le personnage rejoint la maison annoncée par le Choixpeau.
- Si aucune réponse de ton fichier ne rapporte de points à une maison, sb-school refuse de démarrer et te dit de quelle maison il s’agit. Elle ne risque donc pas de rester vide sans que tu t’en aperçoives.
- Les questions fournies existent dans les douze langues. Si tu réécris une question, elle s’affiche telle que tu l’as écrite.
- Les diplômés créés avec `allowMatureStudents` répondent aussi aux questions. C’est ainsi que le Choixpeau se rappelle à quelle maison ils appartenaient.
- Si tu crées un personnage sans passer par l’éditeur (avec `/newchar` dans le chat), le Choixpeau saute les questions et décide seul.

## La journée d’école

Une journée d’école est un cycle de blocs qui se répète en boucle, donc peu importe quand quelqu’un se connecte, il y a toujours un cours qui arrive. La journée par défaut dure 4 heures :

| Bloc | Temps réel | Heure du jeu | Grande Salle |
| --- | --- | --- | --- |
| 5 cours de 15 min | 75 min | 08:00 à 12:00 | petit-déjeuner |
| Déjeuner | 30 min | 12:00 à 13:00 | déjeuner |
| 5 cours de 15 min | 75 min | 13:00 à 17:00 | assiettes sorties |
| Temps libre | 30 min | 17:00 à 21:00 | dîner |
| Couvre-feu | 30 min | 21:00 à 08:00 | débarrassée |

L’horloge du jeu suit. ArcaneMP laisse le serveur gérer le soleil, donc les cours du matin ont lieu en plein jour et le couvre-feu tombe vraiment la nuit, pour tout le monde. Les tables de la Grande Salle sont dressées en conséquence. Comme la journée dure 4 heures, elle s’aligne sur l’horloge réelle : une nouvelle journée commence à minuit, à 4 h, à 8 h et ainsi de suite (décale ça avec `day.startsAt`).

::: warning L’horloge du jeu est la même pour tout le serveur
Les adultes à Pré-au-Lard voient le même soleil que les élèves. Si tu préfères gérer ton propre jour et ta propre nuit, mets `day.syncGameClock` à `false`.
:::

Sous la bourse du HUD, les élèves voient l’activité avec un décompte. D’abord le cours et sa salle (« commence dans », puis « encore »), puis Déjeuner, Temps libre ou Couvre-feu. La carte indique « Direction la salle de Sortilèges » puis « À ta place » avec le sujet du cours. Pendant une heure creuse ou le temps libre, elle indique la suite selon l’horloge du château (« Ensuite : Potions à 14:00 »). Tout le monde voit l’heure près de sa position. Les deux viennent de `sb-school` via [`player.ui.track`](/api/player#player-ui-track) et l’horloge de sb-ui.

### Les groupes

Des centaines d’élèves ne tiennent pas tous dans une seule salle de Sortilèges, donc chaque année est divisée en **groupes** selon les associations de maisons classiques : Gryffondor avec Serpentard, Poufsouffle avec Serdaigle. Ça fait 14 groupes sur les sept années. Change les associations dans `day.pairings` ; une maison laissée hors de toutes les paires a un groupe à elle seule.

À chaque créneau de cours, l’emploi du temps fait tourner chaque année entre ses matières. Une salle de classe accueille une année à la fois, et par défaut les deux moitiés d’une année la partagent (`day.sectionsPerRoom: 2`), comme dans les livres. Si aucune salle n’est libre pour une année, ce groupe a une heure libre : le bon moment pour aller à la bibliothèque.

`/timetable` affiche ta section, l’heure du jeu et tes prochains cours. Le signe » indique le créneau actuel.

### Les cours tournent tout seuls

Quand la cloche sonne, chaque élève qui a cours apprend où il a lieu et on lui montre le chemin. Les 3 premières minutes servent à marcher (`day.walkMinutes`). Ensuite le cours commence, les répliques du professeur s’affichent au fil du cours (`theory` dans `subjects.json`), et à la fin, tous ceux qui sont restés reçoivent leurs points de maison et la leçon.

Personne n’a besoin d’être en ligne pour enseigner. Quand un professeur *est* en ligne, il peut prendre en main n’importe quel cours (voir [Professeurs](#professors)).

Désactive les cours automatiques avec `day.autoLessons: false` si tu ne veux des cours que quand le staff les donne. Désactive toute la journée d’école avec `day.enabled: false` et tu reviens aux cours donnés par le staff, plus les extras fixes de `timetable`.

### Être dans la salle

Chaque matière a un **lieu** : une salle de classe, la serre numéro trois, le terrain de Quidditch pour le Vol, le sommet de la tour d’Astronomie. Un élève qui se trouve dans ce lieu pendant son cours est marqué présent automatiquement. Rien à taper.

- **En retard :** arrive plus de 2 minutes après le début du cours (`classes.lateAfterMinutes`) et tu es marqué en retard. Pas de points de présence par défaut (`classes.latePoints`).
- **Partir tôt :** un élève doit passer la plus grande partie du cours dans la salle (`classes.minPresence`, 60 %), sinon ça ne compte pas.
- **Cours complets :** un cours accueille 40 élèves (`classes.seats`). Les suivants sont envoyés à la bibliothèque pour rattraper.

`/attend` marche toujours aussi. Il faut être dans la salle pour l’utiliser (`classes.attendInRoom`).

### Le déjeuner et le couvre-feu

Au déjeuner, les élèves sont dirigés vers la Grande Salle. Au couvre-feu, ils sont renvoyés dans leur salle commune. Au bout de cinq minutes (`curfew.graceMinutes`), tous ceux qui traînent encore dans les couloirs sont **hors du lit**. Les préfets et le staff voient qui avec `/outofbed`, et c’est à eux de décider de la suite. Règle `curfew.autoPoints` si tu préfères que le château retire des points tout seul.

L’Astronomie a lieu la nuit au début du couvre-feu, une année par nuit à tour de rôle. À la sortie, les élèves ont le délai de grâce et l’itinéraire vers leur salle commune avant de compter comme hors du lit.

## Trouver le chemin du cours

À chaque cloche, un élève reçoit le **chemin doré de quête** du jeu lui-même jusqu’à sa prochaine salle de classe, sur la carte et la minicarte, avec un marqueur et la distance sur la boussole. Il disparaît une fois l’élève arrivé.

- `/nextclass` dit ce qui vient ensuite et affiche le chemin.
- `/nextclass library`, `/nextclass great_hall` ou `/nextclass common` mène à ces endroits.
- `/nextclass off` désactive les chemins automatiques pour cet élève ; `/nextclass on` les remet.
- `/pointme` lance le sortilège des Quatre-Points : la baguette indique de quel côté tourner, à quelle distance c’est, et combien d’étages il faut monter ou descendre.

Si le jeu refuse un jour de dessiner un chemin, l’élève reçoit les indications de Pointe au Nord à la place.

## Préparer les salles de classe

La plupart du temps, tu n’as rien à faire. Chaque salle de classe et les quatre salles communes sont déjà placées dans `config/places.json`, grâce aux données des pièces du jeu lui-même : un point dans chaque salle vers lequel mène le chemin, et la vraie forme de la pièce, donc « en cours » et « au lit » veulent dire entre les murs, pas près d’un point sur la carte.

Deux lieux ne sont pas dans ces données : la **Grande Salle** et la **Bibliothèque**. Mets-toi au milieu de chacune en jeu et tape

```
/place set great_hall
/place set library 25
```

Ça enregistre ta position dans `config/places.json` immédiatement. Le nombre est un rayon en mètres. Si le jeu a son propre nom pour l’endroit où tu te trouves, il est enregistré aussi, et toute personne que le jeu place dans cette pièce compte comme à l’intérieur, quel que soit le rayon.

| Id du lieu | Où | Déjà placé |
| --- | --- | --- |
| un id de matière (`charms`, `defence`, `transfiguration`, `potions`, `herbology`, `history_of_magic`, `flying`, `astronomy`, `care_of_magical_creatures`, `arithmancy`, `divination`) | la salle de classe de cette matière | oui |
| `great_hall` | le déjeuner | non, utilise `/place set` |
| `library` | `/study`, et l’entraînement | non, utilise `/place set` |
| `common_gryffindor`, `common_hufflepuff`, `common_ravenclaw`, `common_slytherin` | le couvre-feu | oui |

### Déplacer un cours ailleurs

- `/place set <id> [radius]` le place là où tu te tiens.
- `/place use <id> <game room>` le fait pointer vers une autre pièce du jeu, comme `/place use arithmancy HOG_Class_MuggleStudies`.
- `/place rooms [filter]` liste les pièces du jeu : chaque salle de classe (Alchimie, Étude des Moldus, Musique, Appréciation de l’art et Retenue comprises), leurs portes, l’endroit où se tient chaque professeur, et les salles communes. `/place rooms class` affine la liste.
- `/place clear <id>` le remet dans la pièce d’origine du jeu (ou efface la Grande Salle et la Bibliothèque).
- `/place list` montre chaque lieu et ce qu’il utilise.
- `/place here` te dit dans quels lieux tu te trouves.

Il te faut la permission `school.places`. Les admins et les directeurs l’ont via `school.*`.

Tu fais déjà tourner un serveur avec un `places.json` d’une ancienne version ? sb-school remplit les pièces du jeu pour chaque lieu que personne n’avait réglé, et laisse tranquilles ceux que tu as réglés. Rien à supprimer.

### Utiliser /getloc à la place

Tu préfères modifier le fichier ? `/getloc` (de [`sb-admin`](/modules/sb-admin)) copie ta position dans le presse-papiers exactement au format qu’utilise `places.json`. Colle-la dans l’entrée du lieu, et retire son `volume` s’il en a un (un lieu avec un `volume` compte tous ceux qui sont dans cette boîte, pas autour de la position) :

```json
"charms": {
  "label": "the Charms Classroom",
  "position": { "x": 123456, "y": -98765, "z": -4321 }, "yaw": 90,
  "radius": 12,
  "region": ""
}
```

Redémarre `sb-school` pour qu’il prenne le fichier en compte.

## Apprendre des sorts

Chaque sort appartient à la matière où il est enseigné, dans l’année où on l’apprend d’habitude. Lumos et Wingardium Leviosa, c’est Sortilèges en première année, Expelliarmus, Défense en deuxième année, Evanesco, Métamorphose en cinquième année. Spell-Box refuse de démarrer si un même sort est enseigné dans deux matières.

En apprendre un se fait en deux étapes :

1. **La théorie.** Suis le cours en classe. À la fin, tu as la théorie.
2. **La pratique.** La leçon de tracé de baguette du jeu apparaît. Trace-la correctement et tu connais le sort. Tu la rates ? Réessaie plus tard avec `/practice`, dans cette salle de classe ou à la bibliothèque.

Les cours sans sort (la plupart de Potions et de Botanique, par exemple) sont validés avec la théorie seule. Pour les sorts qui n’ont pas de leçon de baguette dans le jeu, la pratique est une courte barre « entraînement » à la place.

Tu as raté un cours ? `/study <subject>` à la bibliothèque te fait réviser ta prochaine leçon dans cette matière. Ça prend 3 minutes, ne rapporte aucun point de maison et a un délai d’attente (`learning.studyMinutes`, `learning.studyCooldownMinutes`). Ensuite, entraîne-toi normalement.

Un cours automatique enseigne toujours à chaque élève *sa propre* prochaine leçon, y compris celles des années précédentes. Personne ne reste coincé à la traîne.

Désactive la pratique avec `learning.practice: false` et la théorie seule apprend le sort.

## Passer d’une année à l’autre

Avec `progression.mode: "auto"` (par défaut), tu passes à l’année suivante après 4 cours dans l’année (`progression.classesPerYear`). Après chaque cours et via `/school`, tu vois ta progression (« 2 cours sur 4 faits en 3e année. »). Voici la suite.

- À la fin de la **cinquième année**, il passe ses **BUSE**, et à la fin de la **septième année**, ses **ASPIC**, dans chaque matière qu’il suit. La note dépend de la part de la matière qu’il maîtrise : 90 % de ses leçons donne un O, 70 % un E, 50 % un A, et ainsi de suite jusqu’à T. Une note déjà donnée par un professeur avec `/exam` est conservée. Les résultats arrivent par hibou. (`progression.autoExams`)
- Après la septième année, il **obtient son diplôme** automatiquement, à condition de respecter les règles de `graduation` (`progression.autoGraduate`).
- À partir de la cinquième année, un élève qui en a assez peut taper `/leaveschool` et passer directement à la vie d’adulte, sans ASPIC (`progression.leaveFromYear`, `0` pour le désactiver).

Mets `progression.mode` à `"staff"` et seul `/advanceyear` fait passer les élèves à l’année suivante, à l’ancienne.

## Professeurs

Un professeur, c’est quelqu’un qui a le rôle `professor` (depuis la console du serveur : `sbadmin role add <SB-id> professor`). Ça donne `/class`, `/points`, `/passlesson` et `/exam`.

Un professeur peut donner un cours quand il veut :

1. `/class start charms lumos` ouvre le cours de Sortilèges, avec la leçon de Lumos. Si le cours automatique de Sortilèges de l’emploi du temps a lieu en ce moment, le professeur le prend en main et les élèves déjà assis le restent. Chaque élève qui suit Sortilèges est prévenu et on lui montre le chemin.
2. Les élèves dans la salle de classe sont assis à leur arrivée, ou tapent `/attend`.
3. `/class end charms pass` termine le cours. Tous ceux qui sont restés reçoivent des points de présence. Avec `pass`, ils ont eu la théorie, donc les leçons de sort passent à la pratique et les autres sont validées. Laisse `pass` de côté pour un cours où personne n’y est vraiment arrivé.

`/class list` montre ce qui est en cours, cours automatiques compris. Si le professeur se déconnecte en plein cours, son cours se ferme simplement.

Pendant les cours de Défense qui enseignent un sort, la table de duel sort du sol de la salle de classe (`day.duelingTable`).

## Les dossiers de Poudlard

Chaque personnage garde son dossier de Poudlard à vie : sa maison, jusqu’où il est allé, ses BUSE, ses ASPIC, les sorts maîtrisés et les cours suivis. Il est stocké dans la base de données, donc on peut le consulter même quand le personnage est hors ligne.

- `/transcript <id>` sort le dossier de quelqu’un. Ça marche pour le staff, le patron de n’importe quel métier, et toute personne en service dans un métier listé dans `transcripts.readers` (le Bureau des Aurors, la Brigade de police magique et le Ministère par défaut). Le dossier s’affiche sur une fiche et dans le chat, et le personnage est prévenu que quelqu’un l’a demandé (`transcripts.notify`).
- `/showrecord <id>` tend ton propre dossier à quelqu’un, pour un entretien d’embauche.

`<id>` est un numéro de session, un identifiant Spell-Box ou un identifiant de citoyen (pour quelqu’un qui est hors ligne).

## Les sabliers

Les quatre sabliers géants du hall d’entrée montrent à tous les points des maisons du serveur. Une rafale de points (quarante élèves en fin de cours) anime une fois les sabliers et donne une écriture par maison. Par défaut, seuls les points de Spell-Box comptent. Règle `hourglasses.gameAwards` sur `"count"` pour accepter aussi les points du jeu, par exemple ceux d’une quête solo.

Quand un trimestre se termine avec un vainqueur clair, ses bannières sont hissées dans la Grande Salle.

## La Coupe des Quatre Maisons

Les points s’additionnent au fil d’un trimestre. Quand le trimestre est fini, quelqu’un qui a `school.housecup` (le directeur ou un admin) tape `/housecup end`. Le vainqueur est annoncé à tout le monde en ligne, le résultat est enregistré, les sabliers se vident et chaque maison repart de zéro.

`/housecup` montre le classement de ce trimestre et les derniers vainqueurs.

## Les préfets

Donne à un élève le rôle scolaire `prefect` :

```
/schoolrole <id> add prefect
```

Les préfets peuvent donner ou retirer quelques points avec `/prefect` (jamais à eux-mêmes, bien essayé), donner des retenues et vérifier `/outofbed` au couvre-feu. Seul le staff peut lever une retenue.

## Les matières et les leçons

`config/subjects.json` contient les cours : quelles années les suivent, s’ils sont obligatoires (tout le monde y est inscrit), s’ils n’ont lieu que la nuit, et les leçons de chacun.

```json
"charms": {
  "label": "Charms",
  "years": [1, 2, 3, 4, 5, 6, 7],
  "core": true,
  "lessons": [
    {
      "id": "lumos", "label": "Wand-Lighting Charm", "year": 1, "grantsSpell": "Lumos",
      "theory": ["Wands up, everyone. A clear, steady voice: Lumos.", "And to put it out again, Nox. Lovely."]
    }
  ]
}
```

- `grantsSpell` est le sort qu’enseigne la leçon, via [`sb-spells`](/modules/sb-spells), sous le nom que lui donne le jeu.
- `theory`, c’est ce que dit le professeur pendant un cours automatique, une ligne à la fois (jusqu’à trois).
- `"night": true` sur une matière veut dire qu’elle n’est enseignée que pendant le couvre-feu (l’Astronomie).

D’origine, tu as Sortilèges, Défense contre les forces du Mal, Métamorphose, Potions, Botanique, Histoire de la magie, Vol, Astronomie, et les options Soins aux créatures magiques, Arithmancie et Divination. Les options s’ouvrent en troisième année et les élèves les choisissent avec `/enroll`. Ajoute une matière et donne-lui un lieu dans `places.json` (ou avec `/place set` ou `/place use`).

Les ids des matières sont ceux qu’utilisent les métiers dans leurs conditions, donc `"newts": { "defence": "E" }` désigne la matière `defence`.

## Config

`config/school.json` :

| Réglage | Par défaut | Ce qu’il fait |
| --- | --- | --- |
| `sorting` | `"random"` | `random` : le Choixpeau décide à la création. `quiz` : le Choixpeau pose [ses questions](#the-sorting-hat-s-questions) dans l’éditeur et décide en fonction des réponses. `choice` : les joueurs choisissent dans l’éditeur. `staff` : un professeur les répartit avec `/sortplayer`. |
| `sortingQuiz.questions` | `6` | Avec `quiz`, nombre de questions tirées au hasard dans `sorting.json` pour chaque nouveau personnage. Avec `0`, le Choixpeau les pose toutes. |
| `sortingQuiz.shuffle` | `true` | Avec `quiz`, les questions et les réponses changent d’ordre à chaque fois. |
| `allowMatureStudents` | `false` | Permet aux nouveaux personnages de sauter l’école et de commencer diplômés. |
| `studentAllowance` | `"5s"` | L’argent de poche des élèves... |
| `allowanceMinutes` | `15` | ...versé à cette fréquence. |
| `graduation.minYear` | `7` | L’année à atteindre pour être diplômé. |
| `graduation.minNewtPasses` | `0` | Le nombre d’ASPIC réussis nécessaires pour être diplômé. |
| `progression.mode` | `"auto"` | `auto` : les élèves passent à l’année suivante tout seuls. `staff` : uniquement avec `/advanceyear`. |
| `progression.classesPerYear` | `4` | Les cours qu’un élève suit avant de passer à l’année suivante. |
| `progression.autoExams` | `true` | Note les BUSE et les ASPIC selon les leçons maîtrisées. |
| `progression.autoGraduate` | `true` | Diplôme automatique après la septième année. |
| `progression.leaveFromYear` | `5` | L’année à partir de laquelle `/leaveschool` fonctionne. `0` le désactive. |
| `maxPointsPerAward` | `50` | Le maximum de points qu’un seul `/points` peut donner ou retirer. |
| `day.enabled` | `true` | Le cycle de la journée d’école. Désactivé : des cours seulement quand le staff les donne. |
| `day.classMinutes` | `15` | Un créneau de cours, d’une cloche à l’autre. |
| `day.walkMinutes` | `3` | Le temps de marche après la cloche, avant le début du cours. |
| `day.blocks` | voir plus haut | Les blocs de la journée, dans l’ordre. `{ "type": "classes", "count": 5, "from": "08:00", "meal": "breakfast" }` ou `{ "type": "lunch" \| "free" \| "curfew", "minutes": 30, "from": "12:00" }`. `from` est l’heure du jeu à laquelle le bloc commence. |
| `day.startsAt` | `"00:00"` | L’heure réelle à laquelle un cycle commence. |
| `day.syncGameClock` | `true` | Pilote l’horloge du jeu et les tables de la Grande Salle d’après la journée d’école. |
| `day.pairings` | G+S, H+R | Les maisons qui partagent leurs cours. |
| `day.sectionsPerRoom` | `2` | Les groupes (de la même année) qu’une salle de classe accueille en même temps. |
| `day.autoLessons` | `true` | Les cours se déroulent tout seuls quand aucun professeur ne les prend. |
| `day.duelingTable` | `true` | Fait sortir la table de duel pendant les cours de sorts de Défense. |
| `timetable` | `[]` | Des cours en plus à heures fixes, à l’heure locale du serveur. |
| `classes.attendancePoints` | `5` | Les points de maison pour chaque élève qui reste jusqu’à la fin. |
| `classes.latePoints` | `0` | Les points pour une arrivée en retard à la place. Un nombre négatif en retire. |
| `classes.lateAfterMinutes` | `2` | Les minutes de cours après lesquelles une arrivée est en retard. |
| `classes.minPresence` | `0.6` | La part du cours qu’un élève doit passer dans la salle. |
| `classes.seats` | `40` | Le nombre d’élèves par cours. `0`, c’est sans limite. |
| `classes.attendInRoom` | `true` | `/attend` ne marche que dans la salle de classe (une fois qu’elle est réglée). |
| `classes.reminderMinutes` | `5` | Le rappel avant un cours fixe de `timetable`. `0` le désactive. |
| `learning.practice` | `true` | Les sorts demandent de l’entraînement après la théorie. |
| `learning.practiceCooldownSeconds` | `60` | Le temps entre deux essais d’entraînement. |
| `learning.studyMinutes` | `3` | La durée de `/study`. |
| `learning.studyCooldownMinutes` | `20` | Le temps entre deux séances de `/study`. |
| `guidance.auto` | `true` | Les élèves reçoivent le chemin doré à chaque cloche, au déjeuner et au couvre-feu. |
| `curfew.graceMinutes` | `5` | Les minutes de couvre-feu avant que quelqu’un soit hors du lit. |
| `curfew.autoPoints` | `0` | Les points que le château retire pour être hors du lit, une fois par nuit. `0` laisse ça aux préfets. |
| `hourglasses.enabled` | `true` | Les sabliers du hall de réception suivent les points du serveur. |
| `hourglasses.gameAwards` | `"refuse"` | `refuse` ou `count` les points distribués par le jeu lui-même. |
| `transcripts.readers` | `["auror", "mlep", "ministry"]` | Les métiers qui peuvent faire `/transcript` sur n’importe qui quand ils sont en service. Les patrons de n’importe quel métier le peuvent aussi. |
| `transcripts.notify` | `true` | Prévient le personnage quand son dossier est consulté. |
| `prefects.roles` | `["prefect", "head_student"]` | Les rôles scolaires qui comptent comme préfets. |
| `prefects.maxPoints` | `5` | Le maximum de points qu’un préfet peut donner ou retirer d’un coup. |

Un extra fixe de l’emploi du temps ressemble à ça. Ajoute `years` pour un cours que seules certaines années suivent :

```json
{ "day": "saturday", "time": "18:00", "subject": "flying", "room": "the Quidditch pitch", "years": [1] }
```

`config/places.json` contient les [lieux](#setting-up-the-classrooms) : `label`, `position` (ou `null`), `yaw`, `radius` en mètres, `region`, le nom de la pièce dans le jeu, et `volume`, la forme de la pièce (les salles de classe et les salles communes sont livrées avec les deux).

## Commandes

| Commande | Qui |
| --- | --- |
| `/school` | Élèves : ton dossier, ce qui est prêt à être pratiqué, et les cours suivis. |
| `/timetable` | L’heure à Poudlard, ton groupe et tes prochains cours. |
| `/nextclass [off\|on\|<place>]` | Élèves : le chemin doré vers ton prochain cours (ou un lieu). |
| `/pointme` | Élèves : dans quelle direction est ton prochain cours. |
| `/attend [subject]` | Élèves : prendre ta place dans un cours en cours. |
| `/practice [spell]` | Élèves : t’entraîner à un sort dont tu as eu la théorie. |
| `/study <subject>` | Élèves : rattraper une leçon à la bibliothèque. |
| `/leaveschool confirm` | Élèves, à partir de la cinquième année : quitter Poudlard plus tôt. |
| `/subjects`, `/enroll <subject>` | Élèves : voir les cours et s’y inscrire. |
| `/sort <house>` | Élèves, seulement avec `"sorting": "choice"`. |
| `/showrecord <id>` | Tout le monde : tendre ton dossier de Poudlard à quelqu’un. |
| `/transcript <id>` | Le staff, les patrons de métier, et les `transcripts.readers` en service. |
| `/outofbed` | Les préfets et `school.teach` : qui est dehors après le couvre-feu. |
| `/housepoints` | Tout le monde : le classement. |
| `/housecup` | Tout le monde : le classement de ce trimestre et les anciens vainqueurs. |
| `/prefect <id> <+/-n> <reason>` | Les préfets. |
| `/detention <id> <reason>` | Les préfets et `school.teach`. |
| `/detention clear <id>` | `school.teach` |
| `/class start <subject> [lesson]`, `/class end <subject> [pass]`, `/class list` | `school.teach` |
| `/points <id> <+/-n> <reason>` | `school.points` |
| `/passlesson <id> <subject> <lesson>` | `school.teach` |
| `/exam <id> owl\|newt <subject> <grade>` | `school.exam` |
| `/advanceyear <id>`, `/graduate <id>` | `school.teach` |
| `/sortplayer <id> <house>` | `school.teach` |
| `/schoolrole <id> add\|remove <role>` | `school.teach` |
| `/place set <id> [radius]`, `/place clear <id>`, `/place list`, `/place here` | `school.places` |
| `/housecup end` | `school.housecup` |

`<id>` est un numéro de session (avec `/id`) ou un identifiant Spell-Box.

## Pour les développeurs

```ts
import { getSchool } from '@spellbox/sdk';

const school = getSchool();
school?.awardPoints(player, 10, 'won the duelling club');
school?.guide(player, 'next');            // the gold route to their next class
const record = await school?.transcript(citizenId);
```

Il déclenche `player:sorted`, `player:lessonPassed`, `player:examRecorded`, `player:yearAdvanced`, `player:graduated`, `school:classStarted`, `school:classEnded` et `school:houseCupWon` sur le bus partagé.

La journée d’école, les prochains cours, les chemins, les lieux et les dossiers sont aussi dans l’API, donc tu pourrais construire par-dessus un vrai écran d’emploi du temps, un bureau des archives du Ministère ou une salle des trophées. Tout est sur la [page de l’API de l’école](/api/school).

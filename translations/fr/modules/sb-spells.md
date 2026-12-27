---
source: b723fe07b2
---

# sb-spells

<div class="api-meta"><span class="tag server">Serveur</span><span class="tag client">Client</span></div>

Garde la trace des sorts que connaît chaque personnage. Les élèves apprennent les sorts dans [`sb-school`](/modules/sb-school#learning-spells) : la théorie en cours, puis la pratique avec la leçon de tracé de baguette du jeu lui-même. Réussis la pratique et le sort est à toi. Les sorts accordés autrement (`/teachspell`, ton propre code) lancent la leçon du jeu quand ils sont appris, pour les sorts où ArcaneMP en a une.

N’importe quoi d’autre peut aussi apprendre des sorts : un livre, une quête, un précepteur louche à Pré-au-Lard.

```ts
import { getSpells } from '@spellbox/sdk';

getSpells()?.grant(player, 'Accio');
```

## Le verrouillage des sorts

Par défaut, les personnages ne peuvent lancer que ce qu’ils ont vraiment appris. `sb-spells` utilise pour ça les verrous de sorts du jeu lui-même, donc un sort que tu ne connais pas n’est tout simplement pas là, comme au début du jeu solo.

Un sort retiré se verrouille et disparaît des ensembles de sorts. Le joueur voit « Accio s'est effacé de ta mémoire. » Changer de personnage verrouille les sorts que seul le précédent connaissait. Si le jeu charge encore, le verrouillage intervient dès qu’il est prêt.

Apprendre un sort lance la leçon du jeu. Trois sorts d’un même livre passent à tour de rôle. Pendant une cinématique ou avec un menu ouvert, la leçon attend la fin.

C’est ce qui donne de l’*importance* à l’école. Un première année ne peut vraiment pas lancer Stupéfix tant que personne ne le lui a appris.

## Les noms des sorts

Les sorts sont nommés comme le jeu les nomme : `Lumos`, `Accio`, `Levioso`, `WingardiumLeviosa`, `Reparo`, `Protego`, `Stupefy`, `Expelliarmus`, `PetrificusTotalus`, `Incendio`, `Evanesco`, et ainsi de suite. Utilise les mêmes noms dans `subjects.json`, dans `starterSpells` et dans le code.

Les commandes du staff ignorent la casse. `/teachspell 3 accio` enseigne le même Accio que le cours de Sortilèges, sans doublon.

## Config

`config/spells.json` :

| Réglage | Par défaut | Ce qu’il fait |
| --- | --- | --- |
| `lockSpells` | `true` | Désactive-le pour que tout le monde puisse tout lancer. Les sorts sont quand même suivis. |
| `starterSpells` | `[]` | Les sorts que chaque nouveau personnage connaît déjà, comme `["Lumos"]`. |

## Commandes

| Commande | Qui |
| --- | --- |
| `/spells` | Tout le monde : les sorts que tu connais. |
| `/teachspell <id> <spell>` | `school.teach` |
| `/forgetspell <id> <spell>` | `school.teach` |

## Pour les développeurs

```ts
const spells = getSpells();

spells?.list(player);               // ['Lumos', 'Levioso']
spells?.has(player, 'Accio');       // false
spells?.grant(player, 'Accio');     // true (false if they already knew it)
spells?.grant(player, 'Accio', { lesson: false });  // skip the game's lesson
spells?.revoke(player, 'Accio');
```

Il déclenche `player:spellLearned` et `player:spellForgotten` :

```ts
sb.on('player:spellLearned', (player, spell) => {
  if (spell === 'Expelliarmus') player.notify('The duelling club would like a word.');
});
```

Plus de détails sur la [page de l’API des sorts](/api/spells).

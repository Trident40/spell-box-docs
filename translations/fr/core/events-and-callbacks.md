---
source: 230a000723
---

# Événements, callbacks et pushes

Dans Spell-Box, il y a quatre façons pour du code de parler à d’autre code. Chacune a un seul rôle, donc choisir la bonne est facile.

| Je veux... | Utilise | Sens |
| --- | --- | --- |
| Savoir quand quelque chose s’est passé | Un **événement** | Serveur ↔ serveur, entre ressources |
| Demander quelque chose au serveur depuis le client | Un **callback** | Client → serveur → client |
| Dire quelque chose au client d’un joueur | Un **push** | Serveur → client |
| Laisser les joueurs ou le staff taper quelque chose | Une **commande** | Chat ou console → serveur |

## Les événements

Le bus d’événements partagé permet aux ressources d’entendre parler les unes des autres sans se connaître. Le cœur déclenche des événements quand il arrive quelque chose aux comptes et aux personnages, les modules déclenchent les leurs, et toi, tu peux faire les deux.

```ts
sb.on('player:loaded', (player) => {
  player.notify(`Good to see you, ${player.data.charinfo.firstName}.`);
});

sb.on('player:moneyChanged', (player, account, balance, delta, reason) => { /* ... */ });
sb.on('player:graduated', (player) => { /* sb-school */ });
sb.on('school:houseCupWon', (winners, standings) => { /* sb-school */ });
```

`sb.on` te renvoie une fonction qui arrête l’écoute :

```ts
const stop = sb.on('player:loaded', handler);
stop();
```

Un écouteur qui lève une erreur est enregistré dans les logs et ne casse pas ceux des autres. Ton éditeur complète les noms et type les arguments pour toi. La liste complète est dans la [référence des événements](/reference/events).

### Déclencher les tiens

C’est comme ça que d’autres peuvent construire sur *ta* ressource. Déclenche des événements sur le même bus et préfixe-les avec le nom de ta ressource :

```ts
sb.emit('honeydukes:sold', player, 'sugar_quill', price);

// ...and in someone else's resource
sb.on('honeydukes:sold', (player, item, price) => { /* a loyalty card, maybe */ });
```

## Les callbacks

Quand ton script client ou ta page web a besoin de quelque chose du serveur, il le demande avec un callback et attend la réponse.

Sur le serveur :

```ts
sb.callbacks.register('honeydukes:stock', (player) => {
  return getStock();
});
```

Sur le client :

```ts
import { getSpellBoxClient } from '@spellbox/sdk';

const stock = await getSpellBoxClient().callbacks.trigger('honeydukes:stock');
```

### Ils sont protégés pour toi

Les clients peuvent envoyer tout ce qu’ils veulent, aussi vite qu’ils veulent. Donc chaque callback est :

- **Limité en débit** par joueur et par callback. Cinq par seconde, sauf si tu en décides autrement.
- **Répondu uniquement pour un personnage en jeu.** Ton handler reçoit toujours un vrai `player`.
- **Validé**, si tu lui donnes une fonction `validate`. Fais-le. Elle passe avant ton handler, et ce qu’elle renvoie est ce que ton handler reçoit.

```ts
sb.callbacks.register('honeydukes:buy', (player, item) => buy(player, item), {
  perSecond: 2,
  validate: (input) => {
    if (typeof input !== 'string' || input.length > 40) throw new Error('bad item');
    return input;
  },
});
```

Si un handler lève une erreur, le client reçoit un simple « quelque chose s’est mal passé » et les détails restent dans le log de ton serveur, là où les joueurs ne peuvent pas les lire.

::: danger Ne fais jamais confiance à ce qui arrive
L’entrée d’un callback, c’est ce que le client a bien voulu envoyer. Envoie *ce qu’il veut* (`'sugar_quill'`) et calcule *ce que ça coûte* sur le serveur. N’accepte jamais un prix, un montant ou l’identifiant d’un autre joueur comme un fait.
:::

### Avant le choix d’un personnage

Les écrans qui existent avant qu’un personnage soit en jeu (ton propre choix de personnage, par exemple) utilisent `registerPreLogin`. Le handler reçoit la `source` au lieu d’un joueur :

```ts
sb.callbacks.registerPreLogin('mychars:list', (source) => sb.characters.list(source));
```

## Les pushes

Dans l’autre sens. Pour envoyer quelque chose au client d’un joueur :

```ts
// server
player.push('honeydukes:restocked', { item: 'sugar_quill' });

// client
getSpellBoxClient().on('honeydukes:restocked', ({ item }) => { /* ... */ });
```

Pour un joueur qui n’a pas encore choisi de personnage, il y a `sb.push(source, event, payload)`.

L’ordre de démarrage côté client n’a pas d’importance : si un push arrive avant que quoi que ce soit l’écoute, le dernier reçu pour cet événement est gardé et transmis dès que quelqu’un s’abonne.

Les données du personnage lui-même n’ont pas besoin de push. Elles sont synchronisées automatiquement :

```ts
const client = getSpellBoxClient();
client.getPlayerData();                    // the latest copy, or undefined before one is picked
client.onPlayerData((data) => redraw(data)); // every time it changes
```

## Les commandes

Des commandes de chat pour les joueurs et le staff :

```ts
sb.commands.register('owl', { help: '/owl <message>', graduatesOnly: true }, (player, args, source) => {
  player!.notify(`Your owl flies off with: ${args.join(' ')}`);
});
```

| Option | Ce qu’elle fait |
| --- | --- |
| `help` | La ligne affichée dans `/help`. |
| `permission` | Seuls les comptes avec cette permission peuvent la lancer. |
| `studentsOnly` / `graduatesOnly` | Vérifie l’étape du personnage pour toi. |
| `preLogin` | Marche avant le choix d’un personnage. `player` vaut alors `undefined`. |

Spell-Box fait les vérifications et envoie le message « tu ne peux pas faire ça » avant que ton handler tourne. `/help` liste toutes les commandes qu’un joueur a le droit d’utiliser, toutes ressources confondues.

Et pour la console du serveur :

```ts
sb.console.register('honeydukes', (args) => {
  if (args[0] === 'restock') restock();
});
```

## Demander quelque chose au joueur

Encore une, parce que c’est la partie la plus sympa de l’API. Depuis le serveur, tu peux ouvrir un menu, une zone de texte ou une barre de progression sur l’écran d’un joueur et simplement attendre la réponse avec `await` :

```ts
const choice = await player.ui.menu('The Leaky Cauldron', [
  { label: 'A room for the night', description: '1 Galleon', value: 'room' },
  { label: 'Butterbeer', description: '2 Sickles', value: 'butterbeer' },
]);

const name = await player.ui.input('Name your owl', 'Name');
const finished = await player.ui.progress('Brewing...', 5000);
```

Ce qui revient est fiable :

- Un menu ne te renvoie jamais qu’une `value` que tu as proposée, ou `null` s’il l’a fermé.
- Seules les réponses du joueur à qui tu as demandé comptent.
- S’il se déconnecte, tout se résout en `null` ou `false`.

C’est [`sb-ui`](/modules/sb-ui) qui dessine tout ça. Sur un serveur sans lui, un menu expire à `null` au bout de deux minutes, donc gère toujours le cas « pas de réponse ».

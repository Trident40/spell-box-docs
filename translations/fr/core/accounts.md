---
source: 8f4b31fad1
---

# Comptes et identifiants Spell-Box

Il y a trois identifiants dans Spell-Box et ça vaut le coup de bien les distinguer, parce qu’utiliser le mauvais est l’erreur classique.

| Identifiant | Ressemble à | Appartient à | Dure |
| --- | --- | --- | --- |
| **Identifiant Spell-Box** | `SB-7KQ2MX` | Au compte du joueur | Pour toujours |
| **Numéro de session** | `3` | À un joueur connecté en ce moment | Jusqu’à ce qu’il parte |
| **Citizen id** | `AB12CD34` | À un personnage | Pour toujours |

Un compte a plusieurs personnages. Un joueur connecté a un numéro de session. C’est aussi simple que ça.

## L’identifiant Spell-Box

Chaque joueur a un compte Spell-Box avec un identifiant permanent comme `SB-7KQ2MX`. Les personnages, les rôles et tout le reste sont rattachés à cet identifiant.

C’est ce que le staff utilise pour parler d’un joueur qui n’est pas connecté, et c’est ce que tes ressources devraient utiliser pour tout ce qui appartient à la *personne* et pas à un de ses personnages :

```ts
const account = sb.accounts.get(source);
account?.spellboxId;   // "SB-7KQ2MX"
account?.username;     // "nimbus2000", when the login screen is on
account?.sessionId;    // 3
account?.signedIn;     // true once they're past the login screen

player.data.accountId; // the same Spell-Box id, straight off a character
```

## Les numéros de session

Tous ceux qui sont en ligne reçoivent aussi un petit numéro : 1 pour le premier joueur, 2 pour le suivant, et ainsi de suite. Quand quelqu’un part, son numéro est libéré et réutilisé.

C’est le numéro que le staff tape dans les commandes, parce que personne n’a envie de taper `SB-7KQ2MX` en pleine scène :

```
/givemoney 3 purse 5g
/points 12 +5 lovely wand work
```

N’importe quel joueur peut voir le sien avec `/id`. Les commandes qui attendent un joueur acceptent soit le numéro de session, soit un identifiant Spell-Box, et dans ton propre code `sb.findPlayer(...)` fait la recherche pour toi (il accepte aussi un citizen id) :

```ts
const target = sb.findPlayer(args[0]);     // "3", "SB-7KQ2MX" or a citizen id -> their character
if (!target) return say('Nobody in play matches that.');
```

Si tu as besoin de la connexion plutôt que du personnage (quelqu’un encore sur l’écran de connexion, par exemple), `sb.accounts.resolve(...)` te donne sa `source`.

::: warning Ne stocke jamais un numéro de session
Dix minutes plus tard, c’est quelqu’un d’autre. Stocke le citizen id pour un personnage, ou l’identifiant Spell-Box pour un compte.
:::

## L’écran de connexion

ArcaneMP prouve déjà avec quel fichier de clé un joueur s’est connecté, et ça ne peut pas être falsifié par le réseau. Mais ça reste un fichier sur son PC. Copie-le et tu deviens lui. Perds-le et tes personnages sont perdus.

Donc avec `accounts.login` activé (c’est le cas par défaut), les joueurs passent par une connexion plein écran avant le choix du personnage. Cet écran, c’est le module [`sb-login`](/modules/sb-login).

- **Première visite :** choisir un nom de compte, un mot de passe et un code PIN.
- **Chaque visite ensuite :** juste le PIN. Le serveur connaît déjà le PC.
- **Un nouveau PC, ou un fichier de clé perdu :** se connecter avec le nom et le mot de passe, et ce PC est retenu à partir de là.
- **PIN oublié :** le mot de passe permet d’en choisir un nouveau.

<figure>
  <img src="/img/login-pin.jpg" alt="L’écran du code PIN" loading="lazy">
  <figcaption>De retour sur un PC que le serveur connaît : juste le PIN.</figcaption>
</figure>

### Comment c’est sécurisé

- Les mots de passe et les PIN sont stockés en hachages scrypt salés, jamais en texte. Personne ayant accès à la base ne peut les lire, toi compris.
- Les mauvais essais verrouillent le compte pendant `lockMinutes`. Chaque verrouillage suivant double, jusqu’à une journée, jusqu’à ce qu’une connexion réussisse.
- Un PC qui essaie plein de noms différents est verrouillé lui aussi.
- Ceux qui insistent sont expulsés.
- Les PIN faciles comme `1234` et `0000` sont refusés.
- Une seule connexion par compte à la fois.
- Tant qu’il n’est pas connecté, le joueur ne voit rien du jeu : ni monde, ni HUD, ni noms au-dessus des têtes, ni voix.

Tous les chiffres (longueur du PIN, essais, durée de verrouillage) sont dans [`core.json` sous `accounts`](/reference/config#accounts).

### Le désactiver

Mets `accounts.login` à `false` et les joueurs vont directement au choix du personnage. Ils ont quand même un identifiant Spell-Box, lié à leur compte ArcaneMP, donc rien d’autre ne change.

Tu peux l’activer plus tard sans rien perdre. Les joueurs existants choisissent simplement un nom, un mot de passe et un PIN à leur prochaine connexion.

## Outils du staff

Depuis la console du serveur, ou en jeu avec `/sbaccount ...` et la permission `admin.accounts` :

| Commande | Ce qu’elle fait |
| --- | --- |
| `sbaccount info <who>` | En ligne ou pas, verrouillé ou pas, et combien de PC sont liés. |
| `sbaccount unlock <who>` | Lève un verrouillage. |
| `sbaccount reset <who>` | Efface le mot de passe et le PIN. La prochaine fois qu’il se connecte depuis un PC déjà lié au compte, il en choisit des nouveaux. |
| `sbaccount unlink <who>` | Oublie tous les PC liés au compte, pour le cas où quelqu’un d’autre aurait récupéré son fichier de clé. La prochaine fois, il se connecte avec son nom et son mot de passe. |

`<who>` peut être un identifiant Spell-Box, un nom de compte, un identifiant de compte ArcaneMP ou un numéro de session.

## Dans ton propre code

```ts
// Everyone signed in, with or without a character yet
for (const source of sb.getConnected()) { /* ... */ }

// Find an account from whatever staff typed, online or not
const id = await sb.accounts.find('nimbus2000');   // -> "SB-7KQ2MX" or undefined

// React to people arriving and leaving
sb.on('account:connected', (source, accountId) => { /* signed in, no character yet */ });
sb.on('account:disconnected', (source, accountId) => { /* gone */ });

// Is the login screen on for this server?
sb.accounts.loginEnabled;
```

La liste complète est sur la [page de l’API serveur](/api/server#accounts).

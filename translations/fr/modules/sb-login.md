---
source: 5e14fec721
---

# sb-login

<div class="api-meta"><span class="tag client">Client</span></div>

La grille du château. Une page de connexion plein écran qui reste par-dessus le jeu tant que le joueur n’est pas entré dans son compte Spell-Box, puis passe le relais au choix du personnage. Elle est complètement opaque, et c’est voulu : ni monde, ni HUD, ni noms au-dessus des têtes, ni chat vocal tant que tu n’es pas entré.

<figure>
  <img src="/img/login-welcome.jpg" alt="L’écran d’accueil de Spell-Box" loading="lazy">
  <figcaption>La première chose que voit un nouveau joueur.</figcaption>
</figure>

## Ce que voient les joueurs

- **Première visite :** « Le Livre d’admission ». Choisir un nom de compte et un mot de passe, puis un code PIN (tapé deux fois).
- **Retour sur le même PC.** Ton nom et un pavé pour le code PIN apparaissent. Utilise la souris, les touches numériques ou colle le code.
- **Sur un nouveau PC :** connexion avec le nom et le mot de passe. Ce PC est ensuite retenu.
- **PIN oublié :** le mot de passe, puis un nouveau PIN.
- **Le staff a réinitialisé son compte, ou tu viens d’activer la connexion :** il garde son compte et ses personnages, et choisit juste un mot de passe et un PIN.
- **Langue :** un sélecteur de langue (le petit globe) fait passer tout l’écran (et le reste de Spell-Box) dans une autre langue. Le choix est enregistré sur le compte. Voir [Langues](/core/languages).

En cas d’erreur, la carte tremble et indique les essais restants avant le blocage du compte. Chaque erreur apparaît sous son champ (nom interdit, mot de passe trop court, mots de passe différents). La confirmation signale le verrouillage des majuscules. Si sb-core refuse le nom à l’étape du PIN, tu reviens au début sans perdre ta saisie.

Utilise les chiffres, Retour arrière et Suppr (efface tout le PIN). Entrée valide, Tab parcourt les champs et les liens, Échap recule d’une étape. Après quelques erreurs, un bref décompte sépare les essais pour éviter l’alerte de fréquence du serveur en usage normal. En bas dans le coin figurent le numéro de session et l’identifiant Spell-Box. Tu disposes aussi du lien *Quitter le serveur*.

La page pèse moins de la moitié de son ancien poids et n’embarque plus les blasons. L’accès apparaît donc vite pendant le chargement du jeu.

<figure>
  <img src="/img/login-register.jpg" alt="Le Livre d’admission" loading="lazy">
  <figcaption>Le Livre d’admission.</figcaption>
</figure>

## Config

Ce module n’a pas de config. Les règles (longueur du PIN, verrouillages, si les nouveaux joueurs peuvent s’inscrire ou non) sont dans le [`core.json` de `sb-core`, sous `accounts`](/reference/config#accounts), tout comme l’interrupteur pour tout désactiver.

Avec `accounts.login` désactivé, les joueurs voient la grille un instant pendant qu’ils se connectent, puis entrent directement.

Le fonctionnement des comptes, et la façon dont ils sont protégés, sont sur la [page des comptes](/core/accounts).

## Construire dessus

`sb-login` n’est que la page. Toutes les vérifications se font dans `sb-core`, donc tu peux remplacer cette ressource par ton propre style sans toucher à rien d’important pour la sécurité.

`sb-core` envoie `login` au client :

```ts
{
  screen: 'welcome' | 'pin' | 'setup' | 'done',
  username, spellboxId, sessionId,
  pin: { min, max }, passwordMin, allowRegistration,
}
```

Ta page répond en envoyant `spellbox:auth` au serveur :

```ts
{ id, action: 'register' | 'signin' | 'pin' | 'forgot' | 'setup', username?, password?, pin? }
```

Et `sb-core` répond sur `spellbox:authr` :

```ts
{ id, ok, error?, field?, retryAfter? }
```

`error` contient le message destiné au joueur et `field` désigne le champ concerné. `retryAfter` (facultatif, en secondes) demande un décompte avant le prochain essai.

La page peut numéroter avec `rid` chaque requête `auth` envoyée à son script client. Le `authResult` associé reprend le même `rid` pour identifier les réponses tardives. Le script envoie une requête à la fois. Une deuxième pendant l’attente reçoit une erreur vide.

::: tip Regarder un écran sans lancer le jeu
Ouvre `dist/ui/index.html?screen=pin` dans un navigateur normal. Les écrans sont `welcome`, `register`, `signin`, `pin`, `forgot`, `setup`, `choosepin` et `opening`.
:::

Si tu écris le tien, fais de sa vue une `'gate'` avec [`createManagedView`](/build/client-and-ui), pour qu’elle perde la saisie dès qu’un personnage se charge.

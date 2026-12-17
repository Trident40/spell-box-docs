---
source: 949093c7b4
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
- **Retour sur le même PC :** son nom et un pavé pour le PIN. La souris ou les touches numériques, les deux marchent.
- **Sur un nouveau PC :** connexion avec le nom et le mot de passe. Ce PC est ensuite retenu.
- **PIN oublié :** le mot de passe, puis un nouveau PIN.
- **Le staff a réinitialisé son compte, ou tu viens d’activer la connexion :** il garde son compte et ses personnages, et choisit juste un mot de passe et un PIN.
- **Langue :** un sélecteur de langue (le petit globe) fait passer tout l’écran (et le reste de Spell-Box) dans une autre langue. Le choix est enregistré sur le compte. Voir [Langues](/core/languages).

Les mauvaises réponses font trembler la carte et indiquent combien d’essais il reste avant le verrouillage du compte. Le numéro de session et l’identifiant Spell-Box sont affichés dans le coin en bas, et il y a un lien *Quitter le serveur*.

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
{ id, ok, error?, field? }
```

`error` est déjà rédigé pour le joueur, et `field` indique de quelle case il s’agit.

::: tip Regarder un écran sans lancer le jeu
Ouvre `dist/ui/index.html?screen=pin` dans un navigateur normal. Les écrans sont `welcome`, `register`, `signin`, `pin`, `forgot`, `setup`, `choosepin` et `opening`.
:::

Si tu écris le tien, fais de sa vue une `'gate'` avec [`createManagedView`](/build/client-and-ui), pour qu’elle perde la saisie dès qu’un personnage se charge.

---
source: de94a3c320
---

# Quelque chose a cassé

Les suspects habituels, et que faire pour chacun.

## sb-core dit qu’il n’arrive pas à se connecter à MySQL

C'est normal pour une nouvelle installation, comme l'explique [l'étape 3 de l'installation](/guide/installation#_3-start-once-it-s-meant-to-complain). Le message indique le code MySQL et sa signification habituelle.

| Code | Cause probable |
| --- | --- |
| `ER_ACCESS_DENIED_ERROR` | Identifiant ou mot de passe incorrect, ou connexion interdite pour cet utilisateur depuis cet ordinateur. |
| `ER_BAD_DB_ERROR` | La base n'existe pas encore. Crée-la d'abord. |
| `ER_DBACCESS_DENIED_ERROR` | L'utilisateur existe mais n'a pas accès à cette base. Accorde-lui `GRANT ALL` sur cette base. |
| `ECONNREFUSED` | Rien n'écoute à cette adresse sur ce port. MySQL tourne-t-il ? |
| `ENOTFOUND` | Le nom d'hôte ne se résout pas. Vérifie l'orthographe de `host`. |
| `ETIMEDOUT` | Délai de connexion dépassé. Vérifie le pare-feu et l'hôte. |

Pour une erreur persistante (mot de passe erroné, base absente ou nom d'hôte incorrect), le processus s'arrête sans réessayer. Sinon, vérifie le bloc `database.mysql` de `sb-core/config/core.json`.

- Le mot de passe est-il bon ? Le `change-me` par défaut n’est qu’un bouche-trou.
- MySQL est sur une autre machine ? Alors l’utilisateur doit être autorisé depuis l’adresse du serveur de jeu, pas seulement depuis `localhost`.
- Arrives-tu à te connecter avec les mêmes infos en ligne de commande ? `mysql -u spellbox -p spellbox`

## « config/whatever.json is invalid »

Spell-Box vérifie chaque fichier de config au démarrage et refuse de se lancer avec un fichier cassé. C’est voulu : mieux vaut un message clair au démarrage qu’un bug bizarre trois heures plus tard. Le message donne le fichier et le champ exact :

```
config/core.json is invalid:
  - characters.maxCharacters: Too big: expected number to be <=10
```

Corrige ce champ et relance. S’il dit que le fichier « is not valid JSON », tu as sûrement une virgule en trop à la fin ou un guillemet manquant.

## Une autre ressource dit que sb-core ne tourne pas

Trois choses à vérifier :

1. Le dossier s’appelle exactement `sb-core`.
2. `sb-core` lui-même a démarré. Remonte dans la console, sa propre erreur sera au-dessus de celle-ci.
3. Si c’est *ta* ressource, `sb-core` est bien dans ses `resourceDependencies`. Voir [Ta première ressource](/build/your-first-resource#_1-set-up).

## « These resources aren't Spell-Box x.y.z »

`sb-core` a trouvé un dossier `sb-*` d’une autre version. Mélanger les versions peut causer des bugs bizarres, parce que les ressources attendent les nouveautés des autres. Remplace le `dist/` et le `package.json` de cette ressource par ceux de la version de `sb-core`, puis redémarre. Voir [Mettre à jour](/guide/updating#versions).

## Un joueur a une boîte rouge dans le coin

C’est la [boîte d’erreurs](/core/error-box) : un script a planté et Spell-Box le lui signale. Demande-lui d’appuyer sur **F10**, de cliquer sur l’erreur et de te la coller. Le rapport a une référence du genre `S-Q4XH2P` ou `C-7K2M9Q` ; tape `sberrors S-Q4XH2P` dans la console du serveur pour l’erreur complète avec sa pile.

Tu veux en voir une sans que rien soit cassé ? `/testerror`.

## Le curseur d’un joueur reste bloqué à l’écran

Tape ceci dans la **console du serveur** :

```
sbcheck
```

Ou `sbcheck 3` pour le seul joueur qui a le numéro de session 3. Ça demande à son jeu qui tient la souris et le clavier et affiche la réponse en clair : quel écran est ouvert, si une page fermée garde encore le focus sur un champ de texte, et si une ressource bloque les contrôles. Les joueurs peuvent taper `/sbcheck` dans le chat pour le même rapport.

Les écrans de Spell-Box passent tous par [le gestionnaire de focus](/core/focus-manager), qui rend toujours la main. Si le rapport dit que les contrôles sont bloqués, c’est une autre ressource de ton serveur, car Spell-Box ne les bloque jamais.

## Un joueur a oublié son code PIN ou son mot de passe

PIN oublié : il peut régler ça lui-même. Sur l’écran du PIN il y a un lien *Code PIN oublié ?*, et son mot de passe lui permet d’en choisir un nouveau.

Les deux oubliés, ou compte bloqué :

```
sbaccount unlock <who>
sbaccount reset <who>
```

`unlock` lève un blocage. `reset` efface le mot de passe et le PIN, et la prochaine fois qu’il se connecte depuis un PC déjà lié au compte, il en choisit des nouveaux. Plus de détails sur la [page des comptes](/core/accounts#staff-tools).

## Une commande du staff dit que je n’ai pas le droit

Tape `/id` et vérifie que l’identifiant Spell-Box correspond à ce qu’il y a dans `permissions.owners`, ou que le rôle qu’on t’a donné contient bien la permission demandée par la commande. La [référence des permissions](/reference/permissions) liste ce dont chaque commande a besoin.

## Une commande dit « Pick a character first »

La plupart des commandes demandent un personnage en jeu. Celles qui marchent sur l’écran des personnages sont indiquées sur la [page des commandes](/reference/commands).

## Toujours bloqué ?

Tape `sberrors` dans la console pour les dernières erreurs. Ensuite mets `"logLevel": "debug"` dans `core.json`, redémarre et lis ce que `sb-core` affiche pendant que le problème se produit. Puis ouvre une issue avec ce log, ta version d’ArcaneMP et ce que tu étais en train de faire, ou viens en parler sur le [Discord de Spell-Box](https://discord.gg/tkCjNeGZY6).

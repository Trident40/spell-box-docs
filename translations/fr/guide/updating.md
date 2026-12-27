---
source: a242a9b1f7
---

# Mettre à jour

Mettre à jour Spell-Box, c’est surtout « remplacer les fichiers construits et redémarrer ».

## La version courte

Les nouvelles versions sont publiées sur [GitHub Releases](https://github.com/Trident40/spell-box/releases) et annoncées sur le [Discord de Spell-Box](https://discord.gg/tkCjNeGZY6).

1. Arrête le serveur.
2. Fais une sauvegarde de ta base de données. (Tu devrais le faire de toute façon. `mysqldump spellbox > backup.sql` prend quelques secondes.)
3. Dans chaque dossier `sb-*`, remplace le dossier `dist/` et le fichier `package.json` par ceux du dossier `resources` de la nouvelle version. Remplace les deux à chaque fois et partout, car `package.json` indique aussi au serveur les scripts et les pages de la ressource.
4. **Garde tes dossiers `config/`.** Ne les écrase pas.
5. Démarre le serveur.

## Les versions

Spell-Box a un seul numéro de version, et chaque ressource `sb-*` d’une version le porte dans son `package.json`. Quand `sb-core` démarre, la toute première chose qu’il affiche, c’est cette version :

```
[sb-core] Spell-Box 0.2.28 starting on ArcaneMP 1.18.2
```

Si un dossier `sb-*` à côté de `sb-core` a une version différente, il le dit juste après :

```
[sb-core] these resources aren't Spell-Box 0.2.28: sb-school (0.2.27). Update every sb-* folder from the same release (dist/ and package.json) so they match.
```

C’est un avertissement, pas une erreur, et le serveur continue. Ça veut presque toujours dire qu’un dossier a été oublié pendant la mise à jour. Copie le `dist/` et le `package.json` de cette ressource depuis la version et redémarre.

## Qu’arrive-t-il à ma config ?

Rien. Spell-Box n’écrase jamais un fichier de config une fois qu’il existe, donc tes réglages survivent à chaque mise à jour.

Les nouveaux réglages prennent automatiquement leur valeur par défaut, même s’ils ne sont pas encore dans ton fichier. Si tu veux en changer un, ajoute-le à la main dans ton fichier. La [référence de config](/reference/config) liste toujours tous les champs.

## Qu’arrive-t-il à ma base de données ?

`sb-core` et les modules lancent leurs propres migrations au démarrage. Chaque migration ne tourne qu’une seule fois et est notée dans la base, donc une nouvelle version applique juste ce qui lui manque et continue. Pas de remise à zéro, rien à lancer à la main.

## Redémarre le serveur, pas juste la ressource

Après une mise à jour, redémarre tout le serveur et fais revenir les joueurs. Redémarrer des ressources une par une pendant que des gens sont connectés peut laisser leur client faire tourner les anciens scripts.

## Quand un module reçoit une page

Un module auparavant réservé au serveur peut recevoir un script client et sa propre page. En 0.2.35, c'est le cas de sb-gringotts et sb-jobs. Les nouveaux fichiers sont déjà dans `dist/` et figurent dans le nouveau `package.json`. Si tu copies seulement `dist/` en gardant l'ancien `package.json`, le serveur ne charge jamais la page et `/gringotts` ou `/job` n'affichent rien, sans avertissement.

Ces pages nécessitent `sb-ui`, donc laisse-le tourner.

## Les nouvelles ressources d’une version

Si une version ajoute un nouveau dossier `sb-*`, copie le dossier en entier. Il écrit sa propre `config/` la première fois qu’il tourne, comme sur une installation neuve.

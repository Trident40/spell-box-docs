---
source: 6ec718063b
---

# Installation

Ça prend une dizaine de minutes, et l’essentiel, c’est de créer une base de données. Il n’y a rien à compiler sur le serveur et aucun `npm install` à lancer : chaque ressource arrive déjà construite, avec le pilote MySQL intégré dans `sb-core`.

## Ce qu’il te faut

- **Un serveur ArcaneMP**, version 1.18.2 ou plus récente (vérifié avec la 1.20.0).
- **Node 22.5 ou plus récent** sur ce qui fait tourner les scripts du serveur. (Node 22 est le minimum ; 22.5+ si tu veux l’option SQLite, qui utilise le `node:sqlite` intégré à Node.)
- **MySQL 8+ ou MariaDB 10.6+.**

## 1. Dépose les ressources

Récupère le dernier `spell-box-x.y.z.zip` sur [GitHub Releases](https://github.com/Trident40/spell-box/releases) (les nouvelles versions sont aussi annoncées sur le [Discord de Spell-Box](https://discord.gg/tkCjNeGZY6)). Ouvre-le et copie chaque dossier `sb-*` de son dossier `resources` dans le dossier `resources` de ton serveur, pour obtenir `resources/sb-core`, `resources/sb-ui` et ainsi de suite, à côté de ce que tu as déjà.

```
resources/
  sb-core/          required, everything else needs it
  sb-ui/
  sb-login/
  sb-characters/
  sb-school/
  sb-spells/
  sb-jobs/
  sb-gringotts/
  sb-inventory/
  sb-leveling/
  sb-billboards/
  sb-shops/
  sb-3rdeye/
  sb-auror/
  sb-admin/
```

::: warning Ne renomme pas les dossiers
Les modules trouvent `sb-core` par son nom. Il démarre en premier. Si tu le renommes, plus rien ne le trouve. Même chose pour `sb-ui`. `sb-jobs`, `sb-gringotts` et `sb-shops` démarrent après lui et ne peuvent pas démarrer sans lui.
:::

Tu n’es pas obligé de faire tourner les quinze. Seul `sb-core` est obligatoire. Regarde [les modules](/modules/) pour savoir ce qui se passe quand tu en laisses un de côté.

Le zip contient aussi un dossier `sdk` et un dossier `examples`. Ils servent à créer tes propres ressources (voir [Ta première ressource](/build/your-first-resource)) ; le serveur n’en a pas besoin.

Si tu fais déjà tourner autre chose qui dessine un écran de personnage ou un HUD, retire-le d’abord pour que les deux ne se battent pas pour l’écran.

## 2. Crée une base de données

Connecte-toi à MySQL en root et lance :

```sql
CREATE DATABASE spellbox CHARACTER SET utf8mb4;
CREATE USER 'spellbox'@'localhost' IDENTIFIED BY 'something-long-and-random';
GRANT ALL ON spellbox.* TO 'spellbox'@'localhost';
```

Si MySQL est sur une autre machine, remplace `localhost` par l’IP du serveur de jeu (ou `%`) dans les deux lignes.

C’est tout. Tu ne crées aucune table : `sb-core` les crée et les tient à jour tout seul.

## 3. Démarre une fois (il va râler, c’est voulu)

Démarre le serveur. La première fois que chaque ressource tourne, elle écrit son propre dossier `config/` rempli de valeurs par défaut. `sb-core` te dira alors qu’il n’arrive pas à se connecter à MySQL, parce que le mot de passe de la config toute neuve est encore `change-me`. C’est normal. Arrête le serveur.

## 4. Remplis les infos de la base de données

Ouvre `resources/sb-core/config/core.json` et mets tes infos dans le bloc `database.mysql` :

```json
{
  "database": {
    "driver": "mysql",
    "mysql": {
      "host": "127.0.0.1",
      "port": 3306,
      "user": "spellbox",
      "password": "something-long-and-random",
      "database": "spellbox",
      "connectionLimit": 20
    }
  }
}
```

Ne touche à rien d’autre pour l’instant. Il y a un tour complet de ce fichier dans la [référence de config](/reference/config#core-json).

## 5. Démarre pour de vrai

Redémarre le serveur. Dans la console, tu verras `sb-core` se connecter, lancer ses migrations, puis les autres ressources `sb-*` démarrer après lui. Essaie ces deux commandes dans la console du serveur pour vérifier qu’il est en vie :

```
spellbox players
spellbox save
```

## 6. Deviens propriétaire

Rejoins le serveur et crée ton compte sur l’écran de connexion. Puis tape ceci dans le chat :

```
/id
```

Ça affiche ton numéro de session et ton identifiant Spell-Box (du genre `SB-7KQ2MX`). Maintenant, dans la **console du serveur** :

```
sbadmin role add SB-7KQ2MX owner
```

Tu peux aussi utiliser ton nom de compte à la place de l’identifiant si c’est plus simple. Ou, si tu préfères que ce soit dans la config, mets l’identifiant dans `core.json` et redémarre :

```json
"permissions": { "owners": ["SB-7KQ2MX"] }
```

Tape `/help` dans le chat et tu verras toutes les commandes que tu as maintenant. Appuie sur **F7** pour le menu du staff.

### Le panneau web

sb-admin fait aussi tourner un panneau du staff que tu ouvres dans ton navigateur. Tape `/panel` en jeu pour un lien de connexion à usage unique. Pour y accéder depuis un autre PC, ouvre le port TCP **40125** sur ta machine (ou change `web.port` dans `sb-admin/config/admin.json`). Plus de détails sur la [page de sb-admin](/modules/sb-admin#the-web-panel).

Et voilà, c’est installé. Passe à [Ta première heure sur ton serveur](/guide/first-hour) pour la suite des réglages.

## Juste pour jeter un œil ? Utilise SQLite

Si tu veux juste cliquer un peu partout sur ta propre machine, tu peux te passer complètement de MySQL. Après le premier démarrage, mets ceci dans `core.json` :

```json
"database": { "driver": "sqlite" }
```

Les données vont dans `resources/sb-core/spellbox.db`. C’est parfait pour tester des trucs et développer des ressources. Par contre, n’y mets pas de joueurs : c’est MySQL qui encaisse quelques centaines de personnes en même temps.

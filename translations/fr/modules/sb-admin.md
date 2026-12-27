---
source: 926e16cca2
---

# sb-admin

<div class="api-meta"><span class="tag server">Serveur</span><span class="tag client">Client</span><span class="tag staff">Staff</span></div>

Tout ce dont ton équipe de staff a besoin, à deux endroits : un menu en jeu (**F7**) et un panneau web dans ton navigateur. Bans, avertissements, kicks, notes, signalements des joueurs, modification des personnages (année d’école, maison, examens, métier, nom et plus), mode spectateur, noclip, une console en direct, des rôles de staff et des redémarrages du serveur. Tout atterrit dans un seul historique par joueur, pour que celui qui prend le relais voie ce qui s’est passé avant lui.

## Le menu du staff

Appuie sur **F7** ou tape `/admin`. Un panneau s’ouvre à gauche avec six onglets (le côté staff est en anglais, donc on garde leurs noms tels quels) :

| Onglet | Ce qu’on y trouve |
| --- | --- |
| **Accueil** | Active ou désactive Noclip, Invisible, Mode dieu et les numéros de session au-dessus des têtes. Soigne-toi, téléporte-toi au repère de la carte ou copie ta position. **Signalements en attente** affiche les trois derniers signalements ouverts avec chacun un bouton *Je m'en occupe*. |
| **Players** | Tout le monde en ligne avec son ping et son métier. Clique sur quelqu’un pour ouvrir sa fiche. |
| **Signalements** | Les messages envoyés via `/report`. Prends-en un en charge pour prévenir l'équipe et le joueur. Ferme-le avec une note pour informer à nouveau le joueur. |
| **History** | Chaque ban, avertissement, kick, note et modification de personnage, avec une recherche. Il y a un filtre pour les bans encore en vigueur. |
| **Log** | Ce que fait le reste du staff, en direct. |
| **Server** | Annonces, redémarrages programmés, heure du jeu et météo. |

Les touches `1` à `6` changent d'onglet et `/` ouvre la recherche de joueurs. **Échap** quitte d'abord le champ actif, puis ferme le menu au deuxième appui. Le menu s'adapte aux écrans 1440p et 4K.

La fiche du joueur s’affiche à côté du menu. En haut, il y a les boutons : message, aller vers lui, l’amener, le renvoyer, l’observer, le figer et le soigner, puis tout ce qu’il faut pour [modifier son personnage](#editing-a-character), puis avertir, kick, ban et note. En dessous, ses infos (identifiant Spell-Box, ping, carte, personnage, argent, dossier scolaire, niveau, sorts, IP et position) et tout son historique.

Les boutons n’apparaissent que pour ce que ton rôle permet. Un modérateur ne voit pas Ban, par exemple.

### Ce que voit le joueur

- **Les avertissements** ne sont pas qu’une ligne dans le chat. Une fenêtre s’ouvre au milieu de son écran, il doit la garder sous les yeux quelques secondes (`warns.holdSeconds`) et cliquer sur *J’ai compris*. S’il était hors ligne, elle l’attend à sa prochaine connexion. L’historique indique s’il l’a vue.
- **Figer** l’empêche de bouger et affiche une petite barre en haut de son écran pour qu’il sache pourquoi.
- **Les annonces** et **les messages du staff** apparaissent en haut de l’écran et dans le chat.
- **Les kicks** et **les bans** affichent la raison sur l’écran de déconnexion du jeu. Un ban affiche aussi son ID, sa date de fin, et ton lien pour faire appel si tu en as mis un.

Tout ça est traduit dans la [langue](/core/languages) du joueur. Le côté staff est en anglais.

### Spectateur

Ta caméra glisse derrière le joueur, où qu’il aille. **Retour arrière** (ou `/spectate` à nouveau) arrête le mode et te remet là où tu étais. Pendant que tu observes, personne ne peut te voir.

### Noclip

**F8** ou `/noclip`. Vole à travers les murs :

| Touche | Action |
| --- | --- |
| W A S D | Avancer dans la direction de la caméra |
| Espace | Monter |
| Ctrl | Descendre |
| Maj | Rapide |
| Alt | Lent |

Tant qu’il est activé, personne ne peut te voir, personne ne te bouscule et rien ne te blesse. Désactive-le et tu es reposé au sol, sous l’endroit où tu te trouves.

F7 et F8 se changent dans les Commandes du jeu (sous le nom de ton serveur).

## Le panneau web

Le panneau web tourne directement dans sb-admin. Il n’y a rien d’autre à installer.

**Se connecter :** tape `/panel` en jeu. Tu reçois un lien à usage unique dans le chat (et dans ton presse-papiers). Ouvre-le dans ton navigateur et tu es connecté, sans mot de passe à gérer. La toute première fois, avant que quiconque ait un rôle, tape plutôt `sbadmin web` dans la console du serveur. Ça te donne un code avec un accès complet.

**L’ouvrir à l’extérieur :** il écoute sur le port **40125**. Ouvre ce port sur ta machine (TCP), ou mets-le derrière un reverse proxy et règle `web.publicUrl` pour que les liens pointent vers la bonne adresse.

| Page | Ce qu’on y trouve |
| --- | --- |
| **Dashboard** | Les joueurs en ligne, un graphique des joueurs sur 24 heures, le pic, la mémoire, le CPU, les signalements ouverts, les bans en vigueur et les dernières actions du staff. |
| **Players** | Tout le monde en ligne. Clique sur quelqu’un pour la même fiche qu’en jeu. La recherche trouve aussi les comptes hors ligne, donc tu peux bannir quelqu’un ou ajouter une note sur lui même s’il n’est pas connecté. |
| **Reports** | Pareil qu’en jeu, avec un badge en direct dans la barre latérale. |
| **History** | Chaque ban, avertissement, kick, note et modification de personnage. |
| **Live console** | Le log du serveur en temps réel, et un champ pour lancer des commandes de console (demande `admin.console`). |
| **Staff activity** | Qui a fait quoi, depuis le jeu, le panneau ou la console. |
| **Staff roles** | Qui a quel rôle. Donne ou retire des rôles (demande `admin.roles`). |
| **Server** | Annoncer, redémarrer dans quelques minutes, kicker tout le monde, heure du jeu et météo. |

Le navigateur reçoit directement les changements du tableau de bord, du compteur de signalements et de la console en direct. Les chiffres arrivent toutes les 10 secondes, sans interrogation répétée.

La **console en direct** filtre par niveau et texte, complète les commandes avec **Tab** et conserve l'historique après rechargement. Si tu remontes, un bouton signale les nouvelles lignes sans te ramener en bas. Partout dans le panneau, `/` va à la recherche et **Alt+1** à **Alt+8** changent de page.

Une session dure `web.sessionHours` heures (12). Toutes les 15 secondes, le panneau vérifie `admin.panel`. Si tu retires le rôle, l'accès prend fin au prochain contrôle et les flux se ferment aussitôt, comme lors d'une déconnexion. Les tentatives de connexion sont limitées par IP. Seuls les membres ayant `admin.ban` voient les IP et identifiants matériels.

### Comment le panneau se protège

- Le panneau vérifie `Origin` et `Sec-Fetch-Site` et refuse les requêtes d'autres sites pour les empêcher d'agir avec la session d'un membre de ton équipe.
- Envoie les modifications en JSON (sinon `415`). Au-delà de 64 Ko, tu obtiens `413`. Chaque session autorise 120 modifications par minute, puis renvoie `429` avec `Retry-After`.
- Chaque réponse comporte des en-têtes de sécurité renforcés. Si `web.publicUrl` commence par `https://`, le cookie de session porte l'attribut `Secure` et le panneau envoie HSTS.
- Le panneau ne fait confiance à `X-Forwarded-For` que si `web.publicUrl` est défini et que la requête vient de la même machine (ton proxy inverse). Sinon il utilise l'adresse observée directement.
- Les fichiers du panneau sont mis en cache avec un ETag et compressés avec Brotli ou gzip pour accélérer l'ouverture même en cas de connexion lente.

::: details Si tu utilises l'API du panneau
Le flux en direct envoie `hello` à la connexion, `logs` (plusieurs lignes de console au lieu d'une seule avec `log`), `stats` (chiffres du tableau de bord toutes les 10 secondes) et `counts` (signalements ouverts). `GET /api/counts` renvoie les mêmes compteurs et `GET /api/dashboard?points=N` ajoute les `N` derniers points du graphique des joueurs. En jeu, les callbacks `sb-admin:open` et `sb-admin:refresh` incluent désormais `latestReports`.
:::

## Modifier un personnage

Ouvre la fiche de quelqu’un : tout le milieu est consacré à son personnage. Ça marche sur n’importe qui avec un personnage en jeu, depuis le menu F7 ou le panneau web.

| Groupe | Boutons | Permission |
| --- | --- | --- |
| **Character** | Nom et infos (prénom et nom, sorcière ou sorcier, date de naissance, nationalité). Le bouton Character select le sauvegarde et le renvoie à sa liste de personnages. | `admin.character` |
| **Hogwarts** | Année (1 à 7), maison (ou pas encore réparti), diplômé / retour à Poudlard, examens (fixer ou effacer n’importe quelle BUSE ou ASPIC), points de maison, rôle à l’école (préfet, préfet-en-chef, capitaine de Quidditch ou un rôle que tu tapes) | `admin.school` |
| **Magic** | Sorts (en apprendre un, ou le retirer), niveau (fixer un niveau, ou donner ou retirer de l’XP) | `admin.spells`, `admin.level` |
| **Work** | Métier (n’importe quel métier de `jobs.json`, n’importe quel grade), retirer le métier, en service / hors service, groupe (s’affiche quand tu as mis en place des gangs) | `admin.jobs` |
| **Money & items** | Argent (donner, retirer ou fixer un compte à un montant), objet (donner ou retirer) | `admin.money`, `admin.items` |

Ce sont des décisions du staff qui passent outre les règles, donc celles de l’école et des métiers ne gênent pas. Tu peux mettre un deuxième année en sixième année, inscrire un ASPIC pour quelqu’un qui ne l’a jamais passé, renvoyer un diplômé à l’école ou faire d’un première année un Auror. Quelques règles s’appliquent quand même : le grade d’un métier doit exister, les noms suivent les mêmes règles que dans l’éditeur de personnage, et les points de maison ne vont qu’aux élèves répartis (ils comptent pour la Coupe des Quatre Maisons).

Ce que fait chaque changement en coulisses :

- **L’année** fait passer ses cours aux matières de la nouvelle année et remet à zéro le compte des cours pour l’année suivante. Pour un diplômé, ça ne change que la dernière année de son dossier.
- **Diplômé** met fin à ses cours et à ses rôles à l’école, exactement comme quand on part via sb-school. **Retour à Poudlard** le refait élève, dans l’année inscrite à son dossier. Son métier et son argent restent comme ils sont.
- **La maison** passe par la Répartition, donc tout ce qui écoute `player:sorted` est prévenu. Les points qu’il a gagnés restent à son ancienne maison.
- **Retirer le métier** le remet sur le métier par défaut (`jobs.default` dans core.json, `unemployed` d’origine).
- **Fixer un niveau** saute les récompenses de niveau. Donner de l’XP joue le passage de niveau normalement.

Pour la plupart des changements, le joueur reçoit une petite note à l’écran (« Un membre du staff t’a fait passer en année 4. »), dans sa langue. Les sorts, les points de maison et l’XP le préviennent déjà tout seuls.

Chaque changement est noté deux fois. Il apparaît en direct dans l’onglet **Log**, et il est sauvegardé dans le dossier du joueur comme **modification** avec un ID `E-`, qui indique l’avant et l’après (`year 2 → 6`, `Unemployed → Auror · Head Auror`). Donc il est toujours là après un redémarrage, il figure sur sa fiche à côté de ses avertissements et de ses bans, et l’onglet History peut filtrer pour n’afficher que les modifications.

## Bans

```
/ban 4 3d Duping Galleons through the satchel
/ban SB-7KQ2MX perm Hacking
/unban B-7KQ2MX Appeal accepted
```

Les durées sont `30m`, `6h`, `3d`, `2w`, `1mo` ou `perm`. Tu peux bannir quelqu’un de hors ligne avec son identifiant Spell-Box, depuis le chat ou depuis la recherche du panneau web.

Chaque ban, avertissement, kick, note et modification de personnage reçoit un ID court : `B-` pour les bans, `W-` les avertissements, `K-` les kicks, `N-` les notes, `E-` les modifications. Les joueurs le citent quand ils font appel, et `/unban` le prend en argument.

Les bans sont liés au compte Spell-Box. Avec `bans.matchHardware` activé (par défaut), ils sont aussi liés à l’identifiant matériel du PC, donc un nouveau compte ne suffit pas à les contourner. Si un joueur banni revient avec un nouveau compte, ce compte est ajouté au ban. `bans.matchIp` fait la même chose avec les adresses IP. C’est désactivé par défaut, parce que les gens partagent des logements, des réseaux de fac et des opérateurs mobiles.

Le propriétaire du serveur ne peut être ni kické, ni banni, ni figé par qui que ce soit d’autre.

## Signalements

N’importe quel joueur peut taper :

```
/report someone is flying a broom through the library
/report 4 keeps casting Depulso at people in Hogsmeade
```

Un numéro au début désigne le joueur. L'équipe connectée reçoit aussitôt le signalement dans les deux panneaux. Si personne n'est là, il est enregistré dans Signalements et dans **Signalements en attente** sur Accueil. Le joueur est prévenu dès la prise en charge. Impossible de fermer deux fois le même signalement, même à deux. Un délai (`reports.cooldownSeconds`) évite les envois répétés.

## Redémarrages

`/restartin 15` (ou l’onglet Server) lance un compte à rebours et prévient tout le monde à l’écran aux minutes indiquées dans `restarts.warnAt`. À zéro, tout le monde est sauvegardé et, avec `restarts.exit` activé, le processus du serveur s’arrête, pour que ton hébergeur ou ton gestionnaire de processus le relance. `/restartin cancel` l’annule.

Pour des redémarrages quotidiens, mets des heures dans `restarts.times`, comme `["06:00", "18:00"]` (à l’heure du serveur).

## Rôles

Les rôles se trouvent dans le `core.json` de sb-core ([Permissions](/core/permissions)). D’origine :

- `owner` et `admin` peuvent tout faire ici.
- `moderator` couvre le quotidien : le menu, les joueurs, kick, avertissement, notes, historique, signalements, messages, spectateur, gel, téléportation, soin, noclip et numéros. Pas de bans, ni d’argent, ni d’objets, ni de modification de personnage, ni de contrôle du serveur.

Toutes les permissions qu’utilise sb-admin sont sur la [page des permissions](/reference/permissions).

## Commandes

`<id>` est le numéro de session du joueur (il le voit avec `/id`). La plupart des commandes acceptent aussi un identifiant Spell-Box. Les montants s’écrivent comme `5g 3s`.

| Commande | Permission |
| --- | --- |
| `/admin` | `admin.panel` |
| `/panel` | `admin.web` |
| `/kick <id> <reason>` | `admin.kick` |
| `/warn <id> <reason>` | `admin.warn` |
| `/ban <id> <time> <reason>` | `admin.ban` |
| `/unban <ban id> [reason]` | `admin.ban` |
| `/note <id> <text>` | `admin.notes` |
| `/dm <id> <message>` | `admin.dm` |
| `/announce <message>` | `admin.announce` |
| `/goto <id>`, `/bring <id>`, `/sendback <id>` | `admin.teleport` |
| `/tp <x> <y> <z>`, `/tpm` (ton marqueur de carte) | `admin.teleport` |
| `/spectate [id]` | `admin.spectate` |
| `/freeze <id>` | `admin.freeze` |
| `/heal [id]` | `admin.heal` |
| `/invisible`, `/god` | `admin.ghost` |
| `/ids` | `admin.ids` |
| `/settime <hour> [minute]`, `/setweather <name>` | `admin.world` |
| `/restartin <minutes> [reason]`, `/restartin cancel` | `admin.server` |
| `/givemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/takemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/setmoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/giveitem <id> <item> [count]` | `admin.items` |
| `/takeitem <id> <item> [count]` | `admin.items` |
| `/setyear <id> <1-7>` | `admin.school` |
| `/sethouse <id> <house or none>` | `admin.school` |
| `/setstage <id> student\|graduate` | `admin.school` |
| `/setexam <id> owl\|newt <subject> <O\|E\|A\|P\|D\|T\|none>` | `admin.school` |
| `/removejob <id>` | `admin.jobs` |
| `/setname <id> <first name> <last name>` | `admin.character` |
| `/charselect <id>` | `admin.character` |
| `/getloc [note]` | `admin.getloc` |
| `/noclip` | `admin.noclip` |
| `/report [id] <what happened>` | tout le monde |

L’argent donné, retiré ou fixé par le staff va dans le journal de l’argent, marqué comme don, retrait ou réglage par un admin, donc on le distingue facilement de ce que les joueurs ont gagné.

Pour donner un métier, un groupe ou un niveau depuis le chat, `/setjob`, `/setgang` (sb-jobs) et `/setlevel`, `/givexp` (sb-leveling) sont toujours là. `/setjob` depuis le chat vérifie les conditions du métier, la fiche du joueur, non.

Si sb-school gère la journée d’école, son horloge reprend la main sur l’heure à son prochain tic après un `/settime`.

### `/getloc`

Affiche où tu te tiens et dans quelle direction tu regardes, écrit comme les configs de Spell-Box attendent un emplacement :

```json
"position": { "x": 1200, "y": -340, "z": 85 }, "yaw": 90
```

C’est tout de suite dans ton presse-papiers, et ça part aussi dans la console du serveur, avec ta note si tu en as mis une. Donc tu peux te balader en notant des emplacements (`/getloc owlery door`, `/getloc three broomsticks bar`) et les copier depuis le log plus tard.

## Console du serveur

```
sbadmin players
sbadmin kick <who> <reason>
sbadmin warn <who> <reason>
sbadmin ban <who> <time> <reason>
sbadmin unban <ban id>
sbadmin bans
sbadmin announce <text>
sbadmin restart <minutes>|cancel
sbadmin web
sbadmin role add <who> <role>
sbadmin role remove <who> <role>
```

`<who>` est un identifiant Spell-Box, un nom de compte ou un numéro de session.

## Config

`config/admin.json` est écrit au premier démarrage du serveur. Chaque réglage est sur la [page de config](/reference/config#sb-admin).

## Pour tes propres ressources

Un anticheat, un bot Discord ou n’importe quoi d’autre peut bannir, avertir et lire l’historique via l’[API admin](/api/admin). Chaque action du staff déclenche aussi [`admin:action`](/reference/events#admin), et chaque signalement déclenche `admin:report`.

## Où sont les autres commandes du staff

Les commandes du staff sont rangées avec le module auquel elles appartiennent, donc tu n’as que celles de ce que tu fais tourner :

| Pour | Regarde dans |
| --- | --- |
| Les comptes : débloquer, réinitialiser, délier | [sb-core](/modules/sb-core#commands) |
| L’école : cours, points, examens, Répartition | [sb-school](/modules/sb-school#commands) |
| Les sorts : apprendre et oublier | [sb-spells](/modules/sb-spells#commands) |
| Les métiers et les gangs : `/setjob`, `/setgang` | [sb-jobs](/modules/sb-jobs#commands) |
| L’écran des personnages : `/creatorspot` | [sb-characters](/modules/sb-characters#commands) |

Ou vois-les toutes sur une seule page : [Commandes](/reference/commands).

---
source: 8c5af1fc6c
---

# sb-3rdeye

<div class="api-meta"><span class="tag server">Serveur</span><span class="tag client">Client</span></div>

Maintiens **Alt gauche** et un petit œil s’ouvre au milieu de ton écran. Regarde quelque chose et, s’il y a quoi que ce soit à faire avec, l’œil s’éveille (iris doré, lent anneau de runes) et les options glissent à côté de lui. **Clique** pour ouvrir le menu, puis clique sur une option, ou appuie sur son numéro.

Ça marche sur les autres joueurs, les PNJ, les créatures, les objets du décor, les objets placés sur la carte elle-même (bancs, coffres, portes) et de simples endroits du monde. Ce sont les autres ressources qui ajoutent les options. sb-3rdeye s’occupe de l’œil, du rayon, du menu, des vérifications de distance et de la sécurité.

<figure>
  <img src="/img/eye-on-player.jpg" alt="Le troisième œil posé sur un autre joueur, avec ses options à côté" loading="lazy">
  <figcaption>Alt maintenu sur un autre élève. L’œil devient doré quand il y a quelque chose à faire.</figcaption>
</figure>

## Ce que tu peux faire avec les autres joueurs

D’origine, il en fait déjà pas mal, pour qu’un serveur ait quelque chose dès le premier jour. Regarde quelqu’un à deux ou trois mètres :

| Option | Qui la voit | Ce qui se passe |
| --- | --- | --- |
| **Te présenter** | Tout le monde | On lui dit ton nom. C’est poli, et c’est comme ça que les noms circulent en RP. |
| **Montrer tes papiers** | Tout le monde | Une carte s’affiche sur son écran : ton nom, d’où tu viens, ta maison et ton année (élèves) ou ton métier (diplômés), et ton niveau quand sb-leveling tourne. |
| **Donner des pièces** | Tous ceux qui ont des pièces dans leur bourse | Tape un montant (`2g 5s`) et il passe de bourse à bourse. 100 Gallions maximum par don par défaut, et s’il s’en va pendant que tu comptes, l’argent reste chez toi. |
| **Remettre quelque chose** | Tous ceux qui ont quelque chose dans leur besace | Choisis un objet, dis combien. Ça passe par le don de la besace elle-même, donc le poids porté compte et rien ne peut être dupliqué. Nécessite sb-inventory. |
| **Lui proposer un emploi** | Les patrons | Il reçoit l’offre d’emploi et peut dire oui ou non. Nécessite sb-jobs. |
| **Gérer l’employé** | Les patrons, en regardant un membre de leur équipe | Promouvoir, rétrograder ou congédier. Nécessite sb-jobs. |
| **Donner / Retirer des points de maison** | Les préfets (jusqu’à 5) et le staff avec `school.points` (jusqu’à 50) | Choisis combien, dis pourquoi, c’est fait. Ça va dans l’historique de la Coupe des Quatre Maisons. Nécessite sb-school. |
| **Qui est-ce ? (équipe)** | Le staff avec `admin.lookup` | Numéro de session, identifiant Spell-Box, citizen id, année ou métier, bourse. Marche de plus loin. |

Les présentations et les papiers ont un court délai par paire de joueurs pour éviter de saturer l'écran. L'option reste grisée avec la mention « Patiente un instant ». Désactive chaque option séparément dans la configuration ou toutes à la fois pour utiliser les tiennes.

<figure>
  <img src="/img/eye-menu.jpg" alt="Le menu du troisième œil ouvert, avec des options numérotées" loading="lazy">
  <figcaption>Clique et le menu s’ouvre. Choisis avec la souris ou de 1 à 9.</figcaption>
</figure>

## Contrôles

| Action | Par défaut |
| --- | --- |
| Ouvrir l’œil | Maintiens **Alt gauche**. Les joueurs peuvent changer la touche dans les Commandes du jeu, sous le nom de ton serveur. |
| Ouvrir le menu | **Clic gauche** |
| Choisir | Clique, appuie sur **1 à 9** ou utilise **↑/↓** (ou W/S, Tab et Maj+Tab) puis **Entrée**. **Début** et **Fin** vont à la première et à la dernière option. Les flèches parcourent la liste en boucle et sautent les options grisées. |
| Fermer | Relâche Alt, **Échap**, **clic droit**, ou clique n’importe où ailleurs |

Si la cible propose des options mais reste trop loin, l'œil s'entrouvre et affiche **Approchez-vous** avec la distance approximative en mètres. Une légende indique la cible sous l'œil. Si tu t'éloignes de quelqu'un avec le menu ouvert, les options hors de portée se grisent jusqu'à ton retour.

Certaines options restent grisées avec une explication en dessous (« Patiente un instant », « Pas assez d'argent »). Elles redeviennent disponibles quand le motif disparaît.

Tant que l’œil est ouvert, seuls les sorts sont bloqués, pour que le clic ne lance pas aussi un sort. Tu peux toujours marcher et regarder autour de toi. L’œil reste fermé quand la besace, un menu ou le chat a le clavier, et tant qu’aucun personnage n’est en jeu.

## Config

`config/3rdeye.json`. Chaque champ est dans la [référence de config](/reference/config#_3rdeye-json).

| Réglage | Par défaut | Ce qu’il fait |
| --- | --- | --- |
| `key` | `"lalt"` | La touche par défaut de l’œil. |
| `mode` | `"hold"` | `"hold"` (maintenir) ou `"toggle"` (basculer). |
| `selectKey` | `"mouse1"` | Ouvre le menu. |
| `rayLength` | `1500` | Jusqu’où voit l’œil, en cm. |
| `defaultDistance` | `300` | À quelle distance tu dois être pour une option qui ne précise rien, en cm. |
| `traceIntervalMs` | `50` | Intervalle entre les vérifications de l'œil quand la caméra bouge, en ms. |
| `idleTraceMs` | `250` | Intervalle entre les vérifications quand la caméra est immobile, en ms. |
| `freezeMovement` | `false` | Empêche le joueur de marcher tant que l’œil est ouvert. |
| `interactions` | | Les options intégrées entre joueurs : chacune activée ou non, portée, limite de pièces, limites de points, délai. |

## Commandes

| Commande | Qui | Ce qu’elle fait |
| --- | --- | --- |
| `/3rdeye list` | `admin.3rdeye` | Tout ce qui est enregistré : identifiant, type, ressource, options. |
| `/3rdeye debug` | `admin.3rdeye` | Écrit dans la console du serveur ce que les gens regardent et choisissent. Affiche aussi les clés des objets de la carte elle-même. |

Les deux mêmes marchent dans la console du serveur sous la forme `3rdeye list` et `3rdeye debug`.

## Si l’œil ne s’affiche pas

- La console du serveur devrait afficher `[sb-3rdeye] ready`.
- Vérifie que rien d’autre sur le PC du joueur n’utilise Alt gauche. Ou mets `key` sur autre chose (`"g"`, `"mouse4"`), ou `mode` sur `"toggle"`.
- L’œil reste fermé quand le chat, la besace ou n’importe quel menu Spell-Box a le clavier.
- L'œil n'interroge le serveur que pour les types de cibles ayant des options enregistrées (joueurs, PNJ, objets du niveau, zones…). Sur un sol nu sans option, il est normal qu'il n'envoie rien.
- Rien sur quelqu’un ? Active `/3rdeye debug`, regarde-le et surveille la console. `0 option(s)` veut dire que rien ne correspond : trop loin, ou chaque `canInteract` a dit non.

## Pour les développeurs

L'[API du troisième œil](/api/thirdeye) ajoute tes options aux joueurs, PNJ, créatures, accessoires, objets de la carte et zones. Une option peut s'exécuter sur le serveur, déclencher un événement ou demander au client d'ouvrir ton écran. Passe `{ resource: 'your-resource' }` pour retirer automatiquement les options à l'arrêt de ta ressource. Tu peux aussi [griser une option en précisant la raison](/api/thirdeye#greyed-out-options) au lieu de la masquer.

Événement : `3rdeye:selected`.

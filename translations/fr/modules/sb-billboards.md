---
source: 602e1ce5ce
---

# sb-billboards

<div class="api-meta"><span class="tag server">Serveur</span><span class="tag client">Client</span></div>

Mets tes propres panneaux, affiches, avis et tableaux en direct n’importe où dans le monde. Réservé au staff.

En poser un, c’est comme construire dans un jeu de survie : ouvre le panneau de contrôle, choisis ce qui va sur le tableau, clique sur **Placer dans le monde**, et un contour doré lumineux suit ton viseur. Il se plaque à plat sur les murs, se tient debout sur les sols et se suspend aux plafonds. Tourne-le avec la molette, redimensionne-le, monte-le ou descends-le un peu, clique, et il est en place pour tout le monde. Pendant que tu vises, tu vois aussi le vrai modèle avec l’image déjà dessus (toi seul le vois).

Sous le capot, chaque tableau est un modèle que le serveur fait apparaître pour tout le monde, et le jeu de chaque joueur peint l’image dessus avec l’API `Billboards` d’ArcaneMP (1.18.2+). Le matériau garde l’éclairage du jeu, donc on a l’impression qu’il a toujours été là.

<figure>
  <img src="/img/billboard-placing.jpg" alt="Placer un tableau : la barre de contrôles" loading="lazy">
  <figcaption>Placer un tableau. La barre indique sur quoi il est fixé et quelle taille il fait.</figcaption>
</figure>

## Ce qu’un tableau peut afficher

| Type | Ce que c’est | Formats |
| --- | --- | --- |
| **Design** | Un des tableaux intégrés, rempli depuis le panneau : Avis, Avis de recherche, Enseigne de boutique, Une de la Gazette du sorcier, Classement de la Coupe des Quatre Maisons (en direct). Ils sont animés (lueur de bougie sur du parchemin, feuille d’or qui accroche la lumière, photos qui bougent, sable qui coule dans les sabliers des maisons). Décoche *Animé* pour une version fixe. | - |
| **Lien d’image** | Ta propre image venant du web, par un lien. Les liens de page Imgur marchent aussi (pour un album, ouvre l’image et copie son propre lien). | PNG, JPEG, **GIF (animé)**, WebP, SVG, AVIF, BMP. Les `.gifv` d’Imgur et les courts clips `mp4`/`webm` tournent en boucle sans le son. |
| **Image du serveur** | Un fichier dans `sb-billboards/images/` sur ton serveur. Redémarre la ressource après en avoir ajouté un. | PNG, JPEG, BMP (c’est ce que le jeu charge comme simple texture, donc pas de GIF animés ici : utilise un lien d’image pour ça) |
| **Page web** | N’importe quelle page `https://`, dessinée en direct. Personne ne peut cliquer dessus. | Ce que fait la page |

<figure>
  <img src="/img/billboard-designs.jpg" alt="Les cinq designs de tableau intégrés" loading="lazy">
  <figcaption>Les designs intégrés : Avis, Avis de recherche, Gazette du sorcier, Enseigne de boutique et la Coupe des Quatre Maisons en direct.</figcaption>
</figure>

La forme de l’image compte : une image en 2:1 sur un panneau en 2:1 rend bien, une image carrée est rognée (ou entourée de bandes si tu choisis *Image entière*).

## Les modèles de tableau (à lire en premier)

Un tableau a besoin d’un modèle du jeu capable de porter une image : un panneau, un tableau peint, une affiche. Spell-Box ne fournit aucun chemin de modèle, parce que je préfère que tu en choisisses qui existent vraiment dans ta version plutôt que de te fier à une supposition. Ça prend dix secondes :

1. `/billboard` → **Modèles** → **Choisir dans le monde**.
2. Vise un panneau ou un tableau peint qui fait partie du monde (un cadre bleu montre ce que tu as sélectionné) et clique.
3. Donne-lui un nom et clique sur **Enregistrer le modèle**.

Spell-Box lit le modèle et sa taille depuis le jeu et devine dans quel sens il est tourné. Si un tableau posé apparaît à l’envers, clique sur **Retourner** sur le modèle ; si l’image ne s’affiche pas, essaie les autres noms de texture (`Diffuse Map` sur les panneaux, `Diffuse` sur les tableaux peints) ou l’emplacement 1. Corriger un modèle déplace tous les tableaux qui l’utilisent, donc tu n’as jamais à les refaire.

<figure>
  <img src="/img/billboard-model.jpg" alt="Modifier un modèle de tableau" loading="lazy">
  <figcaption>Un modèle choisi dans le monde. Retourner corrige celui qui apparaît à l’envers.</figcaption>
</figure>

Tu peux aussi mettre des modèles dans `config/billboards.json` si tu veux les garder sous contrôle de version.

## Les contrôles pendant le placement

| Touche | Action |
| --- | --- |
| Clic gauche / Entrée | Le poser |
| Maj + clic gauche | Le poser et en placer un autre identique |
| Molette, Q / E | Tourner (maintiens Maj pour 1°) |
| Z / X | Plus petit / plus grand |
| R / F | Monter / descendre (Maj pour 1 cm) |
| G | Accrocher aux surfaces oui/non (non le garde en l’air devant toi) |
| T | Réinitialiser la rotation et la hauteur |
| Maintenir Alt | Te déplacer sans quitter l’outil |
| Clic droit / Retour arrière | Annuler |

Ton personnage ne bouge pas et ne lance pas de sorts pendant que tu places (la caméra, elle, bouge toujours), donc tes clics n’envoient pas de sorts dans le mur.

Le contour est doré au bon endroit, rouge sans support et violet si tu as désactivé l’aimantation. Pendant le déplacement, un trait discret indique la position actuelle du tableau.

## Le panneau

`/billboard` ouvre le panneau. **Boards** liste tous les tableaux par proximité avec Edit, Move, Copy et Take down. La recherche (`/`) porte sur le nom, le contenu, le modèle, l’identifiant et la carte. **New board** permet de remplir la fiche et de prévisualiser le résultat avant la pose. **Models** liste les maillages disponibles.

<figure>
  <img src="/img/billboard-panel.jpg" alt="Le panneau des tableaux" loading="lazy">
  <figcaption>/billboard : tous les tableaux, le plus proche d’abord.</figcaption>
</figure>

<figure>
  <img src="/img/billboard-edit.jpg" alt="Modifier un tableau avec un aperçu en direct" loading="lazy">
  <figcaption>Modifier un tableau, avec un aperçu en direct à droite.</figcaption>
</figure>

### Modifier les tableaux en place

- **Edit** (ou regarde le tableau et tape `/billboard`) modifie le contenu, le nom et les dimensions. **Adjust where it hangs** permet de le tourner de 15° dans chaque sens, de le retourner ou de le monter ou descendre de 10 cm sans le décrocher.
- **Move** le reprend avec l’outil de placement. **Copy** place un double.
- **Undo** (en haut ou Ctrl+Z dans le panneau) annule tes dernières actions une à une, de la pose au retrait en passant par les modifications et déplacements. Un tableau restauré garde son identifiant. Chaque membre de l’équipe dispose d’un historique de `undoSteps` actions, effacé au départ ou au redémarrage du serveur.
- Le formulaire vérifie ta saisie au fur et à mesure et conserve le brouillon quand le panneau se redessine ou que tu changes d’onglet.
- Dès que tu colles un lien, le panneau charge l’image, indique si elle fonctionne et ses dimensions, puis choisit le format adapté. Il signale les liens temporaires (Discord) ou indirects (résultats Google, Pinterest, Drive).

## Commandes

| Commande | Qui | Quoi |
| --- | --- | --- |
| `/billboard` (aussi `/billboards`, `/bb`) | `admin.billboards` | Ouvre le panneau. Regarde d’abord un tableau et il s’ouvre directement dessus. |
| `sbbillboards list` | console du serveur | Tous les tableaux avec leur id |
| `sbbillboards remove <id>` | console du serveur | En retire un |

Le rôle `admin` a déjà `admin.*`, donc les admins l’ont.

## Comment les tableaux arrivent chez les joueurs

À la connexion, le jeu reçoit tous les tableaux, ensuite seulement ceux qui changent. Il affiche les plus proches d’abord, par petits groupes pour éviter les saccades dans les rues animées. Les images du serveur portent jusqu’à `drawDistance`, les tableaux dynamiques jusqu’à `webRange`. Le jeu affiche au plus `clientBudget` tableaux et garde `maxLivePages` pages actives à la fois. Les tableaux visibles bénéficient d’une petite marge pour éviter le clignotement en limite de portée.

Déplacer ou redimensionner un tableau déplace son maillage en conservant l’image. Seuls une rotation ou un changement de carte le recréent.

## Config

`config/billboards.json` (écrit avec les valeurs par défaut au premier démarrage) :

| Réglage | Par défaut | Ce qu’il fait |
| --- | --- | --- |
| `maxBoards` | `200` | Le nombre maximum de tableaux sur le serveur. Le jeu de chaque joueur dessine au plus 256 textures personnalisées, toutes ressources confondues. |
| `allowImageLinks` | `true` | Le staff peut utiliser des images par lien. |
| `allowUrls` | `true` | Le staff peut mettre des pages web extérieures sur les tableaux. |
| `streamRange` | `30000` | Les joueurs à cette distance (cm) reçoivent le modèle d’un tableau. |
| `drawDistance` | `20000` | Au-delà de cette distance (cm), les joueurs ne dessinent plus le tableau. `0` ne s’arrête jamais. |
| `webRange` | `3000` | Les tableaux en direct (designs, liens d’image, pages web) ne tournent que pour les joueurs à cette distance (cm). Chaque tableau en direct est un petit navigateur en arrière-plan, donc reste raisonnable. Les images du serveur ignorent ce réglage. |
| `collision` | `true` | Les joueurs se cognent aux tableaux. |
| `ghostMesh` | `true` | Montre le vrai modèle à celui qui place pendant qu’il vise, pas seulement le contour. |
| `houseCupSeconds` | `60` | La fréquence à laquelle les tableaux de la Coupe des Quatre Maisons vérifient le classement. `0` le désactive. |
| `clientBudget` | `200` | Nombre maximal de tableaux visibles par joueur, les plus proches d’abord. Laisse de la marge, les ressources se partagent 256 textures personnalisées par joueur. |
| `maxLivePages` | `24` | Nombre maximal de tableaux dynamiques simultanés (créations, liens d’images, pages web) par joueur, les plus proches d’abord. |
| `undoSteps` | `20` | Nombre de changements personnels que chaque membre de l’équipe peut annuler. `0` désactive l’annulation. |
| `models` | `{}` | Les modèles de tableau par nom : `{ "mesh", "slot", "parameter", "size": { "width", "height", "depth" }, "pivotUp", "faceYaw", "material"? }` |

Les tableaux et les modèles choisis en jeu sont stockés dans la base de données (`sb_billboards`, `sb_billboard_models`). La référence complète de la config est sur [la page de config](/reference/config#billboards-json).

## Pour les développeurs

D’autres ressources peuvent aussi poser des tableaux, les modifier et les retirer. Voir [l’API Billboards](/api/billboards).

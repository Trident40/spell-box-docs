---
source: d53a0e2bbe
---

# Langues

Spell-Box parle 12 langues d’origine :

| Code | Langue | | Code | Langue |
| --- | --- | --- | --- | --- |
| `en` | English | | `hu` | Magyar |
| `de` | Deutsch | | `pl` | Polski |
| `nl` | Nederlands | | `pt` | Português (Brasil) |
| `es` | Español | | `th` | ภาษาไทย |
| `fr` | Français | | `tr` | Türkçe |
| `it` | Italiano | | `no` | Norsk (bokmål) |

Chaque joueur voit Spell-Box dans sa propre langue : les messages du chat, les menus, l’écran de connexion, la besace, le HUD, le troisième œil, tout. Deux personnes côte à côte peuvent lire deux langues différentes, et ça ne pose aucun problème.

::: tip Les traductions sont des brouillons de la communauté
L’anglais est la source. Les onze autres langues sont des premières versions que des locuteurs natifs peaufinent sur le [Discord](https://discord.gg/tkCjNeGZY6). Si quelque chose sonne bizarre dans ta langue, dis-le-nous là-bas, ou corrige-le toi-même (voir [Aider à traduire](#helping-translate)).
:::

## Comment la langue d’un joueur est choisie

Dans cet ordre :

1. **Ce qu’il a choisi.** Sur l’écran de connexion, il y a un bouton **Langue**, et en jeu il y a `/language`. Son choix est enregistré sur son compte Spell-Box, donc il le suit sur n’importe quel PC.
2. **Ce qu’utilise son système.** Un tout nouveau joueur reçoit la langue de son système, si le serveur la propose (`language.detect`).
3. **La langue par défaut du serveur** (`language.default`).

Rien ne change sur le personnage quand un joueur change de langue. Ça ne touche que ce qu’il voit.

## La configuration

Tout se trouve dans `core.json`, sous `language` :

```json
"language": {
  "default": "en",
  "available": ["en", "de", "nl", "es", "fr", "it", "hu", "pl", "pt", "th", "tr", "no"],
  "detect": true,
  "choose": true
}
```

| Réglage | Par défaut | Ce qu’il fait |
| --- | --- | --- |
| `language.default` | `"en"` | La langue du serveur. Tout le monde la voit tant qu’il n’a pas choisi la sienne, et c’est celle qu’utilise le texte produit par la console. |
| `language.available` | les douze | Les langues parmi lesquelles les joueurs peuvent choisir. Réduis-la à celles que ta communauté utilise vraiment. Une liste vide veut dire toutes les langues fournies avec Spell-Box. |
| `language.detect` | `true` | Fait démarrer les nouveaux joueurs dans la langue de leur système quand elle est dans la liste. |
| `language.choose` | `true` | Laisse les joueurs choisir (le sélecteur de la connexion et `/language`). Désactive-le et tout le monde voit `language.default`. |

Un serveur uniquement en allemand, par exemple :

```json
"language": { "default": "de", "available": ["de"], "choose": false }
```

## Changer n’importe quelle ligne

Tu n’as jamais besoin de modifier une ressource pour changer sa formulation. Crée un fichier dans `sb-core/config/locales/` qui porte le nom de la langue, et mets-y seulement les lignes que tu veux différentes :

```
sb-core/config/locales/en.json
```

```json
{
  "jobs.payday": "Payday! {amount} just landed in your vault. Don't spend it all at Honeydukes.",
  "school.bell.curfew": "Curfew! Back to {place} before Filch finds you."
}
```

Tes lignes passent avant celles fournies et survivent aux mises à jour. Garde les `{placeholders}` de la ligne d’origine, puisqu’ils sont remplacés par de vraies valeurs. Les clés se trouvent dans le `locales/en.json` de chaque ressource (`sb-jobs/locales/en.json` et ainsi de suite).

### Une langue qu’on ne fournit pas

Même astuce : ajoute `config/locales/cy.json` avec toutes les lignes en gallois (copie les fichiers anglais comme point de départ), mets `"cy"` dans `language.available`, et ajoute `"core.language.name": "Cymraeg"` pour que le sélecteur affiche son nom.

### Les noms qui viennent de ta config

Les objets, métiers, grades, matières et lieux viennent de tes fichiers de config. Ceux fournis avec Spell-Box sont traduits, **tant que tu ne les as pas renommés**. Renomme le Bureau des Aurors en « Chasseurs de mages noirs » et toutes les langues affichent ton nom, exactement comme tu l’as écrit. Si tu veux qu’un élément renommé soit traduit lui aussi, ajoute sa clé dans ton `config/locales/<code>.json` (par exemple `"core.job.auror": "Dunkelzauberer-Jäger"` dans `de.json`).

## Ce qui reste en anglais

Les outils du staff et de la console (le menu du staff et le panneau web de `sb-admin`, les commandes de console, les recherches réservées au staff) restent en anglais. Ils sont faits pour l’équipe du serveur, et ça garde le support simple. Tout ce qu’un joueur lit est traduit, y compris les notifications qu’une action du staff lui envoie.

Les noms de commandes restent aussi les mêmes dans toutes les langues (`/timetable` est `/timetable` partout), donc les guides et l’aide d’autres serveurs marchent toujours.

## Aider à traduire

Les traducteurs travaillent dans le dossier `locales/` de chaque ressource, avec un fichier JSON par langue. Le dépôt contient un guide, `TRANSLATING.md`, avec les règles (placeholders, pluriels, termes de l’univers) et deux commandes pratiques :

```sh
pnpm i18n check        # every language against English: missing, extra or broken lines
pnpm i18n todo de      # what's left to translate in one language
```

Pour tes propres ressources, voir [Les traductions dans l’API](/api/i18n).

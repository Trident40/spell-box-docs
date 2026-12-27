---
source: a242a9b1f7
---

# Bijwerken

Spell-Box bijwerken komt meestal neer op "vervang de gebouwde bestanden en herstart".

## De korte versie

Nieuwe releases komen op [GitHub Releases](https://github.com/Trident40/spell-box/releases) en worden aangekondigd op de [Spell-Box-Discord](https://discord.gg/tkCjNeGZY6).

1. Stop de server.
2. Maak een back-up van je database. (Dat zou je toch al moeten doen. `mysqldump spellbox > backup.sql` duurt een paar seconden.)
3. Vervang in elke map `sb-*` zowel de map `dist/` als `package.json` door de versies uit de map `resources` van de nieuwe release. Doe dat altijd in elke map, want via `package.json` vertelt een resource de server ook welke scripts en pagina's hij heeft.
4. **Houd je `config/`-mappen.** Kopieer er niet overheen.
5. Start de server.

## Versies

Spell-Box heeft één versienummer, en elke `sb-*`-resource in een release draagt het in zijn `package.json`. Als `sb-core` start, is het eerste wat het print die versie:

```
[sb-core] Spell-Box 0.2.28 starting on ArcaneMP 1.18.2
```

Heeft een `sb-*`-map naast `sb-core` een andere versie, dan zegt het dat er meteen achteraan:

```
[sb-core] these resources aren't Spell-Box 0.2.28: sb-school (0.2.27). Update every sb-* folder from the same release (dist/ and package.json) so they match.
```

Dat is een waarschuwing, geen fout, en de server draait gewoon door. Bijna altijd betekent het dat er bij een update een map is overgeslagen. Kopieer `dist/` en `package.json` van die resource uit de release en herstart.

## Wat gebeurt er met mijn config?

Niets. Spell-Box overschrijft een configbestand nooit zodra het bestaat, dus je instellingen overleven elke update.

Nieuwe instellingen krijgen automatisch hun standaardwaarde, ook al staan ze nog niet in je bestand. Wil je er een aanpassen, voeg hem dan met de hand toe aan je bestand. De [config-naslag](/reference/config) somt altijd elk veld op.

## Wat gebeurt er met mijn database?

`sb-core` en de modules draaien hun eigen migraties als ze starten. Elke migratie draait precies één keer en wordt bijgehouden in de database, dus een nieuwe versie past alleen toe wat nog ontbreekt en gaat verder. Er wordt niets gereset en je hoeft niets met de hand te draaien.

## Herstart de server, niet alleen de resource

Herstart na het bijwerken de hele server en laat spelers opnieuw joinen. Losse resources herstarten terwijl mensen verbonden zijn kan ervoor zorgen dat hun client nog de oude scripts draait.

## Als een module een pagina krijgt

Soms krijgt een servermodule een eigen clientscript en pagina. In 0.2.35 geldt dat voor sb-gringotts en sb-jobs. De nieuwe bestanden zitten al in `dist/` en staan in de nieuwe `package.json`. Kopieer je alleen `dist/` en houd je de oude `package.json`, dan laadt de server de pagina nooit. Bij `/gringotts` of `/job` verschijnt er dan niets, ook geen foutmelding.

Deze pagina's hebben `sb-ui` nodig, dus laat die draaien.

## Nieuwe resources in een release

Voegt een release een nieuwe `sb-*`-map toe, kopieer dan de hele map erin. Hij schrijft zijn eigen `config/` de eerste keer dat hij draait, net als bij een verse installatie.

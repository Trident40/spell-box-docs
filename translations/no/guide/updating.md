---
source: a242a9b1f7
---

# Oppdatering

Å oppdatere Spell-Box er stort sett "bytt ut de bygde filene og start på nytt".

## Kortversjonen

Nye utgivelser legges ut på [GitHub Releases](https://github.com/Trident40/spell-box/releases) og annonseres på [Spell-Box-Discorden](https://discord.gg/tkCjNeGZY6).

1. Stopp serveren.
2. Ta en sikkerhetskopi av databasen. (Det burde du gjøre uansett. `mysqldump spellbox > backup.sql` tar sekunder.)
3. I hver `sb-*`-mappe erstatter du mappen `dist/` og filen `package.json` med dem fra mappen `resources` i den nye utgaven. Bytt begge i hver mappe hver gang, for `package.json` forteller også serveren hvilke skript og sider ressursen har.
4. **Behold `config/`-mappene dine.** Ikke kopier over dem.
5. Start serveren.

## Versjoner

Spell-Box har ett versjonsnummer, og hver `sb-*`-ressurs i en utgivelse har det i sin `package.json`. Når `sb-core` starter, er det første den skriver ut denne versjonen:

```
[sb-core] Spell-Box 0.2.28 starting on ArcaneMP 1.18.2
```

Hvis en `sb-*`-mappe ved siden av `sb-core` har en annen versjon, sier den fra rett etterpå:

```
[sb-core] these resources aren't Spell-Box 0.2.28: sb-school (0.2.27). Update every sb-* folder from the same release (dist/ and package.json) so they match.
```

Det er en advarsel, ikke en feil, og serveren fortsetter. Det betyr nesten alltid at en mappe ble glemt under en oppdatering. Kopier `dist/` og `package.json` for den ressursen fra utgivelsen og start på nytt.

## Hva skjer med configen min?

Ingenting. Spell-Box overskriver aldri en config-fil når den først finnes, så innstillingene dine overlever hver oppdatering.

Nye innstillinger får standardverdiene sine automatisk selv om de ikke står i filen din ennå. Vil du endre en, legg den inn i filen for hånd. [Config-oppslaget](/reference/config) lister alltid hvert felt.

## Hva skjer med databasen min?

`sb-core` og modulene kjører sine egne migreringer når de starter. Hver migrering kjører nøyaktig én gang og blir registrert i databasen, så en ny versjon bruker bare det den mangler og fortsetter. Ingenting nullstilles, og ingenting må kjøres for hånd.

## Start serveren på nytt, ikke bare ressursen

Etter en oppdatering, start hele serveren på nytt og la spillerne koble til igjen. Å starte enkeltressurser på nytt mens folk er tilkoblet kan gjøre at klienten deres fortsatt kjører de gamle skriptene.

## Når en modul får en side

En modul som bare kjørte på serveren, kan få et klientskript og en egen side. I 0.2.35 gjelder det sb-gringotts og sb-jobs. Du trenger ikke gjøre noe ekstra. De nye filene ligger i `dist/` og er oppført i den nye `package.json`. Kopierer du bare `dist/` og beholder den gamle `package.json`, laster serveren aldri den nye siden. Da skjer det ingenting på skjermen når du bruker `/gringotts` eller `/job`, og du får ingen advarsel.

Disse sidene trenger `sb-ui`, så la den kjøre.

## Nye ressurser i en utgivelse

Hvis en utgivelse legger til en ny `sb-*`-mappe, kopier hele mappen inn. Den skriver sin egen `config/` første gang den kjører, akkurat som på en ny installasjon.

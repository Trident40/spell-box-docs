---
source: 058bff57b4
---

# Noe gikk i stykker

De vanlige mistenkte, og hva du gjør med hver av dem.

## sb-core sier den ikke kan logge inn på MySQL

På en helt ny installasjon er det normalt, se [steg 3 i installeringen](/guide/installation#_3-start-once-it-s-meant-to-complain). Ellers sjekk `database.mysql`-blokken i `sb-core/config/core.json`:

- Er passordet riktig? Standardverdien `change-me` er bare en plassholder.
- Står MySQL på en annen maskin? Da må brukeren ha tilgang fra spillserverens adresse, ikke bare `localhost`.
- Kan du koble til med de samme detaljene fra kommandolinjen? `mysql -u spellbox -p spellbox`

## "config/whatever.json is invalid"

Spell-Box sjekker hver config-fil når den starter, og nekter å starte med en ødelagt en. Det er med vilje: bedre med en tydelig melding ved oppstart enn en rar feil tre timer senere. Meldingen navngir filen og det nøyaktige feltet:

```
config/core.json is invalid:
  - characters.maxCharacters: Too big: expected number to be <=10
```

Rett opp det feltet og start igjen. Hvis den sier at filen "is not valid JSON", har du sannsynligvis et komma for mye på slutten eller et manglende anførselstegn.

## En annen ressurs sier at sb-core ikke kjører

Tre ting å sjekke:

1. Mappen heter nøyaktig `sb-core`.
2. `sb-core` selv har startet. Rull opp i konsollen, dens egen feil står over denne.
3. Hvis det er *din* ressurs, står `sb-core` i dens `resourceDependencies`. Se [Din første ressurs](/build/your-first-resource#_1-set-up).

## "These resources aren't Spell-Box x.y.z"

`sb-core` fant en `sb-*`-mappe fra en annen utgivelse. Å blande utgivelser kan gi rare feil, fordi ressursene forventer hverandres nyeste funksjoner. Bytt ut `dist/` og `package.json` for den ressursen med de fra utgivelsen `sb-core` er på, og start på nytt. Se [Oppdatering](/guide/updating#versions).

## En spiller fikk en rød boks i hjørnet

Det er [feilboksen](/core/error-box): et skript krasjet, og Spell-Box sier fra til dem. Be dem trykke **F10**, klikke på feilen og lime den inn til deg. Rapporten har en referanse som `S-Q4XH2P` eller `C-7K2M9Q`; skriv `sberrors S-Q4XH2P` i serverkonsollen for hele feilen med stack.

Vil du se en uten at noe er ødelagt? `/testerror`.

## Musepekeren til en spiller sitter fast på skjermen

Skriv dette i **serverkonsollen**:

```
sbcheck
```

Eller `sbcheck 3` for bare spilleren med øktnummer 3. Den spør spillet deres hva som har musen og tastaturet, og skriver svaret med vanlige ord: hvilken skjerm som er åpen, om en lukket side fortsatt har fokus på et tekstfelt, og om en ressurs holder en kontrollås. Spillere kan skrive `/sbcheck` i chatten for samme rapport.

Spell-Box sine egne skjermer går alle gjennom [fokusbehandleren](/core/focus-manager), som alltid gir tilbake kontrollen. Hvis rapporten sier at en kontrollås holdes, er det en annen ressurs på serveren din, for Spell-Box tar aldri en.

## En spiller har glemt PIN-en eller passordet

Glemt PIN: det kan de fikse selv. På PIN-skjermen er det en lenke *Glemt PIN-en?*, og passordet deres setter en ny.

Glemt begge, eller låst ute:

```
sbaccount unlock <who>
sbaccount reset <who>
```

`unlock` fjerner en utestengning. `reset` sletter passordet og PIN-en, og neste gang de kobler til fra en PC som allerede er knyttet til kontoen, velger de nye. Mer på [kontosiden](/core/accounts#staff-tools).

## En stabskommando sier at jeg ikke har lov

Skriv `/id` og sjekk at Spell-Box-ID-en stemmer med det som står i `permissions.owners`, eller at rollen du fikk faktisk inneholder tillatelsen kommandoen vil ha. [Tillatelsesoppslaget](/reference/permissions) lister hvilken kommando som trenger hva.

## En kommando sier "Pick a character first"

De fleste kommandoer trenger en karakter i spill. De som virker på karakterskjermen er merket på [kommandosiden](/reference/commands).

## Står du fortsatt fast?

Skriv `sberrors` i konsollen for de siste feilene. Sett så `"logLevel": "debug"` i `core.json`, start på nytt og les hva `sb-core` skriver ut mens problemet skjer. Åpne så en issue med den loggen, ArcaneMP-versjonen din og hva du holdt på med, eller ta det med til [Spell-Box-Discorden](https://discord.gg/tkCjNeGZY6).

---
source: de94a3c320
---

# Er is iets stuk

De gebruikelijke verdachten, en wat je aan elk kunt doen.

## sb-core zegt dat hij niet kan inloggen op MySQL

Bij een nieuwe installatie is dat normaal, zie [stap 3 van de installatie](/guide/installation#_3-start-once-it-s-meant-to-complain). Het bericht geeft de MySQL-code en de gebruikelijke betekenis.

| Code | Gebruikelijke oorzaak |
| --- | --- |
| `ER_ACCESS_DENIED_ERROR` | Onjuiste gebruikersnaam of onjuist wachtwoord, of die gebruiker mag vanaf deze computer geen verbinding maken. |
| `ER_BAD_DB_ERROR` | De database bestaat nog niet. Maak die eerst aan. |
| `ER_DBACCESS_DENIED_ERROR` | De gebruiker bestaat maar heeft geen toegang tot die database. Geef daar `GRANT ALL` op. |
| `ECONNREFUSED` | Op dat adres en die poort luistert niets. Draait MySQL? |
| `ENOTFOUND` | De hostnaam kan niet worden omgezet. Controleer `host` op typefouten. |
| `ETIMEDOUT` | De verbinding verliep, mogelijk door een firewall of de verkeerde host. |

Bij een fout die niet vanzelf overgaat, zoals een verkeerd wachtwoord, ontbrekende database of onjuiste hostnaam, stopt het meteen zonder nieuwe poging. Controleer anders het blok `database.mysql` in `sb-core/config/core.json`.

- Klopt het wachtwoord? De standaard `change-me` is maar een opvuller.
- Staat MySQL op een andere machine? Dan moet de gebruiker toegestaan zijn vanaf het adres van de gameserver, niet alleen vanaf `localhost`.
- Kun je met dezelfde gegevens verbinden vanaf de commandoregel? `mysql -u spellbox -p spellbox`

## "config/whatever.json is invalid"

Spell-Box controleert elk configbestand bij het starten en weigert op te starten met een kapot bestand. Dat is met opzet: liever een duidelijke melding bij het opstarten dan een vreemde bug drie uur later. De melding noemt het bestand en het precieze veld:

```
config/core.json is invalid:
  - characters.maxCharacters: Too big: expected number to be <=10
```

Repareer dat veld en start opnieuw. Staat er dat het bestand "not valid JSON" is, dan heb je waarschijnlijk een komma te veel aan het eind of een ontbrekend aanhalingsteken.

## Een andere resource zegt dat sb-core niet draait

Drie dingen om te checken:

1. De map heet precies `sb-core`.
2. `sb-core` zelf is gestart. Scroll omhoog in de console, zijn eigen fout staat boven deze.
3. Is het *jouw* resource, dan staat `sb-core` in de `resourceDependencies`. Zie [Je eerste resource](/build/your-first-resource#_1-set-up).

## "These resources aren't Spell-Box x.y.z"

`sb-core` heeft een `sb-*`-map uit een andere release gevonden. Releases mengen kan rare bugs geven, omdat de resources elkaars nieuwste functies verwachten. Vervang `dist/` en `package.json` van die resource door die uit de release waar `sb-core` op zit, en herstart. Zie [Bijwerken](/guide/updating#versions).

## Een speler kreeg een rood vak in de hoek

Dat is het [foutvak](/core/error-box): er is een script gecrasht en Spell-Box vertelt het hem. Vraag hem op **F10** te drukken, op de fout te klikken en hem naar je te sturen. Het rapport heeft een referentie zoals `S-Q4XH2P` of `C-7K2M9Q`; typ `sberrors S-Q4XH2P` in de serverconsole voor de volledige fout en stack.

Wil je er een zien zonder dat er iets stuk is? `/testerror`.

## De cursor van een speler blijft op het scherm hangen

Typ dit in de **serverconsole**:

```
sbcheck
```

Of `sbcheck 3` voor alleen de speler met sessienummer 3. Het vraagt zijn spel wat de muis en het toetsenbord heeft en print het antwoord in gewone woorden: welk scherm open is, of een gesloten pagina nog een tekstvak in focus heeft, en of een resource een besturingsvergrendeling vasthoudt. Spelers kunnen `/sbcheck` in de chat typen voor hetzelfde rapport.

De eigen schermen van Spell-Box gaan allemaal via [de focusmanager](/core/focus-manager), die de invoer altijd teruggeeft. Zegt het rapport dat er een besturingsvergrendeling wordt vastgehouden, dan is dat een andere resource op je server, want Spell-Box neemt er nooit een.

## Een speler is zijn pincode of wachtwoord vergeten

Pincode vergeten: dat kan hij zelf oplossen. Op het pincodescherm staat een link *Pincode vergeten?*, en met zijn wachtwoord stelt hij een nieuwe in.

Allebei vergeten, of buitengesloten:

```
sbaccount unlock <who>
sbaccount reset <who>
```

`unlock` heft een blokkade op. `reset` wist het wachtwoord en de pincode, en de volgende keer dat hij joint vanaf een pc die al aan het account gekoppeld is, kiest hij nieuwe. Meer op de [accountpagina](/core/accounts#staff-tools).

## Een teamcommando zegt dat ik het niet mag

Typ `/id` en controleer of het Spell-Box-id overeenkomt met wat in `permissions.owners` staat, of dat de rol die je kreeg echt het recht bevat dat het commando wil. De [rechtennaslag](/reference/permissions) somt op welk commando wat nodig heeft.

## Een commando zegt "Pick a character first"

De meeste commando's hebben een personage in het spel nodig. Welke werken op het personagescherm, staat aangegeven op de [commandopagina](/reference/commands).

## Kom je er nog steeds niet uit?

Typ `sberrors` in de console voor de nieuwste fouten. Zet daarna `"logLevel": "debug"` in `core.json`, herstart en lees wat `sb-core` print terwijl het probleem gebeurt. Open dan een issue met die log, je ArcaneMP-versie en wat je aan het doen was, of breng het naar de [Spell-Box-Discord](https://discord.gg/tkCjNeGZY6).

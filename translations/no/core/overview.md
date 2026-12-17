---
source: 5dc1f0ab66
---

# Det store bildet

Før detaljene kommer hele greia på én side. Leser du bare én side i denne delen, så la det være denne.

## En kjerne og en ring av moduler

```
                    ┌───────────────────────────────────────────────┐
                    │                    sb-core                    │
                    │  accounts · characters · money · items        │
                    │  jobs & gangs data · permissions · database   │
                    │  events · callbacks · commands · focus        │
                    └───────────────────────┬───────────────────────┘
                                            │  the public API
      ┌──────────┬───────────┬──────────┬───┴──────┬───────────┬──────────┬──────────┐
   sb-ui    sb-login   sb-characters  sb-school  sb-spells   sb-jobs  sb-gringotts  ...
                                                                              your resources
```

`sb-core` eier dataene og reglene. Bortsett fra [feilboksen](/core/error-box) tegner den ingenting, og den legger knapt til noe spilling på egen hånd. Skjermene, skolen, lønn, banken og stabsverktøyene ligger hver i sin egen ressurs, og alle sammen er bygget på det samme API-et som du får.

Det er ikke bare et slagord, det blir håndhevet: det finnes en test i repoet som feiler hvis en modul importerer koden til en annen modul. Den eneste måten de kan snakke sammen på, er den samme måten du kan.

## Hva kjernen har ansvar for

| Ting | Kortversjonen | Les mer |
| --- | --- | --- |
| Kontoer | Hver spiller får en fast Spell-Box-ID, et øktnummer for dette besøket og (hvis du vil) en innlogging med passord og PIN. | [Kontoer og ID-er](/core/accounts) |
| Karakterer | Flere per konto. Hver av dem er en `citizenId`, et livsstadium, en skolemappe, en jobb, penger, gjenstander og et utseende. | [Karakterer](/core/characters) |
| Penger | Galleoner, sigder og knuter, lagret som hele knuter, med en logg over hver eneste flytting. | [Penger](/core/money) |
| Gjenstander | Gjenstandslisten, plasser, stabling og hva som skjer når noe brukes. | [Gjenstander](/core/items) |
| Jobber og gjenger | Listene og gradene deres, og reglene for hvem som får ha hva. | [Jobber og gjenger](/core/jobs-and-gangs) |
| Tillatelser | Roller laget av tillatelsesmønstre, som gis til kontoer. | [Tillatelser](/core/permissions) |
| Kommunikasjon | En felles hendelsesbuss, callbacks fra klient til server, push fra server til klient, chat- og konsollkommandoer. | [Hendelser og callbacks](/core/events-and-callbacks) |
| Input | Én behandler bestemmer hvilken skjerm som har musen og tastaturet. | [Fokusbehandleren](/core/focus-manager) |
| Lagring | MySQL med en pool, samlede lagringer og migreringer per ressurs. | [Databasen](/core/database) |

## En spillers tur gjennom systemet

Følger du én spiller fra de kobler til til de spiller, ser du hvordan bitene gir stafettpinnen videre til hverandre:

1. **De kobler til.** `sb-core` gir dem et øktnummer og slår opp (eller lager) Spell-Box-kontoen deres.
2. **Porten.** Hvis innloggingen er på, viser `sb-login` innloggingen i fullskjerm. All sjekkingen skjer i `sb-core`; modulen er bare siden.
3. **`account:connected` utløses.** De er logget inn. `sb-characters` hører det og viser karaktervalget.
4. **De velger eller lager en karakter.** `sb-characters` kaller `sb.characters.select(...)` eller `create(...)`. For en ny karakter kjører opprettelseskrokene først, og det er der `sb-school` fordeler dem og melder dem på fagene for første klasse.
5. **`player:loaded` utløses.** Karakteren er i spill. `sb-ui` tegner HUD-en, `sb-spells` legger på formellåsene deres, og ressursene dine får sin tur.
6. **De spiller.** Hver endring går gjennom en metode på spilleren (`player.money.add`, `player.setJob`, ...), som validerer den, synkroniserer den til klienten deres og utløser en hendelse.
7. **De går, eller skriver `/logout`.** Karakteren lagres og `player:unloaded` utløses.

Karakterer i spill lagres også hvert minutt i én samlet runde, så en krasj koster deg i verste fall ett minutt.

## Server og klient

Hver ressurs kan ha et serverskript (kjører i serverens Node.js), et klientskript (kjører i spillet til spilleren) og nettsider (UI-et). Spell-Box holder trafikken mellom dem bevisst smal:

- **Server → klient** går over én kanal. Du kaller `player.push('my:event', data)` og lytter på klienten med `getSpellBoxClient().on('my:event', ...)`.
- **Klient → server** går gjennom callbacks, som har rate limiting og validering: `callbacks.trigger('my:thing', input)`.
- **Karakterens data** synkroniseres automatisk til dens egen klient, så klientkode kan bare lese `getPlayerData()`.

Regelen bak alt sammen: **serveren bestemmer, klienten viser.** Priser, beløp og tillatelser regnes alltid ut på serveren.

## Én felle det er lurt å vite om tidlig

ArcaneMP *kopierer* verdier når de går mellom ressurser. Bare objektets egne egenskaper blir med over, så klassemetoder og gettere er borte på den andre siden, og endrer du kopien din, endres ikke originalen.

Spell-Box er bygget rundt dette, så stort sett merker du det aldri. Men det er grunnen til at et par API-kall ber deg **returnere** det du endret:

```ts
player.updateSchool((school) => { school.year = 3; return school; });
```

Og det er grunnen til at `sb.database.db` er en spørringsbygger som bor inne i *din* ressurs. Mer om det i [Databasen](/core/database).

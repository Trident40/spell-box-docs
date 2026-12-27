---
source: 74ae856ccf
---

# Feilboksen

Når et skript går i stykker, skal ingen måtte gjette. Spell-Box viser feilen til spilleren med en gang, i en rød boks øverst i venstre hjørne, og gir dem en måte å kopiere hele greia med ett klikk og sende den til deg.

<img src="/img/error-boxes.jpg" alt="Røde feilbokser øverst i venstre hjørne" loading="lazy">

Hver boks sier hvilken ressurs som gikk i stykker, hvor (et klientskript, et serverskript eller en UI-side), feilen, og en kort referanse som `C-7K2M9Q`. Serverkonsollen din skriver ut den samme feilen under den samme referansen, så en spiller kan lime inn "C-7K2M9Q", og du kan finne den.

## Kopiere en feil

Boksene tar aldri musen, så de kan ikke komme i veien for spillingen. For å klikke på en trykker spilleren **F10** (eller skriver `/errors`), og feilloggen åpnes:

<img src="/img/error-log.jpg" alt="Feilloggen, med én feil kopiert og én som viser stacken sin" loading="lazy">

Klikker du på en feil, kopieres en rapport som denne til utklippstavlen:

````
```
Spell-Box error report (C-7K2M9Q)
Where:   sb-inventory, client script (satchel)
Error:   TypeError: Cannot read properties of undefined (reading 'slot')
Seen:    4 times, first 2026-12-17 00:58:12, last 2026-12-17 00:59:40
Player:  session 4, SB-7KQ2MX, character CIT10293
Version: Spell-Box 0.2.28, ArcaneMP 1.18.2
Stack:
  at useItem (sb-inventory/dist/client.js:212:18)
  at Object.use (sb-inventory/dist/client.js:240:5)
```
````

Kodeblokken gjør det lett å lime inn i Discord. **Kopier alt** kopierer alle feilene i loggen, **Detaljer** viser kallstakken, og **Esc** eller F10 igjen lukker loggen.

Bruk **↑** og **↓** for å bla mellom feil, **Home** og **End** for å gå til første eller siste feil, **Enter** for å kopiere valgt feil og **→** og **←** for å vise eller skjule detaljer. Spillerne kan endre tasten under Kontroller i delen med servernavnet ditt. Pausemenyen er sperret mens loggen er åpen, så Esc lukker bare loggen.

## Hva som fanges opp

Alt i hver `sb-*`-ressurs, uten at du gjør noe:

| Hvor | Hva |
| --- | --- |
| Klientskript | Alt som logges med `console.error`, `Events.on`-handlere som kaster eller avviser, tidtakere som kaster. |
| UI-sider | Skriptfeil og ubehandlede promise-avvisninger på hver side bygget på `@spellbox/ui-kit`. |
| Serverskript | Kommandoer, callbacks, `sb.on`-lyttere, `sb.every`-tidtakere, alt som logges med `sb.logger(...).error`, og feil som ingenting fanget i det hele tatt. |

En serverfeil som hører til en spiller (kommandoen deres gikk i stykker, callbacken deres feilet) går til den spilleren. En som ikke hører til noen, som en tidtaker, går til staben som er pålogget.

Dine egne ressurser kan bli med med én linje. Se [fange dine egne feil](#your-own-resources) nedenfor.

## Holde støyen nede

- Den samme feilen igjen er den samme boksen, med et tall på (`×20`), ikke tjue bokser.
- Boksene blekner etter `fadeSeconds` (12 som standard). En tynn strek langs bunnen viser hvor lang tid som er igjen.
- Bare `maxOnScreen` bokser (3) vises samtidig, med den nyeste øverst. Eldre ligger fortsatt i loggen.
- Konsollen skriver ut en feil høyst én gang i minuttet, og sier så hvor mange ganger til den skjedde.
- En klient kan bare sende et visst antall feil i sekundet, og aldri den samme mer enn to ganger i minuttet.

## Hva spillere aldri ser

Feil kan inneholde ting ingen utenfor serveren din bør lese, så det er to lag.

**Serverfeil oppsummeres for spillere.** Som standard ser en spiller som ikke er i staben "Noe gikk galt på serveren" med referansen og kommandoen som gikk i stykker, aldri feilteksten eller stacken. Staben, og du, ser det ekte.

**Alt en spiller ser blir vasket.** Mappestier på serveren kuttes ned til ressursen (`sb-core/dist/server.js:120`), og passord, tokens, tilkoblingsstrenger (`mysql://user:pass@...`), lagrede hasher og IP-adresser blankes ut. Det gjelder staben også.

Den fulle, uvaskede feilen finnes bare i serverkonsollen din.

## Innstillinger

Under `errors` i `sb-core/config/core.json`:

```json
"errors": {
  "enabled": true,
  "show": "everyone",
  "serverDetail": "staff",
  "serverErrorsToStaff": true,
  "logClientErrors": true,
  "fadeSeconds": 12,
  "maxOnScreen": 3
}
```

| Innstilling | Standard | Hva den gjør |
| --- | --- | --- |
| `enabled` | `true` | Hele greia på eller av. |
| `show` | `"everyone"` | Hvem som ser boksene og loggen: `everyone`, `staff` (spillere med `admin.errors`) eller `off`. Konsollen din får fortsatt hver feil. |
| `serverDetail` | `"staff"` | Hvem som ser den ekte teksten i serverfeil. `everyone` viser den, vasket, til spillere også. |
| `serverErrorsToStaff` | `true` | Serverfeil som ikke hører til én spiller går til staben som er pålogget. |
| `logClientErrors` | `true` | Skriv ut klient- og sidefeilene til spillerne i konsollen din, med hvem som fikk dem. |
| `fadeSeconds` | `12` | Hvor lenge en boks blir stående, opp til 600. `0` beholder den til loggen åpnes. |
| `maxOnScreen` | `3` | Bokser på skjermen samtidig, 1 til 8. |

"Staben" betyr tillatelsen `admin.errors`. Eiere og standardrollen `admin` har den.

## Kommandoer

| Kommando | Hvem | Gjør |
| --- | --- | --- |
| `/errors` | Alle | Åpner feilloggen din. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | Lager en ufarlig testfeil så du kan se at alt virker. Uten argument gjør den alle tre. |
| `sberrors` | Serverkonsollen | De siste 15 feilene med referansene sine. |
| `sberrors <ref>` | Serverkonsollen | Én feil i sin helhet, med stack og alt. |

## Dine egne ressurser

**Klientskript:** én linje helt øverst.

```ts
import { catchErrors } from '@spellbox/sdk';
catchErrors('honeydukes');
```

Feilene dine dukker nå opp merket `honeydukes`. Det endrer ingenting ved hvordan koden din kjører: feil kastes videre akkurat som før. Den returnerer en funksjon for feil du fanger og likevel vil vise:

```ts
const report = catchErrors('honeydukes');
report({ message: 'The shop had no stock list', context: 'shop' });
```

**Sider:** hvis siden din bruker `@spellbox/ui-kit` og du åpner den med [`createManagedView`](/api/views-and-focus), fanges feilene dens allerede.

**Serverskript:** feil i kommandoene, callbackene og `sb.on`-lytterne dine rapporteres for deg, og det samme gjør alt du logger med `sb.logger('honeydukes').error('restock failed', err)`. For alt annet:

```ts
sb.errors.report(err, { source: player.source, context: 'restock' });
```

Med `source` ser den spilleren det. Uten ser staben det. Den returnerer referansen.

Bruker du ikke API-et til Spell-Box i den filen? `reportServerError('honeydukes', err)` fra SDK-en gjør det samme, og gjør ingenting hvis `sb-core` ikke kjører.

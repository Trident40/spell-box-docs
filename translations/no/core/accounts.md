---
source: 8f4b31fad1
---

# Kontoer og Spell-Box-ID-er

Det finnes tre ID-er i Spell-Box, og det lønner seg å holde dem fra hverandre, for å bruke feil ID er den klassiske tabben.

| ID | Ser ut som | Tilhører | Varer |
| --- | --- | --- | --- |
| **Spell-Box-ID** | `SB-7KQ2MX` | Kontoen til spilleren | For alltid |
| **Øktnummer** | `3` | En spiller som er pålogget akkurat nå | Til de går |
| **Borger-ID** | `AB12CD34` | Én karakter | For alltid |

Én konto har flere karakterer. Én tilkoblet spiller har ett øktnummer. Så enkelt er det.

## Spell-Box-ID-en

Hver spiller har en Spell-Box-konto med en fast ID som `SB-7KQ2MX`. Karakterer, roller og alt annet henger på den ID-en.

Det er den staben bruker for å snakke om en spiller som ikke er pålogget, og det er den dine egne ressurser bør bruke for alt som tilhører *personen* og ikke én av karakterene deres:

```ts
const account = sb.accounts.get(source);
account?.spellboxId;   // "SB-7KQ2MX"
account?.username;     // "nimbus2000", when the login screen is on
account?.sessionId;    // 3
account?.signedIn;     // true once they're past the login screen

player.data.accountId; // the same Spell-Box id, straight off a character
```

## Øktnumre

Alle som er pålogget får også et kort nummer: 1 til den første spilleren, 2 til den neste, og så videre. Når noen går, blir nummeret ledig og brukes igjen.

Det er nummeret staben skriver i kommandoer, for ingen har lyst til å skrive `SB-7KQ2MX` midt i en scene:

```
/givemoney 3 purse 5g
/points 12 +5 lovely wand work
```

Hver spiller kan se sitt eget med `/id`. Kommandoer som tar en spiller godtar enten øktnummeret eller en Spell-Box-ID, og i din egen kode gjør `sb.findPlayer(...)` det oppslaget for deg (den tar også en borger-ID):

```ts
const target = sb.findPlayer(args[0]);     // "3", "SB-7KQ2MX" or a citizen id -> their character
if (!target) return say('Nobody in play matches that.');
```

Trenger du tilkoblingen og ikke karakteren (for eksempel noen som fortsatt står på innloggingsskjermen), gir `sb.accounts.resolve(...)` deg `source`-en deres.

::: warning Lagre aldri et øktnummer
Ti minutter senere betyr det en helt annen person. Lagre borger-ID-en for en karakter, eller Spell-Box-ID-en for en konto.
:::

## Innloggingsskjermen

ArcaneMP beviser allerede hvilken nøkkelfil en spiller koblet til med, og det kan ikke forfalskes over nettverket. Men det er fortsatt en fil på PC-en deres. Kopierer noen den, er de deg. Mister du den, er karakterene dine borte.

Så med `accounts.login` på (det er på som standard) går spillerne gjennom en innlogging i fullskjerm før karaktervalget. Den skjermen er modulen [`sb-login`](/modules/sb-login).

- **Første besøk:** velg et kontonavn, et passord og en PIN.
- **Hvert besøk etter det:** bare PIN-en. Serveren kjenner allerede PC-en.
- **En ny PC, eller en mistet nøkkelfil:** logg inn med navn og passord, så husker den PC-en deg fra da av.
- **Glemt PIN-en:** passordet setter en ny.

<figure>
  <img src="/img/login-pin.jpg" alt="PIN-skjermen" loading="lazy">
  <figcaption>Tilbake på en PC serveren kjenner: bare PIN-en.</figcaption>
</figure>

### Slik holdes det trygt

- Passord og PIN-koder lagres som saltede scrypt-hasher, aldri som tekst. Ingen med tilgang til databasen kan lese dem, heller ikke du.
- Feil gjetninger låser kontoen i `lockMinutes`. Hver utestengelse etter det dobles, opp til et døgn, til det kommer en vellykket innlogging.
- Én PC som gjetter på mange forskjellige navn blir også låst ute.
- Den som fortsetter å prøve, blir kastet ut.
- Lette PIN-koder som `1234` og `0000` blir avvist.
- Én tilkobling per konto om gangen.
- Til de er logget inn, ser spilleren ingenting av spillet: ingen verden, ingen HUD, ingen navneskilt, ingen stemmer.

Alle tallene (PIN-lengde, forsøk, låsetid) står i [`core.json` under `accounts`](/reference/config#accounts).

### Slå det av

Sett `accounts.login` til `false`, så går spillerne rett til karaktervalget. De får fortsatt en Spell-Box-ID, knyttet til ArcaneMP-kontoen deres, så ingenting annet endrer seg.

Du kan slå det på senere uten å miste noe. Eksisterende spillere velger bare et navn, et passord og en PIN neste gang de kobler til.

## Stabsverktøy

Fra serverkonsollen, eller i spillet som `/sbaccount ...` med tillatelsen `admin.accounts`:

| Kommando | Hva den gjør |
| --- | --- |
| `sbaccount info <who>` | Pålogget eller ikke, låst eller ikke, og hvor mange PC-er som er knyttet til kontoen. |
| `sbaccount unlock <who>` | Fjerner en utestengelse. |
| `sbaccount reset <who>` | Sletter passordet og PIN-en. Neste gang de kobler til fra en PC som allerede er knyttet til kontoen, velger de nye. |
| `sbaccount unlink <who>` | Glemmer alle PC-er som er knyttet til kontoen, for når noen andre har fått tak i nøkkelfilen deres. De logger inn med navn og passord neste gang. |

`<who>` kan være en Spell-Box-ID, et kontonavn, en ArcaneMP-konto-ID eller et øktnummer.

## I din egen kode

```ts
// Everyone signed in, with or without a character yet
for (const source of sb.getConnected()) { /* ... */ }

// Find an account from whatever staff typed, online or not
const id = await sb.accounts.find('nimbus2000');   // -> "SB-7KQ2MX" or undefined

// React to people arriving and leaving
sb.on('account:connected', (source, accountId) => { /* signed in, no character yet */ });
sb.on('account:disconnected', (source, accountId) => { /* gone */ });

// Is the login screen on for this server?
sb.accounts.loginEnabled;
```

Hele listen står på [siden om server-API-et](/api/server#accounts).

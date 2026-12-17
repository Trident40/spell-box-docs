---
source: 949093c7b4
---

# sb-login

<div class="api-meta"><span class="tag client">Klient</span></div>

Slottsporten. En innloggingsside i fullskjerm som ligger over spillet til spilleren er inne på Spell-Box-kontoen sin, og som så gir videre til karaktervalget. Den er helt ugjennomsiktig med vilje: ingen verden, ingen HUD, ingen navneskilt og ingen talechat før du er inne.

<figure>
  <img src="/img/login-welcome.jpg" alt="Velkomstskjermen i Spell-Box" loading="lazy">
  <figcaption>Det første en ny spiller ser.</figcaption>
</figure>

## Hva spillerne ser

- **Første besøk:** "Opptaksboken". Velg et kontonavn og et passord, og så en PIN (skrevet to ganger).
- **Tilbake på samme PC:** navnet deres og et PIN-tastatur. Mus eller talltaster, begge virker.
- **På en ny PC:** logg inn med navn og passord. Den PC-en blir husket.
- **Glemt PIN-en:** passord, så en ny PIN.
- **Staben har tilbakestilt kontoen, eller du har akkurat slått på innloggingen:** de beholder kontoen og karakterene sine og velger bare et passord og en PIN.
- **Språk:** en språkvelger (den lille globusen) bytter hele skjermen (og resten av Spell-Box) til et annet språk. Valget lagres på kontoen. Se [Språk](/core/languages).

Feil svar rister kortet og sier hvor mange forsøk som er igjen før kontoen låses. Øktnummeret og Spell-Box-ID-en deres står nede i hjørnet, og det er en lenke som heter *Forlat serveren*.

<figure>
  <img src="/img/login-register.jpg" alt="Opptaksboken" loading="lazy">
  <figcaption>Opptaksboken.</figcaption>
</figure>

## Config

Denne modulen har ingen config. Reglene (PIN-lengde, utestengelser, om nye spillere i det hele tatt kan registrere seg) ligger i [`core.json` under `accounts`](/reference/config#accounts) i `sb-core`, og det gjør også bryteren for å slå av hele greia.

Med `accounts.login` av ser spillerne porten et øyeblikk mens de kobler til, og så går de rett inn.

Hvordan kontoer virker, og hvordan de holdes trygge, står på [kontosiden](/core/accounts).

## Bygge videre på den

`sb-login` er bare siden. All sjekkingen skjer i `sb-core`, så du kan bytte ut denne ressursen med ditt eget utseende uten å røre noe som betyr noe for sikkerheten.

`sb-core` sender `login` til klienten:

```ts
{
  screen: 'welcome' | 'pin' | 'setup' | 'done',
  username, spellboxId, sessionId,
  pin: { min, max }, passwordMin, allowRegistration,
}
```

Siden din svarer ved å sende `spellbox:auth` til serveren:

```ts
{ id, action: 'register' | 'signin' | 'pin' | 'forgot' | 'setup', username?, password?, pin? }
```

Og `sb-core` svarer på `spellbox:authr`:

```ts
{ id, ok, error?, field? }
```

`error` er allerede skrevet for spilleren, og `field` sier hvilket felt det gjelder.

::: tip Se på en skjerm uten å starte spillet
Åpne `dist/ui/index.html?screen=pin` i en vanlig nettleser. Skjermene er `welcome`, `register`, `signin`, `pin`, `forgot`, `setup`, `choosepin` og `opening`.
:::

Skriver du din egen, gjør viewen dens til en `'gate'` med [`createManagedView`](/build/client-and-ui), så den mister input i det øyeblikket en karakter lastes.

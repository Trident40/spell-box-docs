---
source: 5e14fec721
---

# sb-login

<div class="api-meta"><span class="tag client">Client</span></div>

De kasteelpoort. Een inlogpagina over het hele scherm die over het spel heen ligt tot de speler in zijn Spell-Box-account zit, en hem daarna doorgeeft aan de personagekeuze. Hij is expres helemaal ondoorzichtig: geen wereld, geen HUD, geen naamplaatjes en geen voicechat tot je binnen bent.

<figure>
  <img src="/img/login-welcome.jpg" alt="Het welkomstscherm van Spell-Box" loading="lazy">
  <figcaption>Het eerste wat een nieuwe speler ziet.</figcaption>
</figure>

## Wat spelers zien

- **Eerste bezoek:** "Het Boek der Toelating". Kies een accountnaam en een wachtwoord, daarna een pincode (twee keer getypt).
- **Terug op dezelfde pc.** Je ziet je naam en een pincodetoetsenbord. Gebruik de muis of cijfertoetsen of plak je pincode.
- **Op een nieuwe pc:** inloggen met naam en wachtwoord. Die pc wordt onthouden.
- **Pincode vergeten:** wachtwoord, en dan een nieuwe pincode.
- **Het team heeft zijn account gereset, of je hebt de login net aangezet:** hij houdt zijn account en personages en kiest alleen een wachtwoord en pincode.
- **Taal:** een taalkiezer (het wereldbolletje) zet het hele scherm (en de rest van Spell-Box) in een andere taal. Zijn keuze wordt op het account bewaard. Zie [Talen](/core/languages).

Bij een fout schudt de kaart en zie je hoeveel pogingen je nog hebt voordat je account vergrendelt. Meldingen staan onder het juiste veld (ongeldige naam, kort wachtwoord, verschillende wachtwoorden). Het bevestigingsveld waarschuwt voor Caps Lock. Weigert sb-core je naam bij de pincode, dan keer je terug naar stap één met alle invoer intact.

Gebruik cijfers, Backspace en Delete (alles wissen) voor de pincode. Enter verstuurt, Tab wisselt tussen velden en links, Escape gaat een stap terug. Na enkele fouten telt het scherm kort af tussen pogingen, zodat gewone spelers de snelheidswaarschuwing van de server vermijden. Onderaan in de hoek staan je sessienummer en Spell-Box-ID. Er is ook een link *Server verlaten*.

De pagina is minder dan half zo groot als vroeger en bevat geen wapenschilden meer. Daardoor verschijnt de toegang snel terwijl het spel laadt.

<figure>
  <img src="/img/login-register.jpg" alt="Het Boek der Toelating" loading="lazy">
  <figcaption>Het Boek der Toelating.</figcaption>
</figure>

## Config

Deze module heeft geen config. De regels (lengte van de pincode, blokkades, of nieuwe spelers zich überhaupt kunnen registreren) staan in [`core.json` van `sb-core`, onder `accounts`](/reference/config#accounts), en daar zit ook de schakelaar om het hele ding uit te zetten.

Staat `accounts.login` uit, dan zien spelers de poort heel even tijdens het joinen en gaan ze daarna meteen naar binnen.

Hoe accounts werken, en hoe ze veilig blijven, staat op de [accountpagina](/core/accounts).

## Erop bouwen

`sb-login` is alleen de pagina. Alle controles gebeuren in `sb-core`, dus je kunt deze resource vervangen door je eigen look zonder iets aan te raken dat belangrijk is voor de beveiliging.

`sb-core` pusht `login` naar de client:

```ts
{
  screen: 'welcome' | 'pin' | 'setup' | 'done',
  username, spellboxId, sessionId,
  pin: { min, max }, passwordMin, allowRegistration,
}
```

Je pagina antwoordt door `spellbox:auth` naar de server te sturen:

```ts
{ id, action: 'register' | 'signin' | 'pin' | 'forgot' | 'setup', username?, password?, pin? }
```

En `sb-core` antwoordt op `spellbox:authr`:

```ts
{ id, ok, error?, field?, retryAfter? }
```

`error` bevat de melding voor de speler, `field` wijst het veld aan. Met `retryAfter` (optioneel, seconden) telt de pagina af tot de volgende poging.

De pagina kan elk `auth`-verzoek aan het eigen clientscript nummeren met `rid`. Het bijbehorende `authResult` geeft dezelfde `rid` terug om late antwoorden te herkennen. Het script verstuurt één verzoek tegelijk. Een tweede tijdens het wachten krijgt een lege foutmelding.

::: tip Bekijk een scherm zonder het spel te starten
Open `dist/ui/index.html?screen=pin` in een gewone browser. De schermen zijn `welcome`, `register`, `signin`, `pin`, `forgot`, `setup`, `choosepin` en `opening`.
:::

Schrijf je je eigen versie, maak de view dan een `'gate'` met [`createManagedView`](/build/client-and-ui), zodat hij de invoer kwijtraakt zodra er een personage laadt.

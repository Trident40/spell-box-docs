---
source: 8f4b31fad1
---

# Accounts & Spell-Box-id’s

Er zijn drie id's in Spell-Box en het loont om ze goed uit elkaar te houden, want de verkeerde gebruiken is de klassieke fout.

| Id | Ziet eruit als | Hoort bij | Blijft |
| --- | --- | --- | --- |
| **Spell-Box-id** | `SB-7KQ2MX` | Het account van de speler | Voor altijd |
| **Sessienummer** | `3` | Een speler die nu online is | Tot hij vertrekt |
| **Citizen-id** | `AB12CD34` | Eén personage | Voor altijd |

Eén account heeft meerdere personages. Eén verbonden speler heeft één sessienummer. Zo simpel is het.

## Het Spell-Box-id

Elke speler heeft een Spell-Box-account met een vast id zoals `SB-7KQ2MX`. Personages, rollen en al het andere hangen aan dat id.

Dat gebruikt het team om het over een speler te hebben die niet online is, en dat moeten jouw eigen resources gebruiken voor alles wat bij de *persoon* hoort en niet bij één van zijn personages:

```ts
const account = sb.accounts.get(source);
account?.spellboxId;   // "SB-7KQ2MX"
account?.username;     // "nimbus2000", when the login screen is on
account?.sessionId;    // 3
account?.signedIn;     // true once they're past the login screen

player.data.accountId; // the same Spell-Box id, straight off a character
```

## Sessienummers

Iedereen die online is krijgt ook een kort nummer: 1 voor de eerste speler, 2 voor de volgende, enzovoort. Als iemand vertrekt, komt zijn nummer vrij en wordt het hergebruikt.

Dat is het nummer dat het team in commando's typt, want niemand wil midden in een scène `SB-7KQ2MX` typen:

```
/givemoney 3 purse 5g
/points 12 +5 lovely wand work
```

Elke speler ziet zijn eigen nummer met `/id`. Commando's die een speler nodig hebben, accepteren het sessienummer of een Spell-Box-id, en in je eigen code doet `sb.findPlayer(...)` die opzoeking voor je (het neemt ook een citizen-id):

```ts
const target = sb.findPlayer(args[0]);     // "3", "SB-7KQ2MX" or a citizen id -> their character
if (!target) return say('Nobody in play matches that.');
```

Heb je de verbinding nodig in plaats van het personage (iemand die nog op het inlogscherm staat, bijvoorbeeld), dan geeft `sb.accounts.resolve(...)` je zijn `source`.

::: warning Sla nooit een sessienummer op
Tien minuten later is dat iemand anders. Sla het citizen-id op voor een personage, of het Spell-Box-id voor een account.
:::

## Het inlogscherm

ArcaneMP bewijst al met welk sleutelbestand een speler joinde, en dat valt niet te vervalsen over het netwerk. Maar het blijft een bestand op zijn pc. Kopieer het en je bent hem. Raak het kwijt en je personages zijn weg.

Daarom gaan spelers met `accounts.login` aan (standaard aan) door een volledig inlogscherm vóór de personagekeuze. Dat scherm is de module [`sb-login`](/modules/sb-login).

- **Eerste bezoek:** kies een accountnaam, een wachtwoord en een pincode.
- **Elk bezoek daarna:** alleen de pincode. De server kent de pc al.
- **Een nieuwe pc, of een kwijtgeraakt sleutelbestand:** log in met naam en wachtwoord, en die pc wordt vanaf dan onthouden.
- **Pincode vergeten:** met het wachtwoord stel je een nieuwe in.

<figure>
  <img src="/img/login-pin.jpg" alt="Het pincodescherm" loading="lazy">
  <figcaption>Terug op een pc die de server kent: alleen de pincode.</figcaption>
</figure>

### Hoe het veilig blijft

- Wachtwoorden en pincodes worden opgeslagen als gezouten scrypt-hashes, nooit als tekst. Niemand met toegang tot de database kan ze lezen, jij ook niet.
- Foute pogingen blokkeren het account voor `lockMinutes`. Elke blokkade daarna verdubbelt, tot een dag, totdat er een goede login is.
- Eén pc die een hoop verschillende namen probeert, wordt ook geblokkeerd.
- Wie blijft proberen, wordt gekickt.
- Makkelijke pincodes zoals `1234` en `0000` worden geweigerd.
- Eén verbinding per account tegelijk.
- Tot hij ingelogd is, ziet de speler niets van het spel: geen wereld, geen HUD, geen naamplaatjes, geen voice.

Alle getallen (lengte van de pincode, pogingen, blokkeertijd) staan in [`core.json` onder `accounts`](/reference/config#accounts).

### Uitzetten

Zet `accounts.login` op `false` en spelers gaan meteen naar de personagekeuze. Ze krijgen nog steeds een Spell-Box-id, gekoppeld aan hun ArcaneMP-account, dus verder verandert er niets.

Je kunt het later aanzetten zonder iets kwijt te raken. Bestaande spelers kiezen dan gewoon een naam, wachtwoord en pincode de volgende keer dat ze joinen.

## Teamtools

Vanuit de serverconsole, of in het spel als `/sbaccount ...` met het recht `admin.accounts`:

| Commando | Wat het doet |
| --- | --- |
| `sbaccount info <who>` | Online of niet, geblokkeerd of niet, en hoeveel pc's gekoppeld zijn. |
| `sbaccount unlock <who>` | Heft een blokkade op. |
| `sbaccount reset <who>` | Wist het wachtwoord en de pincode. De volgende keer dat hij joint vanaf een pc die al aan het account gekoppeld is, kiest hij nieuwe. |
| `sbaccount unlink <who>` | Vergeet elke pc die aan het account gekoppeld is, voor als iemand anders zijn sleutelbestand te pakken heeft gekregen. De volgende keer logt hij in met naam en wachtwoord. |

`<who>` kan een Spell-Box-id zijn, een accountnaam, een ArcaneMP-account-id of een sessienummer.

## In je eigen code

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

De volledige lijst staat op de [server-API-pagina](/api/server#accounts).

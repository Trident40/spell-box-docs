---
source: c57516f714
---

# sb-owlpost

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Klient</span></div>

Ugler frakter brev og pakker mellom karakterer, også når mottakeren er borte.

Uglepost krever at `sb-core` og `sb-ui` kjører. Legg til `sb-inventory` for å sende pakker og `sb-3rdeye` for å få en snarvei ved hvert postkontor.

Trykk **P** eller skriv `/owl` eller `/letters` for å åpne Uglepost. Både elever og uteksaminerte kan lese og skrive brev hvor som helst. Du kan endre tasten under Kontroller.

Bruk `/me` for å finne din egen borger-ID. Bare folk du har utvekslet brev med, dukker opp som forslag.

Adresser brevet med mottakerens borger-ID, også når den andre karakteren er borte. Du kan også skrive fullt navn på en som er i spill, eller en du har brev fra eller til blant de lagrede brevene. Stavemåten må stemme, men store og små bokstaver spiller ingen rolle. Får du to treff, bruker du borger-ID-en på mottakerens papirer. Med **Svar** går svaret til avsenderens ID.

Et brev koster 3 sigder fra pungen. På et uglepostkontor kan du legge ved opptil fire stabler fra vesken. Da betaler du 12 sigder i pakkeporto i stedet for brevporto. Du kan åpne brevet hvor som helst og velge **Hent pakken**. Gjør først plass til hele pakken i vesken. Hent den før du sletter brevet.

En ugle varsler deg om hver levering mens du spiller. Når du kommer tilbake, får du én melding med antall uleste brev. Ved 50 brev må det eldste leste brevet uten pakke vike for ny post. Hvis ingen brev kan fjernes, beholder avsenderen både portoen og gjenstandene.

## Kommandoer

| Kommando | Tilgang | Hva den gjør |
| --- | --- | --- |
| `/owl` | Alle i spill | Åpner Uglepost. |
| `/letters` | Alle i spill | Samme som `/owl`. |
| `/owlpost add <label>` | `admin.owlpost` | Plasserer et postkontor der du står. |
| `/owlpost remove <id>` | `admin.owlpost` | Fjerner et postkontor som staben har plassert. |
| `/owlpost list` | `admin.owlpost` | Viser alle postkontorene med ID. |

## Sett opp et postkontor

**Det følger ikke med noen postkontorer som standard.** Gi staben `admin.owlpost` for å la dem administrere kontorene.

- Still deg ved skranken og skriv `/owlpost add West Tower`.
- Skriv `/owlpost list` for å se navn og ID-er.
- Skriv `/owlpost remove <id>` for å fjerne et kontor staben har plassert.

Postkontorene staben plasserer, lagres i databasen. De vises sammen med kontorene du definerer i `config/owlpost.json`. Vil du fjerne et kontor som er definert i filen, må du redigere filen. Stabskommandoene endrer den ikke.

## Innstillinger

| Innstilling | Standard | Hva den gjør |
| --- | --- | --- |
| `postage.letter` | `"3s"` | Porto for et brev uten pakke. |
| `postage.parcel` | `"12s"` | Porto for et brev med pakke. |
| `limits.subject` | 60 | Maksimalt antall tegn i emnefeltet. |
| `limits.body` | 1200 | Maksimalt antall tegn i brevet. |
| `limits.inbox` | 50 | Antall brev per karakter før det må ryddes plass. |
| `limits.perMinute` | 4 | Antall brev en karakter kan sende på ett minutt. |
| `office.radius` | 250 | Avstand fra skranken i centimeter. |
| `parcel.maxStacks` | 4 | Maksimalt antall stabler en ugle kan ta med fra vesken. |
| `offices` | `[]` | Postkontorer som servereieren har definert. |

```json
{
  "key": "p",
  "postage": { "letter": "3s", "parcel": "12s" },
  "limits": { "subject": 60, "body": 1200, "inbox": 50, "perMinute": 4 },
  "office": { "radius": 250 },
  "parcel": { "maxStacks": 4 },
  "delivery": {
    "enabled": false,
    "areas": ["Overland"],
    "maxOwls": 8,
    "lifetimeSeconds": 12,
    "cooldownSeconds": 30
  },
  "offices": []
}
```

`key` er standardtasten som åpner Uglepost. Den er P fordi O åpner Skoleplanlegger. En tast spilleren har valgt under Kontroller, går foran denne innstillingen. Bruk `0` for gratis porto. Radiusen er i centimeter. Hvert kontor trenger en unik ID, et navn, et område og koordinater. Du kan for eksempel erstatte den tomme listen med en tabell som inneholder `{ "id": "west", "label": "West Tower", "area": "Overland", "x": 100, "y": 200, "z": 300 }` med dine egne koordinater.

## Ekte ugler (valgfritt)

**Krever ArcaneMP 1.20.0 eller nyere. Funksjonen er ennå ikke prøvd i et pågående spill.** Den er slått av som standard. Vil du prøve den, kopierer du `delivery` fra eksemplet over til `config/owlpost.json`, setter `enabled` til `true` og starter ressursen på nytt. Eksisterende filer beholder innstillingene sine.

Når et nytt brev kommer mens mottakeren spiller, kan en ugle fly ned og lande ved siden av mottakeren. Brevet kan åpnes med en gang, selv om ugla aldri lander. Du trenger ikke noe postkontor. Andre i nærheten kan se ugla komme, men fuglen røper verken hvem som skrev brevet eller hva den har med seg. Spillerne kan ikke fange den. Har du uleste brev når du logger inn, får du bare det vanlige varselet.

| Innstilling under `delivery` | Hva den gjør |
| --- | --- |
| `areas` | Oppgi de nøyaktige kart-ID-ene for områdene der ugler kan dukke opp. Begynn med `Overland`. Sjekk flyrutene nær vegger, tak og skråninger før du legger til flere områder. En tom liste slår av flyging overalt. |
| `maxOwls` | Maksimalt antall ugler som kan komme samtidig på hele serveren, medregnet fugler som er i ferd med å dukke opp. Standardverdien er 8. |
| `lifetimeSeconds` | Som standard forsvinner ugla senest etter 12 sekunder eller omtrent tre sekunder etter landing, alt etter hva som inntreffer først. |
| `cooldownSeconds` | Minste tid mellom to uglebesøk hos samme karakter, vanligvis 30 sekunder. Sett verdien til 0 for å fjerne ventetiden. |

En karakter kan bare ha besøk av én ugle om gangen. Flere brev kommer fram som vanlig uten at nye ugler settes i kø. Ugla drar hvis mottakeren beveger seg for langt unna, bytter område eller virtuell verden eller logger av. Vanlig post fungerer fortsatt på eldre servere og på servere som ikke støtter flygende ugler.

## Server-API

```ts
import { getOwlPost } from '@spellbox/sdk';

const post = getOwlPost();
if (post) {
  const result = await post.send({
    from: { name: 'Ministry' }, to: player.citizenId,
    subject: 'Your licence', body: 'Your licence is ready for collection.'
  });
  if (!result.ok) console.warn(result.reason);
  const unread = await post.unread(player.citizenId);
}
```

Eksporten `owlPost` tar imot mottakerens ID og brevteksten. Du kan også angi emne og avsender (borger-ID eller `{ name }`). Utelater du avsenderen, står Uglepostkontor som avsender. Bare karakterer kan motta svar. Det valgfrie feltet `items` tildeler gjenstander i formatet `{ name, count, metadata? }`. Bruk bare pålitelige data fra serveren. Systempost er fritatt for porto, kontroll av postkontor og spillernes sendegrense per minutt. Grensene for tekst og stabler gjelder fortsatt. Et systembrev kan overskride grensen for antall brev hvis ingen leste brev kan fjernes.

Den delte hendelsesbussen sender `owlpost:sent(fromIdOrNull, toId, letterId)` etter lagring og `owlpost:delivered(toId, unreadCount)` ved levering i spillet eller når karakteren får varsel ved innlasting.

## Lagring

Uglepost tar gjenstandene ut av vesken og ber om at karakteren lagres før pakken lagres. Ved henting reserveres raden før gjenstandene legges til, og karakteren lagres når transaksjonen er bekreftet. Mislykkes overleveringen, rulles delvise endringer tilbake. Karakterlagringen og brevtransaksjonen er separate operasjoner. Krasjer spillet mellom dem, kan gjenstander gå tapt. Hvis lagring av karakteren mislykkes og kjernen prøver igjen senere, kan en eldre versjon av vesken bli liggende på disken. Ta sikkerhetskopi av karaktertabellene og ugleposttabellene sammen.

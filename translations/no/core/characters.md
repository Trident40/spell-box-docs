---
source: 28c8d38c4b
---

# Karakterer

En karakter er det en spiller faktisk spiller. En konto kan ha flere (tre som standard, opp til ti hvis du øker `characters.maxCharacters`).

## Borger-ID-en

Hver karakter har en fast **borger-ID** på åtte tegn, som `AB12CD34`. Den endres aldri, og den brukes aldri om igjen.

Det er denne ID-en du skal ha i dine egne tabeller. Ikke øktnummeret og ikke `source`: begge de tilhører en tilkobling og betyr noen andre senere.

```ts
const player = sb.getPlayer(source);            // by connection
const same = sb.getPlayerByCitizenId('AB12CD34'); // by character, if they're in play

// Works whether they're online or not
const who = await sb.characters.lookup('AB12CD34');
// -> { citizenId: 'AB12CD34', name: 'Hermione Granger', stage: 'graduate' }
```

## Hva en karakter består av

`player.data` er alt om dem. Den er skrivebeskyttet; for å endre noe bruker du metodene på spilleren.

| Felt | Hva som er i det |
| --- | --- |
| `citizenId` | Den faste karakter-ID-en. |
| `accountId` | Spell-Box-ID-en til kontoen som eier dem. |
| `source` | Tilkoblingen deres akkurat nå. |
| `charinfo` | Fornavn og etternavn, fødselsdato, kjønn, nasjonalitet. |
| `stage` | `'student'` eller `'graduate'`. Se under, det betyr mye. |
| `school` | Hus, klassetrinn, fag, beståtte leksjoner, O.W.L.- og N.E.W.T.-resultater, huspoeng, roller på skolen. Beholdes hele livet. |
| `job` / `gang` | Navn, etikett, grad, lønn, på vakt, sjef. |
| `money` | `purse` og `gringotts`, i knuter. |
| `items` | Vesken deres, plass for plass. |
| `metadata` | En pose for alt ressursene dine vil huske. |
| `appearance` | Utseendet deres: ansikt, hår, hud, stemme. |

Den nøyaktige formen på hver av dem står på [typesiden](/api/types#playerdata).

## Elev eller uteksaminert

Dette er ideen hele rammeverket henger på. Hver karakter er i ett av to stadier:

- **`student`**: på Galtvort. De har et hus, et klassetrinn og fag. De har en pung, men ikke noe hvelv ennå.
- **`graduate`**: de har gått ut. Jobber, lønn, banken og jobbtavlen åpner seg.

Mange ting sjekker stadiet for deg. Kommandoer kan være `studentsOnly` eller `graduatesOnly`. Jobber kan kreve `stage: 'graduate'`. Penger som betales inn i hvelvet til en elev, havner i pungen i stedet.

```ts
if (player.data.stage === 'student') {
  player.notify(`Shouldn't you be in ${player.data.school.house} tower by now?`);
}
```

Overgangen fra det ene til det andre er avgangen, og den tar [`sb-school`](/modules/sb-school) seg av. Skolemappen blir værende på karakteren etterpå, og det er slik en jobb kan spørre etter N.E.W.T.-er mange år senere.

## Endre en karakter

Hver endring går gjennom en metode. Hver av dem validerer det du ba om, oppdaterer karakteren, synkroniserer klienten og utløser en hendelse.

```ts
player.money.add('purse', coins(5), 'found it down the back of a sofa');
player.items.add('chocolate_frog', 3);
player.setJob('auror', 0);     // { ok: false, reason: 'You need at least E in your Defence...' }
player.setDuty(true);
player.metadata.set('quidditch:position', 'seeker');
player.notify('Welcome to the team!', 'success');
```

Metoder som kan avvises av en god grunn, gir tilbake et `Result`: enten `{ ok: true }` eller `{ ok: false, reason }`, der `reason` allerede er skrevet for at spilleren skal lese den. Så du kan gjøre dette:

```ts
const result = player.setJob('healer', 0);
if (!result.ok) player.notify(result.reason, 'error');
```

Alt du kan kalle står på [siden om spiller-API-et](/api/player).

## Metadata: dine egne notater om en karakter

`metadata` er der ressursen din husker ting om en karakter uten å trenge sin egen tabell. Den lagres sammen med karakteren.

```ts
player.metadata.set('ollivanders:wand', 'wand_holly');
const wand = player.metadata.get<string>('ollivanders:wand');
```

Sett navnet på ressursen din foran nøklene, så to ressurser aldri krangler om den samme. For alt som er stort, eller alt du må søke i på tvers av mange karakterer, lag heller [din egen tabell](/build/database).

## Utseende

Hver karakter har sitt eget ansikt, hår, hud og stemme, laget i [speilet](/modules/sb-characters#the-looking-glass). `sb-core` legger utseendet på igjen hver gang karakteren spilles.

Klær er ikke en del av utseendet. De kommer fra utstyret til karakteren, så et utseende kan aldri gi noen gratis kapper.

Utseende endres gjennom kode, og det er akkurat det du vil ha for en frisør, et speil eller en Polyjuice-eliksir som går ut:

```ts
const look = player.appearance.get();
if (look) {
  player.appearance.set({ ...look, presets: { ...look.presets, hairStyle: 'HairFemale040' } });
}
```

`sb-core` renser hvert utseende før det lagres, så søppel fra en klient når aldri databasen din.

::: info Beholde endringer spillet rapporterer
Som standard endres et utseende bare gjennom `appearance.set`. Vil du heller beholde endringer som spillet selv rapporterer, sett `characters.keepGameLookChanges` til `true` i `core.json`. Det er av fordi en klient som er tuklet med ellers kunne skrevet om sitt eget ansikt for godt.
:::

## Livsløpet, og hvor du kan hekte deg på

| Øyeblikk | Hendelse | Bra til |
| --- | --- | --- |
| Logget inn, ingen karakter ennå | `account:connected` | Å vise din egen karakterskjerm |
| En karakter ble nettopp laget | `character:created` | Velkomstugler, engangsoppsett |
| En karakter kom i spill | `player:loaded` | Nesten alt: gjenopprette tilstand, hilse på dem |
| En karakter forlot spillet | `player:unloaded` | Rydde opp i alt du holdt øye med |

For å endre hva en helt ny karakter starter med, eller for å avvise en, bruker du en opprettelseskrok. Den kjører før karakteren lagres:

```ts
sb.characters.onCreate((draft, input) => {
  if (input.lastName.toLowerCase() === 'voldemort') return 'We do not say that name here.';
  draft.items.push({ slot: 1, name: 'chocolate_frog', count: 3, metadata: {} });
  return draft;
});
```

Returner en streng for å avvise karakteren med den meldingen. Ellers returnerer du utkastet. Den `return draft` betyr noe, fordi ressursen din får en kopi.

Skjermene for alt dette er [`sb-characters`](/modules/sb-characters). Logikken under (`sb.characters.list / create / select / remove / logout`) ligger i kjernen, og det er derfor du kan [bytte ut skjermene](/build/replacing-a-module) uten å skrive om reglene.

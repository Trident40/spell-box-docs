---
source: 28c8d38c4b
---

# Personages

Een personage is wat een speler echt speelt. Een account kan er meerdere hebben (standaard drie, tot tien als je `characters.maxCharacters` verhoogt).

## Het citizen-id

Elk personage heeft een vast **citizen-id** van acht tekens, zoals `AB12CD34`. Het verandert nooit en wordt nooit hergebruikt.

Dit is het id voor in je eigen tabellen. Niet het sessienummer en niet `source`: die horen allebei bij een verbinding en betekenen later iemand anders.

```ts
const player = sb.getPlayer(source);            // by connection
const same = sb.getPlayerByCitizenId('AB12CD34'); // by character, if they're in play

// Works whether they're online or not
const who = await sb.characters.lookup('AB12CD34');
// -> { citizenId: 'AB12CD34', name: 'Hermione Granger', stage: 'graduate' }
```

## Waar een personage uit bestaat

`player.data` is alles over hem. Het is alleen-lezen; om iets te veranderen gebruik je de methodes op de speler.

| Veld | Wat erin zit |
| --- | --- |
| `citizenId` | Het vaste personage-id. |
| `accountId` | Het Spell-Box-id van het account waar hij bij hoort. |
| `source` | Zijn verbinding op dit moment. |
| `charinfo` | Voor- en achternaam, geboortedatum, geslacht, nationaliteit. |
| `stage` | `'student'` of `'graduate'`. Zie hieronder, het is heel belangrijk. |
| `school` | Afdeling, jaar, lessen, gehaalde lessen, SLIJMBAL- en PUIST-resultaten, afdelingspunten, schoolrollen. Blijft levenslang. |
| `job` / `gang` | Naam, label, rang, loon, in dienst, baas. |
| `money` | `purse` en `gringotts`, in Knoeten. |
| `items` | Zijn tas, vakje voor vakje. |
| `metadata` | Een zak voor alles wat je resources willen onthouden. |
| `appearance` | Zijn uiterlijk: gezicht, haar, huid, stem. |

De precieze vorm van alles staat op de [typespagina](/api/types#playerdata).

## Leerling of afgestudeerde

Dit is het idee waar het hele framework om draait. Elk personage zit in één van twee fases:

- **`student`**: op Zweinstein. Hij heeft een afdeling, een jaar en lessen. Hij heeft een beurs maar nog geen kluis.
- **`graduate`**: hij is vertrokken. Banen, lonen, de bank en het banenbord gaan allemaal open.

Heel wat dingen checken de fase voor je. Commando's kunnen `studentsOnly` of `graduatesOnly` zijn. Banen kunnen `stage: 'graduate'` eisen. Geld dat in de kluis van een leerling wordt gestort, komt in zijn beurs terecht.

```ts
if (player.data.stage === 'student') {
  player.notify(`Shouldn't you be in ${player.data.school.house} tower by now?`);
}
```

De overstap van de ene naar de andere is afstuderen, en dat regelt [`sb-school`](/modules/sb-school). Het schooldossier blijft daarna aan het personage hangen, zo kan een baan jaren later nog naar PUISTen vragen.

## Een personage veranderen

Elke wijziging gaat via een methode. Elke methode valideert wat je vroeg, werkt het personage bij, synchroniseert zijn client en vuurt een event af.

```ts
player.money.add('purse', coins(5), 'found it down the back of a sofa');
player.items.add('chocolate_frog', 3);
player.setJob('auror', 0);     // { ok: false, reason: 'You need at least E in your Defence...' }
player.setDuty(true);
player.metadata.set('quidditch:position', 'seeker');
player.notify('Welcome to the team!', 'success');
```

Methodes die om een echte reden geweigerd kunnen worden, geven een `Result` terug: `{ ok: true }` of `{ ok: false, reason }`, waarbij `reason` al geschreven is zodat de speler het kan lezen. Je kunt dus dit doen:

```ts
const result = player.setJob('healer', 0);
if (!result.ok) player.notify(result.reason, 'error');
```

Alles wat je kunt aanroepen staat op de [speler-API-pagina](/api/player).

## Metadata: je eigen aantekeningen over een personage

In `metadata` onthoudt je resource dingen over een personage zonder een eigen tabel nodig te hebben. Het wordt opgeslagen met het personage.

```ts
player.metadata.set('ollivanders:wand', 'wand_holly');
const wand = player.metadata.get<string>('ollivanders:wand');
```

Zet de naam van je resource voor je sleutels, zodat twee resources nooit om dezelfde vechten. Voor alles wat groot is, of wat je over veel personages moet opvragen, maak je beter [je eigen tabel](/build/database).

## Uiterlijk

Elk personage houdt zijn eigen gezicht, haar, huid en stem, gemaakt in de [spiegel](/modules/sb-characters#the-looking-glass). `sb-core` zet het uiterlijk terug elke keer dat het personage gespeeld wordt.

Kleding hoort niet bij het uiterlijk. Die komt uit de uitrusting van het personage, zodat een uiterlijk nooit iemand gratis gewaden kan geven.

Het uiterlijk verandert via code, en dat wil je ook voor een kapper, een spiegel of een Wisseldrank die uitwerkt:

```ts
const look = player.appearance.get();
if (look) {
  player.appearance.set({ ...look, presets: { ...look.presets, hairStyle: 'HairFemale040' } });
}
```

`sb-core` maakt elk uiterlijk schoon voordat het wordt opgeslagen, zodat rommel van een client nooit in je database komt.

::: info Wijzigingen bewaren die het spel meldt
Standaard verandert een uiterlijk alleen via `appearance.set`. Wil je liever wijzigingen bewaren die het spel zelf meldt, zet dan `characters.keepGameLookChanges` op `true` in `core.json`. Het staat uit omdat een gemanipuleerde client anders zijn eigen gezicht voorgoed kan herschrijven.
:::

## De levenscyclus, en waar je kunt inhaken

| Moment | Event | Handig voor |
| --- | --- | --- |
| Ingelogd, nog geen personage | `account:connected` | Je eigen personagescherm tonen |
| Er is net een personage gemaakt | `character:created` | Welkomstuilen, eenmalige setup |
| Een personage kwam in het spel | `player:loaded` | Bijna alles: status herstellen, hem begroeten |
| Een personage verliet het spel | `player:unloaded` | Opruimen wat je bijhield |

Om te veranderen waarmee een gloednieuw personage begint, of om er een te weigeren, gebruik je een aanmaak-hook. Die draait voordat het personage wordt opgeslagen:

```ts
sb.characters.onCreate((draft, input) => {
  if (input.lastName.toLowerCase() === 'voldemort') return 'We do not say that name here.';
  draft.items.push({ slot: 1, name: 'chocolate_frog', count: 3, metadata: {} });
  return draft;
});
```

Geef een string terug om het personage met dat bericht te weigeren. Geef anders het concept terug. Die `return draft` is belangrijk, want je resource krijgt een kopie.

De schermen hiervoor zijn [`sb-characters`](/modules/sb-characters). De logica eronder (`sb.characters.list / create / select / remove / logout`) zit in de kern, daarom kun je [de schermen vervangen](/build/replacing-a-module) zonder de regels te herschrijven.

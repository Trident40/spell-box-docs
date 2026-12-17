---
source: b258fa1f72
---

# Servertelleren

Merket på forsiden og i README-en teller serverne som kjører Spell-Box. Her er nøyaktig hvordan det tallet lages, og hvordan du holder deg utenfor.

## Hva som sendes

Omtrent to ganger i døgnet sender `sb-core` én liten melding til telleren:

```json
{ "id": "3f9c0a7e5b1d48c2a6e0f4b9d2c7183a", "v": "0.2.28", "p": "11-50" }
```

| Felt | Hva det er |
| --- | --- |
| `id` | En tilfeldig ID som lages første gang `sb-core` starter, lagret i `resources/sb-core/data/install-id`. Den er ikke basert på noe ved serveren din, så den kan ikke spores tilbake til den. |
| `v` | Spell-Box-versjonen din. |
| `p` | Omtrent hvor mange spillere som er pålogget akkurat nå: `0`, `1-10`, `11-50`, `51-100`, `101-250` eller `250+`. Aldri det nøyaktige tallet, aldri hvem. |

Det er alt. Ikke noe servernavn, ingen adresse, ingen spillernavn, ingen config, ingenting fra databasen. Telleren tar heller ikke vare på IP-adresser. Hver ID blir rett og slett glemt når den har vært stille i omtrent et døgn, så tallet betyr "servere sett det siste døgnet".

Den første meldingen går ut et par minutter etter oppstart, og så omtrent hver 12. time. Hvis telleren ikke kan nås, skjer ingenting, og ingenting logges over debug-nivå. Serveren din venter aldri på den.

## Reservere seg

Én linje i `resources/sb-core/config/core.json`:

```json
"counter": { "enabled": false }
```

Start `sb-core` på nytt, så stopper den. Mens den er på, sier konsollen fra én gang ved oppstart, så det blir aldri en overraskelse.

Du kan slette `data/install-id` når som helst. En ny tilfeldig ID lages neste gang.

## Se tallene

Alle kan ta en titt på [siden med direktetellingen](https://spellbox-stats.spellbox.workers.dev/), med versjonene og serverstørrelsene. For kode:

- [`/count.json`](https://spellbox-stats.spellbox.workers.dev/count.json) gir tellingen, pluss hvor mange servere som er på hver versjon og i hvert spillerintervall.
- [`/badge`](https://spellbox-stats.spellbox.workers.dev/badge) er merket, i formatet som [shields.io](https://shields.io/badges/endpoint-badge) leser.

Fordelingen på versjoner hjelper med å bestemme hvor lenge eldre utgivelser skal støttes.

---
source: b258fa1f72
---

# De serverteller

De badge op de homepage en in de README telt de servers die Spell-Box draaien. Hier lees je precies hoe dat getal tot stand komt, en hoe je jezelf eruit laat.

## Wat er wordt verstuurd

Ongeveer twee keer per dag stuurt `sb-core` één klein bericht naar de teller:

```json
{ "id": "3f9c0a7e5b1d48c2a6e0f4b9d2c7183a", "v": "0.2.28", "p": "11-50" }
```

| Veld | Wat het is |
| --- | --- |
| `id` | Een willekeurig id dat gemaakt wordt de eerste keer dat `sb-core` start, opgeslagen in `resources/sb-core/data/install-id`. Het is nergens op gebaseerd dat met je server te maken heeft, dus het valt niet naar je server te herleiden. |
| `v` | Je versie van Spell-Box. |
| `p` | Ongeveer hoeveel spelers er nu online zijn: `0`, `1-10`, `11-50`, `51-100`, `101-250` of `250+`. Nooit het precieze aantal, nooit wie. |

Dat is alles. Geen servernaam, geen adres, geen spelersnamen, geen config, niets uit de database. De teller bewaart ook geen IP-adressen. Elk id wordt gewoon vergeten als het ongeveer een dag stil is geweest, dus het getal betekent "servers die de afgelopen dag gezien zijn".

Het eerste bericht gaat een paar minuten na het opstarten de deur uit, daarna ongeveer elke 12 uur. Is de teller niet bereikbaar, dan gebeurt er niets en wordt er niets gelogd boven debugniveau. Je server wacht er nooit op.

## Jezelf uitschrijven

Eén regel in `resources/sb-core/config/core.json`:

```json
"counter": { "enabled": false }
```

Herstart `sb-core` en het stopt. Zolang het aanstaat, meldt de console dat één keer bij het opstarten, dus het is nooit een verrassing.

Je kunt `data/install-id` op elk moment verwijderen. De volgende keer wordt er een nieuw willekeurig id gemaakt.

## De cijfers bekijken

Iedereen kan de [pagina met de live telling](https://spellbox-stats.spellbox.workers.dev/) bekijken, met de versies en servergroottes. Voor code:

- [`/count.json`](https://spellbox-stats.spellbox.workers.dev/count.json) geeft de telling, plus hoeveel servers op elke versie zitten en in elke spelersgroep vallen.
- [`/badge`](https://spellbox-stats.spellbox.workers.dev/badge) is de badge, in het formaat dat [shields.io](https://shields.io/badges/endpoint-badge) leest.

De verdeling over versies helpt bepalen hoe lang oudere releases nog ondersteund worden.

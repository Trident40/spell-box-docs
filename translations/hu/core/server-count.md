---
source: b258fa1f72
---

# A szerverszámláló

A kezdőlapon és a README-ben lévő jelvény a Spell-Boxot futtató szervereket számolja. Itt pontosan leírjuk, hogyan születik ez a szám, és hogyan maradhatsz ki belőle.

## Mi kerül elküldésre

Naponta nagyjából kétszer a `sb-core` küld egy kis üzenetet a számlálónak:

```json
{ "id": "3f9c0a7e5b1d48c2a6e0f4b9d2c7183a", "v": "0.2.28", "p": "11-50" }
```

| Mező | Mi ez |
| --- | --- |
| `id` | Egy véletlenszerű azonosító, ami a `sb-core` első indításakor készül, és a `resources/sb-core/data/install-id` fájlba mentődik. Semmilyen adaton nem alapul a szerveredről, így nem lehet visszavezetni hozzá. |
| `v` | A Spell-Box verziód. |
| `p` | Nagyjából hány játékos van most fent: `0`, `1-10`, `11-50`, `51-100`, `101-250` vagy `250+`. Soha nem a pontos szám, és soha nem az, hogy kik. |

Ennyi az egész. Se szervernév, se cím, se játékosnevek, se config, semmi az adatbázisból. A számláló az IP-címeket sem tárolja. Minden azonosítót egyszerűen elfelejt, ha nagyjából egy napig csend van felőle, így a szám azt jelenti: „az elmúlt napon látott szerverek”.

Az első üzenet pár perccel az indulás után megy ki, aztán nagyjából 12 óránként. Ha a számláló nem érhető el, nem történik semmi, és debug szint fölött semmi sem kerül a naplóba. A szervered soha nem vár rá.

## Kimaradás

Egy sor a `resources/sb-core/config/core.json` fájlban:

```json
"counter": { "enabled": false }
```

Indítsd újra a `sb-core`-t, és leáll. Amíg be van kapcsolva, a konzol indításkor egyszer szól erről, így soha nem ér meglepetésként.

A `data/install-id` fájlt bármikor törölheted. Legközelebb egy új véletlenszerű azonosító készül.

## A számok megtekintése

Bárki megnézheti az [élő számláló oldalt](https://spellbox-stats.spellbox.workers.dev/) a verziókkal és a szerverméretekkel. Kódhoz:

- A [`/count.json`](https://spellbox-stats.spellbox.workers.dev/count.json) visszaadja a számot, és azt is, hány szerver van az egyes verziókon és az egyes játékossáv-kategóriákban.
- A [`/badge`](https://spellbox-stats.spellbox.workers.dev/badge) maga a jelvény, abban a formátumban, amit a [shields.io](https://shields.io/badges/endpoint-badge) olvas.

A verziók szerinti megoszlás segít eldönteni, meddig érdemes még támogatni a régebbi kiadásokat.

---
source: 61d3f1204f
---

# Lavori e bande

Gli elenchi dei lavori e delle bande stanno nel nucleo, così ogni risorsa vede gli stessi. Quello che *fai* con un lavoro (stipendi, servizio, assunzioni) è [`sb-jobs`](/modules/sb-jobs).

## Un lavoro

I lavori sono in `sb-core/config/jobs.json`. Ecco l’Ufficio Auror:

```json
"auror": {
  "label": "Auror Office",
  "dutyRequired": true,
  "requires": {
    "stage": "graduate",
    "newts": { "defence": "E", "charms": "E", "potions": "E", "transfiguration": "E" }
  },
  "grades": {
    "0": { "label": "Trainee Auror", "pay": "30g" },
    "1": { "label": "Auror", "pay": "50g" },
    "2": { "label": "Senior Auror", "pay": "70g" },
    "3": { "label": "Head of the Auror Office", "pay": "100g", "isBoss": true }
  }
}
```

| Campo | Significa |
| --- | --- |
| `label` | Il nome che vedono i giocatori. |
| `grades` | I gradi, numerati da `0`. Ognuno ha una `label`, la sua `pay` per ogni paga e, se vuoi, `isBoss`. |
| `requires` | Cosa serve a un personaggio per avere quel lavoro. Facoltativo. |
| `dutyRequired` | Viene pagato solo mentre è in servizio. |
| `open` | È nella bacheca del lavoro del Ministero, quindi chiunque abbia i requisiti può iscriversi al grado 0. |

::: tip Il grado più alto è sempre un capo
Ogni lavoro e ogni banda (tranne i predefiniti `unemployed` e `none`) ha un capo, così c’è sempre qualcuno che può assumere, licenziare e promuovere. Se il grado più alto non è segnato come `isBoss`, sb-core lo segna all’avvio e lo dice in console. Puoi comunque rendere capi anche i gradi più bassi.
:::

## Requisiti

È qui che la scuola ripaga. Un lavoro (o una banda) può chiedere qualsiasi combinazione di questi:

| Requisito | Esempio | Significa |
| --- | --- | --- |
| `stage` | `"graduate"` | Gli studenti non devono candidarsi. |
| `newts` | `{ "defence": "E" }` | Almeno questo voto nel M.A.G.O. di ogni materia elencata. |
| `owls` | `{ "potions": "A" }` | Lo stesso, per i G.U.F.O. |
| `minYear` | `5` | Per i ruoli da studente: almeno questo anno scolastico. |
| `house` | `["Slytherin"]` | Solo queste case. |
| `level` | `20` | Almeno questo livello, da [sb-leveling](/modules/sb-leveling). Senza quel modulo tutti contano come livello 1. |

I voti vanno **O, E, A, P, D, T**, dal migliore al peggiore. O, E e A sono sufficienze. "Almeno E" vuol dire O oppure E.

Quando un personaggio non ha i requisiti, `setJob` rifiuta e ti spiega il perché con parole che puoi mostrargli:

```ts
const result = player.setJob('auror', 0);
// { ok: false, reason: 'You need at least E in your Defence Against the Dark Arts N.E.W.T.' }
if (!result.ok) player.notify(result.reason, 'error');
```

Il controllo sta nel nucleo, quindi vale chiunque lo chieda: la bacheca dei lavori, un capo che assume, un comando dello staff o la tua risorsa.

## Assegnare un lavoro

```ts
player.setJob('healer', 1);   // a Result
player.setDuty(true);
player.data.job;
// { name: 'healer', label: "St Mungo's Hospital...", grade: 1, gradeLabel: 'Healer',
//   pay: 22185, onDuty: true, isBoss: false }
```

Partono `player:jobChanged` e `player:dutyChanged`, così il resto del server può reagire:

```ts
sb.on('player:jobChanged', (player, job, previous) => {
  if (job.name === 'auror') player.items.add('auror_badge', 1);
  if (previous.name === 'auror') player.items.remove('auror_badge', 1);
});
```

Tutti hanno sempre un lavoro. Quello predefinito è `unemployed`, ed è lì che finisci se ti licenzi o vieni licenziato. Puoi cambiare il lavoro predefinito con `jobs.default` in `core.json`.

## I lavori inclusi

| Lavoro | In bacheca? | Serve |
| --- | --- | --- |
| Ufficio Auror | Assunzione dal capo | E nei M.A.G.O. di Difesa, Incantesimi, Pozioni e Trasfigurazione |
| Pattuglia della Squadra Speciale Magica | Sì | Diploma |
| San Mungo | Assunzione dal capo | E nei M.A.G.O. di Pozioni ed Erbologia |
| Ministero della Magia | Sì | Diploma |
| Banca dei Maghi Gringott | Assunzione dal capo | A nel G.U.F.O. di Aritmanzia |
| Speziale | Sì | A nel G.U.F.O. di Pozioni |
| Fabbricante di bacchette | Sì | A nel M.A.G.O. di Incantesimi |
| I Tre Manici di Scopa | Sì | Diploma |
| Personale di Hogwarts | Assunzione dal capo | Diploma |

## Bande

Le bande funzionano esattamente come i lavori, ma senza stipendio. Stanno in `gangs.json`, hanno gradi e un capo, e possono avere requisiti. Spell-Box non ne include nessuna, perché cosa sia una "banda" dipende tutto dal tuo server: un club dei duellanti, una società di purosangue, un giro di contrabbando da Notturn Alley.

```json
"knockturn_runners": {
  "label": "The Knockturn Runners",
  "requires": { "stage": "graduate" },
  "grades": {
    "0": { "label": "Lookout" },
    "1": { "label": "Runner" },
    "2": { "label": "Fence", "isBoss": true }
  }
}
```

```ts
player.setGang('knockturn_runners', 0);
sb.on('player:gangChanged', (player, gang, previous) => { /* ... */ });
```

Un personaggio può avere un lavoro e una banda allo stesso tempo.

## Leggere gli elenchi

```ts
sb.jobs.get('auror');   // the definition
sb.jobs.all();
sb.jobs.default;        // 'unemployed'
sb.gangs.all();
```

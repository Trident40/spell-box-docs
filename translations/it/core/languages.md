---
source: d53a0e2bbe
---

# Lingue

Spell-Box parla 12 lingue fin da subito:

| Codice | Lingua | | Codice | Lingua |
| --- | --- | --- | --- | --- |
| `en` | English | | `hu` | Magyar |
| `de` | Deutsch | | `pl` | Polski |
| `nl` | Nederlands | | `pt` | Português (Brasil) |
| `es` | Español | | `th` | ภาษาไทย |
| `fr` | Français | | `tr` | Türkçe |
| `it` | Italiano | | `no` | Norsk (bokmål) |

Ogni giocatore vede Spell-Box nella sua lingua: righe in chat, menu, schermata di accesso, bisaccia, HUD, terzo occhio, tutto quanto. Due persone una accanto all’altra possono leggere in lingue diverse e va benissimo così.

::: tip Le traduzioni sono bozze della community
La lingua di partenza è l’inglese. Le altre undici sono prime bozze che i madrelingua stanno rifinendo sul [Discord](https://discord.gg/tkCjNeGZY6). Se qualcosa suona strano nella tua lingua, diccelo lì, oppure sistemalo tu (vedi [Aiutare a tradurre](#helping-translate)).
:::

## Come viene scelta la lingua di un giocatore

In quest’ordine:

1. **Quella che ha scelto.** Nella schermata di accesso c’è un pulsante per la lingua, e in gioco c’è `/language`. La sua scelta viene salvata sul suo account Spell-Box, quindi lo segue su qualsiasi PC.
2. **Quella del suo sistema.** Un giocatore nuovo di zecca riceve la lingua del suo sistema, se il server la offre (`language.detect`).
3. **La lingua predefinita del server** (`language.default`).

Quando un giocatore cambia lingua, sul personaggio non cambia niente. Cambia solo quello che vede.

## Configurarlo

Sta tutto in `core.json` sotto `language`:

```json
"language": {
  "default": "en",
  "available": ["en", "de", "nl", "es", "fr", "it", "hu", "pl", "pt", "th", "tr", "no"],
  "detect": true,
  "choose": true
}
```

| Impostazione | Predefinito | Cosa fa |
| --- | --- | --- |
| `language.default` | `"en"` | La lingua del server. Tutti la vedono finché non ne scelgono una loro, ed è quella usata per i testi generati dalla console. |
| `language.available` | tutte e dodici | Le lingue tra cui i giocatori possono scegliere. Riducile a quelle che la tua community usa davvero. Un elenco vuoto vuol dire tutte le lingue incluse in Spell-Box. |
| `language.detect` | `true` | Fa partire i nuovi giocatori nella lingua del loro sistema, se è nell’elenco. |
| `language.choose` | `true` | Lascia scegliere ai giocatori (il selettore nell’accesso e `/language`). Disattivalo e tutti vedono `language.default`. |

Un server solo in tedesco, per esempio:

```json
"language": { "default": "de", "available": ["de"], "choose": false }
```

## Cambiare qualsiasi riga

Non devi mai modificare una risorsa per cambiarne i testi. Crea un file in `sb-core/config/locales/` col nome della lingua, e mettici solo le righe che vuoi diverse:

```
sb-core/config/locales/en.json
```

```json
{
  "jobs.payday": "Payday! {amount} just landed in your vault. Don't spend it all at Honeydukes.",
  "school.bell.curfew": "Curfew! Back to {place} before Filch finds you."
}
```

Le tue righe hanno la precedenza su quelle incluse e sopravvivono agli aggiornamenti. Tieni i `{placeholders}` della riga originale, perché vengono riempiti con i valori veri. Le chiavi sono nel `locales/en.json` di ogni risorsa (`sb-jobs/locales/en.json` e così via).

### Una lingua che non includiamo

Stesso trucco: aggiungi `config/locales/cy.json` con ogni riga in gallese (copia i file inglesi come punto di partenza), metti `"cy"` in `language.available` e includi `"core.language.name": "Cymraeg"` così il selettore mostra il suo nome.

### I nomi dalla tua config

Oggetti, lavori, gradi, materie e luoghi arrivano dai tuoi file di config. Quelli inclusi in Spell-Box sono tradotti, **purché tu non li abbia rinominati**. Rinomina l’Ufficio Auror in "Cacciatori di Maghi Oscuri" e ogni lingua mostrerà il tuo nome, esattamente come l’hai scritto. Se vuoi tradotta anche una cosa rinominata, aggiungi la sua chiave al tuo `config/locales/<code>.json` (per esempio `"core.job.auror": "Dunkelzauberer-Jäger"` in `de.json`).

## Cosa resta in inglese

Gli strumenti dello staff e della console (il menu dello staff e il pannello web di `sb-admin`, i comandi della console, le ricerche riservate allo staff) restano in inglese. Sono per lo staff del server, e così l’assistenza resta semplice. Tutto ciò che legge un giocatore è tradotto, comprese le notifiche che gli arrivano da un’azione dello staff.

Anche i nomi dei comandi restano uguali in ogni lingua (`/timetable` è `/timetable` ovunque), così guide e aiuti di altri server funzionano lo stesso.

## Aiutare a tradurre

I traduttori lavorano nella cartella `locales/` di ogni risorsa, un file JSON per lingua. Il repo ha una guida, `TRANSLATING.md`, con le regole (placeholder, plurali, termini del mondo magico) e due comandi di supporto:

```sh
pnpm i18n check        # every language against English: missing, extra or broken lines
pnpm i18n todo de      # what's left to translate in one language
```

Per le tue risorse, vedi [Le traduzioni nell’API](/api/i18n).

---
source: a242a9b1f7
---

# Aggiornare

Aggiornare Spell-Box è quasi sempre "sostituisci i file compilati e riavvia".

## La versione breve

Le nuove versioni escono su [GitHub Releases](https://github.com/Trident40/spell-box/releases) e vengono annunciate sul [Discord di Spell-Box](https://discord.gg/tkCjNeGZY6).

1. Ferma il server.
2. Fai un backup del database. (Dovresti farlo comunque. `mysqldump spellbox > backup.sql` ci mette pochi secondi.)
3. In ogni cartella `sb-*` sostituisci la cartella `dist/` e il file `package.json` con quelli della cartella `resources` della nuova versione. Sostituiscili entrambi ogni volta e ovunque, perché `package.json` indica al server anche gli script e le pagine della risorsa.
4. **Tieni le tue cartelle `config/`.** Non sovrascriverle.
5. Avvia il server.

## Versioni

Spell-Box ha un solo numero di versione, e ogni risorsa `sb-*` di una versione lo porta nel suo `package.json`. Quando `sb-core` parte, la prima cosa che stampa è quella versione:

```
[sb-core] Spell-Box 0.2.28 starting on ArcaneMP 1.18.2
```

Se una cartella `sb-*` accanto a `sb-core` ha una versione diversa, lo dice subito dopo:

```
[sb-core] these resources aren't Spell-Box 0.2.28: sb-school (0.2.27). Update every sb-* folder from the same release (dist/ and package.json) so they match.
```

È un avviso, non un errore, e il server va avanti. Quasi sempre vuol dire che durante l’aggiornamento è sfuggita una cartella. Copia `dist/` e `package.json` di quella risorsa dalla versione nuova e riavvia.

## Cosa succede alla mia config?

Niente. Spell-Box non sovrascrive mai un file di config una volta che esiste, quindi le tue impostazioni sopravvivono a ogni aggiornamento.

Le impostazioni nuove prendono in automatico il loro valore predefinito anche se non sono ancora nel tuo file. Se vuoi cambiarne una, aggiungila a mano nel file. Il [riferimento della config](/reference/config) elenca sempre ogni campo.

## Cosa succede al mio database?

`sb-core` e i moduli eseguono le loro migrazioni all’avvio. Ogni migrazione gira esattamente una volta e viene segnata nel database, quindi una nuova versione applica solo quello che le manca e prosegue. Non si azzera niente e non c’è niente da eseguire a mano.

## Riavvia il server, non solo la risorsa

Dopo l’aggiornamento, riavvia tutto il server e fai rientrare i giocatori. Riavviare singole risorse mentre la gente è connessa può lasciare il loro client con gli script vecchi.

## Quando un modulo riceve una pagina

A volte un modulo che girava solo sul server riceve uno script client e una pagina propria. Nella 0.2.35 succede a sb-gringotts e sb-jobs. Non serve altro. I nuovi file sono già in `dist/` ed elencati nel nuovo `package.json`. Se copi solo `dist/` e tieni il vecchio `package.json`, il server non carica mai la pagina e `/gringotts` o `/job` non mostrano nulla, senza avvisi.

Queste pagine richiedono `sb-ui`, quindi lascialo in esecuzione.

## Risorse nuove in una versione

Se una versione aggiunge una nuova cartella `sb-*`, copiala tutta. Scrive la sua `config/` la prima volta che gira, come in un’installazione da zero.

---
source: 2a79e5fe18
---

# La prima ora sul tuo server

È installato e sei il proprietario. Ecco cosa farei dopo, più o meno in quest’ordine.

## Decidi come funziona lo Smistamento

Apri `sb-school/config/school.json`. L’impostazione `sorting` è quella grossa:

| Valore | Cosa succede |
| --- | --- |
| `"random"` | Il Cappello decide quando il personaggio viene creato. È il valore predefinito. |
| `"quiz"` | Il Cappello fa qualche domanda nell’editor e assegna la casa in base alle risposte. Nessuno sa in quale casa finirà finché il Cappello non lo annuncia. |
| `"choice"` | I giocatori scelgono la loro casa nell’editor. |
| `"staff"` | I nuovi studenti arrivano senza casa e un professore li smista di persona con `/sortplayer`. Bellissimo per una vera cerimonia. |

Con `"quiz"` puoi riscrivere le domande in `sb-school/config/sorting.json`. Vedi [Le domande del Cappello Parlante](/modules/sb-school#the-sorting-hat-s-questions).

Già che sei lì, `allowMatureStudents` permette ai nuovi personaggi di saltare la scuola e partire già diplomati. È disattivato di default.

Hai un server senza scuola? Lascia fuori `sb-school` e imposta `characters.startingStage` a `"graduate"` in `sb-core/config/core.json`. Tutti partono da adulti.

## Dai i ruoli al tuo staff

I ruoli stanno in `core.json`. Di base hai questi:

| Ruolo | Può |
| --- | --- |
| `owner` | Tutto. |
| `admin` | Ogni comando `admin.*` e `school.*`. |
| `headmaster` | Tutto ciò che riguarda la scuola, compreso chiudere la Coppa delle Case. |
| `professor` | Tenere lezioni, dare e togliere punti, registrare esami. |
| `prefect` | Dare e togliere punti. |
| `moderator` | Lo staff di tutti i giorni: il menu dello staff, kick, avvisi, note, segnalazioni, spettatore, congelare, teletrasporto, cure e noclip. Niente ban, soldi o oggetti. |

Assegnali dalla console del server. `<who>` può essere un id Spell-Box, un nome account o il numero di sessione di qualcuno online:

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

Puoi cambiare cosa può fare ogni ruolo, o inventarti ruoli tuoi. È tutto nella [pagina dei permessi](/core/permissions).

## Scegli un posto per la schermata dei personaggi

Mentre qualcuno sceglie o crea un personaggio, sta in un posto panoramico (di default, fuori nella Valle di Hogwarts all’ora d’oro). Per usare un posto tuo, vai lì in gioco, guarda nella direzione in cui vuoi che guardino e scrivi:

```
/creatorspot
```

Fatto. Viene salvato in `sb-characters/config/creator.json`.

## Segna la Sala Grande e la Biblioteca

Hogwarts va avanti da sola: una giornata di campanelle, lezioni, pranzo e coprifuoco si ripete ogni 4 ore, e agli studenti viene mostrata la strada per ogni lezione col percorso dorato del gioco. Ogni aula e sala comune sa già dov’è, grazie ai dati delle stanze del gioco stesso, quindi qui c’è pochissimo da fare.

Due stanze non sono in quei dati: la Sala Grande (pranzo) e la Biblioteca (`/study`). Vai in ognuna (il noclip aiuta), mettiti al centro e scrivi:

```
/place set great_hall 30
/place set library 25
```

Il numero è il raggio in metri. `/place list` mostra cosa manca ancora, e anche la console del server lo elenca all’avvio. Vuoi una lezione in un’altra aula? `/place use` e l’elenco completo sono nella [pagina di sb-school](/modules/sb-school#setting-up-the-classrooms).

Finché Sala Grande e Biblioteca non sono impostate, il pranzo e lo studio ci sono lo stesso. Solo che gli studenti non vengono guidati lì.

## Dai un’occhiata all’economia

Qualche numero da conoscere prima che i giocatori inizino a guadagnare:

| Impostazione | Dove | Predefinito |
| --- | --- | --- |
| Denaro iniziale | `core.json` → `characters.startingMoney` | 20 Galeoni nel borsellino |
| Paghetta degli studenti | `school.json` → `studentAllowance` | 5 Falci ogni 15 minuti |
| Stipendi | `sb-core/config/jobs.json`, per grado | Da 10 a 100 Galeoni a paga |
| Ogni quanto si viene pagati | `sb-jobs/config/jobs.json` → `paycheckMinutes` | 15 |
| Commissione sui bonifici Gringott | `gringotts.json` → `transferFee` | 1% |

Ovunque la config voglia del denaro puoi scrivere un numero semplice (sono Galeoni) oppure scriverlo per esteso: `"25g"`, `"5s"`, `"2g 8s 14k"`.

## Decidi sul blocco degli incantesimi

Di default un personaggio può lanciare solo ciò che ha davvero imparato, proprio come gli incantesimi si sbloccano nel gioco in singolo. Se preferisci che tutti possano lanciare tutto dal primo giorno, imposta `lockSpells` a `false` in `sb-spells/config/spells.json`. Oppure trova una via di mezzo e dai qualche incantesimo a ogni nuovo personaggio con `starterSpells`.

## Provalo da giocatore

Onestamente la cosa migliore che puoi fare adesso è giocarci una volta dall’inizio alla fine:

1. Crea un personaggio e passa lo Smistamento.
2. `/timetable` per vedere il tuo gruppo e cosa viene dopo, poi `/nextclass` e segui il percorso dorato.
3. Entra e sei seduto. Resta per la lezione, poi traccia il movimento della bacchetta quando compare l’esercizio.
4. Datti il ruolo di professore e prendi in mano una lezione con `/class start charms lumos`, poi `/class end charms pass`.
5. `/graduate <id>` su di te, poi prova `/jobs`, `/gringotts` e la bisaccia con **I**.

Tutti i comandi sono nella [pagina dei comandi](/reference/commands).

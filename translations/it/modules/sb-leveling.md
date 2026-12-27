---
source: b01ca2cf27
---

# sb-leveling

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Ogni personaggio ha un livello, da 1 a 100, e l’unico modo per salire è giocare davvero. Non stare lì fermo. Giocare.

Una volta al minuto Spell-Box controlla se c’eri davvero, e se c’eri, quel minuto ti fa guadagnare XP. Con la config predefinita servono circa 4 ore di gioco per arrivare al livello 10, un giorno e qualcosa per il 25, circa 120 ore per il 50 e 500 ore per la cima. I primi livelli arrivano in fretta, così i nuovi giocatori se ne accorgono subito. Gli ultimi sono per chi praticamente vive sul tuo server.

## Il passaggio di livello

Salire di livello ha il suo bel momento. Un sigillo dorato si disegna sullo schermo, il numero atterra con un’esplosione di scintille e il suono di una campanella di vetro, la telecamera si illumina d’oro per un secondo, e chi ti sta vicino vede un’esplosione di magia intorno a te. Un nuovo titolo ha il suo timbro, e le eventuali ricompense sono elencate sotto.

<figure>
  <img src="/img/level-up.jpg" alt="La schermata del passaggio di livello" loading="lazy">
  <figcaption>Livello 24. Le scintille prendono i colori della tua casa.</figcaption>
</figure>

Ogni dieci livelli c’è un traguardo, ed è più grande: un anello in più, più luce, i colori della casa nel bagliore e un rintocco più basso e pieno. I passaggi di livello avvengono ovunque tu sia e non prendono mai mouse o tastiera, così nessuno resta bloccato in un menu a metà di un duello.

<figure>
  <img src="/img/level-up-milestone.jpg" alt="Un traguardo con un nuovo titolo" loading="lazy">
  <figcaption>Livello 30, un traguardo e un nuovo titolo.</figcaption>
</figure>

Lungo il bordo inferiore dello schermo c’è una sottile barra dorata degli XP con il tuo livello a sinistra. Si toglie di mezzo quando è aperta la bisaccia o un’altra schermata di Spell-Box, e diventa grigia con la scritta **Assente** quando il tuo tempo non conta.

## /level

`/level` apre la tua pagina: livello e titolo, il prossimo titolo e quando arriva, quanto manca al prossimo livello, XP totali, tempo giocato, cosa hai guadagnato in questa visita, la scala dei titoli e un Albo d’onore con i primi dieci del server.

La pagina si aggiorna finché resta aperta. Cambia scheda con `1` `2` `3` o le frecce e chiudi con `Esc`. L’Albo d'onore mostra i titoli di tutti, incorona i primi tre e indica sotto la tua posizione se non sei nei primi dieci. L’elenco degli XP recenti riporta quando li hai ottenuti («2 min fa»). Dopo un’assenza appare «Bentornato». Gli avvisi XP ravvicinati si uniscono.

<figure>
  <img src="/img/level-page.jpg" alt="La pagina /level" loading="lazy">
  <figcaption>La pagina /level.</figcaption>
</figure>

<figure>
  <img src="/img/level-titles.jpg" alt="La scala dei titoli" loading="lazy">
  <figcaption>I titoli, da Pulcino a Leggendario.</figcaption>
</figure>

## Perché farmare in AFK non funziona

Ogni minuto viene giudicato su due tipi di segnale:

- **Azioni reali.** Parlare a voce, scrivere in chat, usare comandi, lanciare incantesimi, usare oggetti, aprire porte o bauli, raccogliere bottino, usare emote, preparare pozioni, curare erbe, leggere lettere, seguire lezioni, combattere, scrivere o fare clic nelle schermate di Spell-Box (bisaccia, negozio, menu). Un simulatore di movimento del mouse non può imitarle.
- **Quelli leggeri.** Andare in giro (il server controlla da solo la tua posizione) e guardarti intorno (la telecamera che gira).

Un minuto con un segnale vero conta sempre. Un minuto con solo segnali leggeri conta purché tu abbia fatto qualcosa di vero negli ultimi 15 minuti (`afk.proofMinutes`). Chi vola in giro a esplorare continua a guadagnare. Camminata automatica contro un muro, correre in cerchio, un tasto bloccato con un peso o un jiggler smettono di rendere dopo qualche minuto.

Tre minuti di silenzio (`afk.awayAfterMinutes`) e vieni segnato come **assente**. Fai qualsiasi cosa vera e torni subito attivo.

Per la voce c’è un’eccezione. Un microfono aperto vicino alla TV o alla musica trasmette ininterrottamente. Dopo `afk.proofMinutes` minuti consecutivi senza altre attività, la voce smette di contare finché non fai altro. Le normali conversazioni con pause contano sempre.

::: details Cosa impedisce a qualcuno di fingere dal suo client?
Il client manda un piccolo rapporto al minuto (per quanto la telecamera ha girato, per quanto ti sei mosso, voce, azioni). Il movimento conta solo se anche il server ti ha visto muovere, ogni numero ha un limite, i rapporti hanno un rate limit e viene usato solo il più recente. Comandi, uso degli oggetti, lezioni e gli eventi del gioco stesso (porte, bottino, incantesimi, combattimenti) il server li vede direttamente, quindi non si possono inventare.
:::

## Il livello del gioco

Il gioco ha il suo livello e la sua barra degli XP, che compare nel menu di pausa e decide quanta salute hai. Con `native.mirror` attivo (il predefinito), Spell-Box ci mette sopra anche il tuo livello, distribuito sulla scala più corta del gioco. Un personaggio di livello 100 sta al livello massimo del gioco, e la salute cresce man mano che sali. Il banner di passaggio di livello del gioco viene silenziato, così vedi il nostro.

## Ricompense

Dai qualcosa a certi livelli dalla config:

```json
"rewards": {
  "10": { "purse": "5g", "message": "The Ministry has heard of you." },
  "25": { "items": { "chocolate_frog": 3 } },
  "50": { "gringotts": "100g" }
}
```

Ogni ricompensa viene data una sola volta, quando si raggiunge il livello, ed è elencata nella schermata del passaggio di livello. Gli studenti ricevono le ricompense `gringotts` nel borsellino, visto che non hanno ancora una camera blindata. Altre risorse possono aggiungere le loro con [`onLevelUp`](/api/leveling#onlevelup).

## Lavori che richiedono un livello

Qualsiasi lavoro o banda può chiedere un livello con `requires.level`. Vedi [lavori e bande](/core/jobs-and-gangs#requirements).

```json
"curse_breaker": {
  "label": "Curse-Breaker",
  "open": true,
  "requires": { "stage": "graduate", "level": 20 },
  "grades": { "0": { "label": "Trainee", "pay": "30g" } }
}
```

## Config

`config/leveling.json`. Ogni campo è nel [riferimento della config](/reference/config#leveling-json).

| Impostazione | Predefinito | Cosa fa |
| --- | --- | --- |
| `maxLevel` | `100` | Il livello massimo. |
| `hoursToMax` | `500` | Ore di gioco attivo dal livello 1 alla cima. |
| `curve` | `2` | Quanto è ripida la salita. `1` fa durare ogni livello allo stesso modo. Valori più alti rendono i primi livelli più veloci e gli ultimi più lunghi. |
| `xpPerMinute` | `10` | XP per ogni minuto attivo. |
| `titles` | Pulcino ... Leggendario | I titoli, in base al livello da cui partono. |
| `afk` | | Cosa conta come essere alla tastiera. |
| `native.mirror` | `true` | Mostra il livello sulla barra del livello del gioco. |
| `celebration` | | L’esplosione, il suono, il rintocco, il bagliore e gli annunci a tutto il server. |
| `bar` | `true` | La sottile barra degli XP in basso. |
| `rewards` | `{}` | Ricompense per livello. |

## Comandi

| Comando | Chi | Cosa fa |
| --- | --- | --- |
| `/level` | Tutti | La pagina del tuo livello. |
| `/leveltop` | Tutti | I primi dieci in chat. |
| `/givexp <id> <amount> [reason]` | `admin.leveling` | Dà XP. Un importo negativo li toglie. |
| `/setlevel <id> <level>` | `admin.leveling` | Porta qualcuno all’inizio di un livello. |
| `/levelfx [list \| <number> \| <path>]` | `admin.leveling` | Riproduce il passaggio di livello su di te, con qualsiasi effetto del catalogo del gioco. |

::: tip Scegliere l’esplosione
`celebration.effect` è `"auto"` di base, cioè sceglie un effetto magico dal catalogo del gioco. Scrivi `/levelfx list` per vedere gli altri, `/levelfx 4` per provarne uno su di te, e metti nella config il percorso che ti piace.
:::

## Per gli sviluppatori

L’[API dei livelli](/api/leveling) dà XP, modifica gli XP in arrivo, si aggancia ai passaggi di livello e legge il livello di chiunque, online o no. Eventi: `player:xpGained`, `player:levelChanged` e `player:awayChanged`.

Il livello è salvato sul personaggio nei metadata (`leveling`: `{ level, xp, minutes }`), e la tabella `sb_leveling` ne tiene una copia per le ricerche e l’Albo d’onore.

Per alleggerire il controllo al minuto, il personaggio riceve gli XP del tempo ogni cinque minuti. I cambi di livello, gli XP di `addXp` e le modifiche dello staff valgono subito. Così `level` nei metadati resta aggiornato per i requisiti dei lavori. All’uscita viene salvata la riga in classifica e al ritorno vale la copia più avanzata, senza perdite tra due aggiornamenti. L’Albo d'onore resta in cache 30 secondi. Leggi sempre gli XP con `getLeveling().get(player)`, mai direttamente dai metadati.

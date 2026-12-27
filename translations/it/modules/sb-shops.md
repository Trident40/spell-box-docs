---
source: 6bc6db8e11
---

# sb-shops

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

Banconi a cui i giocatori si avvicinano per spendere i loro Galeoni. Ce ne sono di tre tipi:

- **Negozi del Ministero.** Lo staff li mette su e riempie gli scaffali da un listino prezzi. La merce non finisce mai e le monete escono dall’economia, quindi sono ottimi per le cose di base: dolciumi, pergamena, una o due Pozioni Wiggenweld.
- **Negozi di mestiere.** Gestiti da un lavoro di `jobs.json` (lo speziale, i Tre Manici di Scopa, il fabbricante di bacchette). Chiunque abbia quel lavoro riempie gli scaffali dalla sua bisaccia, i gradi più alti decidono i prezzi e il capo si tiene l’incasso. Dalla scheda **Personale** del banco il capo assume, promuove, retrocede e licenzia con le stesse regole della pagina `/boss` di sb-jobs.
- **Negozi con atto.** Locali vuoti con un atto di proprietà in vendita. Chi lo compra diventa il **Proprietario**: rifornisce il negozio, decide i prezzi, assume il suo personale e tiene la cassa. Può cedere l’atto a qualcun altro per un prezzo, o rivenderlo al Ministero.

Ogni vendita in un negozio di mestiere o con atto finisce nella cassa del negozio, meno la tassa commerciale del Ministero (5% di default). La cassa ha un libro dei conti, così il proprietario vede chi ha venduto cosa e chi ha prelevato denaro.

## Al bancone

Tieni premuto Alt sinistro e guarda il bancone (sb-3rdeye), oppure mettiti lì e scrivi `/shop`.

| Opzione | Chi la vede |
| --- | --- |
| Guarda gli scaffali | Tutti (non nei locali vuoti) |
| Vendi al negozio | Tutti, quando il negozio compra qualcosa |
| Retrobottega | Il personale del negozio e lo staff con `admin.shops` |
| Leggi l’atto | Tutti, nei locali in vendita |

La pagina del bancone ha una scheda per ogni cosa che puoi fare: **Scaffali** (un cestino, da pagare col borsellino o con la tua camera blindata alla Gringott), **Compriamo**, **Retrobottega** (merce dalla tua bisaccia, prezzi, la lista "compriamo", il cartello Aperto/Chiuso), **Cassa**, **Personale** e **Atto**.

I prezzi appaiono in Galeoni d’oro, Falci d’argento e Zellini di bronzo. Il campo mostra il valore inserito («5 Galeoni, 3 Falci») prima del salvataggio.

Fai clic per aggiungere un articolo al cestino, Maiusc e clic per cinque, clic destro per toglierne uno. Ogni riga ha **−** / **+** e un campo quantità. Vedi quanto ti resterà o ti manca. **Compriamo** offre lo stesso selettore con **Tutto**. Il pulsante di vendita indica l’incasso.

Da `1` a `6` cambi scheda, `/` cerca sugli scaffali e `Esc` chiude il banco. Chi lo tiene aperto vede subito gli effetti di acquisti, vendite e rifornimenti.

<figure>
  <img src="/img/shop-shelves.jpg" alt="Il bancone: scaffali e un cestino" loading="lazy">
  <figcaption>Il bancone. Riempi un cestino, poi paga col borsellino o dalla camera blindata.</figcaption>
</figure>

<figure>
  <img src="/img/shop-stock.jpg" alt="Il retrobottega: merce dalla tua bisaccia" loading="lazy">
  <figcaption>Il retrobottega. Metti in vendita le cose dalla tua bisaccia e decidi i prezzi.</figcaption>
</figure>

## Chi può fare cosa

| | Commesso | Negoziante | Gestore | Proprietario / capo |
| --- | --- | --- | --- | --- |
| Mettere merce sugli scaffali e riprenderla | ✓ | ✓ | ✓ | ✓ |
| Decidere i prezzi e la lista "compriamo", girare il cartello | | ✓ | ✓ | ✓ |
| Vedere la cassa e il libro dei conti, versare denaro | | | ✓ | ✓ |
| Assumere, promuovere, retrocedere, licenziare (gradi inferiori) | | | ✓ | ✓ (capi di mestiere tramite sb-jobs) |
| Prelevare denaro dalla cassa, cedere o vendere l’atto | | | | ✓ |

Nei negozi di mestiere i gradi vengono dal lavoro: il grado 0 è un commesso, i gradi più alti sono negozianti e il grado `isBoss` del lavoro è il capo. Lo staff con `admin.shops` può gestire scaffali e personale di qualsiasi negozio, ma non può svuotare la cassa di nessuno.

Le nuove reclute iniziano come Commesso e devono accettare l’offerta. Tutti possono dimettersi da Personale. Nei negozi di mestiere i commessi possono solo consultare l’elenco e usare il proprio pulsante per dimettersi.

Ogni vendita, pagamento e modifica dell’atto viene salvata con la sua registrazione in una sola transazione. Cassa e storico coincidono sempre. Ogni atto può avere una sola offerta aperta.

<figure>
  <img src="/img/shop-till.jpg" alt="La cassa e il suo libro dei conti" loading="lazy">
  <figcaption>La cassa. Ogni vendita, la tassa e chi ha prelevato denaro.</figcaption>
</figure>

## Vendere a un negozio

La lista "compriamo" è il punto in cui si agganciano artigianato e pozioni: qualcuno prepara dieci Pozioni Edurus, le vende allo speziale al prezzo che offre, e lo speziale le mette in vendita. Il negozio paga dalla sua cassa (i negozi del Ministero pagano dal nulla), e ogni riga può avere un limite ("ne vuole 10") o prendere qualsiasi quantità.

<figure>
  <img src="/img/shop-deed.jpg" alt="L’atto di un negozio in vendita" loading="lazy">
  <figcaption>Locali vuoti. Leggi l’atto ed è tuo per il prezzo indicato.</figcaption>
</figure>

## Comandi

| Comando | Chi |
| --- | --- |
| `/shop` | Apre il bancone a cui ti trovi |
| `/myshops` | I negozi in cui lavori. Dal Gestore in su, cassa e personale sono accessibili da ovunque |
| `/shopadmin create` | Mette su un negozio dove ti trovi (chiede il tipo, il listino, il lavoro o il prezzo dell’atto, e il nome) |
| `/shopadmin list`, `open <id>` | Tutti i negozi; apre il retrobottega di qualsiasi negozio da ovunque |
| `/shopadmin move <id>`, `rename <id> <name>`, `reach <id> <cm>`, `price <id> <amount>` | Modifica un negozio messo su in gioco |
| `/shopadmin setowner <id> <player>`, `evict <id>` | Dà un atto a qualcuno, o lo riprende (lui riceve la cassa e il prezzo pieno dell’atto, gli scaffali vengono svuotati) |
| `/shopadmin remove <id>` | Toglie un negozio (prima sfratta il suo Proprietario) |

Tutti i comandi `/shopadmin` richiedono il permesso `admin.shops`.

## Config

`config/shops.json`. Ogni campo è nel [riferimento della config](/reference/config#shops-json).

| Impostazione | Predefinito | Cosa fa |
| --- | --- | --- |
| `levy` | `0.05` | La parte del Ministero su ogni vendita nei negozi di mestiere e con atto (da 0 a 0.5). `0` la disattiva. |
| `deedRefund` | `0.5` | Quanta parte del prezzo dell’atto il Ministero restituisce quando un Proprietario vende tutto. |
| `maxDeeds` | `1` | Quanti atti può possedere un personaggio. |
| `reach` | `300` | Quanto vicino al bancone devi stare, in cm. |
| `maxPrice` | `"10000g"` | Il prezzo massimo per qualsiasi cosa. |
| `maxListings` | `40` | Righe sugli scaffali di un negozio (e nella sua lista "compriamo"). |
| `defaultDeedPrice` | `"500g"` | Quanto costa un nuovo atto quando lo staff non lo specifica. |
| `catalogues` | Mielandia, i Tre Manici di Scopa, Scrivenshaft, Pozioni di J. Pippin | Listini prezzi per i negozi del Ministero: `{ "label": "...", "items": { "chocolate_frog": "7s" } }`. |
| `shops` | `[]` | Negozi scritti nella config invece che messi su in gioco: `{ "id", "label", "kind", "spot": { "area", "x", "y", "z" }, "catalogue" \| "job" \| "deedPrice", "reach" }`. Usa `/getloc` al bancone per il punto. |

I prezzi accettano Galeoni, Falci e Zellini: `"1g 2s 10k"`, `"7s"`, oppure un numero semplice di Galeoni.

I listini iniziali vendono alcune cose che `items.json` di sb-core non ha, quindi le aggiunge sb-shops: Gelatine Tuttigusti+1 Bertie Bott, Diavoletti al pepe, Lecca-lecca acidi, Acqua di Branchialga, una Boccetta d’inchiostro e le Pozioni Edurus e Maxima. Un oggetto con lo stesso nome nel tuo `items.json` vince sempre.

## Per gli sviluppatori

Altre risorse possono riempire scaffali, versare nelle casse, bloccare una vendita o cambiare un prezzo. Vedi l’[API dei negozi](/api/shops) per l’export `shops`, e il [riferimento degli eventi](/reference/events#shops) per `shop:purchased`, `shop:sold` e `shop:deedChanged`.

Se crei il tuo banco, il server invia `shops:refresh` con la vista aggiornata a chi ha il negozio aperto ogni volta che cambiano scaffali, cassa o personale.

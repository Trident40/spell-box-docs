---
source: f9ae81db8f
---

# sb-inventory

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

La tua bisaccia, il tuo guardaroba e ogni baule e cassa del mondo, tutto in un’unica schermata. Premi **I** (puoi cambiarlo nei Controlli, nella sezione col nome del tuo server) o scrivi `/inventory`. Visto che l’inventario del gioco è bloccato, I apre il nostro.

<figure>
  <img src="/img/satchel.jpg" alt="La bisaccia, lo Specchio e un baule della scuola" loading="lazy">
  <figcaption>La bisaccia, lo Specchio e un baule della scuola di lato.</figcaption>
</figure>

La schermata ha tre parti:

- **La bisaccia** a sinistra. 40 slot, una barra del peso, il tuo borsellino, una casella di ricerca e delle schede per filtrare per tipo (cibo, pozioni, libri, abbigliamento...).
- **Lo Specchio** al centro. Uno specchio dal vivo del tuo personaggio con un alloggiamento per ogni cosa che puoi indossare: cappello, viso, collo, guanti, mantello, abito e bacchetta. Trascina lo specchio per girarti, e passa tra figura intera, vita e viso.
- **Il pannello laterale** a destra. Quello che hai vicino: un baule, una cassa condivisa, o le cose che qualcuno ha lasciato per terra. Lascia cadere le cose nello spazio vuoto per lasciarle lì.

Sotto lo specchio c’è la **barra rapida**: i primi cinque slot della bisaccia, legati di default ai tasti **5 6 7 8 9** (da 1 a 4 lanciano già i tuoi incantesimi). Premi un tasto per usare quello che c’è in quello slot senza aprire niente.

## Spostare le cose

| Fai questo | E |
| --- | --- |
| Trascina | Sposta, impila o scambia. Funziona tra bisaccia, alloggiamenti, depositi e terreno. |
| Shift + trascina | Sposta metà della pila. |
| Ctrl + clic | Spostamento rapido dall’altra parte (bisaccia ↔ deposito, oppure indossalo). |
| Doppio clic | Usalo, indossalo, toglilo o raccoglilo. |
| Clic destro | Tutto il resto: usa, indossa, dividi, dai, lascia cadere, o fallo sparire per sempre (*Evanesco*). |
| Tasto rapido (da 5 a 9) | A bisaccia aperta, punta un oggetto per assegnarlo allo spazio. Altrove usi quello assegnato. |
| `/` o Ctrl + F | Cerca per nome, tipo e descrizione. Esc cancella la ricerca. |

**Riordina**, accanto alla ricerca, unisce le pile uguali e ordina la bisaccia per tipo e nome senza cambiare le scorciatoie. Il pannello laterale offre **Prendi tutto** per prendere tutto ciò che entra, anche parte di una pila troppo pesante, e **Riordina**. Per bauli e casse, **Riponi uguali** aggiunge i tuoi oggetti alle pile corrispondenti già presenti.

Mentre trascini, la barra del peso mostra «Spazio per altri 2 kg» o «Troppo pesante di 300 g» in rosso. Gli spazi incompatibili e le destinazioni sovraccariche diventano rossi prima del rilascio. Quando dividi o regali, scegli la quantità con **1**, **Metà** e **Tutto**.

Chi guarda la stessa cassa o gli stessi oggetti a terra vede subito le modifiche. I regali appaiono all’istante nella bisaccia aperta.

<figure>
  <img src="/img/satchel-menu.jpg" alt="Clic destro su un mantello nella bisaccia" loading="lazy">
  <figcaption>Clic destro su qualsiasi cosa per l’elenco completo.</figcaption>
</figure>

Tutto viene controllato sul server. La pagina chiede soltanto; decide sb-core. Niente viene duplicato, per quanto veloce clicchi chiunque, e quando dai qualcosa l’oggetto esce dalla tua bisaccia prima di arrivare nella sua (se ha le tasche piene ti torna subito indietro).

Chi è stato legato con Incarcerous ([sb-auror](/modules/sb-auror)) può guardare nella sua bisaccia ma non può spostare, usare, lasciare, dare o indossare niente finché non viene slegato. Le tue risorse possono controllare la stessa cosa con `player.metadata.get('restrained')`.

## Ora i vestiti sono oggetti

Le pagine Inventario ed Equipaggiamento del gioco sono disattivate (`blockGameMenus`), quindi la bisaccia è l’unico modo per vestirsi. Divise, cappelli, sciarpe, tutto quanto, sono oggetti veri: puoi portarli, scambiarli, venderli, perderli.

La prima volta che un personaggio gioca con questo modulo, quello che ha addosso viene trasformato in oggetti e messo addosso a lui (`takeWornClothes`), così nessuno entra nudo. Da lì in poi, quello che indossi è quello che c’è nei tuoi alloggiamenti e nient’altro. Se il gioco ti cambia i vestiti alle nostre spalle, vieni rimesso nei tuoi.

I vestiti indossati sono **solo estetici** di default (`gearStats: false`): niente difesa o tratti extra da un bel cappello. Impostalo a `true` se vuoi indietro le statistiche dell’equipaggiamento del gioco.

### wardrobe.json

`config/wardrobe.json` è l’elenco delle cose che si possono indossare. Viene scritto la prima volta che il server parte, con un set iniziale (divise scolastiche, sciarpe delle case, qualche cappello, occhiali, guanti da Erbologia e così via). Ogni voce punta a un GearID del gioco:

```json
{
  "robe_traditional": { "label": "Traditional School Robe", "slot": "back", "id": "Back_001", "weight": 900 },
  "scarf_house": { "label": "Striped House Scarf", "slot": "neck", "id": "Neck_001", "weight": 200 }
}
```

Gli slot sono `head`, `face`, `neck`, `hands`, `back` (divise e mantelli), `outfit` (l’uniforme o l’abito sotto) e `wand` (uno *stile* di bacchetta).

Non conosci l’id? Indossalo in gioco e scrivi `/wardrobe worn`, oppure cercalo con `/gearids scarf`. Poi `/wardrobe add neck Neck_014 Woollen Scarf` lo aggiunge al file per te.

A volte il gioco aggiunge un pezzetto alla fine di un id (`/wardrobe worn` potrebbe dire `Outfit_002_Basic`). È lo stesso capo di `Outfit_002`, e tutte e due le forme funzionano ovunque. Qualsiasi cosa qualcuno indossi che non sia ancora nel file viene aggiunta da sola, col suo nome vero preso dal gioco ("Common Victorian Garb"), quindi raramente dovrai dare un nome alle cose tu.

Puoi anche dare a qualsiasi oggetto di `items.json` di sb-core un campo `gear` (`{ "slot": "head", "id": "Head_015" }`) e diventa indossabile. Le cose indossabili non si impilano.

## Depositi e terreno

Mettiti dove ne vuoi uno e scrivi:

```
/stash add gryffindor_trunks 30 personal Your school trunk house=gryffindor stage=student
/stash add ministry_chest 50 shared Evidence locker job=auror
/stash add flat_wardrobe 40 personal Wardrobe stage=adult
```

`personal` vuol dire che ognuno ha il suo baule privato in quel punto. `shared` è una cassa unica in cui tutti possono mettere le mani. `job=` e `house=` lo riservano a un lavoro o a una casa, e `stage=student` o `stage=adult` agli studenti o a chi ha lasciato Hogwarts (così i bauli del dormitorio restano a scuola e i depositi da adulti sono per gli adulti). Combinali come vuoi. Il nome è quello che scrivi alla fine, non viene aggiunto niente. `/stash list` li mostra, `/stash remove <id>` ne toglie uno (quello che c’è dentro viene conservato, quindi rimettendolo con lo stesso id torna tutto).

I depositi sono nel database (`sb_stashes` e `sb_stash_items`). La prima modifica al baule viene salvata subito, quelle ravvicinate insieme circa 750 ms dopo, evitando una scrittura per spazio. All’arresto la risorsa salva tutto ciò che resta. Alla disconnessione salva i tuoi bauli e li rimuove dalla memoria. Gli oggetti a terra spariscono dopo `ground.minutes` minuti senza interazioni o al riavvio.

## Immagini degli oggetti {#item-pictures}

Per ogni oggetto la bisaccia prova, in quest’ordine:

1. `images/<item>.png` nella cartella di questa risorsa (mettici le tue, sono ignorate da git)
2. l’`image` dell’oggetto in `items.json`. `cdn:items/drinks/wy_bottle_of_butterbeer.webp` significa "dalla CDN delle icone"
3. per i vestiti, l’immagine corrispondente sulla CDN delle icone, scelta per GearID, genere e casa
4. la nostra piccola icona a linee per quello slot o tipo di oggetto

Le immagini vengono da **[hogwarts-icons](https://github.com/denizwp/hogwarts-icons) di [denizwp](https://github.com/denizwp)**. Un grazie enorme per averle raccolte e per farcele usare. Vengono caricate direttamente dalla loro CDN quando si apre la bisaccia e niente viene copiato in questo repo. Imposta `icons.cdn` a `""` se preferisci non usarle (o falla puntare a un tuo mirror).

## Config

`config/inventory.json`:

| Impostazione | Predefinito | Cosa fa |
| --- | --- | --- |
| `maxWeight` | `25000` | Quanto può portare un personaggio, in grammi. `0` vuol dire senza limite. I vestiti indossati non contano. |
| `hotbar` | `5` | Quanti dei primi slot della bisaccia formano la barra rapida (da 0 a 10). |
| `gearStats` | `false` | `false`: i vestiti sono solo estetici. `true`: mantengono statistiche e tratti del gioco. |
| `blockGameMenus` | `true` | Disattiva le pagine Inventario ed Equipaggiamento del gioco. |
| `mirrorLight` | `1.8` | Quanto è illuminato il tuo personaggio nello Specchio. `1` è la luce da studio del gioco. |
| `takeWornClothes` | `true` | Al primo caricamento di un personaggio, trasforma in oggetti quello che indossa. |
| `giveReach` | `400` | Quanto vicino devi essere per consegnare qualcosa, in cm. |
| `stashReach` | `250` | Portata predefinita dei depositi piazzati con `/stash`, in cm. |
| `icons.cdn` | `"https://cdn.tools.deniz.cyou/icons/"` | Da dove si caricano le immagini degli oggetti. `""` lo disattiva. |
| `ground.enabled` | `true` | Permette di lasciare cose per terra. |
| `ground.reach` | `250` | Quanto vicino deve essere un mucchio per vederlo, in cm. |
| `ground.minutes` | `30` | I mucchi non toccati spariscono dopo questo tempo. |
| `ground.slots` | `30` | Quanto ci sta in un mucchio. |

## Comandi

| Comando | Chi | Cosa fa |
| --- | --- | --- |
| `/inventory` | tutti | Apre la bisaccia (lo fa anche I). |
| `/give <id> <slot> [count]` | tutti | Consegna qualcosa a qualcuno lì vicino. |
| `/stash add\|remove\|list` | `admin.stashes` | Piazza, rimuove ed elenca bauli e casse. |
| `/gearids [filter]` | `admin.items` | Gli id dei vestiti del gioco. |
| `/wardrobe add <slot> <GearID> <label>` | `admin.items` | Rende indossabile qualcosa. |
| `/wardrobe worn` | `admin.items` | Quello che hai addosso adesso, come GearID. |
| `/wardrobe check` | `admin.items` | Ti rimette addosso i vestiti della bisaccia e dice in chat cosa esattamente ha rifiutato il gioco. |

## Per gli sviluppatori

Tutto quello che aggiungi con `player.items.add` o `sb.items.define` compare da solo nella bisaccia. Anche gli spostamenti per slot stanno sul giocatore: `player.items.at(slot)`, `take(slot, count)`, `put(item, slot)` e `move(from, to, count)` (vedi [l’API del giocatore](/api/player#items)).

Se ti serve la bisaccia stessa, esporta questo:

```ts
const inv = Imports('sb-inventory');

inv.equipment(player);              // { back: 'robe_traditional', neck: 'scarf_house' }
inv.equip(player, 12);              // put on what's in satchel slot 12
inv.unequip(player, 'head');        // back into the satchel
inv.weight(player);                 // grams

// A stash your resource opens itself, like a Gringotts vault or a shop's back room
inv.defineStash({ id: 'vault_713', label: 'Vault 713', personal: true, slots: 20 });
await inv.openStash(player, 'vault_713');
inv.closeStash(player, 'vault_713'); // when they walk away from the counter

inv.refresh(player);                // your resource changed their satchel: show it if it's open
await inv.flush();                  // write every trunk that's waiting to be saved
```

`refresh(player)` aggiorna la bisaccia aperta quando la tua risorsa ne cambia il contenuto senza che lo rilevi. `flush()` salva le modifiche in sospeso prima che tu legga `sb_stash_items` direttamente.

### Creare la tua schermata della bisaccia

La pagina usa le callback `sb-inventory:open`, `move`, `quick`, `use`, `unequip`, `give`, `drop`, `destroy`, `side`, `sort`, `takeAll`, `stow`, `close`. Aprendola con `{ diff: true }` ricevi solo le modifiche (`delta`) dopo ogni azione. A pagina aperta il server invia anche `inventory:delta` per casse condivise o denaro ricevuto. Senza questa opzione ogni risposta contiene la `view` completa per le vecchie schermate. Invia `close` alla chiusura per fermare gli aggiornamenti.

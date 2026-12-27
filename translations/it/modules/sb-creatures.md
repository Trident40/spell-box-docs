---
source: 6314a3453a
---

# sb-creatures

<div class="api-meta"><span class="tag server">Server</span></div>

Prenditi cura di una creatura nel suo recinto. Avvicinati a non più di tre metri e usa `/creature` per vedere quanto cibo le resta e quanto è ben strigliata. Entrambi gli indicatori partono dal 100%. Il cibo si esaurisce in quattro ore e la strigliatura scende a zero in otto ore, anche se il recinto è vuoto.

## Cura delle creature

Con `sb-3rdeye` ti basta guardare il recinto e scegliere un’azione. I comandi funzionano anche senza questo modulo.

| Comando | Effetto |
| --- | --- |
| `/creature feed` | Consuma un sacco di `creature_feed` e riempie l’indicatore del cibo. |
| `/creature groom` | Riempie l’indicatore della strigliatura. |
| `/creature muck` | Pulisce il recinto. |

Resta accanto al recinto per i quattro secondi necessari a completare il compito. In ogni recinto può lavorare una sola persona alla volta. Aspetta un minuto prima di ripetere lo stesso compito nello stesso recinto. Con `sb-leveling` ogni compito vale 2 XP, fino a 20 XP all’ora per personaggio prima di applicare i modificatori.

## Creare un recinto

Avvia `sb-creatures` dopo `sb-core` e `sb-ui`. Assegna allo staff il permesso `admin.creatures`.

1. Mettiti dove vuoi far comparire l’animale. Prova `/creatureplace pen Puffskein`. Se indichi una specie sconosciuta, compare l’elenco delle specie del gioco.
2. Usa `/creatureplace list` per vedere gli ID e le posizioni dei recinti.
3. Usa `/creatureplace remove <id>` per rimuovere un recinto.

Metti in vendita il mangime in un negozio oppure chiedi a un amministratore con il permesso `admin.items` di usare `/giveitem 7 creature_feed 3` per dare tre sacchi al giocatore 7. Di default un sacco pesa 250 g.

Quando un giocatore nella stessa zona e nello stesso mondo virtuale si avvicina a non più di 50 metri, compare un solo animale. Scompare quando se ne va l’ultimo visitatore. I giocatori non possono catturarlo. Il recinto e gli orari delle ultime cure restano salvati in `sb_creatures_pens` anche dopo un riavvio.

## Impostazioni del server

Al primo avvio il modulo crea `config/creatures.json`. Per le impostazioni mancanti usa i valori predefiniti qui sotto senza modificare il tuo file.

```json
{
  "spawnRadius": 5000,
  "reach": 300,
  "hungerHours": 4,
  "groomingHours": 8,
  "careSeconds": 4,
  "cooldownSeconds": 60,
  "xp": { "amount": 2, "hourlyCap": 20 },
  "feedItem": "creature_feed"
}
```

Le distanze sono in centimetri. Il valore di `reach` non deve superare quello di `spawnRadius`. Imposta `xp.amount` su `0` per disattivare gli XP delle cure. Se cambi `feedItem`, usa l’ID di un oggetto esistente.

Per vendere il mangime a una Falce, aggiungi `"creature_feed": "1s"` a `catalogues.hogwarts_kitchens.items` in `sb-shops/config/shops.json`. Avvia il modulo dei recinti prima di quello dei negozi. Ricarica i negozi e usa `/shopadmin restock <id> hogwarts_kitchens` in un negozio del Ministero già esistente.

Per collocare i recinti e vedere gli animali ti serve ArcaneMP 1.20.0 o una versione successiva. Sui server meno recenti puoi comunque occuparti delle creature nei recinti salvati, controllare gli indicatori e fare i giri di lavoro. Gli animali sono addomesticati e a riposo restano entro 150 cm dal recinto. I comandi di movimento possono portarli oltre questo limite. L’API del gioco non offre opzioni per attivare o disattivare l’invulnerabilità o l’aggressività.

## Giri dei custodi

Con `sb-jobs` ogni recinto aggiunge una tappa all’insieme `pens` del lavoro `creature_keeper`. Le tappe esistenti restano al loro posto. Se il lavoro esiste ma non ha un percorso, il modulo aggiunge un giro di controllo con una sola tappa che vale un Galeone. I giri di lavoro e la cura diretta delle creature sono attività separate. Completare un giro non consuma mangime e non riempie gli indicatori.

Gli script del server possono consultare i recinti attuali e i relativi indicatori con `getCreatures()?.pens()` di `@spellbox/sdk`.

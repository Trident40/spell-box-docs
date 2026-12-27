---
source: 8359cc29a9
---

# sb-gringotts

<div class="api-meta"><span class="tag server">Server</span><span class="tag client">Client</span></div>

La banca. Una volta lasciata Hogwarts hai una camera blindata, ed è così che la usi.

Digita `/gringotts` per lo sportello o usa direttamente i comandi.

Il denaro che invii finisce subito nella camera blindata dell’altra persona, anche se è offline, e se è in giro gli arriva un gufo per avvisarlo. Sui bonifici i goblin si prendono una piccola fetta, perché ovviamente lo fanno.

Avvialo dopo [sb-ui](/modules/sb-ui), necessario per la pagina dello sportello in stile Spell-Box.

## Lo sportello

`/gringotts` mostra la camera blindata accanto al borsello. Stipendi, vendite e bonifici degli amici compaiono in tempo reale. Trovi tre schede.

- **Sportello** permette versamenti e prelievi rapidi (1G, 10G, 50G, 100G, Tutto). Prima di confermare, rileggi l’importo sotto il campo («5 Galeoni, 3 Falci»).
- **Bonifico** richiede il numero della camera (ID cittadino), l’importo e una nota facoltativa. Controlla destinatario, commissione dei folletti e saldo residuo sulla distinta. Il denaro parte solo quando apponi il sigillo. I destinatari recenti sono a un clic.
- **Estratto conto** mostra gli ultimi movimenti con data e saldo dopo ciascuno.

`/gringotts send` (o `transfer`) e `/gringotts statement` aprono direttamente la scheda corrispondente.

## Come funzionano i bonifici

Invii a un **id cittadino**, l’id permanente di un personaggio. Ognuno trova il suo con `/me`.

```
/transfer AB12CD34 25g
```

- La commissione viene presa da chi invia, in aggiunta all’importo.
- Tutti e due ricevono una riga sul loro estratto conto.
- Se l’altro personaggio non esiste, o è ancora uno studente senza camera blindata, dalla tua non esce niente.
- Il bonifico è indivisibile. Se l’altra camera lo rifiuta, recuperi tutto, commissione inclusa.
- Un doppio clic non duplica un bonifico ancora in corso.
- La nota dopo l’importo compare su entrambi gli estratti conto, per esempio `/transfer AB12CD34 10g rent for May`.

## Config

`config/gringotts.json`:

| Impostazione | Predefinito | Cosa fa |
| --- | --- | --- |
| `transferFee` | `0.01` | La fetta dei goblin sui bonifici. `0.01` è l’1%, e non è mai meno di uno Zellino. `0` per bonifici gratuiti. |
| `maxTransfer` | `0` | Il massimo che si può inviare in una volta, tipo `"5000g"`. `0` vuol dire nessun limite. |

## Comandi

Solo per i diplomati. Gli studenti non hanno ancora una camera blindata.

| Comando | Cosa fa |
| --- | --- |
| `/gringotts [send\|statement]` | Apri lo sportello, anche su una scheda specifica. |
| `/deposit <amount>` | Dal borsellino alla camera blindata, tipo `/deposit 5g 3s`. |
| `/withdraw <amount>` | Dalla camera blindata al borsellino. |
| `/transfer <citizen id> <amount> [note]` | Invia denaro a una camera con una nota facoltativa. |
| `/statement` | Gli ultimi movimenti della tua camera blindata. |

## Per gli sviluppatori

```ts
import { coins, getGringotts } from '@spellbox/sdk';

const bank = getGringotts();

bank?.deposit(player, coins(5));
bank?.withdraw(player, coins(2, 8));
await bank?.transfer(player, 'AB12CD34', coins(25), 'rent for the flat above the Leaky Cauldron');
bank?.fee(coins(100));   // what the goblins would take on 100 Galleons
```

Ogni chiamata restituisce `{ ok: true, message }` o `{ ok: false, reason }`, pronti da mostrare. Sono ammessi solo importi interi in Zellini.

L’export comprende anche `quote(player, to, amount)` (destinatario e costo senza pagare), `statement(player, limit)` (movimenti dal più recente) e `open(player, tab)` (apre lo sportello). Vedi [l’API](/api/gringotts#quote).

Per pagare qualcuno che potrebbe essere offline *senza* che sia un bonifico tra camere blindate (stipendi, una vendita in negozio, una multa), usa invece [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline) del nucleo. Altro nella [pagina dell’API della Gringott](/api/gringotts).

---
source: 147fec7e56
---

# sb-gringotts

<div class="api-meta"><span class="tag server">Server</span></div>

La banca. Una volta lasciata Hogwarts hai una camera blindata, ed è così che la usi.

Scrivi `/gringotts` per lo sportello (un menu: deposita, preleva, invia denaro, estratto conto), oppure usa direttamente i comandi.

Il denaro che invii finisce subito nella camera blindata dell’altra persona, anche se è offline, e se è in giro gli arriva un gufo per avvisarlo. Sui bonifici i goblin si prendono una piccola fetta, perché ovviamente lo fanno.

## Come funzionano i bonifici

Invii a un **id cittadino**, l’id permanente di un personaggio. Ognuno trova il suo con `/me`.

```
/transfer AB12CD34 25g
```

- La commissione viene presa da chi invia, in aggiunta all’importo.
- Tutti e due ricevono una riga sul loro estratto conto.
- Se l’altro personaggio non esiste, o è ancora uno studente senza camera blindata, dalla tua non esce niente.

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
| `/gringotts` | Il menu dello sportello. |
| `/deposit <amount>` | Dal borsellino alla camera blindata, tipo `/deposit 5g 3s`. |
| `/withdraw <amount>` | Dalla camera blindata al borsellino. |
| `/transfer <citizen id> <amount>` | Invia denaro alla camera blindata di qualcuno. |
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

Ognuno restituisce `{ ok: true, message }` o `{ ok: false, reason }`, tutti e due pronti da mostrare al giocatore.

Per pagare qualcuno che potrebbe essere offline *senza* che sia un bonifico tra camere blindate (stipendi, una vendita in negozio, una multa), usa invece [`sb.money.addOffline`](/core/money#paying-someone-who-s-offline) del nucleo. Altro nella [pagina dell’API della Gringott](/api/gringotts).

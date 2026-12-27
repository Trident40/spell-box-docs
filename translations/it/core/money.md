---
source: b0177ca0e1
---

# Denaro

Qui si usano Galeoni, Falci e Zellini. Niente dollari, niente decimali.

## Le monete

| Moneta | Valore |
| --- | --- |
| 1 Galeone | 17 Falci (493 Zellini) |
| 1 Falce | 29 Zellini |
| 1 Zellino | la moneta più piccola che esista |

Sotto il cofano, **ogni importo è un numero intero di Zellini**. È questo il trucco per cui niente si arrotonda mai: mezzo Zellino non esiste, quindi 5 Galeoni divisi in tre non possono perdere una moneta per strada senza che nessuno se ne accorga.

Questi calcoli non li fai mai tu. L’SDK ha delle funzioni di supporto:

```ts
import { coins, formatCoins, parseCoins, splitCoins } from '@spellbox/sdk';

const price = coins(2, 8);        // 2 Galleons, 8 Sickles -> 1218 Knuts
formatCoins(price);               // "2 Galleons, 8 Sickles"
formatCoins(price, 'short');      // "2G 8S"
parseCoins('5g 3s');              // 2552
splitCoins(2500);                 // { galleons: 5, sickles: 1, knuts: 6 }
```

Sono tutte spiegate nella [pagina delle funzioni per il denaro](/api/money).

## Borsellino e camera blindata

Ogni personaggio ha due conti:

- **`purse`** sono le monete che porta con sé.
- **`gringotts`** è la sua camera blindata in banca.

```ts
player.money.get('purse');                                   // balance in Knuts
player.money.add('gringotts', coins(50), 'Ministry bonus');  // true
player.money.remove('purse', coins(0, 3), 'Honeydukes: sweets'); // false if they can't afford it
player.money.set('purse', coins(20), 'staff reset');
```

`remove` non lascia mai scendere un saldo sotto zero. Restituisce `false` e non prende niente, quindi lo schema tipico è semplicemente:

```ts
if (!player.money.remove('purse', price, 'Honeydukes: sugar quill')) {
  return player.notify(`That's ${formatCoins(price)}. Your purse is a little light.`, 'error');
}
player.items.add('sugar_quill', 1);
```

### Gli studenti non hanno ancora una camera blindata

La camera blindata alla Gringott di un personaggio si apre quando lascia Hogwarts. Fino ad allora, tutto quello che versi in `gringotts` per uno studente finisce invece nel suo borsellino. Non devi controllare tu la fase, succede da solo.

### Altri conti

`purse` e `gringotts` sono quelli predefiniti. Aggiungine di tuoi in `core.json` e funzionano subito ovunque:

```json
"economy": { "accounts": ["purse", "gringotts", "house_cup_winnings"] }
```

## Di’ sempre il perché

L’ultimo argomento di ogni chiamata sul denaro è un motivo, e non è facoltativo.

Ogni moneta che si sposta viene scritta nel registro del denaro (la tabella `sb_money_log`): chi, quale conto, quanto, il saldo dopo, quando e il tuo motivo. Quando il proprietario di un server sta dando la caccia a una duplicazione alle due di notte, quel motivo fa la differenza tra trovarla in un minuto e non trovarla proprio.

Scrivi motivi che una persona possa leggere più avanti: `'Honeydukes: sugar quill'`, non `'purchase'`.

```ts
const recent = await sb.money.history(player.citizenId, 10);
// [{ account: 'purse', delta: -87, balance: 9773, reason: 'Honeydukes: sugar quill', at: '...' }, ...]
```

## Pagare qualcuno che è offline

L’affitto, una vendita in negozio mentre il proprietario dorme, una consegna con la posta via gufo. `addOffline` funziona che il personaggio sia in gioco o no:

```ts
await sb.money.addOffline(citizenId, 'gringotts', coins(5), 'rent: flat above the Leaky Cauldron');
```

Un importo negativo invece toglie denaro. Restituisce `false` se non si può fare (personaggio inesistente, conto inesistente, o non abbastanza denaro lì dentro).

Se il personaggio si è appena disconnesso e il salvataggio è in corso, `addOffline` attende che finisca prima di scrivere. Così il pagamento non va perso. Di solito bastano pochi millisecondi.

Per un vero bonifico tra camere blindate, con la commissione dei goblin e una nota su tutti e due gli estratti conto, usa invece [`sb-gringotts`](/modules/sb-gringotts).

## Reagire ai movimenti di denaro

```ts
sb.on('player:moneyChanged', (player, account, balance, delta, reason) => {
  if (account === 'gringotts' && balance > coins(10_000)) {
    // somebody's doing well for themselves
  }
});
```

## Il denaro nei file di config

Ovunque un file di config voglia un importo, puoi scriverlo in due modi:

| Scrivi | Significa |
| --- | --- |
| `25` | 25 Galeoni |
| `"25g"` | 25 Galeoni |
| `"5s"` | 5 Falci |
| `"2g 8s 14k"` | 2 Galeoni, 8 Falci, 14 Zellini |

I comandi dello staff leggono gli importi allo stesso modo: `/givemoney 3 purse 5g 3s`.

## Da dove arriva il denaro di base

| Fonte | Chi | Predefinito |
| --- | --- | --- |
| Denaro iniziale | Personaggi nuovi | 20 Galeoni nel borsellino |
| Paghetta | Studenti | 5 Falci ogni 15 minuti |
| Stipendi | Diplomati con un lavoro pagato | In base al grado del lavoro, nella camera blindata ogni 15 minuti |

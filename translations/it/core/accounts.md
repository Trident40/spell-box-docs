---
source: 8f4b31fad1
---

# Account e id Spell-Box

In Spell-Box ci sono tre id e conviene averli chiari, perché usare quello sbagliato è l’errore classico.

| Id | Aspetto | Appartiene a | Dura |
| --- | --- | --- | --- |
| **Id Spell-Box** | `SB-7KQ2MX` | L’account del giocatore | Per sempre |
| **Numero di sessione** | `3` | Un giocatore online in questo momento | Finché non esce |
| **Id cittadino** | `AB12CD34` | Un personaggio | Per sempre |

Un account ha più personaggi. Un giocatore connesso ha un numero di sessione. Tutto qui.

## L’id Spell-Box

Ogni giocatore ha un account Spell-Box con un id permanente tipo `SB-7KQ2MX`. Personaggi, ruoli e tutto il resto sono legati a quell’id.

È quello che usa lo staff per parlare di un giocatore che non è online, ed è quello che le tue risorse dovrebbero usare per tutto ciò che appartiene alla *persona* e non a uno dei suoi personaggi:

```ts
const account = sb.accounts.get(source);
account?.spellboxId;   // "SB-7KQ2MX"
account?.username;     // "nimbus2000", when the login screen is on
account?.sessionId;    // 3
account?.signedIn;     // true once they're past the login screen

player.data.accountId; // the same Spell-Box id, straight off a character
```

## I numeri di sessione

Chiunque sia online riceve anche un numero breve: 1 per il primo giocatore entrato, 2 per il successivo e così via. Quando qualcuno esce, il suo numero si libera e viene riusato.

È il numero che lo staff scrive nei comandi, perché nessuno ha voglia di digitare `SB-7KQ2MX` in mezzo a una scena:

```
/givemoney 3 purse 5g
/points 12 +5 lovely wand work
```

Ogni giocatore può vedere il proprio con `/id`. I comandi che vogliono un giocatore accettano sia il numero di sessione sia un id Spell-Box, e nel tuo codice `sb.findPlayer(...)` fa questa ricerca per te (accetta anche un id cittadino):

```ts
const target = sb.findPlayer(args[0]);     // "3", "SB-7KQ2MX" or a citizen id -> their character
if (!target) return say('Nobody in play matches that.');
```

Se ti serve la connessione e non il personaggio (per esempio qualcuno che è ancora nella schermata di accesso), `sb.accounts.resolve(...)` ti dà il suo `source`.

::: warning Non salvare mai un numero di sessione
Dieci minuti dopo indica qualcun altro. Salva l’id cittadino per un personaggio, o l’id Spell-Box per un account.
:::

## La schermata di accesso

ArcaneMP dimostra già con quale file chiave è entrato un giocatore, e questo non si può falsificare via rete. Però resta un file sul suo PC. Chi lo copia diventa lui. Chi lo perde perde i suoi personaggi.

Per questo, con `accounts.login` attivo (lo è di default), i giocatori passano da un accesso a schermo intero prima della scelta del personaggio. Quella schermata è il modulo [`sb-login`](/modules/sb-login).

- **Prima visita:** scegli un nome account, una password e un PIN.
- **Tutte le visite dopo:** solo il PIN. Il server conosce già il PC.
- **Un PC nuovo, o un file chiave perso:** accedi con nome e password, e da lì in poi quel PC viene ricordato.
- **PIN dimenticato:** con la password ne imposti uno nuovo.

<figure>
  <img src="/img/login-pin.jpg" alt="La schermata del PIN" loading="lazy">
  <figcaption>Si torna da un PC che il server conosce: basta il PIN.</figcaption>
</figure>

### Come viene tenuto al sicuro

- Password e PIN vengono salvati come hash scrypt con salt, mai come testo. Nessuno con accesso al database può leggerli, nemmeno tu.
- I tentativi sbagliati bloccano l’account per `lockMinutes`. Ogni blocco successivo raddoppia, fino a un giorno, finché non arriva un accesso riuscito.
- Viene bloccato anche un PC che prova tanti nomi diversi.
- Chi insiste viene espulso.
- I PIN facili come `1234` e `0000` vengono rifiutati.
- Una sola connessione per account alla volta.
- Finché non ha fatto l’accesso, il giocatore non vede niente del gioco: niente mondo, niente HUD, niente nomi sopra la testa, niente voce.

Tutti i numeri (lunghezza del PIN, tentativi, durata del blocco) sono in [`core.json` sotto `accounts`](/reference/config#accounts).

### Disattivarlo

Imposta `accounts.login` a `false` e i giocatori vanno dritti alla scelta del personaggio. Ricevono comunque un id Spell-Box, legato al loro account ArcaneMP, quindi non cambia nient’altro.

Puoi attivarlo più avanti senza perdere niente. I giocatori esistenti scelgono semplicemente nome, password e PIN la prossima volta che entrano.

## Strumenti dello staff

Dalla console del server, oppure in gioco come `/sbaccount ...` con il permesso `admin.accounts`:

| Comando | Cosa fa |
| --- | --- |
| `sbaccount info <who>` | Se è online o no, se è bloccato o no, e quanti PC sono collegati. |
| `sbaccount unlock <who>` | Toglie un blocco. |
| `sbaccount reset <who>` | Cancella password e PIN. La prossima volta che entra da un PC già collegato all’account, ne sceglie di nuovi. |
| `sbaccount unlink <who>` | Dimentica tutti i PC collegati all’account, per quando qualcun altro ha messo le mani sul suo file chiave. La prossima volta accede con nome e password. |

`<who>` può essere un id Spell-Box, un nome account, un id account ArcaneMP o un numero di sessione.

## Nel tuo codice

```ts
// Everyone signed in, with or without a character yet
for (const source of sb.getConnected()) { /* ... */ }

// Find an account from whatever staff typed, online or not
const id = await sb.accounts.find('nimbus2000');   // -> "SB-7KQ2MX" or undefined

// React to people arriving and leaving
sb.on('account:connected', (source, accountId) => { /* signed in, no character yet */ });
sb.on('account:disconnected', (source, accountId) => { /* gone */ });

// Is the login screen on for this server?
sb.accounts.loginEnabled;
```

L’elenco completo è nella [pagina dell’API server](/api/server#accounts).

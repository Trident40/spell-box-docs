---
source: 949093c7b4
---

# sb-login

<div class="api-meta"><span class="tag client">Client</span></div>

Il cancello del castello. Una pagina di accesso a tutto schermo che sta sopra il gioco finché il giocatore non è entrato nel suo account Spell-Box, poi passa il testimone alla scelta del personaggio. È completamente opaca di proposito: niente mondo, niente HUD, niente nomi sopra la testa e niente chat vocale finché non sei dentro.

<figure>
  <img src="/img/login-welcome.jpg" alt="La schermata di benvenuto di Spell-Box" loading="lazy">
  <figcaption>La prima cosa che vede un nuovo giocatore.</figcaption>
</figure>

## Cosa vedono i giocatori

- **Prima visita:** "Il Libro dell’Ammissione". Scegli un nome account e una password, poi un PIN (scritto due volte).
- **Ritorno dallo stesso PC:** il suo nome e un tastierino per il PIN. Mouse o tasti numerici, funzionano tutti e due.
- **Da un PC nuovo:** accedi con nome e password. Quel PC viene ricordato.
- **PIN dimenticato:** password, poi un nuovo PIN.
- **Lo staff ha reimpostato il suo account, o hai appena attivato l’accesso:** tiene account e personaggi e sceglie solo una password e un PIN.
- **Lingua:** un selettore della lingua (il piccolo globo) cambia la lingua di tutta la schermata (e del resto di Spell-Box). La sua scelta viene salvata sull’account. Vedi [Lingue](/core/languages).

Le risposte sbagliate fanno tremare la scheda e dicono quanti tentativi restano prima che l’account si blocchi. Il numero di sessione e l’id Spell-Box stanno nell’angolo in basso, e c’è un link *Lascia il server*.

<figure>
  <img src="/img/login-register.jpg" alt="Il Libro dell’Ammissione" loading="lazy">
  <figcaption>Il Libro dell’Ammissione.</figcaption>
</figure>

## Config

Questo modulo non ha config. Le regole (lunghezza del PIN, blocchi, se i nuovi giocatori possono registrarsi o no) stanno nel [`core.json` di `sb-core`, sotto `accounts`](/reference/config#accounts), e lì c’è anche l’interruttore per spegnere tutto.

Con `accounts.login` disattivato, i giocatori vedono il cancello per un attimo mentre entrano e poi vanno dritti dentro.

Come funzionano gli account, e come vengono tenuti al sicuro, è nella [pagina degli account](/core/accounts).

## Costruirci sopra

`sb-login` è solo la pagina. Tutti i controlli avvengono in `sb-core`, quindi puoi sostituire questa risorsa con un aspetto tuo senza toccare niente di importante per la sicurezza.

`sb-core` invia `login` al client:

```ts
{
  screen: 'welcome' | 'pin' | 'setup' | 'done',
  username, spellboxId, sessionId,
  pin: { min, max }, passwordMin, allowRegistration,
}
```

La tua pagina risponde mandando `spellbox:auth` al server:

```ts
{ id, action: 'register' | 'signin' | 'pin' | 'forgot' | 'setup', username?, password?, pin? }
```

E `sb-core` risponde su `spellbox:authr`:

```ts
{ id, ok, error?, field? }
```

`error` è già scritto per il giocatore, e `field` dice di quale casella si tratta.

::: tip Guarda una schermata senza avviare il gioco
Apri `dist/ui/index.html?screen=pin` in un browser normale. Le schermate sono `welcome`, `register`, `signin`, `pin`, `forgot`, `setup`, `choosepin` e `opening`.
:::

Se scrivi la tua, rendi la sua view un `'gate'` con [`createManagedView`](/build/client-and-ui), così perde l’input nel momento in cui viene caricato un personaggio.

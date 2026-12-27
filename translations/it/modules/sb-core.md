---
source: a422737257
---

# sb-core

<div class="api-meta"><span class="tag">Obbligatorio</span><span class="tag server">Server</span><span class="tag client">Client</span></div>

Il cuore di Spell-Box. Contiene account, personaggi, denaro, oggetti, gli elenchi di lavori e bande, i permessi e il database, e distribuisce l’API su cui è costruita ogni altra risorsa `sb-*` (e anche le tue).

Da solo disegna una cosa sola, il [riquadro errori](/core/error-box), e aggiunge poco gameplay. È voluto: le schermate, la scuola, gli stipendi e gli strumenti dello staff vivono ognuno nella propria risorsa, così puoi sostituirne uno qualsiasi.

Ogni pezzo ha la sua pagina in [Come funziona il nucleo](/core/overview). Questa pagina è il riferimento rapido.

## Cosa fa

- Dà a ogni giocatore un [account Spell-Box](/core/accounts) e un numero di sessione, e controlla il suo accesso.
- Carica, salva e crea i [personaggi](/core/characters), e ne fa rispettare le regole.
- Sposta il [denaro](/core/money) e registra ogni moneta.
- Possiede l’[elenco degli oggetti](/core/items) e gli slot di ogni personaggio.
- Possiede gli elenchi dei [lavori e delle bande](/core/jobs-and-gangs) e controlla i requisiti.
- Controlla i [permessi](/core/permissions).
- Gestisce il [bus di eventi, le callback e i comandi](/core/events-and-callbacks).
- Decide [chi ha mouse e tastiera](/core/focus-manager).
- Mostra gli errori degli script di ogni risorsa in un [riquadro rosso con un rapporto da copiare](/core/error-box).
- Si connette al [database](/core/database) ed esegue le migrazioni.

## Config

Quattro file in `sb-core/config/`. Tutti i dettagli nel [riferimento della config](/reference/config#sb-core).

| File | Cosa contiene |
| --- | --- |
| `core.json` | Database, schermata di accesso, lingue, riquadro errori, contatore dei server, limiti dei personaggi, denaro e fase iniziali, conti per il denaro, lavoro predefinito, ruoli e proprietari. |
| `items.json` | Ogni oggetto: etichetta, peso, se si impila o si può usare. |
| `jobs.json` | I lavori, i loro gradi e stipendi, e cosa serve per ottenerli. |
| `gangs.json` | Stessa idea dei lavori, per le bande. |

`sb-core` non sovrascrive mai questi file una volta che esistono. Se ne rompi uno, all’avvio del server ti dice esattamente quale campo è sbagliato.

## Comandi

| Comando | Chi | Cosa fa |
| --- | --- | --- |
| `/help` | Chiunque | Ogni comando che puoi usare, da tutte le risorse. |
| `/id` | Chiunque | Il tuo numero di sessione e il tuo id Spell-Box. |
| `/me` | Chiunque abbia un personaggio | Il tuo personaggio a colpo d’occhio. |
| `/language [code]` | Chiunque | Scegli la [lingua](/core/languages) in cui Spell-Box ti parla. Funziona anche nella schermata di accesso. |
| `/sbaccount info\|unlock\|reset\|unlink <who>` | `admin.accounts` | [Strumenti per gli account](/core/accounts#staff-tools). |
| `/errors` | Chiunque | Apre il [registro errori](/core/error-box). **F10** fa lo stesso. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | Un errore di prova innocuo, per vedere il [riquadro errori](/core/error-box) in azione. |

### Console del server

| Comando | Cosa fa |
| --- | --- |
| `spellbox save` | Salva subito i personaggi in gioco con modifiche in sospeso e indica quanti e in quanto tempo. |
| `spellbox stats` | Giocatori attivi, code dei salvataggi e del registro monetario, contatori dei limiti di frequenza e memoria usata. |
| `spellbox players` | Elenca chi è in gioco, con i numeri di sessione. |
| `sbaccount info\|unlock\|reset\|unlink <who>` | Gli stessi strumenti per gli account che hai in gioco. |
| `sbcheck [session]` | Chiede al gioco dei giocatori [chi ha il loro mouse e la loro tastiera](/core/focus-manager#when-a-cursor-does-get-stuck-sbcheck). |
| `sberrors [ref]` | Gli ultimi [errori](/core/error-box), o uno completo. |

## Cosa vedi nella console

Oltre agli errori, sb-core registra in breve l’attività del server.

- Quale personaggio viene caricato per chi, quando esce e quanto ha giocato.
- Un avviso se il salvataggio al minuto rallenta e per [ogni query lenta](/core/database#slow-queries).
- Quanti personaggi salva allo spegnimento.
- La causa precisa quando [MySQL è irraggiungibile](/guide/troubleshooting#sb-core-says-it-can-t-log-in-to-mysql) o una migrazione fallisce.

Un callback rifiuta dati non validi con un breve avviso nella console senza mostrare il riquadro rosso di errore.

## Cosa esporta

Due cose, che sono quelle che le funzioni dell’SDK vanno a prendere per te:

| Export | Dove | Come ottenerlo |
| --- | --- | --- |
| `core` | Server | [`waitForSpellBox()` / `getSpellBox()`](/api/server) |
| `client` | Client | [`getSpellBoxClient()`](/api/client) |

## Eventi che lancia

`account:connected`, `account:disconnected`, `character:created`, `player:loaded`, `player:unloaded`, `player:moneyChanged`, `player:jobChanged`, `player:gangChanged`, `player:dutyChanged`, `player:stageChanged`, `player:itemUsed`, `player:appearanceChanged` e `player:languageChanged`. Gli argomenti di ognuno sono nel [riferimento degli eventi](/reference/events).

---
source: 45305927e7
---

# Il database

Spell-Box salva su MySQL o MariaDB. Gli indichi un database vuoto e al resto pensa lui.

## MySQL per i server, SQLite per smanettare

| Driver | Usalo per |
| --- | --- |
| `mysql` | Server con giocatori. MySQL 8+ o MariaDB 10.6+. È il predefinito. |
| `sqlite` | Curiosare sul tuo PC e sviluppare risorse. Un unico file, nessun server di database. |

MySQL passa da un pool di connessioni. Le 20 connessioni predefinite bastano tranquillamente per qualche centinaio di giocatori; alza `database.mysql.connectionLimit` se sei ben oltre.

La configurazione è nella [guida all’installazione](/guide/installation#_2-make-a-database), e le impostazioni sono nel [riferimento della config](/reference/config#database).

## Quando vengono salvate le cose

- **Ogni minuto**, ogni personaggio in gioco che è cambiato viene salvato in un unico blocco.
- **Quando un personaggio esce dal gioco** (si disconnette o fa `/logout`), viene salvato subito.
- **Quando il server si ferma**, vengono salvati tutti.
- **Il denaro viene registrato nel momento in cui si sposta**, separatamente dal salvataggio del personaggio.

Sono i salvataggi a blocchi a renderlo veloce: 300 personaggi si salvano in molto meno di un decimo di secondo su un MariaDB standard.

Puoi forzare un salvataggio dalla console con `spellbox save`, e dal codice con `await player.save()`.

## Migrazioni

Non esegui mai SQL a mano per installare o aggiornare Spell-Box. Il nucleo e ogni modulo hanno le loro migrazioni, piccoli passi numerati che girano ognuno esattamente una volta.

Le migrazioni di ogni proprietario vengono tracciate separatamente nel database, così `sb-school` può aggiungere una tabella senza che `sb-core` lo sappia o se ne preoccupi, e lo stesso vale per la tua risorsa.

## Le tabelle

Per i curiosi, e per chi scrive report sul database:

| Tabella | Di chi è | Contiene |
| --- | --- | --- |
| `sb_users` | sb-core | Gli account Spell-Box: id, nome account, hash di password e PIN, blocchi. |
| `sb_user_devices` | sb-core | Quali PC sono collegati a quale account. |
| `sb_characters` | sb-core | Ogni personaggio: nomi, fase, fascicolo scolastico, lavoro, denaro, oggetti, metadata, aspetto. |
| `sb_money_log` | sb-core | Ogni moneta che si sia mai spostata, con un motivo. |
| `sb_account_roles` | sb-core | Quale account ha quale ruolo dello staff. |
| `sb_character_spawns` | sb-characters | Dove si trovava l’ultima volta ogni personaggio nel mondo aperto, per il [risveglio](/modules/sb-characters#waking-up). |
| `sb_house_points` | sb-school | I punti della casa di questo trimestre. |
| `sb_house_cup` | sb-school | I risultati passati della Coppa delle Case. |
| `sb_migrations_*` | tutti | Quali migrazioni sono state eseguite, per proprietario. |

::: warning Leggi, non scrivere
Interroga pure queste tabelle quanto vuoi per dashboard e report. Ma i personaggi si modificano tramite l’API, non con `UPDATE`. Un personaggio in gioco vive in memoria, e il salvataggio successivo sovrascriverà quello che hai scritto.
:::

## Usare il database dalla tua risorsa

La tua risorsa riceve lo stesso database, tramite `sb.database`. `db` è un query builder [Kysely](https://kysely.dev), quindi le query sono tipizzate e funzionano allo stesso modo su MySQL e SQLite.

Crea le tue tabelle con una migrazione:

```ts
await sb.database.migrate('honeydukes', {
  '0001_stock': {
    async up(db) {
      await db.schema.createTable('honeydukes_stock')
        .addColumn('item', 'varchar(48)', (c) => c.primaryKey())
        .addColumn('count', 'integer', (c) => c.notNull())
        .execute();
    },
  },
});
```

Poi via con le query:

```ts
const rows = await sb.database.db
  .selectFrom('honeydukes_stock')
  .selectAll()
  .where('count', '>', 0)
  .execute();
```

C’è una guida vera e propria con le regole pratiche in [Le tue tabelle](/build/database).

### Perché `db` appartiene alla tua risorsa

Ricorda che ArcaneMP copia i valori tra le risorse, e i metodi di classe non sopravvivono al viaggio. Un’istanza di Kysely è fatta tutta di metodi, quindi quella del nucleo arriverebbe nella tua risorsa come un guscio vuoto.

Per questo l’SDK costruisce un’istanza di Kysely *dentro la tua risorsa* quando chiami `waitForSpellBox()`, e quell’istanza manda il suo SQL a `sb-core`, che lo esegue sul pool condiviso. Hai un normale query builder, un solo pool di connessioni per tutto il server, e non devi più pensare a niente di tutto questo.

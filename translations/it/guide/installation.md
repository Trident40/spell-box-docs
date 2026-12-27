---
source: 6ec718063b
---

# Installazione

Ci vogliono circa dieci minuti, e la maggior parte serve a creare un database. Non c’è niente da compilare sul server e nessun `npm install` da lanciare: ogni risorsa arriva già pronta, con il driver MySQL incluso in `sb-core`.

## Cosa ti serve

- **Un server ArcaneMP**, versione 1.18.2 o più recente (verificato con la 1.20.0).
- **Node 22.5 o più recente** su ciò che esegue gli script del server. (Node 22 è il minimo; 22.5+ se vuoi l’opzione SQLite, che usa il `node:sqlite` integrato in Node.)
- **MySQL 8+ o MariaDB 10.6+.**

## 1. Metti dentro le risorse

Scarica l’ultimo `spell-box-x.y.z.zip` da [GitHub Releases](https://github.com/Trident40/spell-box/releases) (le nuove build vengono annunciate anche sul [Discord di Spell-Box](https://discord.gg/tkCjNeGZY6)). Aprilo e copia ogni cartella `sb-*` dalla sua cartella `resources` nella cartella `resources` del tuo server, così ti ritrovi con `resources/sb-core`, `resources/sb-ui` e così via, accanto a quello che hai già.

```
resources/
  sb-core/          required, everything else needs it
  sb-ui/
  sb-login/
  sb-characters/
  sb-school/
  sb-spells/
  sb-jobs/
  sb-gringotts/
  sb-inventory/
  sb-leveling/
  sb-billboards/
  sb-shops/
  sb-3rdeye/
  sb-auror/
  sb-admin/
```

::: warning Non rinominare le cartelle
I moduli trovano `sb-core` per nome e questo si avvia per primo. Se lo rinomini, nessuno lo trova. Lo stesso vale per `sb-ui`. `sb-jobs`, `sb-gringotts` e `sb-shops` si avviano dopo e non partono senza di esso.
:::

Non devi per forza usarle tutte e quindici. Solo `sb-core` è obbligatoria. In [i moduli](/modules/) trovi cosa succede quando ne lasci fuori una.

Lo zip ha anche una cartella `sdk` e una cartella `examples`. Servono per creare le tue risorse (vedi [La tua prima risorsa](/build/your-first-resource)); al server non servono.

Se hai già qualcos’altro che disegna una schermata dei personaggi o un HUD, toglilo prima, così non si litigano lo schermo.

## 2. Crea un database

Entra in MySQL come root ed esegui:

```sql
CREATE DATABASE spellbox CHARACTER SET utf8mb4;
CREATE USER 'spellbox'@'localhost' IDENTIFIED BY 'something-long-and-random';
GRANT ALL ON spellbox.* TO 'spellbox'@'localhost';
```

Se MySQL sta su un’altra macchina, sostituisci `localhost` con l’IP del server di gioco (o `%`) in tutte e due le righe.

Fatto. Non devi creare tabelle: `sb-core` le crea e le tiene aggiornate da solo.

## 3. Avvia una volta (deve lamentarsi)

Avvia il server. La prima volta che ogni risorsa gira, scrive la sua cartella `config/` piena di valori predefiniti. Poi `sb-core` ti dirà che non riesce ad accedere a MySQL, perché la password nella config appena creata è ancora `change-me`. È previsto. Ferma il server.

## 4. Inserisci i dati del database

Apri `resources/sb-core/config/core.json` e metti i tuoi dati nel blocco `database.mysql`:

```json
{
  "database": {
    "driver": "mysql",
    "mysql": {
      "host": "127.0.0.1",
      "port": 3306,
      "user": "spellbox",
      "password": "something-long-and-random",
      "database": "spellbox",
      "connectionLimit": 20
    }
  }
}
```

Per ora lascia stare tutto il resto. C’è un giro completo di questo file nel [riferimento della config](/reference/config#core-json).

## 5. Avvia sul serio

Avvia di nuovo il server. Nella console vedrai `sb-core` connettersi, eseguire le sue migrazioni, e le altre risorse `sb-*` partire dopo. Prova questi due nella console del server per controllare che sia vivo:

```
spellbox players
spellbox save
```

## 6. Diventa proprietario

Entra nel server e crea il tuo account nella schermata di accesso. Poi scrivi questo in chat:

```
/id
```

Ti mostra il numero di sessione e il tuo id Spell-Box (tipo `SB-7KQ2MX`). Ora, nella **console del server**:

```
sbadmin role add SB-7KQ2MX owner
```

Se ti è più comodo, lì puoi usare il nome dell’account al posto dell’id. Oppure, se preferisci che stia nella config, metti l’id in `core.json` e riavvia:

```json
"permissions": { "owners": ["SB-7KQ2MX"] }
```

Scrivi `/help` in chat e vedrai tutti i comandi che hai adesso. Premi **F7** per il menu dello staff.

### Il pannello web

sb-admin offre anche un pannello per lo staff che apri nel browser. Scrivi `/panel` in gioco per un link di accesso monouso. Per raggiungerlo da un altro PC, apri la porta TCP **40125** sulla tua macchina (o cambia `web.port` in `sb-admin/config/admin.json`). Altro sulla [pagina di sb-admin](/modules/sb-admin#the-web-panel).

Ecco fatto, è installato. Passa a [La prima ora sul tuo server](/guide/first-hour) per cosa impostare dopo.

## Vuoi solo dare un’occhiata? Usa SQLite

Se vuoi solo curiosare sulla tua macchina, puoi saltare del tutto MySQL. Dopo il primo avvio, metti questo in `core.json`:

```json
"database": { "driver": "sqlite" }
```

I dati finiscono in `resources/sb-core/spellbox.db`. È ottimo per fare prove e per sviluppare risorse. Però non metterci giocatori: è MySQL che regge qualche centinaio di persone alla volta.

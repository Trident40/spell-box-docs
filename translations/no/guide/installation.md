---
source: 6ec718063b
---

# Installering

Dette tar rundt ti minutter, og mesteparten av det er å lage en database. Det er ingenting å kompilere på serveren og ingen `npm install` å kjøre: hver ressurs kommer ferdig bygget, med MySQL-driveren bakt inn i `sb-core`.

## Det du trenger

- **En ArcaneMP-server**, versjon 1.18.2 eller nyere (sjekket med 1.20.0).
- **Node 22.5 eller nyere** på det som kjører serverens skript. (Node 22 er minimum; 22.5+ hvis du vil ha SQLite-valget, som bruker Nodes innebygde `node:sqlite`.)
- **MySQL 8+ eller MariaDB 10.6+.**

## 1. Legg inn ressursene

Last ned den nyeste `spell-box-x.y.z.zip` fra [GitHub Releases](https://github.com/Trident40/spell-box/releases) (nye bygg blir også annonsert på [Spell-Box-Discorden](https://discord.gg/tkCjNeGZY6)). Åpne den og kopier hver `sb-*`-mappe fra `resources`-mappen dens inn i serverens `resources`-mappe, så du ender opp med `resources/sb-core`, `resources/sb-ui` og så videre, ved siden av det du allerede har.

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

::: warning Ikke gi mappene nytt navn
Modulene finner `sb-core` på navnet, og den starter først. Endrer du navnet, finner ingen den. Det samme gjelder `sb-ui`. Modulene `sb-jobs`, `sb-gringotts` og `sb-shops` starter etter den og kommer ikke i gang uten den.
:::

Du trenger ikke å kjøre alle femten. Bare `sb-core` er påkrevd. Se [modulene](/modules/) for hva som skjer når du dropper hver av dem.

Zip-filen har også en `sdk`-mappe og en `examples`-mappe. De er for å bygge dine egne ressurser (se [Din første ressurs](/build/your-first-resource)); serveren trenger dem ikke.

Kjører du allerede noe annet som tegner en karakterskjerm eller en HUD, ta det ut først så de to ikke krangler om skjermen.

## 2. Lag en database

Logg inn på MySQL som root og kjør:

```sql
CREATE DATABASE spellbox CHARACTER SET utf8mb4;
CREATE USER 'spellbox'@'localhost' IDENTIFIED BY 'something-long-and-random';
GRANT ALL ON spellbox.* TO 'spellbox'@'localhost';
```

Hvis MySQL står på en annen maskin, bytt `localhost` med IP-en til spillserveren (eller `%`) på begge linjene.

Det er alt. Du lager ingen tabeller: `sb-core` lager dem og holder dem oppdatert selv.

## 3. Start én gang (den skal klage)

Start serveren. Første gang hver ressurs kjører, skriver den sin egen `config/`-mappe full av standardverdier. `sb-core` vil så si at den ikke kan logge inn på MySQL, fordi passordet i den nye configen fortsatt er `change-me`. Det er forventet. Stopp serveren.

## 4. Fyll inn databasedetaljene

Åpne `resources/sb-core/config/core.json` og legg inn detaljene dine i `database.mysql`-blokken:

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

La alt annet være i fred foreløpig. Det er en full gjennomgang av denne filen i [config-oppslaget](/reference/config#core-json).

## 5. Start på ordentlig

Start serveren igjen. I konsollen ser du `sb-core` koble til, kjøre migreringene sine, og de andre `sb-*`-ressursene starte etter den. Prøv disse to i serverkonsollen for å sjekke at den lever:

```
spellbox players
spellbox save
```

## 6. Gjør deg selv til eier

Bli med på serveren og lag kontoen din på innloggingsskjermen. Skriv så dette i chatten:

```
/id
```

Den viser øktnummeret ditt og Spell-Box-ID-en din (ser ut som `SB-7KQ2MX`). Nå, i **serverkonsollen**:

```
sbadmin role add SB-7KQ2MX owner
```

Du kan bruke kontonavnet ditt der i stedet for ID-en hvis det er lettere. Eller, hvis du heller vil ha det i configen, legg ID-en i `core.json` og start på nytt:

```json
"permissions": { "owners": ["SB-7KQ2MX"] }
```

Skriv `/help` i chatten, så ser du alle kommandoene du har nå. Trykk **F7** for stabsmenyen.

### Nettpanelet

sb-admin kjører også et stabspanel du åpner i nettleseren. Skriv `/panel` i spillet for en innloggingslenke som bare virker én gang. For å nå det fra en annen PC, åpne TCP-port **40125** på maskinen din (eller endre `web.port` i `sb-admin/config/admin.json`). Mer på [sb-admin-siden](/modules/sb-admin#the-web-panel).

Da er du installert. Gå videre til [Den første timen på serveren din](/guide/first-hour) for hva du setter opp etterpå.

## Vil du bare ta en titt? Bruk SQLite

Hvis du bare vil klikke rundt på din egen maskin, kan du hoppe over MySQL helt. Etter første start, sett dette i `core.json`:

```json
"database": { "driver": "sqlite" }
```

Dataene havner i `resources/sb-core/spellbox.db`. Det er flott for å prøve ting og for å utvikle ressurser. Men ikke sett spillere på det: det er MySQL som takler noen hundre folk på en gang.

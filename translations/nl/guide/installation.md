---
source: 6ec718063b
---

# Installeren

Dit duurt ongeveer tien minuten, en het meeste daarvan is een database aanmaken. Er hoeft niets gecompileerd te worden op de server en er is geen `npm install` nodig: elke resource komt al gebouwd, met de MySQL-driver ingebakken in `sb-core`.

## Wat je nodig hebt

- **Een ArcaneMP-server**, versie 1.18.2 of nieuwer (gecontroleerd met 1.20.0).
- **Node 22.5 of nieuwer** op de machine die de serverscripts draait. (Node 22 is het minimum; 22.5+ als je de SQLite-optie wilt, die Node's ingebouwde `node:sqlite` gebruikt.)
- **MySQL 8+ of MariaDB 10.6+.**

## 1. Zet de resources erin

Pak de nieuwste `spell-box-x.y.z.zip` van [GitHub Releases](https://github.com/Trident40/spell-box/releases) (nieuwe builds worden ook aangekondigd op de [Spell-Box-Discord](https://discord.gg/tkCjNeGZY6)). Open hem en kopieer elke `sb-*`-map uit de `resources`-map ervan naar de `resources`-map van je server, zodat je `resources/sb-core`, `resources/sb-ui` enzovoort krijgt, naast wat je al hebt.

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

::: warning Hernoem de mappen niet
Modules vinden `sb-core` op naam. Het start als eerste. Verander je de naam, dan kan niets het vinden. Dat geldt ook voor `sb-ui`. `sb-jobs`, `sb-gringotts` en `sb-shops` starten pas daarna en kunnen niet zonder.
:::

Je hoeft ze niet alle vijftien te draaien. Alleen `sb-core` is verplicht. Bij [de modules](/modules/) staat wat er gebeurt als je er een weglaat.

In de zip zitten ook een `sdk`-map en een `examples`-map. Die zijn voor het bouwen van je eigen resources (zie [Je eerste resource](/build/your-first-resource)); de server heeft ze niet nodig.

Draai je al iets anders dat een personagescherm of HUD tekent, haal dat dan eerst weg zodat ze niet om het scherm vechten.

## 2. Maak een database

Log in op MySQL als root en voer uit:

```sql
CREATE DATABASE spellbox CHARACTER SET utf8mb4;
CREATE USER 'spellbox'@'localhost' IDENTIFIED BY 'something-long-and-random';
GRANT ALL ON spellbox.* TO 'spellbox'@'localhost';
```

Staat MySQL op een andere machine, vervang dan `localhost` in beide regels door het IP-adres van de gameserver (of `%`).

Dat is alles. Je maakt zelf geen tabellen: `sb-core` maakt ze aan en houdt ze zelf bij.

## 3. Start één keer (hij hoort te klagen)

Start de server. De eerste keer dat elke resource draait, schrijft hij zijn eigen `config/`-map vol standaardwaarden. `sb-core` vertelt je dan dat hij niet kan inloggen op MySQL, omdat het wachtwoord in de verse config nog `change-me` is. Dat is de bedoeling. Stop de server.

## 4. Vul de databasegegevens in

Open `resources/sb-core/config/core.json` en zet je gegevens in het `database.mysql`-blok:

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

Laat de rest voorlopig met rust. Er staat een volledige rondleiding door dit bestand in de [config-naslag](/reference/config#core-json).

## 5. Nu echt starten

Start de server opnieuw. In de console zie je `sb-core` verbinden, zijn migraties draaien en de andere `sb-*`-resources daarna opstarten. Probeer deze twee in de serverconsole om te checken of hij leeft:

```
spellbox players
spellbox save
```

## 6. Maak jezelf eigenaar

Join de server en maak je account aan op het inlogscherm. Typ dan dit in de chat:

```
/id
```

Het toont je sessienummer en je Spell-Box-id (ziet eruit als `SB-7KQ2MX`). Nu, in de **serverconsole**:

```
sbadmin role add SB-7KQ2MX owner
```

Je kunt daar ook je accountnaam gebruiken in plaats van het id als dat makkelijker is. Of, als je het liever in de config hebt staan, zet het id in `core.json` en herstart:

```json
"permissions": { "owners": ["SB-7KQ2MX"] }
```

Typ `/help` in de chat en je ziet elk commando dat je nu hebt. Druk op **F7** voor het teammenu.

### Het webpaneel

sb-admin draait ook een teampaneel dat je in je browser opent. Typ `/panel` in het spel voor een eenmalige inloglink. Om het vanaf een andere pc te bereiken, open je TCP-poort **40125** op je machine (of verander je `web.port` in `sb-admin/config/admin.json`). Meer op de [sb-admin-pagina](/modules/sb-admin#the-web-panel).

Zo, je bent geïnstalleerd. Ga naar [Het eerste uur op je server](/guide/first-hour) voor wat je daarna instelt.

## Alleen even kijken? Gebruik SQLite

Wil je alleen wat rondklikken op je eigen machine, dan kun je MySQL helemaal overslaan. Zet na de eerste start dit in `core.json`:

```json
"database": { "driver": "sqlite" }
```

De data komt in `resources/sb-core/spellbox.db`. Ideaal om dingen uit te proberen en resources te ontwikkelen. Zet er alleen geen spelers op, MySQL is wat een paar honderd mensen tegelijk aankan.

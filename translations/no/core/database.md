---
source: 94c77328bb
---

# Databasen

Spell-Box lagrer til MySQL eller MariaDB. Du peker den mot en tom database, så gjør den resten.

## MySQL for servere, SQLite for å fikle

| Driver | Bruk den til |
| --- | --- |
| `mysql` | Servere med spillere. MySQL 8+ eller MariaDB 10.6+. Standarden. |
| `sqlite` | Å se seg rundt på din egen PC, og å utvikle ressurser. Én enkelt fil, ingen databaseserver. |

MySQL kjører gjennom en connection pool. Standarden på 20 tilkoblinger dekker fint noen hundre spillere; øk `database.mysql.connectionLimit` hvis du er godt forbi det.

Oppsettet står i [installeringsguiden](/guide/installation#_2-make-a-database), og innstillingene står i [config-oppslaget](/reference/config#database).

## Når ting lagres

- **Hvert minutt** lagres hver karakter i spill som har endret seg, i én samlet runde.
- **Når en karakter forlater spillet** (de kobler fra eller skriver `/logout`), lagres de der og da.
- **Når serveren stopper**, lagres alle figurene. sb-core venter til alle pågående skriveoperasjoner er ferdige før forbindelsen til databasen lukkes.
- **Pengebevegelser loggføres med én gang**, uavhengig av når figuren lagres. Logglinjer som kommer tett på hverandre, legges inn i én operasjon.

Lagring i grupper gjør det raskt. Hver transaksjon tar opptil 50 figurer, med tre transaksjoner om gangen. Bare endrede kolonner sendes for hver figur. Uten endringer trengs ingen spørring. Konsollen sier fra hvis lagringen som kjøres hvert minutt, tar for lang tid.

Tving fram en lagring med `spellbox save` i konsollen. Da ser du hvor mange figurer som ble lagret, og hvor lang tid det tok. Bruk `await player.save()` i kode. Med `spellbox stats` ser du køene for lagring og pengelogg.

### Logge ut og rett inn igjen

Figuren er låst mens den lagres. Valg av figur (`characters.select`) og betaling til noen som er frakoblet (`money.addOffline`) venter til lagringen er ferdig, vanligvis noen millisekunder. Dermed laster du ikke en gammel kopi hvis du kommer raskt tilbake, og lagringen ved utlogging overskriver ingen betaling.

## Trege spørringer

Tar en spørring lengre tid enn `database.slowQueryMs` (standard 1000 ms), viser konsollen en advarsel med varigheten og starten på spørringen. Du får høyst ett varsel hvert 10. sekund med antallet utelatte varsler. Da ser du databaseproblemer uten å miste andre meldinger. Sett verdien til `0` for å slå av varselet.

```
[sb-core] slow query: 1840 ms for select * from `sb_money_log` where ... (and 3 more slow ones since the last warning)
```

## Migreringer

Du kjører aldri SQL for hånd for å installere eller oppdatere Spell-Box. Kjernen og hver modul har med sine egne migreringer, som er små nummererte steg som hver kjører nøyaktig én gang.

Migreringene til hver eier holdes styr på hver for seg i databasen, så `sb-school` kan legge til en tabell uten at `sb-core` vet om det eller bryr seg, og det samme kan ressursen din.

Mislykkes en migrering, viser konsollen navnet og feilen fra databasen. Senere migreringer venter. Rett feilen og start på nytt for å fortsette derfra.

## Tabellene

For de nysgjerrige, og for alle som skriver rapporter mot databasen:

| Tabell | Eies av | Inneholder |
| --- | --- | --- |
| `sb_users` | sb-core | Spell-Box-kontoer: ID, kontonavn, hasher av passord og PIN, utestengelser. |
| `sb_user_devices` | sb-core | Hvilke PC-er som er knyttet til hvilken konto. |
| `sb_characters` | sb-core | Hver karakter: navn, stadium, skolemappe, jobb, penger, gjenstander, metadata, utseende. |
| `sb_money_log` | sb-core | Hver mynt som noen gang er flyttet, med en grunn. |
| `sb_account_roles` | sb-core | Hvilken konto som har hvilken stabsrolle. |
| `sb_character_spawns` | sb-characters | Hvor hver karakter sist sto i den åpne verdenen, for [å våkne](/modules/sb-characters#waking-up). |
| `sb_house_points` | sb-school | Huspoengene for dette semesteret. |
| `sb_house_cup` | sb-school | Tidligere resultater i Huspokalen. |
| `sb_migrations_*` | alle | Hvilke migreringer som har kjørt, per eier. |

::: warning Les, ikke skriv
Spør mot disse tabellene så mye du vil for dashbord og rapporter. Men endre karakterer gjennom API-et, ikke med `UPDATE`. En karakter i spill lever i minnet, og neste lagring vil overskrive det du skrev.
:::

## Bruke databasen fra ressursen din

Ressursen din får den samme databasen, gjennom `sb.database`. `db` er en [Kysely](https://kysely.dev)-spørringsbygger, så spørringene er typet og virker likt på MySQL og SQLite.

Lag tabellene dine med en migrering:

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

Og så er det bare å spørre i vei:

```ts
const rows = await sb.database.db
  .selectFrom('honeydukes_stock')
  .selectAll()
  .where('count', '>', 0)
  .execute();
```

Det finnes en skikkelig guide med tommelfingerreglene i [Dine egne tabeller](/build/database).

### Hvorfor `db` tilhører ressursen din

Husk at ArcaneMP kopierer verdier mellom ressurser, og at klassemetoder ikke overlever turen. En Kysely-instans er bare metoder, så kjernens egen ville kommet frem til ressursen din som et tomt skall.

Så SDK-en bygger en Kysely-instans *inne i ressursen din* når du kaller `waitForSpellBox()`, og den instansen sender SQL-en sin over til `sb-core` for å kjøre den på den felles poolen. Du får en vanlig spørringsbygger, én connection pool for hele serveren, og du trenger aldri tenke på noe av dette igjen.

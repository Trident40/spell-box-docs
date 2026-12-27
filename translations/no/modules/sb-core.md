---
source: a422737257
---

# sb-core

<div class="api-meta"><span class="tag">Påkrevd</span><span class="tag server">Server</span><span class="tag client">Klient</span></div>

Hjertet i Spell-Box. Den holder på kontoer, karakterer, penger, gjenstander, listene over jobber og gjenger, tillatelser og databasen, og den deler ut API-et som hver annen `sb-*`-ressurs (og din) er bygget på.

Alene tegner den bare én ting, [feilboksen](/core/error-box), og legger til lite spilling. Det er med vilje: skjermene, skolen, lønn og stabsverktøyene ligger hver i sin egen ressurs, så du kan bytte ut hvilken som helst av dem.

Hver bit har sin egen side i [Slik virker kjernen](/core/overview). Denne siden er det raske oppslaget.

## Hva den gjør

- Gir hver spiller en [Spell-Box-konto](/core/accounts) og et øktnummer, og sjekker innloggingen deres.
- Laster, lagrer og lager [karakterer](/core/characters), og håndhever reglene for dem.
- Flytter [penger](/core/money) og logger hver mynt.
- Eier [gjenstandslisten](/core/items) og plassene til hver karakter.
- Eier listene over [jobber og gjenger](/core/jobs-and-gangs) og sjekker kravene.
- Sjekker [tillatelser](/core/permissions).
- Kjører [hendelsesbussen, callbacks og kommandoer](/core/events-and-callbacks).
- Bestemmer [hvem som har musen og tastaturet](/core/focus-manager).
- Viser skriptfeil fra hver ressurs i en [rød boks med en rapport du kan kopiere](/core/error-box).
- Kobler til [databasen](/core/database) og kjører migreringer.

## Config

Fire filer i `sb-core/config/`. Alle detaljer står i [config-oppslaget](/reference/config#sb-core).

| Fil | Hva som er i den |
| --- | --- |
| `core.json` | Database, innloggingsskjermen, språk, feilboksen, servertelleren, grenser for karakterer, startpenger og startstadium, pengekontoer, standardjobben, roller og eiere. |
| `items.json` | Hver gjenstand: etikett, vekt, om den kan stables eller brukes. |
| `jobs.json` | Jobber, gradene og lønnen deres, og hva du trenger for å få dem. |
| `gangs.json` | Samme idé som jobber, for gjenger. |

`sb-core` overskriver aldri disse når de først finnes. Ødelegger du en, forteller den deg nøyaktig hvilket felt som er feil når serveren starter.

## Kommandoer

| Kommando | Hvem | Gjør |
| --- | --- | --- |
| `/help` | Alle | Hver kommando du har lov til å bruke, fra alle ressurser. |
| `/id` | Alle | Øktnummeret og Spell-Box-ID-en din. |
| `/me` | Alle med en karakter | Karakteren din i et nøtteskall. |
| `/language [code]` | Alle | Velg [språket](/core/languages) Spell-Box snakker til deg på. Virker på innloggingsskjermen også. |
| `/sbaccount info\|unlock\|reset\|unlink <who>` | `admin.accounts` | [Kontoverktøy](/core/accounts#staff-tools). |
| `/errors` | Alle | Åpner [feilloggen](/core/error-box). **F10** gjør det samme. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | En ufarlig testfeil, for å se at [feilboksen](/core/error-box) virker. |

### Serverkonsollen

| Kommando | Gjør |
| --- | --- |
| `spellbox save` | Lagrer straks alle aktive karakterer med ulagrede endringer og oppgir antall og tidsbruk. |
| `spellbox stats` | Aktive spillere, køer for lagring og pengelogg, tellere for frekvensbegrensning og minnebruk. |
| `spellbox players` | Lister hvem som er i spill, med øktnumre. |
| `sbaccount info\|unlock\|reset\|unlink <who>` | De samme kontoverktøyene som i spillet. |
| `sbcheck [session]` | Spør spillet til spillerne [hva som har musen og tastaturet deres](/core/focus-manager#when-a-cursor-does-get-stuck-sbcheck). |
| `sberrors [ref]` | De siste [feilene](/core/error-box), eller én i sin helhet. |

## Dette ser du i konsollen

Ved siden av feil gir sb-core et kort løpende sammendrag av serveraktiviteten.

- Hvilken karakter som lastes for hvem, når de drar og hvor lenge de spilte.
- Varsel når minuttlagringen går tregt og ved [hver trege spørring](/core/database#slow-queries).
- Antall karakterer lagret ved avslutning.
- Den konkrete årsaken når [MySQL ikke kan nås](/guide/troubleshooting#sb-core-says-it-can-t-log-in-to-mysql) eller en migrering mislykkes.

Et tilbakekall avviser ugyldige inndata med et kort varsel i konsollen uten å vise en rød feilboks.

## Hva den eksporterer

To ting, og det er dem SDK-hjelperne henter for deg:

| Eksport | Hvor | Hent den med |
| --- | --- | --- |
| `core` | Server | [`waitForSpellBox()` / `getSpellBox()`](/api/server) |
| `client` | Klient | [`getSpellBoxClient()`](/api/client) |

## Hendelser den utløser

`account:connected`, `account:disconnected`, `character:created`, `player:loaded`, `player:unloaded`, `player:moneyChanged`, `player:jobChanged`, `player:gangChanged`, `player:dutyChanged`, `player:stageChanged`, `player:itemUsed`, `player:appearanceChanged` og `player:languageChanged`. Argumentene til hver av dem står i [hendelsesoppslaget](/reference/events).

---
source: d53a0e2bbe
---

# Sprachen

Spell-Box spricht ab Werk 12 Sprachen:

| Code | Sprache | | Code | Sprache |
| --- | --- | --- | --- | --- |
| `en` | English | | `hu` | Magyar |
| `de` | Deutsch | | `pl` | Polski |
| `nl` | Nederlands | | `pt` | Português (Brasil) |
| `es` | Español | | `th` | ภาษาไทย |
| `fr` | Français | | `tr` | Türkçe |
| `it` | Italiano | | `no` | Norsk (bokmål) |

Jeder Spieler sieht Spell-Box in seiner eigenen Sprache: Chatzeilen, Menüs, den Login-Bildschirm, den Ranzen, das HUD, das dritte Auge, einfach alles. Zwei Leute können nebeneinanderstehen und verschiedene Sprachen lesen, und das ist völlig in Ordnung.

::: tip Die Übersetzungen sind Entwürfe aus der Community
Englisch ist die Quelle. Die anderen elf sind erste Entwürfe, die Muttersprachler auf dem [Discord](https://discord.gg/tkCjNeGZY6) aufpolieren. Wenn etwas in deiner Sprache komisch klingt, sag es uns dort oder korrigier es selbst (siehe [Beim Übersetzen helfen](#helping-translate)).
:::

## Wie die Sprache eines Spielers gewählt wird

In dieser Reihenfolge:

1. **Was er gewählt hat.** Auf dem Login-Bildschirm gibt es einen Sprach-Button, und im Spiel gibt es `/language`. Seine Wahl wird in seinem Spell-Box-Konto gespeichert, sie folgt ihm also an jeden PC.
2. **Was sein System nutzt.** Ein brandneuer Spieler bekommt die Sprache seines Systems, wenn der Server sie anbietet (`language.detect`).
3. **Der Standard des Servers** (`language.default`).

An einem Charakter ändert sich nichts, wenn ein Spieler wechselt. Es geht nur darum, was er sieht.

## Einrichten

Alles steht in `core.json` unter `language`:

```json
"language": {
  "default": "en",
  "available": ["en", "de", "nl", "es", "fr", "it", "hu", "pl", "pt", "th", "tr", "no"],
  "detect": true,
  "choose": true
}
```

| Einstellung | Standard | Was sie macht |
| --- | --- | --- |
| `language.default` | `"en"` | Die Sprache des Servers. Jeder sieht sie, bis er eine eigene wählt, und Texte aus der Konsole nutzen sie. |
| `language.available` | alle zwölf | Die Sprachen, aus denen Spieler wählen können. Kürz die Liste auf die, die deine Community wirklich nutzt. Eine leere Liste heißt: jede Sprache, die Spell-Box mitbringt. |
| `language.detect` | `true` | Neue Spieler starten in der Sprache ihres Systems, wenn sie auf der Liste steht. |
| `language.choose` | `true` | Spieler dürfen wählen (die Auswahl beim Login und `/language`). Schalt es aus, und alle sehen `language.default`. |

Ein Server nur auf Deutsch zum Beispiel:

```json
"language": { "default": "de", "available": ["de"], "choose": false }
```

## Jede Zeile ändern

Du musst nie eine Ressource bearbeiten, um ihren Wortlaut zu ändern. Leg in `sb-core/config/locales/` eine Datei an, die nach der Sprache benannt ist, und schreib nur die Zeilen hinein, die anders sein sollen:

```
sb-core/config/locales/en.json
```

```json
{
  "jobs.payday": "Payday! {amount} just landed in your vault. Don't spend it all at Honeydukes.",
  "school.bell.curfew": "Curfew! Back to {place} before Filch finds you."
}
```

Deine Zeilen gewinnen gegen die mitgelieferten und überstehen Updates. Behalte die `{placeholders}` aus der Originalzeile bei, denn die werden mit echten Werten gefüllt. Die Schlüssel stehen in der `locales/en.json` jeder Ressource (`sb-jobs/locales/en.json` und so weiter).

### Eine Sprache, die wir nicht mitliefern

Derselbe Trick: Leg `config/locales/cy.json` mit jeder Zeile auf Walisisch an (die englischen Dateien sind ein guter Ausgangspunkt), trag `"cy"` in `language.available` ein und füg `"core.language.name": "Cymraeg"` hinzu, damit die Auswahl ihren Namen anzeigt.

### Namen aus deiner Config

Gegenstände, Jobs, Ränge, Fächer und Orte kommen aus deinen Config-Dateien. Die, die Spell-Box mitbringt, sind übersetzt, **solange du sie nicht umbenannt hast**. Benennst du die Aurorenzentrale in „Dark Wizard Catchers“ um, zeigt jede Sprache deinen Namen, genau so, wie du ihn geschrieben hast. Soll auch etwas Umbenanntes übersetzt werden, füg seinen Schlüssel in deine `config/locales/<code>.json` ein (zum Beispiel `"core.job.auror": "Dunkelzauberer-Jäger"` in `de.json`).

## Was auf Englisch bleibt

Team- und Konsolenwerkzeuge (das Team-Menü und Web-Panel von `sb-admin`, die Konsolenbefehle, Abfragen nur fürs Team) bleiben auf Englisch. Sie sind fürs Serverteam da, und so bleibt der Support einfach. Alles, was ein Spieler liest, ist übersetzt, auch Benachrichtigungen, die eine Team-Aktion an ihn schickt.

Auch Befehlsnamen sind in jeder Sprache gleich (`/timetable` ist überall `/timetable`), damit Anleitungen und Hilfe von anderen Servern weiterhin passen.

## Beim Übersetzen helfen

Übersetzer arbeiten im `locales/`-Ordner jeder Ressource, eine JSON-Datei pro Sprache. Im Repo gibt es eine Anleitung, `TRANSLATING.md`, mit den Regeln (Platzhalter, Pluralformen, Lore-Begriffe) und zwei Hilfsbefehlen:

```sh
pnpm i18n check        # every language against English: missing, extra or broken lines
pnpm i18n todo de      # what's left to translate in one language
```

Für deine eigenen Ressourcen siehe [Übersetzungen in der API](/api/i18n).

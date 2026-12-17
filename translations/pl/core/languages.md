---
source: d53a0e2bbe
---

# Języki

Spell-Box od razu mówi w 12 językach:

| Kod | Język | | Kod | Język |
| --- | --- | --- | --- | --- |
| `en` | English | | `hu` | Magyar |
| `de` | Deutsch | | `pl` | Polski |
| `nl` | Nederlands | | `pt` | Português (Brasil) |
| `es` | Español | | `th` | ภาษาไทย |
| `fr` | Français | | `tr` | Türkçe |
| `it` | Italiano | | `no` | Norsk (bokmål) |

Każdy gracz widzi Spell-Box w swoim języku: linijki na czacie, menu, ekran logowania, torbę, HUD, trzecie oko, wszystko. Dwie osoby stojące obok siebie mogą czytać w różnych językach i to jest zupełnie w porządku.

::: tip Tłumaczenia to wersje robocze społeczności
Źródłem jest angielski. Pozostałe jedenaście to pierwsze wersje, które native speakerzy dopracowują na [Discordzie](https://discord.gg/tkCjNeGZY6). Jeśli coś brzmi dziwnie w twoim języku, daj nam tam znać albo popraw to sam (zobacz [Pomoc w tłumaczeniu](#helping-translate)).
:::

## Jak wybierany jest język gracza

W tej kolejności:

1. **To, co wybrał.** Na ekranie logowania jest przycisk języka, a w grze jest `/language`. Wybór zapisuje się na jego koncie Spell-Box, więc idzie za nim na każdy komputer.
2. **To, czego używa jego system.** Zupełnie nowy gracz dostaje język swojego systemu, jeśli serwer go oferuje (`language.detect`).
3. **Domyślny język serwera** (`language.default`).

Gdy gracz zmienia język, nic w postaci się nie zmienia. Zmienia się tylko to, co widzi.

## Konfiguracja

Wszystko jest w `core.json` pod `language`:

```json
"language": {
  "default": "en",
  "available": ["en", "de", "nl", "es", "fr", "it", "hu", "pl", "pt", "th", "tr", "no"],
  "detect": true,
  "choose": true
}
```

| Ustawienie | Domyślnie | Co robi |
| --- | --- | --- |
| `language.default` | `"en"` | Język serwera. Każdy go widzi, dopóki nie wybierze własnego, i tego języka używa tekst tworzony z konsoli. |
| `language.available` | wszystkie dwanaście | Języki, z których gracze mogą wybierać. Przytnij listę do tych, których twoja społeczność naprawdę używa. Pusta lista oznacza każdy język, który ma Spell-Box. |
| `language.detect` | `true` | Nowi gracze zaczynają w języku swojego systemu, jeśli jest na liście. |
| `language.choose` | `true` | Pozwala graczom wybierać (wybór na ekranie logowania i `/language`). Wyłącz to, a wszyscy zobaczą `language.default`. |

Na przykład serwer tylko po niemiecku:

```json
"language": { "default": "de", "available": ["de"], "choose": false }
```

## Zmiana dowolnej linijki

Nigdy nie musisz edytować zasobu, żeby zmienić jego teksty. Utwórz w `sb-core/config/locales/` plik nazwany kodem języka i wpisz tylko te linijki, które mają być inne:

```
sb-core/config/locales/en.json
```

```json
{
  "jobs.payday": "Payday! {amount} just landed in your vault. Don't spend it all at Honeydukes.",
  "school.bell.curfew": "Curfew! Back to {place} before Filch finds you."
}
```

Twoje linijki wygrywają z tymi z zestawu i przetrwają aktualizacje. Zachowaj `{placeholders}` z oryginalnej linijki, bo w ich miejsce wstawiane są prawdziwe wartości. Klucze znajdziesz w `locales/en.json` każdego zasobu (`sb-jobs/locales/en.json` i tak dalej).

### Język, którego nie mamy

Ten sam trik: dodaj `config/locales/cy.json` z każdą linijką po walijsku (na start skopiuj angielskie pliki), wpisz `"cy"` do `language.available` i dodaj `"core.language.name": "Cymraeg"`, żeby wybór języka pokazywał jego nazwę.

### Nazwy z twojego configu

Przedmioty, prace, stopnie, przedmioty szkolne i miejsca pochodzą z twoich plików configu. Te, które przychodzą ze Spell-Box, są przetłumaczone, **o ile nie zmieniłeś ich nazw**. Zmień nazwę Biura Aurorów na „Łowcy Czarnoksiężników”, a każdy język pokaże twoją nazwę dokładnie tak, jak ją napisałeś. Jeśli chcesz, żeby przemianowana rzecz też była tłumaczona, dodaj jej klucz do swojego `config/locales/<code>.json` (na przykład `"core.job.auror": "Dunkelzauberer-Jäger"` w `de.json`).

## Co zostaje po angielsku

Narzędzia administracji i konsoli (menu administracji `sb-admin` i panel webowy, komendy konsoli, wyszukiwania tylko dla administracji) zostają po angielsku. Są dla ekipy serwera, a to ułatwia pomoc techniczną. Wszystko, co czyta gracz, jest przetłumaczone, łącznie z powiadomieniami, które wysyła mu akcja administracji.

Nazwy komend też są takie same w każdym języku (`/timetable` to wszędzie `/timetable`), więc poradniki i pomoc z innych serwerów dalej działają.

## Pomoc w tłumaczeniu

Tłumacze pracują w folderze `locales/` każdego zasobu, jeden plik JSON na język. W repo jest przewodnik, `TRANSLATING.md`, z zasadami (placeholdery, liczba mnoga, terminy z uniwersum) i dwiema komendami pomocniczymi:

```sh
pnpm i18n check        # every language against English: missing, extra or broken lines
pnpm i18n todo de      # what's left to translate in one language
```

Dla twoich własnych zasobów zobacz [Tłumaczenia w API](/api/i18n).

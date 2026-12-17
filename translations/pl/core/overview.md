---
source: 5dc1f0ab66
---

# Ogólny obraz

Zanim przejdziemy do szczegółów, oto całość na jednej stronie. Jeśli z tej sekcji masz przeczytać tylko jedną stronę, niech to będzie ta.

## Rdzeń i pierścień modułów

```
                    ┌───────────────────────────────────────────────┐
                    │                    sb-core                    │
                    │  accounts · characters · money · items        │
                    │  jobs & gangs data · permissions · database   │
                    │  events · callbacks · commands · focus        │
                    └───────────────────────┬───────────────────────┘
                                            │  the public API
      ┌──────────┬───────────┬──────────┬───┴──────┬───────────┬──────────┬──────────┐
   sb-ui    sb-login   sb-characters  sb-school  sb-spells   sb-jobs  sb-gringotts  ...
                                                                              your resources
```

`sb-core` jest właścicielem danych i zasad. Poza [okienkiem błędów](/core/error-box) niczego nie rysuje i sam z siebie prawie nie dodaje rozgrywki. Ekrany, szkoła, pensje, bank i narzędzia administracji mieszkają każde w swoim zasobie, a każdy z nich jest zbudowany na tym samym API, które dostajesz ty.

To nie slogan, tego się pilnuje: w repo jest test, który się wywala, gdy jakikolwiek moduł importuje kod innego modułu. Mogą ze sobą rozmawiać tylko tak, jak ty możesz.

## Za co odpowiada rdzeń

| Rzecz | W skrócie | Więcej |
| --- | --- | --- |
| Konta | Każdy gracz dostaje stały identyfikator Spell-Box, numer sesji na tę wizytę i (opcjonalnie) logowanie z hasłem i PIN-em. | [Konta i identyfikatory](/core/accounts) |
| Postacie | Kilka na konto. Każda to `citizenId`, etap życia, akta szkolne, praca, pieniądze, przedmioty i wygląd. | [Postacie](/core/characters) |
| Pieniądze | Galeony, sykle i knuty, zapisane jako całe knuty, z logiem każdego ruchu. | [Pieniądze](/core/money) |
| Przedmioty | Lista przedmiotów, sloty, stackowanie i to, co się dzieje, gdy ktoś czegoś użyje. | [Przedmioty](/core/items) |
| Prace i gangi | Listy i ich stopnie oraz zasady, kto może mieć którą. | [Prace i gangi](/core/jobs-and-gangs) |
| Uprawnienia | Role złożone ze wzorców uprawnień, nadawane kontom. | [Uprawnienia](/core/permissions) |
| Komunikacja | Wspólna szyna eventów, callbacki klient → serwer, wysyłki serwer → klient, komendy czatu i konsoli. | [Eventy i callbacki](/core/events-and-callbacks) |
| Sterowanie | Jeden menedżer decyduje, który ekran ma mysz i klawiaturę. | [Menedżer fokusu](/core/focus-manager) |
| Zapis danych | MySQL z pulą połączeń, zapisy w paczkach i migracje dla każdego zasobu. | [Baza danych](/core/database) |

## Droga gracza przez system

Prześledzenie jednego gracza od wejścia do grania pokazuje, jak kawałki przekazują sobie pałeczkę:

1. **Łączy się.** `sb-core` daje mu numer sesji i wyszukuje (albo zakłada) jego konto Spell-Box.
2. **Brama.** Jeśli logowanie jest włączone, `sb-login` pokazuje pełnoekranowy ekran logowania. Całe sprawdzanie dzieje się w `sb-core`; moduł to tylko strona.
3. **Odpala `account:connected`.** Jest zalogowany. `sb-characters` to słyszy i pokazuje wybór postaci.
4. **Wybiera albo tworzy postać.** `sb-characters` wywołuje `sb.characters.select(...)` albo `create(...)`. Przy nowej postaci najpierw lecą hooki tworzenia i to tam `sb-school` robi Przydział i zapisuje postać na zajęcia pierwszego roku.
5. **Odpala `player:loaded`.** Postać jest w grze. `sb-ui` rysuje HUD, `sb-spells` nakłada blokady zaklęć, a potem przychodzi kolej na twoje zasoby.
6. **Gra.** Każda zmiana przechodzi przez metodę na graczu (`player.money.add`, `player.setJob`, ...), która ją waliduje, synchronizuje z jego klientem i odpala event.
7. **Wychodzi albo wpisuje `/logout`.** Postać się zapisuje i odpala `player:unloaded`.

Postacie w grze zapisują się też co minutę w jednej paczce, więc crash kosztuje cię w najgorszym razie minutę.

## Serwer i klient

Każdy zasób może mieć skrypt serwera (działa w Node.js serwera), skrypt klienta (działa w grze gracza) i strony webowe (UI). Spell-Box celowo trzyma ruch między nimi w wąskich ramach:

- **Serwer → klient** idzie jednym kanałem. Wywołujesz `player.push('my:event', data)` i nasłuchujesz na kliencie przez `getSpellBoxClient().on('my:event', ...)`.
- **Klient → serwer** idzie przez callbacki, które mają limity i walidację: `callbacks.trigger('my:thing', input)`.
- **Dane postaci** synchronizują się z jej klientem automatycznie, więc kod klienta może po prostu czytać `getPlayerData()`.

Zasada stojąca za tym wszystkim: **serwer decyduje, klient pokazuje.** Ceny, kwoty i uprawnienia zawsze wylicza serwer.

## Jedna pułapka, o której warto wiedzieć wcześnie

ArcaneMP *kopiuje* wartości, gdy przechodzą między zasobami. Na drugą stronę trafiają tylko własne właściwości obiektu, więc metody klas i gettery po drodze znikają, a zmiana twojej kopii nie zmienia oryginału.

Spell-Box jest zbudowany wokół tego, więc zwykle w ogóle tego nie zauważysz. Ale to dlatego kilka wywołań API prosi cię, żebyś **zwrócił** to, co zmieniłeś:

```ts
player.updateSchool((school) => { school.year = 3; return school; });
```

I to dlatego `sb.database.db` jest query builderem, który żyje wewnątrz *twojego* zasobu. Więcej o tym w [Bazie danych](/core/database).
